import { Router } from "express"
import { ProductsController } from "@/controllers/products-controller"
import { ensureAuth } from '../../middlewares/ensureAuth'
import { verifyUserAuth } from "../../middlewares/verifyUserAuth"

const productsRoutes = Router()
const productsController = new ProductsController()

productsRoutes.get("/", productsController.index)
productsRoutes.post("/", ensureAuth, verifyUserAuth(['sale', 'admin']), productsController.create)

export { productsRoutes }
