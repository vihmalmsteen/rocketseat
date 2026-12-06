import { Router } from 'express';
import { SessionsController } from '../controllers/sessions';

const sessionsController = new SessionsController();
export const routerSessions = Router();

routerSessions.get('/', sessionsController.index);
routerSessions.post('/', sessionsController.create);
routerSessions.patch('/:id', sessionsController.update);

