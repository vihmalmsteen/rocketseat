# Rocketseat — projetos de estudo

Exercícios, desafios e projetos desenvolvidos durante as trilhas da [Rocketseat](https://www.rocketseat.com.br/): HTML/CSS, JavaScript, TypeScript, Node.js, React, bancos de dados, Docker, testes e deploy.

Cada módulo tem suas anotações de aula em um `README.md` próprio, ao lado do código.

## Estrutura

| Pasta | Conteúdo |
| --- | --- |
| [`Discovery/`](Discovery) | Trilha Discovery: do HTML/CSS ao React, passando por JavaScript, back-end com Node.js e o desafio final |
| [`FULLSTACK/`](FULLSTACK) | Formação Full Stack: layout e animações com CSS, JavaScript, TypeScript, APIs REST em Node, Docker, ORM, autenticação, testes e deploy |
| [`NODE.js/`](NODE.js) | Experimentos soltos com servidores, streams e banco de dados em Node |
| [`personal/`](personal) | Estudos próprios fora dos cursos (classes, IMDb, rascunhos em `scratch/`) |

Os arquivos de configuração da raiz (`package.json`, `webpack.config.cjs`, `babel.config.cjs`, `jest.config.mjs`, `tsconfig.json`) servem de *playground* compartilhado pelos exercícios de JavaScript do módulo `FULLSTACK/5_JavaScript/3_Antes-do-FW`. Os projetos maiores têm o próprio `package.json`.

## Discovery

| Módulo | Projetos |
| --- | --- |
| [2 · Introdução ao HTML e CSS](Discovery/2_Introducao-ao-HTML-e-CSS) | Introdução ao HTML/CSS, novos conceitos |
| [3 · Avançando no HTML e CSS](Discovery/3_Avancando-no-HTML-e-CSS) | Formulários e validações, responsividade, CSS Grid, blog de gatos |
| [4 · Introdução ao JS](Discovery/4_Introducao-ao-JS) | Conceitos, lógica e algoritmos |
| [5 · Intensivão](Discovery/5_Intensivao) | Explore sem limites, desafio de iniciação ao JavaScript |
| [6 · Avançando no JavaScript](Discovery/6_Avancando-no-JavaScript) | Import/export, jogo da adivinhação, biscoito da sorte, IMC, Focus Timer (v1 e v2) |
| [7 · JS antes do framework](Discovery/7_JS-antes-do-framework) | SPA, Promises (GitHub Favorites) |
| [8 · Backend](Discovery/8_Backend) | API em Node.js e desafio de back-end de filmes |
| [9 · Frontend](Discovery/9_Frontend) | React: RocketNotes e Desafio RocketMovies |
| [10 · Autenticação e autorização](Discovery/10_autenticacao-autorizacao) | Explorer Stock (API + web) |
| [11 · Responsividade e styled-components](Discovery/11_responsividade-styledComponents) | Explorer e-Tasks |
| [12 · Desafio final](Discovery/12_Desafio-final) | Food Explorer (back-end + front-end) |

## FULLSTACK

| Módulo | Projetos |
| --- | --- |
| [4 · Avançando no HTML e CSS](FULLSTACK/4_Avancando-no-HTML-e-CSS) | travelGram, portal de notícias, [portfólio dev](FULLSTACK/4_Avancando-no-HTML-e-CSS/1_Layout_com_CSS/3_desafio-portfolio-dev), formulários, Zingen, landing pages animadas |
| [5 · JavaScript](FULLSTACK/5_JavaScript) | Objetos, arrays, datas, classes, Refund, sorteador, Hair Day, PetShop, módulos, bundlers, compilers |
| [6 · TypeScript](FULLSTACK/6_TypeScript) | Fundamentos de TypeScript |
| [7 · Node](FULLSTACK/7_Node) | Iniciando com Node, fundamentos de API, API de tickets |
| [8 · API REST em Node](FULLSTACK/8_API-REST-em-node) | API REST, bancos de dados, Query Builder (API simples e Restaurant API) |
| [9 · Node com containers](FULLSTACK/9_Node-com-containers) | Docker, ORM (Prisma), autenticação, testes automatizados, RocketLog (API de entregas), deploy, RocketTasks |

Há também exercícios avulsos de HTML/CSS/JS em `FULLSTACK/` (conversor de moeda, lista de compras, local turístico).

## Deploys

Alguns projetos foram publicados em planos gratuitos, que podem estar fora do ar ou demorar para responder:

| Projeto | Onde |
| --- | --- |
| [Portfólio dev](FULLSTACK/4_Avancando-no-HTML-e-CSS/1_Layout_com_CSS/3_desafio-portfolio-dev) | [Vercel](https://rs-lime.vercel.app/) |
| Food Explorer (front-end) | [Netlify](https://food-explorer-frontend-80e47f.netlify.app/) |
| Food Explorer (API) | [Render](https://food-explorer-backend-oxwh.onrender.com) |
| RocketMovies (API) | [Render](https://rocketmovies-b.onrender.com) |
| RocketLog (API) | [Render](https://rocketlog-api-rc7m.onrender.com) |
| RocketTasks (API) | [Render](https://rockettasks.onrender.com) |

## Como rodar

**Projetos com `package.json` próprio** (a maioria dos módulos de Node e React):

```bash
cd <pasta-do-projeto>
npm install
cp .env.example .env     # quando existir; preencha os valores
npm run migrate          # quando existir; cria o banco local
npm run dev              # ou npm start, conforme o package.json
```

**Exercícios do playground da raiz:**

```bash
npm install
npm run                  # lista os scripts disponíveis (server-hairday, build-petShop, ticketsAPI, ...)
```

## Notas

- **Variáveis de ambiente:** arquivos `.env` não são versionados. Use os `.env.example` (ou `.env-example`) como modelo.
- **Bancos SQLite:** arquivos `*.db` não são versionados. Cada projeto cria o seu ao rodar as migrations.
- **Material de terceiros:** pastas `resolucao-*` e partes do Food Explorer partem de material fornecido pelos cursos da Rocketseat. Os direitos pertencem aos respectivos autores.

## Licença

[MIT](LICENSE)
