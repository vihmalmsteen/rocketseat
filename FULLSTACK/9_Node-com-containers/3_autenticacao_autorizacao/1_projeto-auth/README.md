**Projeto**

Consiste em validar a autorização do usuário na rota de `sessions` e, a depender da autorização, ele poderá fazer determinadas requisições (consultar/cadastrar produto) nas rotas de `products`.

**1º - instalando o jsonwebtoken**

O pacote jsonwebtoken é utilizado no projeto bem como sua tipagem devido ao TS:

```js
npm install jsonwebtoken@9.0.2
npm install @types/jsonwebtoken@9.0.6 -D
```

**2º - validando e gerando o token**

O arquivo `auth.ts` criado na pasta `configs` contém a configuração do JWT:

```js
export const authConfig = {
    jwt:
    {
        secret: process.env.AUTH_SECRET || "default",
        expiresIn: '1d'
    }
}
```

Agora, a validação do usuário pode ser feita dentro das rotas da seguinte maneira no controller da sessão:

```js
import { Request, Response } from "express"
import { AppError } from "@/utils/AppError"
import { authConfig } from "../../configs/auth"
import { sign } from "jsonwebtoken"

class SessionsController {
  async create(request: Request, response: Response) {

    // dados recebidos na requisicao pelo body
    const { username, password } = request.body

    // user "no banco de dados" pra validar com o passado no body
    const fakeUser = {
      id: 1,
      username: "John Doe",
      password: "123456",
      role: "admin"                        // ou outra role
    }
    
    if(username !== fakeUser.username || password !== fakeUser.password) {
      throw new AppError("Email ou senha incorretos", 401)
    }

    const { secret } = authConfig.jwt         // obj com 'secret' e 'expiresIn'
    
    // function 'sign' do pacote 'jsonwebtoken' faz a validacao entre os dados fornecidos do user (body) com o que "está no banco" (fakeUser) e retorna o token caso a validacao passe. O obj, 1º argumento de sign, é o payload caso necessite devolver algo.
    const token = sign({}, secret, {
      subject: String(fakeUser.id),
      expiresIn: authConfig.jwt.expiresIn
    })
 
    return response.json({ message: `Hello ${username}`, token: token })
  }
}

export { SessionsController }
```

**3º - guardando o token em uma sessão no backend para identificar o usuário nas requisições**

Uma vez o token gerado, ele deve ser armazenado para checar as autorizações/permissões do usuário. Isso pode ser feito com um middleware de tratamento. Criando na raíz uma pasta de `middlewares` e um arquivo `ensureAuth.ts` para armazenar o token após criado:

```js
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
    
    // Um objeto user contendo o id e a role do usuário é inserido na requisição, que é passada adiante
    request.user = {
        id: String(user_id),
        role: String(role)
    }

    return next()
}
```

**4º - Checando as permissões do usuário pelo token armazenado**

Um outro middleware precisa ser criado para que, durante o processo de requisição, seja verificado se o usuário com token validado tem permissão para fazer o solicitado. Um novo middleware pode ser criado. No arquivo `verifyUserAuth.ts`:

```js
import { Request, Response, NextFunction } from "express";
import { AppError } from "@/utils/AppError";

export function verifyUserAuth(role: string[]) {
    return (request: Request, response: Response, next: NextFunction) => {
        if(!request.user || !role.includes(request.user.role)) {
            throw new AppError("Não autorizado.", 401);
        }

        return next();
    }
}
```

Acima, a `role` vem no objeto `user` que será inserido no `request` pelo middleware anterior (`ensureAuth`).

**5º - Configurando as rotas com os middlewares**

As rotas que usarão os middlewares criados anteriormente precisam ser configuradas - aquelas que precisam que o usuário esteja autenticado e tenha permissões. Enquanto a rota de `sessions` cria o `token`, as rotas de produtos são aquelas que necessitam de autenticação. Portanto, no arquivo `products.routes.ts`:

```js
import { Router } from "express"
import { ProductsController } from "@/controllers/products-controller"
import { ensureAuth } from '../../middlewares/ensureAuth'
import { verifyUserAuth } from "../../middlewares/verifyUserAuth"

const productsRoutes = Router()
const productsController = new ProductsController()

productsRoutes.get("/", productsController.index)
productsRoutes.post("/", ensureAuth, verifyUserAuth(['sale', 'admin']), productsController.create)

export { productsRoutes }
```

Acima, os middlewares foram importados e inseridos na rota de POST de criação de produtos. Ou seja, para criar um novo produto:

* Somente usuários logados (`ensureAuth`) podem acessar essa rota;
* Somente usuários das roles `sale` e `admin` têm autorização para criar novos produtos (`verifyUserAuth`).

De maneira opcional, é possível devolver na resposta da rota dados do usuário no método do controller que cria produtos (`create`), sendo acessável na requisição, pois **foi inserido o objeto `user` no middleware `ensureAuth`**:

```js
  async create(request: Request, response: Response) {
    
    return response.json(
      {
        user_id: request.user?.id,
        role: request.user?.role
      }
    )
  }
```

**6º - Configurando o <font color="salmon">Insomnia</font> para fazer as requisições de teste**

NOTA: O Insomnia pode ser baixado do [GitHub](https://github.com/Kong/insomnia) caso haja indisponibilidade do site. Baixar o arquivo `.exe` (para Windows) da última `release`.

No Insomnia, uma rota de sessions (`http://localhost:3333/sessions`) que cria o token deve ser configurada:

![alt text](../pics/inso-token-sessions.png)

Em seguida, criar a rota de criação de produtos, e inserir um Bearer Token conforme abaixo:

![alt text](../pics/inso-token-products-create.png)

Clicar no ícone que surgir ao definir `Response => Body Attribute` e a caixa de configuração surgirá. Fazer conforme abaixo:

![alt text](../pics/token-tag.png)

Com isso, a rota armazenará o token criado na rota de sessão que recebe o token como resposta. Desse modo, o token só precisa ser gerado uma vez. Ao fazer a requisição, a resposta JSON configurada retorna o ID do usuário e sua role. Veja abaixo que por ser `admin` é retornado algo, justamente porque foi configurado que esta role tem permissão para fazer requisições na rota de criação de produtos:

![alt text](../pics/POST-try-returnToken.png)

---




<br><br>

**Variáveis de ambiente:** Usar o `.env` na raíz do projeto e inserir:

```bash
USER_NAME="Joao Silva"
USER_CODE=sdse34f3
USER_ID=7
AUTH_SECRET="minha-chave-secreta"
```

No `package.json`, inserir a flag que carrega as variáveis:

```json
  "scripts": {
    "dev": "tsx watch --env-file=.env src/server.ts"
  },
```

Ao rodar o server com `npm run dev`, as vars de ambiente serão carregadas e poderão ser usadas com `process.env.{ambvar}`:

```js
class SessionsController {
  async create(request: Request, response: Response) {
    return response.json({ message: `Hello ${process.env.USER_NAME}` })
  }
}
```

**NOTA:** Outra opção é usar o pacote `dotenv`. Após instalar com `npm install dotenv`, as variáveis do `.env` devem ser carregadas no arquivo com `require('dotenv').config()` para serem acessadas com `process.env.variavel`.

Ainda, inserir o `.env` no `.gitignore` é uma boa prática para não compartilhar os valores sensíveis das variáveis. Um arquivo `.env-example` pode ser criado somente com as labels das variáveis, sem qualquer valor sensível para saber o que deve ser configurado:

```bash
USER_NAME=
USER_CODE=
USER_ID=
AUTH_SECRET=
```

