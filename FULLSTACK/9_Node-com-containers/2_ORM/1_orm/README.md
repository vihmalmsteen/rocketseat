**Express Async Errors**

Em uma estrutura de tratamento de exceções, as rotas precisam ser tratadas com blocos `try-catch`. Um middleware de tratamento de erros genêrico no final do arquivo principal seria:

```js
app.use((error: any, request: Request, response: Response, _: NextFunction) => {
  response.status(500).json({ message: error.message })
})
```

Uma rota de usuários poderia ter o seguinte controller, por exemplo:

```js
import { Request, Response, NextFunction } from "express"

class UserController {
async create(request: Request, response: Response, next: NextFunction) {
    try {
        return response.status(201).json()
    } catch (error) {
        next(error)
    }
  }
}

export { UserController }
```

Mas, pode-se usar pacotes que facilitam o tratamento de exceções, eliminando a necessidade de uso de blocos try-catch e passar adiante o erro para o middleware (nextFunction). Como o pacote `express-async-errors`:

```bash
npm install express-async-errors
```

Basta importar o pacote no arquivo principal:

```js
import express, { Request, Response, NextFunction } from "express"
import "express-async-errors"
```

Agora, é possível 


**Prisma ORM**

Um dos ORM mais utilizados, o [Prisma](https://www.prisma.io/) também possui uma extensão. 

1. Instalar a [extensão do prisma](https://vscode.dev/github/vihmalmsteen/RS/blob/main)

2. Instalar o pacote:

```bash
npm install prisma
```

3. Iniciar as configurações do prisma:

```bash
npx prisma init --datasource-provider postgresql
```

Um arquivo `schema.prisma` e um `.env` serão criados. O env conterá uma var de ambiente sendo a url de conexão com o banco de dados. Esta var estará sendo chamada pelo `schema.prisma`, este o arquivo de configuração do prisma. A url deve ser configurada conforme as credenciais do banco:

```bash
DATABASE_URL="postgresql://johndoe:randompassword@localhost:5432/mydb?schema=public"        # default
DATABASE_URL="postgresql://docker:docker@localhost:5432/api?schema=public"                  # configurada
```

* **"johndoe:randompassword":** Nome e senha de usuário do banco de dados (usando docker-compose, estará nas var de ambiente do arquivo yml);
* **"mydb":** Nome do database (também presente no yml do docker-compose). Caso não exista, o prisma o criará.

**Criando tabelas no prisma**

Feito dentro do `schema.prisma`, defininindo como um `model`. Uma tabela de usuários:

```js
// Em Prisma, um modelo representa uma tabela no banco de dados
model User {
  id String @id @default(uuid())
  name String
  email String @unique

  @@map("users")
}
```

Das anotações acima:

* **@id:** Especifica que o campo id é a chave primária do modelo.
* **@default(uuid()):** Define um valor padrão (default) do tipo UUID (Identificador Único Universal, diferente do auto increment).
* **@unique:** Indica que os valores deste campo devem ser únicos no banco de dados, ou seja, nenhum dos usuários podem ter o mesmo e-mail.
* **@@map("users"):** Indica que, apesar do modelo ser chamado User em código, ele deve ser mapeado para a tabela users no banco de dados.

Para **executar o Prisma** e subir a tabela no banco, se dá como **migrations** (o DB deve estar de pé, seja em container, instalado na máquina, etc.):

```bash
npx prisma migrate dev         # "dev" é uma convenção que indica que você está no ambiente de desenvolvimento
```

Um nome para a *migration* será perguntado no terminal (ex.: **create table users**). Ao final, uma pasta **migrations** será criada na mesma raíz do arquivo de configuração **schema.prisma** que contém os modelos do database:

![alt text](../pics/prisma-first-migration.png)

E dentro da migration, os comandos SQL que foram usados para criar a tabela:

```sql
-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");
```

Uma **outra vantagem** do Prisma é o **Prisma Studio**, interface como um RDBS no navegador para o ambiente do Prisma. Para abrí-lo, basta usar o comando no terminal:

```bash
npx prisma studio
```

E estará disponível localmente em alguma porta padrão, como 5555 (*http://localhost:5555/*):

![alt text](../pics/prisma-studio.png)

**Inserindo registro**

Agora, um arquivo `prisma.ts` deve ser criado na raíz simplesmente para separar a constante de conexão do Prisma. Seu conteúdo:

```js
import { PrismaClient } from "@prisma/client"       // interface para interagir com o banco

// Nova instância do PrismaClient. Exportando-a, torna a instância acessível em outros arquivos (log é opcional).
export const prisma = new PrismaClient({
    log: ['query', 'info', 'warn', 'error'],
})
```

Agora, a constante do *client* pode ser importada para os Controllers da aplicação:

```js
import { Request, Response } from "express"
import { prisma } from '../../prisma'

class UsersController {

  async create(request: Request, response: Response) {
    const { name, email } = request.body                      // pegando os dados do body
    await prisma.user.create({ data: { name, email } })       // usando os métodos do prisma para fazer o INSERT
    return response.status(201).json()
  }
}
```

Fazendo uma requisição em `localhost:3333` com os dados:

```json
{
  "name":"vitor",
  "email":"vitor@email.com"
}
```

Os dados sáo inseridos e visíveis no Prisma Studio:

![alt text](../pics/first-insert.png)

**Fazendo mais uma tabela: questions**

No arquivo `schema.prisma`, inserir o script de criação do modelo da tabela:

```js
model Question {
  id        String   @id @default(uuid())
  title     String
  content   String
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")
  userId    String   @map("user_id")

  @@map("questions")
}
```

Das notações acima:

* **`@map()`:** Com um arroba, o map é referenciado à coluna. Nestes casos, 'createdAt' será o obj e 'created_at' será a coluna no banco. O Prisma não aceita um modelo diferente de camelCase para designar os objetos. O que obriga o use de createdAt e updatedAt.
* **`@updatedAt`:** O Prisma tem esta notação específica para lidar com updates no registro, inserindo o momento que ocorre.

O próximo passo, é subir a migration. Vamos chamá-la de `create table questions`:

```bash
npx prisma migrate dev            # nome da migration -> create table questions
```

Com alterações no schema, o cliente do Prisma muitas vezes deve ser reiniciado para que as novas migrations sejam acessíveis. Deve-se para o servidor e executar no terminal:

```bash
npx prisma generate
```

Agora, certamente o novo modelo será reconhecido pelo client e as rotas em `questions` poderão ser configuradas. Exemplo:

```js
import { Request, Response } from "express"
import { prisma } from "../../prisma" // obj do client de conn com o DB via Prisma.

class QuestionsController {
  
  async create(request: Request, response: Response) {
    const { title, content, user_id } = request.body
    await prisma.question.create({ data: { title, content, userId: user_id } })
    return response.status(201).json({resultado:"Cadastrado com sucesso."})
  }
}
```


**Relacionamentos**

Supondo no modelo que um usuário pode fazer muitas perguntas, a relação entre `users` e `questions` é de 1:N. Os modelos precisam ser reconfigurados e a relação é definida da seguinte maneira:

```js
model User {
  id    String @id @default(uuid())
  name  String
  email String @unique

  questions Question[]         // relacao 1 (questions para user)

  @@map("users")
}

model Question {
  id        String   @id @default(uuid())
  title     String
  content   String
  createdAt DateTime @default(now()) @map("created_at")
  updatedAt DateTime @updatedAt @map("updated_at")
  userId    String   @map("user_id")

  user User @relation(fields: [userId], references: [id])      // relacao 2 (user para questions)

  @@map("questions")
}
```

* **Relação 1:** Define que um usuário pode estar associado a várias questões (questions). A relação é um para muitos (um User pode ter muitas Question, devido ao array).
* **Relação 2:** Define uma relação com a tabela User. Ela informa que a coluna userId na tabela Question faz referência à coluna id na tabela User, estabelecendo a relação de que uma Question pertence a um único User.


**Inserindo dados via seed**

O arquivo `seed.ts` deve ser criado dentro da pasta `prisma`, mesmo diretório do arquivo `schema.prisma`. Dentro dele deverá conter uma função assíncrona de inserção dos dados necessários:

```js
import { prisma } from "../prisma"

async function seed() {
    await prisma.user.createMany({
        data: [
            {name: 'ana',email: 'ana@email.com'},
            {name: 'beto',email: 'beto@email.com'},
            {name: 'claudio',email: 'claudio@email.com'}
        ]
    })
}

seed().then(() => {
    console.log('Seed executado com sucesso.')
    prisma.$disconnect()
})
```

Agora, no package.json, deve ser inserido o comando:

```json
  "prisma": {
    "seed": "tsx prisma/seed.ts"
  },
```

Agora, no terminal:

```bash
npx prisma db seed
```

O comando acima executa o comando seed, que busca no arquivo a função assíncrona e a executa, inserindo os dados no banco.