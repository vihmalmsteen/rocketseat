import { Request, Response, NextFunction } from 'express';
import { knex } from '../database/knex';
import { AppError } from '@/utils/appError';
import z from 'zod';


class TablesController {
    async index(request: Request, response: Response, next: NextFunction) {
        try {
            const { table_number } = request.query;
            const tables = await knex<tablesTable>('tables').where('table_number', 'like', `%${table_number ?? ''}%`);
            return response.json(tables)
        } catch (error) {
            next(error)
        }
    }

    async create(request: Request, response: Response, next: NextFunction) {
        
        try {
            const bodySchema = z.object({
                table_number: z.number().min(1)
            })
    
            const { table_number } = bodySchema.parse(request.body);
            await knex<tablesTable>('tables').insert({
                table_number
            });
    
            return response.status(201).end('Mesa cadastrada com sucesso.');
    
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
    
            const table = await knex<tablesTable>('tables').where({ id }).first();
            if (!table) {
                throw new AppError('Mesa nao encontrada.', 404);
            }
    
            const bodySchema = z.object({
                table_number: z.number().min(1, { message: 'O id deve ser numérico.' })
            })
    
            const { table_number } = bodySchema.parse(request.body);
    
            await knex<tablesTable>('tables').where({ id }).update({
                table_number,
                updated_at: knex.fn.now()
            });
    
            return response.json('Mesa atualizada com sucesso.');
    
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
    
            const table = await knex<tablesTable>('tables').where({ id }).first();
            if (!table) {
                throw new AppError('Mesa nao encontrada.', 404);
            }
    
            await knex<tablesTable>('tables').where({ id }).delete();
            return response.json('Mesa deletada com sucesso.');
    
        } catch (error) {
            next(error);
        }
    }
}

export { TablesController }
