**Gerenciamento de projetos em Node**

No (site do npm)[https://npmjs.com/], há as versões disponíveis dos módulos. Exemplo, `express`:

![alt text](./pics/pic-1.png)

A versão `4.21.2` é a mais utilizada sendo a mais recente (`latest`) e a próxima versão é a `5.0.1`, com a tag `next`. As próximas versões muitas vezes são lançadas pelos desenvolvedores para que a própria comunidade teste e confira bugs. As mais utilizadas teoricamente são as mais estáveis. Mas, deve-se ter em mente questões de dependência com demais módulos a serem usados no projeto.

Quanto a numeração, seu significado:

![alt text](./pics/pic-2.png)

Para instalar um módulo:

```bash
npm i express                   # instala a mais recente (latest)
npm i express@latest            # instala a mais recente (latest)
npm i express@4.19.2            # instala uma versão específica
```

Rodar um **comando de instalação** de módulo **também o atualiza** caso ele já esteja instalado. Ao instalar uma versão, ela ficará na dependência do projeto, dentro do `package.json`:

```json
{
  "name": "7_gerenciando-dependencias-node",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": {},
  "license": "ISC",
  "dependencies": {
    "express": "^4.21.2"
  }
}
```

Repare no chapéu no início da numeração. Significa que o node aceitará qualquer versão mais recente (latest) compatível com a versão inicialmente instalada no projeto (4.21.2).

**Identificando as versões compatíveis com o projeto**

No site (semver)[https://semver.npmjs.com/], é possível pesquisar por um módulo e sua versão as demais compatíveis com ela:

![alt text](./pics/pic-3.png)

Ou ainda, pela major e minor versions:

![alt text](image.png)

**Exibindo pacotes desatualizados: *npm outdated***

Instalando por exemplo o `jsonwebtoken` na versão 9:

```bash
npm i jsonwebtoken@9.0.0
```

Agora, com dois módulos instalados (apenas a título de exemplo), no terminal rodar:

```bash
npm outdated
```

O retorno:

```bash
Package       Current  Wanted  Latest  Location                   Depended by
jsonwebtoken    9.0.0   9.0.2   9.0.2  node_modules/jsonwebtoken  7_Gerenciando-dependencias-node
```

Veja que o `express` não é listado porque a versão instalada já é a mais atual (latest). Mas, o `jsonwebtoken` possui uma versão mais recente compatível (9.0.2).


**Atualizando todos os módulos**

Usar o comando:

```bash
npx npm-check-updates -u
```

O `jsonwebtoken` foiatualizado:

```bash
jsonwebtoken  ^9.0.0  →  ^9.0.2
```

Mas, é importante rodar na sequência o `npm i` para atualizar o `package.lock.json`. Lá que contém o versionamento e dependências que cai no `package.json`.

**NOTA:** Também é possível usar o modo iterativo. Sua vantagem é que instala pelo `npm` ao final. De exemplo, usando as seguintes versões desatualizadas do `express` e `jsonwebtoken` e rodando o modo iterativo:

```bash
npm i express@4.10
npm i jsonwebtoken@9.0.0
npx npm-check-updates --interactive --format group
```

O retorno:

```bash
? Choose which packages to update »
  ↑/↓: Select a package
  Space: Toggle selection
  a: Toggle all
  Enter: Upgrade

Minor   Backwards-compatible features
❯ (*) express         4.10  →    4.21
```

Ele mostra a versão e há comandos no próprio terminal para instalar um ou outro apenas, ou todos. Atualizando todos:

```bash
√ Choose which packages to update »

 express         4.10  →    4.21
 jsonwebtoken  ^9.0.0  →  ^9.0.2

√ Run npm install to install new versions? ... yes
Installing dependencies...

added 43 packages, removed 3 packages, changed 34 packages, and audited 87 packages in 2s
```

**Exemplo prático: rocketlog**

Projeto da API de entregas da pasta 5, dos pacotes que podem ser atualizados:

```bash
PS .\5_API-de-entregas> npm out

Package               Current    Wanted   Latest  Location                          Depended by
@prisma/client         5.19.1    5.22.0    6.0.1  node_modules/@prisma/client       5_API-de-entregas
@types/express        4.17.21   4.17.21    5.0.0  node_modules/@types/express       5_API-de-entregas
@types/jest           29.5.13   29.5.14  29.5.14  node_modules/@types/jest          5_API-de-entregas
@types/jsonwebtoken     9.0.6     9.0.7    9.0.7  node_modules/@types/jsonwebtoken  5_API-de-entregas
@types/node          20.14.12  20.17.10  22.10.2  node_modules/@types/node          5_API-de-entregas
express                4.19.2    4.21.2   4.21.2  node_modules/express              5_API-de-entregas
prisma                 5.19.1    5.22.0    6.0.1  node_modules/prisma               5_API-de-entregas
tsup                    8.3.0     8.3.5    8.3.5  node_modules/tsup                 5_API-de-entregas
tsx                    4.16.2    4.19.2   4.19.2  node_modules/tsx                  5_API-de-entregas
typescript              5.5.4     5.7.2    5.7.2  node_modules/typescript           5_API-de-entregas
zod                    3.23.8    3.24.1   3.24.1  node_modules/zod                  5_API-de-entregas
```

Repare, por exemplo, no `@types/node`. A versão usada no projeto está defasada. Mas, a versão recomendada é a 20.17.10 (`Wanted`) e não a 22.10.2 (`Latest`). Isso ocorre porque as atualizações respeitam as versões `major` instaladas no projeto. É possível instalar as versões mais recentes, porém, desde que se saiba da possibilidade de grandes mudanças no modo como os scripts funções etc são executados. Podendo ocorrer `breaking changes` (aloterações que quebram a aplicação, necessitando de refact).

Rodando agora o comando de atualização iterativa:

```bash
PS .\5_API-de-entregas> npx npm-check-updates --interactive --format group


Upgrading .\5_API-de-entregas\package.json
[====================] 20/20 100%

? Choose which packages to update »
  ↑/↓: Select a package
  Space: Toggle selection
  a: Toggle all
  Enter: Upgrade

Patch   Backwards-compatible bug fixes
❯ (*) @types/jest           ^29.5.13  →  ^29.5.14
  (*) @types/jsonwebtoken     ^9.0.6  →    ^9.0.7
  (*) tsup                    ^8.3.0  →    ^8.3.5

Minor   Backwards-compatible features
  (*) express                ^4.19.2  →   ^4.21.2
  (*) tsx                    ^4.16.2  →   ^4.19.2
  (*) typescript              ^5.5.4  →    ^5.7.2

Major   Potentially breaking API changes
  ( ) @prisma/client         ^5.19.1  →    ^6.0.1
  ( ) @types/express        ^4.17.21  →    ^5.0.0
  ( ) @types/node          ^20.14.12  →  ^22.10.2
  ( ) prisma                 ^5.19.1  →    ^6.0.1
```

A flag `--format group` agrupa por `Major`, `Minor` e `Patch`.

**Atualizando - patch updates**

Por segurança, instalar apenas as de *patch*:

```bash
√ Choose which packages to update »

 @types/jest          ^29.5.13  →  ^29.5.14
 @types/jsonwebtoken    ^9.0.6  →    ^9.0.7
 tsup                   ^8.3.0  →    ^8.3.5

√ Run npm install to install new versions? ... yes
Installing dependencies...

added 1 package, removed 5 packages, changed 7 packages, and audited 517 packages in 9s
```

**Atualizando - minor updates**

Seguindo os mesmos passos para atualizar os `patch updates`:

```bash
PS .\5_API-de-entregas> npx npm-check-updates --interactive --format group
Upgrading .\5_API-de-entregas\package.json
[====================] 20/20 100%

? Choose which packages to update »
  ↑/↓: Select a package
  Space: Toggle selection
  a: Toggle all
  Enter: Upgrade

Minor   Backwards-compatible features
❯ (*) express           ^4.19.2  →   ^4.21.2
  (*) tsx               ^4.16.2  →   ^4.19.2
  (*) typescript         ^5.5.4  →    ^5.7.2
  (*) zod               ^3.23.8  →   ^3.24.1

Major   Potentially breaking API changes
  ( ) @prisma/client    ^5.19.1  →    ^6.0.1
  ( ) @types/express   ^4.17.21  →    ^5.0.0
  ( ) @types/node     ^20.14.12  →  ^22.10.2
  ( ) prisma            ^5.19.1  →    ^6.0.1


√ Choose which packages to update » 

 express     ^4.19.2  →  ^4.21.2
 tsx         ^4.16.2  →  ^4.19.2
 typescript   ^5.5.4  →   ^5.7.2
 zod         ^3.23.8  →  ^3.24.1

√ Run npm install to install new versions? ... yes
Installing dependencies...

added 1 package, changed 15 packages, and audited 518 packages in 4s
```

**Atualizando - major updates (breaking changes)**

Para estas, o ideal é instalar uma por vez e testar cada atualização feita. Pelas atualizações críticas, começar pelo prisma:

```bash
PS .\5_API-de-entregas> npx npm-check-updates --interactive --format group
Upgrading .\5_API-de-entregas\package.json
[====================] 20/20 100%

? Choose which packages to update »
  ↑/↓: Select a package
  Space: Toggle selection
  a: Toggle all
  Enter: Upgrade

Major   Potentially breaking API changes
❯ (*) @prisma/client    ^5.19.1  →    ^6.0.1
  ( ) @types/express   ^4.17.21  →    ^5.0.0
  ( ) @types/node     ^20.14.12  →  ^22.10.2
  ( ) prisma            ^5.19.1  →    ^6.0.1
```

Checando os arquivos e testando a aplicação, nada foi quebrado. Agora, instalando a atualização das tipagens do express:

```bash
PS .\5_API-de-entregas> npx npm-check-updates --interactive --format group
Upgrading .\5_API-de-entregas\package.json
[====================] 20/20 100%

? Choose which packages to update »
  ↑/↓: Select a package
  Space: Toggle selection
  a: Toggle all
  Enter: Upgrade

Major   Potentially breaking API changes
❯ (*) @types/express   ^4.17.21  →    ^5.0.0
  ( ) @types/node     ^20.14.12  →  ^22.10.2
  ( ) prisma            ^5.19.1  →    ^6.0.1


√ Choose which packages to update »

 @types/express  ^4.17.21  →  ^5.0.0

√ Run npm install to install new versions? ... yes
Installing dependencies...

changed 2 packages, and audited 518 packages in 2s
```

Agora, diversos erros apareceram nos arquivos, e todos relacionados às rotas:

![alt text](./pics/pic-5.png)

Checando os problemas nos arquivos de rotas, o que encontramos:

![alt text](./pics/pic-6.png)

Pesquisando o erro na web e sobre o módulo `@types/express@^5.0.0` instalado na atualização, encontramos:

![alt text](./pics/pic-7.png)

Acima, a comunidade relatou se tratar de um bug na tipagem. Neste caso, o recomendável é retornar à versão anterior, `npm i @types/express@4.17.21`.

Dos remanescentes, `@types/node` e `prisma`, ao instalá-los nenhum gerou qualquer breaking change. E assim, o projeto está atualizado!