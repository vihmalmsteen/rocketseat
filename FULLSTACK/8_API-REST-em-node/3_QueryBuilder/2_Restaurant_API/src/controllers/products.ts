import { Request, Response, NextFunction } from 'express';
import { knex } from '../database/knex';
import z from 'zod';
import { AppError } from '@/utils/appError';


class ProductsController {
    // CRUD

    async index(request: Request, response: Response, next: NextFunction) {
        const { name } = request.query;
        try {
            return response.json(await knex('products').select('*').where('name', 'like', `%${name ?? ''}%`))
        } catch (error) {
            next(error);
        }
    }

    async create(request: Request, response: Response, next: NextFunction) {
        try {
            const bodySchema = z.object({
                name: z.string().trim().min(3, { message: 'O nome deve ter pelo menos 3 caracteres' }),
                price: z.number().min(0,{ message: 'O preço deve ser maior que zero'})
            })

            const { name, price } = bodySchema.parse(request.body);
            await knex<productsTable>('products').insert({
                name,
                price
            });

            return response.status(201).end('Produto cadastrado com sucesso.');

        } catch (error) {
            next(error);
        }
    }

    async update(request: Request, response: Response, next: NextFunction) {
        try {
            const id = z.string()
                        .transform(value => Number(value))
                        .refine(value => !isNaN(value), { message: 'O id deve ser numérico.' })
                        .parse(request.params.id)
    
            const product = await knex('products').where({ id }).first();
            if (!product) {
                throw new AppError('Produto nao encontrado.', 404);
            }
    
            const bodySchema = z.object({
                name: z.string().trim().min(3, { message: 'O nome deve ter pelo menos 3 caracteres' }),
                price: z.number().min(0,{ message: 'O preço deve ser maior que zero'})
            })
    
            const { name, price } = bodySchema.parse(request.body);
    
            await knex<productsTable>('products').where({ id }).update({
                name,
                price,
                updated_at: knex.fn.now()
            });

            return response.json('Produto atualizado com sucesso.');
            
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
    
            const product = await knex('products').where({ id }).first();
            if (!product) {
                throw new AppError('Produto nao encontrado.', 404);
            }

            await knex<productsTable>('products').where({ id }).delete();
            return response.json('Produto deletado com sucesso.');

        } catch (error) {
            next(error);
        }
    }

    async show(request: Request, response: Response, next: NextFunction) {
        const { id } = request.params;
        const product = await knex('products').where({ id }).first();
        return response.json(product);
    }
}


export { ProductsController }


