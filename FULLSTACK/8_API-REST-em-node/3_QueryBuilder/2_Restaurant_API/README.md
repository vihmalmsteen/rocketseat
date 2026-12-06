**Dependências**

    .express: server
    .knex: query builder
    .sqlite3: database conn
    .tsx: TS interpreter
    .typescript: TS
    .@types/express: tipagens TS
    .@types/node: tipagens TS
    .zod: validador de esquema, lançando erros


**knex QueryBuilder - console commands**
1. create migration: `npx knex migration:make migration-name`
2. run migrations: `npx knex migration:latest`
3. create seed: `npx knex seed:make seed-name`
4. run seeds: `npx knex seed:run`

**Relational Diagram**

![alt text](pics/rdiagram.png)

**Logic**

![alt text](pics/logic.png)

1. O cliente chega no restaurante;
2. Escolhe uma mesa, que ficará ocupada e uma nova sessão iniciará;
3. O cliente fará um pedido que pode conter vários produtos em quantidades diferentes;
4. Ao pagar a conta, a mesa terá sua sessão atual fechada, podendo ser selecionada por outro cliente para um novo pedido.