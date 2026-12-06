import { Router } from "express";
import { routerProducts } from './products'
import { routerTables } from './tables'
import { routerSessions } from './sessions'
import { routerOrders } from './orders'

export const routes = Router();

routes.use('/products', routerProducts)
routes.use('/tables', routerTables)
routes.use('/sessions', routerSessions)
routes.use('/orders', routerOrders)

