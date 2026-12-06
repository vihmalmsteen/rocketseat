import { Request, Response, NextFunction } from 'express';
import { knex } from '../database/knex';
import { AppError } from '@/utils/appError';
import z from 'zod';


class OrdersController {
    async create(request: Request, response: Response, next: NextFunction) {
        try {
            const zodSchema = z.object({
                session_id: z.number().min(1),
                product_id: z.array(z.number().min(1)),
                quantity: z.array(z.number().min(1))
            }).parse(request.body)
            
            const { session_id } = zodSchema;
            const session = await knex<sessionsTable>('sessions').where({ id: session_id }).first();
            if (!session || session.closed_at) {
                throw new AppError('Operação inválida. Sessão de mesa não encontrada ou já fechada.', 404);
            }

            zodSchema.product_id.forEach(async (productId) => {
                const product = await knex<productsTable>('products').where({ id: productId }).first();
                if (!product) {
                    throw new AppError('Operação inválida. Produto não encontrado.', 404);
                }

                await knex<ordersTable>('orders').insert({
                    session_id,
                    product_id: productId,
                    quantity: zodSchema.quantity[zodSchema.product_id.indexOf(productId)],
                    price: product.price
                })
            });

            response.end('Pedido criado com sucesso.');

        } catch (error) {
            next(error);
        }
    }

    async delete(request: Request, response: Response, next: NextFunction) {
        try {
            const id = z.string()
                .transform(value => Number(value))
                .refine(value => !isNaN(value), { message: 'O id deve ser numérico.' })
                .parse(request.params.id)

            const order = await knex<ordersTable>('orders').where({ id }).first();
            if (!order) {
                throw new AppError('Pedido não encontrado.', 404);
            }

            await knex<ordersTable>('orders').where({ id }).delete();
            return response.json('Pedido deletado com sucesso.');

        } catch (error) {
            next(error);
        }
    }

    async update(request: Request, response: Response, next: NextFunction) {
        try {
            const id = z.string()
                .transform(value => Number(value))
                .refine(value => !isNaN(value), { message: 'O id deve ser numérico.' })
                .parse(request.params.id);

            const zodSchema = z.object({
                session_id: z.number().min(1),
                product_id: z.number().min(1),
                quantity: z.number().min(1),
                price: z.number().min(1)
            }).parse(request.body);
            const order = await knex<ordersTable>('orders').where({ id }).first();
            if (!order) {
                throw new AppError('Sessão não encontrada.', 404);  
            }

            const product = await knex<productsTable>('products').where({ id: zodSchema.product_id }).first();
            if (!product) {
                throw new AppError('Operação inválida. Produto nao encontrado.', 404);
            }
            
            await knex<ordersTable>('orders').where({ id }).update({
                session_id: zodSchema.session_id,
                product_id: zodSchema.product_id,
                quantity: zodSchema.quantity,
                price: zodSchema.price,
                updated_at: knex.fn.now()
            });

             response.status(201).send('Sessão atualizada com sucesso.');

        } catch (error) {
            next(error);
        }
    }

    async index(request: Request, response: Response, next: NextFunction) {
                
        try {
            const session_id = z.string()
            .transform(value => Number(value))
            .refine(value => !isNaN(value), { message: 'O id deve ser numérico.' })
            .parse(request.params.session_id)
            
            const session = await knex<sessionsTable>('sessions').where({ id: session_id }).first();
            if (!session) {
                throw new AppError('Operação inválida. Sessão não encontrada.', 404);
            }
                        
            const sessionOrder = await knex<ordersTable>('orders')
            .innerJoin('sessions', 'sessions.id', 'orders.session_id')
            .innerJoin('products', 'products.id', 'orders.product_id')
            .select('sessions.table_id as tableNumber', 
                    'orders.session_id as sessionId', 
                    'products.name as productName', 
                    'orders.quantity', 
                    'orders.price', 
                    knex.raw('orders.quantity * orders.price as subtotal'), 
                    'sessions.opened_at', 
                    'sessions.closed_at')
            .where({ session_id })
            .first();

            response.json(sessionOrder);

        } catch (error) {
            next(error);
        }
    }

    async total(request: Request, response: Response, next: NextFunction) {
        try {
            const session_id = z.string()
            .transform(value => Number(value))
            .refine(value => !isNaN(value), { message: 'O id deve ser numérico.' })
            .parse(request.params.session_id)
            const session = await knex<sessionsTable>('sessions').where({ id: session_id }).first();
            if (!session) {
                throw new AppError('Operação inválida. Sessão não encontrada.', 404);
            }
            const order = await 
            knex('orders')
            .select(knex.raw('coalesce(SUM(orders.quantity * orders.price),0) as total'))
            .where({ session_id })
            .first();

            response.json(order);

        } catch (error) {
            next(error);
        }
    }
}

export { OrdersController }
