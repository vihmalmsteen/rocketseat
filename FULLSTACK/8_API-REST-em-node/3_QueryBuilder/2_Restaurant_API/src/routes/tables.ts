import { Router } from 'express';
import { TablesController } from '../controllers/tables';

const tablesController = new TablesController();
export const routerTables = Router();

routerTables.get('/', tablesController.index);
routerTables.post('/', tablesController.create);
routerTables.delete('/:id', tablesController.delete);
routerTables.put('/:id', tablesController.update);

