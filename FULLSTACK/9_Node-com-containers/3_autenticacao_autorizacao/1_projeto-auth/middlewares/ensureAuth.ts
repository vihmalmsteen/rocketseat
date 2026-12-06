import { Request, Response, NextFunction } from "express"
import { verify } from "jsonwebtoken"
import { AppError } from "../src/utils/AppError"
import { authConfig } from "../configs/auth"


export function ensureAuth(request: Request, response: Response, next: NextFunction) {

    // tipagem
    interface UserPayload {
        sub: string
        role: string
    }

    // pegando o header, por onde o token vem. Pra checar -> console.log(authHeader)
    const authHeader = request.headers.authorization

    if(!authHeader) {
        throw new AppError("Token missing", 401)
    }

    // pegando o token, Pra checar -> console.log('token extraído:', token)
    const [, token] = authHeader.split(" ")

    // verificando se o token é valido e pegando o id do user informado na requisicao. O 'sub' vem do subject da constante do token (sign)
    const {sub: user_id, role} = verify(token, authConfig.jwt.secret) as UserPayload
    
    request.user = {
        id: String(user_id),
        role: String(role)
    }

    return next()
}

