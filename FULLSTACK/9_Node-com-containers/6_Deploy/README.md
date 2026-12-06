**Deploy**

![alt text](./pics/deploy.png)

Deploy é o passo final para colocar o projeto em produção, permitindo que os usuários reais interajam com sua aplicação.

Para este módulo, usar a própria aplicação *rocketlog* do módulo anterior dentro da pasta `5_API-de-entregas`.

Por lá, instalar o módulo para converter TS para JS:

```bash
npm i tsup@8.3.0 -D
```

O módulo tsup não lida bem com arquivos yml. Neste sentido, precisa-se ignorar este arquivo uma vez que não é prática comum inserir na build o arquivo do docker-compose. Assim, criar na raíz do projeto o arquivo `tsup.config.ts` e inserir os comandos:

```ts
import { defineConfig } from 'tsup';

export default defineConfig({
  // Inclui todos os arquivos .ts e .json na pasta src
  entry: [
    'src/**/*.ts',
    'src/**/*.json',
    ],
  format: ['esm', 'cjs'],                           // Escolha o formato desejado (ESM e/ou CommonJS)
  outDir: 'dist',                                   // Diretório de saída
  clean: true,                                      // Limpa a pasta de saída antes de gerar novos arquivos
  
  // Ignora arquivos que não são .ts
  noExternal: ['*'],                                // Para incluir todas as dependências, se necessário
});
```

No `package.json` do projeto, inserir o comando de *build* nos scripts:

```json
  "scripts": {
    "dev": "tsx watch --env-file .env src/server.ts",
    "test:dev": "set NODE_OPTIONS=--experimental-vm-modules && npx jest --watchAll --runInBand",
    "build": "tsup --out-dir build"
  },
```

Acima, o projeto do *rocketlog* do módulo anterior será buildado na pasta do projeto com o nome de "build", excluindo o arquivo `docker-compose.yml` da build. E para executar a build, no terminal:

```bash
npm run build
```

Para executar a build, como estará em JavaScrit, pode-se executar com `node`. Mas, a flag direcionando a leitura das variáveis de ambiente dentro de `.end` deve ser flegada. Logo, com o terminal setado para a pasta do projeto `5_API-de-entregas`:

```bash
node --env-file=.env build/server.js
```

De forma análoga, basta inserir o comando acima no `package.json`:

```json
  "scripts": {
    "dev": "tsx watch --env-file .env src/server.ts",
    "test:dev": "set NODE_OPTIONS=--experimental-vm-modules && npx jest --watchAll --runInBand",
    "build": "tsup --out-dir build",
    "start": "node --env-file=.env build/server.js"
  },
```

E no terminal:

```bash
npm run start
```

Para o deploy final, setar no package.json o motor do node como recomendação:

```json
  "engine": {
    "node": ">=18"
  },
```

Inserir a pasta de `build` no `.gitignore`. Ela não é necessária. Basta o projeto estar no GitHub e ele será buildado em plataforma de terceiros. O processo local de buildar, é para fins de testes.

**NOTA:** No deploy da aplicação na web, as variáveis de ambiente são estabelecidas por lá. Sendo assim, no package.json deve ser removida a flag `--env-file` que lê as variáveis de ambiente (uma vez que elas não sobem para o GitHub por estarem no `gitignore`):

```json
  "scripts": {
    "dev": "tsx watch --env-file .env src/server.ts",
    "test:dev": "set NODE_OPTIONS=--experimental-vm-modules && npx jest --watchAll --runInBand",
    "build": "tsup --out-dir build",
    "start": "node build/server.js"
  },
```

---

**Deploy no RENDER**

