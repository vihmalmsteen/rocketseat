import { Router } from 'express';
import { ProductsController } from '../controllers/products';

export const routerProducts = Router();
const productsController = new ProductsController();

routerProducts.get('/', productsController.index);
routerProducts.get('/:id', productsController.show);
routerProducts.post('/', productsController.create);
routerProducts.delete('/:id', productsController.delete);
routerProducts.put('/:id', productsController.update);

