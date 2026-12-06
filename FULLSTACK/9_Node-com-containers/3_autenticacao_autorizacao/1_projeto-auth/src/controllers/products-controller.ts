import { Request, Response } from "express"

class ProductsController {
  async index(request: Request, response: Response) {
    return response.json({message:"products consulted"})
  }

  async create(request: Request, response: Response) {
    
    return response.json(
      {
        user_id: request.user?.id,
        role: request.user?.role
      }
    )
  }
}

export { ProductsController }
