import { Router } from "express";
import { OrdersController } from "../controllers/orders";

const ordersController = new OrdersController();
export const routerOrders = Router();

routerOrders.get("/:session_id", ordersController.index);
routerOrders.get("/show/:session_id", ordersController.total);
routerOrders.post("/", ordersController.create);
routerOrders.delete("/:id", ordersController.delete);
routerOrders.put("/:id", ordersController.update);

