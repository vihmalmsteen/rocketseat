import { Request, Response } from "express"
import { AppError } from "@/utils/AppError"
import { authConfig } from "../../configs/auth"
import { sign } from "jsonwebtoken"

class SessionsController {
  async create(request: Request, response: Response) {

    const { username, password } = request.body

    const fakeUser = {
      id: "123",
      username: "John Doe",
      password: "123456",
      role: "admin"
    }
    
    if(username !== fakeUser.username || password !== fakeUser.password) {
      throw new AppError("Email ou senha incorretos", 401)
    }

    const { secret } = authConfig.jwt
    const token = sign({ role: fakeUser.role }, secret, {
      subject: String(fakeUser.id),
      expiresIn: authConfig.jwt.expiresIn
    })

    return response.json({ message: `Hello ${username}`, token: token })
  }

}

export { SessionsController }


