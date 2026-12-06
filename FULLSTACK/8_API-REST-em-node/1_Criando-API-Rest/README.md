<h1>API</h1>

[O PROJETO](https://github.com/vihmalmsteen/apiRest)

**Tecs:** node, typescript, express.

<br>

**1. TYPESCRIPT**

```bash
npm install typescript tsx @types/node --save-dev
```

1. **typescript:** A "linguagem" de JS tipada em sí;
2. **tsx:** O interpretador, para executar com `npm run` arquivos de extensão'.ts' no terminal.

No `package.json`, após `npm init -y`, o tipo deve ser commonJS para executar TS. 

```bash
type: commonJS
```

Colocar um script para executar o servidor para executar com, por exemplo, `npm run server-ts`: 

```json
"scripts": {
    "server-ts": "node --watch ./FULLSTACK/8_API-REST-em-node/server.ts"
}
```

Para compilar o arquivo TS na mesma pasta do projeto:

```bash
npx tsc ./FULLSTACK/8_API-REST-em-node/server.ts
```

Esse arquivo é executável com `type: module` e é o typescript compilado em javascript para produção.

<br>

**2. EXPRESS**

![alt text](image.png)

```bash
npm install express
npm install @types/express --save-dev
```

O 1º pacote é o express mesmo, para uso em produção. O 2º é de tipagens para uso no typescript. Este pode ser instalado em dev.


Em resumo: 

```bash
npm install typescript --save-dev      # TS    
npm install tsx --save-dev             # pra rodar TS com npm ("server": "tsx --watch server.js")
npm install @types/node --save-dev     # tipagem TS pra node
npm install express                    # API framework
npm install @types/express --save-dev  # tipagens do express pro TS
tsc path/to/file.ts                    # compila o arquivo TS em JS
```

<br>

**3. SCHEMA VALIDATION**

No que tange o tratamento de exceções no express, usar schema validations é mais prático que 
validações condicionais com IF:

![alt text](image-1.png)

A biblioteca para fazer validação com schema é a [Zod](https://zod.dev/):

```bash
npm install zod
```