Colocá-lo em um projeto separado no GitHub. Em seguida, no (RENDER)[https://render.com/] é possível hospedar tanto o banco de dados como o projeto de forma gratuita. 

**Criando um banco de dados postgres**

Ao fazer login, escolher um novo banco de dados `postgreSQL`:

![alt text](./pics/render-1.png)

Do necessário:

* **Name:** Nome da instância do postgres (`rocketlog-postgresql`, por exemplo);
* **Database:** Opcional. Nome do banco de dados do postgres (no caso, `rocketlog`);
* **Instance Type:** Tipo de plano. Selecionar o `Free`.

Ao terminar o deploy, algumas informações importantes estarão disponíveis:

![alt text](./pics/render-2.png)

* **Username:** Usuário para se conectar remotamente ao DB;
* **Password:** Senha para se conectar remotamente ao DB;
* **Internal Database URL:** Endpoint para a aplicação/projeto se conectar ao bando. A URL interna é para quando o projeto está também hospedado no Render;
* **External Database URL:** Endpoint para a aplicação/projeto se conectar ao bando. A URL externa é para quando o projeto não está está hospedado no Render.

**Deploy da aplicação backend**

No próprio Render, selecionar NEW > Web Service:

![alt text](./pics/render-4.png)

Adicionar o nome do web service (`rocketlog-api`):

![alt text](./pics/render-5.png)

Adicionar o seguinte `build command`:

```bash
npm install && npm run build && npx prisma migrate deploy
```

![alt text](./pics/render-6.png)

Adicionar o `start command`:

```bash
npm start
```

![alt text](./pics/render-7.png)

Selecionar uma instância gratuita (`Instance Type`: Free $0/month). E, por fim, setar as variáves de ambiente:

![alt text](./pics/render-8.png)

São as mesmas do arquivo `.env`:

* **DATABASE_URL:** O endpoint. No caso, o endpoint interno do DB gerado durante a criação do DB no Render (`postgresql://rocketlog_uo7r_user:rbH0qEc6lt6TZQhFoXUOQ2ksrJOOcmdp@dpg-ctf0vu9u0jms739i64u0-a/rocketlog_uo7r`).
* **JWT_SECRET:** O Render tem a opção de gerar uma. Mas, pode-se gerar um hash na internet com base em uma string de segredo.
* **PORT:** Há uma default no projeto. Mas, pode-se setar 3333.

Em seguida, clicar em `Deploy Web Service`. Ao terminar o deploy, testar a conexão ao DB com o **endpoint externo** no DBeaver:

* **Host:** `dpg-ctf0vu9u0jms739i64u0-a.oregon-postgres.render.com`
* **Banco de dados:** `rocketlog_uo7r`
* **Nome de usuário:** `rocketlog_uo7r_user`
* **Password:** `rbH0qEc6lt6TZQhFoXUOQ2ksrJOOcmdp`

**NOTA:** O endpoint externo é `postgresql://rocketlog_uo7r_user:rbH0qEc6lt6TZQhFoXUOQ2ksrJOOcmdp@dpg-ctf0vu9u0jms739i64u0-a.oregon-postgres.render.com/rocketlog_uo7r`, e precisa ser trabalhado para inserir no `host`, pegando do endpoint da seguinte maneira:

`postgres://USUÁRIO:PASSWORD@ENDPOINT/DATABASE`

![alt text](./pics/render-9.png)

E as tabelas serão acessíveis remotamente:

![alt text](./pics/render-10.png)

**Testando requisições no Insomnia**

Com as rotas no Insomnia criadas (as mesmas do arquivo `Insomnia_routes.json`, basta importar para o Insomnia), criar um ambiente de `production` e inserir o endpoint da aplicação, disponível no projeto no Render:

![alt text](./pics/render-11.png)

`https://rocketlog-api-rc7m.onrender.com`

E inserir na `BASE_URL` no ambiente de produção:

![alt text](./pics/render-12.png)

Testar a criação de um usuário pela rota de `Users > create`:

![alt text](./pics/render-13.png)

E pelo DBeaver, consultar a criação do usuário:

![alt text](./pics/render-14.png)

