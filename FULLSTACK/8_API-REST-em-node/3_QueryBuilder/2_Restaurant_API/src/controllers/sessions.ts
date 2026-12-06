import {  Request, Response, NextFunction } from 'express'
import { knex } from '../database/knex';
import { AppError } from '../utils/appError'
import z from 'zod'


class SessionsController {
    async index(request: Request, response: Response, next: NextFunction) {
        try {
            const sessions = await knex<sessionsTable>('sessions').select('*');
            response.json(sessions);
        } catch (error) {
            next(error);
        }
    }

    async create(request: Request, response: Response, next: NextFunction) {
        try {          
            const bodySchema = z.object({
                table_id: z.number()
            });
            
            const { table_id } = bodySchema.parse(request.body);

            const table = await knex<tablesTable>('tables').select('*').where({ id: table_id }).first();
            if (!table) {
                throw new AppError('Mesa nao encontrada.', 404);
            }

            const lastSession = await knex<sessionsTable>('sessions').select('*').where({ table_id }).orderBy('opened_at', 'desc').first();
            if (lastSession && !lastSession.closed_at) {
                throw new AppError('Mesa já ocupada.', 400);
            }

            await knex<sessionsTable>('sessions').insert({table_id})
            response.end('Sessão criada com sucesso.');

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
            
            const session = await knex<sessionsTable>('sessions').where({ id }).first();
            if (!session) {
                throw new AppError('Sessão nao encontrada.', 404);
            }
            if (session.closed_at) {
                throw new AppError('Sessão ja fechada.', 400);
            }

            await knex<sessionsTable>('sessions').where({ id }).update({ closed_at: knex.fn.now() });
            
            response.end('Sessão atualizada com sucesso.');
        } catch (error) {
            next(error);
        }
    }
}

export { SessionsController }
