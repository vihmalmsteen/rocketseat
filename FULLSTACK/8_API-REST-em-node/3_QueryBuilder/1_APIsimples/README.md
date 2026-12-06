**QueryBuilder**

Permite criar instruções SQL independente do DB a partir de métodos. Ou seja, o código
é escrito em JS e o QueryBuilder interpreta e envia a execução como comando SQL para o DB respectivo, 
uma vez que cada DB (SQLite, MySQL, etc) tem suas nuances e o QueryBuilder trata isso, tornando a escrita
única/uniforme.

![alt text](image.png)

O QueryBuilder a ser explorado é o [Knex](https://knexjs.org/). Minimamente, deve-se ter instalado:

1. **npm i knex@3.1.0:** O QueryBuilder em si;
2. **sqlite3@5.1.7:** O pacote de conexão (driver) com o SQLite.

**O projeto de estudo**

1. Navegar até a pasta APIsimples (`cd path/to/file/APIsimples`);
2. Instalar os pacotes (`npm install`);
3. Testar (`npm run dev`);
4. Se OK, no terminal -> `Server is running on port 3333`.

Usar ou o `Postman`, `Insomnia` ou o `Thunder Client` no VSC.

<br>

**Migrations**

Mecanismo que gerencia as mudanças no banco de dados (criação, alteração ou remoção). Também, promove versionamento
no banco de dados uma vez que cada migration tem os comandos do que foi feito ao longo do tempo.

A configuração do Knex e suas migrations ficam no arquivo `knexfile` que deve ser criado manualmente na raíz do projeto:

```js
export default {
    client: "sqlite3", // driver de conexão
    connection: {
        filename: "./src/database/database.db",    // caminho do banco
    },
    migrations: {
        directory: "./src/database/migrations",    // aonde ficarão as migrations
        extensions: "ts"                           // extensão das migrations (por default são .js)
    },
    useNullAsDefault: true,   // recomendação por questões de compatibilidade de null, undefined, etc.
};
```

**Criando as migrations**

Elas são executadas no próprio CLI do Knex, dentro do terminal. Setado na pasta do projeto, executar o comando abaixo
substituindo `nomeMigration` pelo nome desejado cria a migration de mesmo nome dado no caminho designado no arquivo de 
configuração:

```bash
npx knex migrate:make nomeMigration
```

*Exemplo:*

1. Setado na pasta `cd FULLSTACK/8_API-REST-em-node/3_QueryBuilder/1_APIsimples`
2. Executando `npx knex migrate:make create_course`
3. O Arquivo da migration é criado:

![alt text](image-1.png)

O conteúdo do arquivo conterá:

```js
import type { Knex } from "knex";

// envia comandos SQL para o DB (create)
export async function up(knex: Knex): Promise<void> {
}

// desfaz o que foi feito no up (delete)
export async function down(knex: Knex): Promise<void> {
}
```

A função up é responsável por enviar comandos de criação ao DB. Enquanto a função down 
envia comandos de deleção. Uma tabela pode ser criada e deletada da seguinte maneira dentro
do arquivo de migration:

```js
import type { Knex } from "knex";

// envia comandos SQL para o DB (create)
export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable('courses', (table) => {
        table.increments('id').primary();
        table.text('name').notNullable();
        table.string('description').notNullable();
        table.timestamp('created_at').defaultTo(knex.fn.now());
    })
}''


// desfaz o que foi feito no up (delete)
export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTable('courses');
}
```

Para executar os arquivos de migration, usar:

```bash
npx knex migrate:latest
```

Com isso, caso o database ainda não exista, ele será criado. E os comandos do arquivo serão executados no
DB, criando e deletando a tabela `courses`:

![alt text](image-2.png)

Caso a tabela 'courses' exista (não tenha sido deletada no down), para fazer um update 
inserindo uma coluna de 'updated-at', por exemplo, pode-se fazer por outra migration:

```bash
npx knex migrate:make course-update
```

E inserindo o código:

```js
import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
    const columnExists = await knex.schema.hasColumn('courses', 'updated_at');    // true ou false
    if (!columnExists) {
        await knex.schema.alterTable('courses', (table) => {
            table.timestamp('updated_at').defaultTo(knex.fn.now());
        })
    }
}

export async function down(knex: Knex): Promise<void> {
}
```

E no terminal:

```bash
npx knex migrate:latest
```

E na tabela `courses` estará a nova coluna:

![alt text](image-3.png)

**Revertendo migrations**

Para reverter uma migration subida no DB com `npx knex migrate:latest`, há algumas opções:

1. **Reverter todas as migrations feitas (zera o DB):** `npx knex migrate:rollback --all`;
2. **Reverter a última migration feita para o ponto anterior:** `npx knex migrate:rollback`;
3. **Reverter uma migration específica:** `npx knex migrate:down 20241114011046_course-update.ts`;
4. **Listar as migrations para selecionar o ponto:** `npx knex migrate:list`.

**Inserindo dados**

A primeira coisa, é criar uma constante para estabelecer conexão com o DB:

1. Criar um arquivo (dentro de `database`, por exemplo) chamado `knex.ts`;
2. Inserir o script:

```js
import { knex as knexConfig } from 'knex';
import config from '../../knexfile';

export const knex = knexConfig(config)    // constante para abrir conn com db
```

**Com métodos knex:** Supondo uma determinada rota para um método POST, 
poderiamos importar a constante para fazer o insert com o QueryBuilder Knex:

```js
import { knex } from './database/knex'

app.post('/courses', async (request: Request, response: Response) => {
  const { name, description } = request.body
  await knex('courses').insert({ name, description })
  response.status(201).json({ name, description })
})
```

**Com SQL bruto (método raw):** Também é possível usar o método raw para passar uma
string do comando SQL. Abaixo, o 1º argumento é a query como string e o 2º é um array
com os elementos em ordem de alocação das interrogações na query:

```js
import { knex } from './database/knex'

app.post('/courses', async (request: Request, response: Response) => {
  const { name, description } = request.body
  await knex.raw('INSERT INTO courses (name, description) VALUES (?, ?)', [name, description])
  response.status(201).json({ name, description })
})
```

Fazendo requisições com determinados conteúdos no body:

```json
// POST 1
{
  "name": "javascript",
  "description": "From zero to hero"
}

// POST 2
{
  "name": "HTML",
  "description": "frontend master"
}
```

Temos:

```sql
select * from courses;
```

![alt text](image-4.png)

**Demais rotas: SELECT, UPDATE e DELETE**

Com o arquivo de conexão criado, demais rotas podem ser estabelecidas para requisições GET, PUT ou DELETE.
Tanto com o método raw ou com o método respectivo da requisição, bastando configurar dentro de uma rota.

```js
// GET (select)
app.get('/courses', async (request: Request, response: Response) => {
  const courses = await knex('courses').select('*')
  response.json(courses)
})

// PUT (update)
app.put('/courses/:id', async (request: Request, response: Response) => {
  const { id } = request.params
  const { name, description } = request.body
  await knex('courses').where({ id }).update({ name, description })
  response.json({ name, description })
})

// DELETE
app.delete('/courses/:id', async (request: Request, response: Response) => {
  const { id } = request.params
  await knex('courses').where({ id }).delete()
  response.end(`Registro ${id} removido.`)
})
```

O registro alterado (id=1):
![alt text](image-6.png)


O registro removido (id=2):

![alt text](image-5.png)


**Seeds**

Modo de inserção de dados inicial. Quando se deseja instanciar o DB já com dados pré-inseridos.
Como tabelas de referência de produtos cadastrados para venda, etc.
O uso é similar às migrations, devendo ser configuradas dentro do arquivo `knexfile` também:

```js
export default {
    client: "sqlite3", // driver de conexão
    connection: {
        filename: "./src/database/database.db",    // caminho do banco
    },
    migrations: {
        directory: "./src/database/migrations",    // aonde ficarão as migrations
        extensions: "ts"                           // extensão das migrations (por default são .js)
    },
    seeds: {
        directory: "./src/database/seeds",         // aonde ficarão as seeds
        extensions: "ts"                           // extensão das seeds (por default são .js)
    },
    useNullAsDefault: true,                        // recomendação por questões de compatibilidade de null, undefined, etc.
};
```

Em seguida, o comando para criar um arquivo de `seed.ts`:

```bash
npx knex seed:make file-name.ts
```

O arquivo criado conterá:

```js
import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("table_name").del(); // remover se necessário

    // Inserts seed entries
    await knex("table_name").insert([
        { id: 1, colName: "rowValue1" },
        { id: 2, colName: "rowValue2" },
        { id: 3, colName: "rowValue3" }
    ]);
};
```

Configurando para inserir os dados iniciais:

```js
import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    await knex("courses").insert([
        {name: 'TypeScript', description: 'JS with types'},
        {name: 'JavaScript', description: 'web language'},
        {name: 'HTML', description: 'web skeleton'},
        {name: 'CSS', description: 'web style'},
        {name: 'Java', description: 'backend'},
        {name: 'Python', description: 'data analysis'},    
        {name: 'SQL', description: 'database'},
    ]);
};
```

Para executar as seeds, usar o comando:

```bash
npx knex seed:run
```

Ao checar os dados da tabela com `SELECT`:

![alt text](image-7.png)


**Relacionamentos entre tabelas**

Criando outra `migration` para outra tabela no DB:

```bash
npx knex migrate:make modules
```

No Knex, a sintaxe de relacionamento se dá conforme o exemplo abaixo. Supondo na `migration` criada, a tabela 
tabela `modules` que contém a coluna `course_id` faz referência com `id` da tabela `courses`:

```js
import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable('modules', (table) => {
        table.increments('id').primary();
        table.text('name').notNullable();
        table.string('description').notNullable();
        table.timestamp('created_at').defaultTo(knex.fn.now());
        table.integer('course_id').references('id').inTable('courses').onDelete('CASCADE');   // relacionamento
    })
}

export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTable('modules');
}
```

Criando rotas para a nova tabela:

```js
// rotas da tabela modules
app.post('/modules', async (request: Request, response: Response) => {
  const data = request.body
  
  data.forEach(async (element) => {
    const { name, description, course_id } = element
    await knex('modules').insert({ name, description, course_id })
  });
  response.status(201).end('Dados inseridos com sucesso.')
})

app.get('/modules', async (request: Request, response: Response) => {
  const modules = await knex('modules').select('*')
  response.json(modules)
})
```

Fazendo um post na tabela:

```json
[
  {
    "name":"Postgres",
    "description":"Banco de dados",
    "course_id":9
  },
  {
    "name":"MySQL",
    "description":"Banco de dados",
    "course_id":9
  },
  {
    "name":"SQLite",
    "description":"Banco de dados",
    "course_id":9
  }
]
```

Fazendo uma consulta com JOIN:

```sql
select 
  c.name as curso
, m.name as modulo
from courses c
inner join modules m on m.course_id = c.id
```

![alt text](image-8.png)

Mas, ainda é possível fazer um select com join com os recursos do próprio Knex:

```js
app.get('/modules/:id', async (request: Request, response: Response) => {
  const { id } = request.params
  const modules = await knex('modules')
  .select('modules.name as modulo', 'courses.name as curso')
  .join('courses', 'courses.id', 'modules.course_id')
  .where({ 'modules.course_id': id })
  response.json(modules)
})
```

![alt text](image-9.png)
