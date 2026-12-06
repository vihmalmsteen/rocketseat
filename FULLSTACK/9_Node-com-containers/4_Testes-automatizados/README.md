**Tipos de testes**

* **Teste de unidade:** Testa unidades individuais do código. Ex.: validar uma única função pra ver se um usuário já existe.
* **Teste de integração:** Testa as unidades do cóigo trabalhando juntas. Ex.: Testa o login, que envolve uma série de etapas.
* **Teste E2E:** O teset *end to end* simula a aplicação do ponto de vista do usuário final, automatizando tudo aquilo que o usuário faria ao interagir com a aplicação. Ex.: testar o processo de autenticação do usuário.

**O projeto**

Instalar os módulos:

```json
  "dependencies": {
    "tsx": "^4.19.1"
  },
  "devDependencies": {
    "@types/jest": "^29.5.13",
    "jest": "^29.7.0",
    "ts-jest": "^29.2.5",
    "ts-node": "^10.9.2"
  }
```

O `jest` é o módulo de testes. Tanto ele como a tipagem devem ser instalados:

```bash
npm i jest@29.7.0 @types/jest@29.5.13 ts-jest@29.2.5 -D             # instalação do jest e sua tipagem para TS
npm i ts-node@10.9.2 -D                                             # para fazer os testes
```

O `jest` deve ser configurado no projeto. Uma opção é pelo comando:

```bash
npx jest --init
```

Ou, criando o arquivo `jet.config.ts` na raíz do projeto:

```ts
import type { Config } from 'jest';

const config: Config = {
  bail: true,                      /* stop running tests after the first failure */
  preset: 'ts-jest',               /* use the ts-jest preset (typescript + jest) */
  testEnvironment: 'node',         /* run tests in a Node.js environment */
};

export default config;
```

Configurar o `TypeScript` com o arquivo `tsconfig.json`:

```json
{
    "compilerOptions": {
        "target": "ES2022",
        "lib": ["ES2023"],
        "module": "node16",
        "esModuleInterop": true,
        "forceConsistentCasingInFileNames": true,
        "strict": true,
        "skipLibCheck": true
    }
}
```

**Testando**

Arquivos de teste tem a extensão `.spec` ou `.test`. Criando um no projeto chamado `sum.spec.ts` dentro da pasta `src`:

```ts
/*test é uma função do jest que recebe 2 args: 1º o nome do teste, 2º uma função de teste.*/
test('example', () => {
    console.log('teste OK!')
})
```

E para rodar o teste, no terminal:

```bash
npx jest src/sum.spec.ts
```

E o resultado:

```bash
PASS  src/sum.spec.ts
  √ example (11 ms)

Test Suites: 1 passed, 1 total
Tests:       1 passed, 1 total
Snapshots:   0 total
Time:        0.916 s
Ran all test suites matching /src\\sum.spec.ts/i.
```

Para testar múltiplos arquivos, basta não declarar um nome de arquivo e todos serão testados. Supondo um outro arquivo de testes `subtraction.spec.ts`:

```ts
test('subtraction', () => {
    console.log('subtraction teste OK!')
})
```

Rodando ambos:

```bash
npx jest
```

O retorno dos testes:

```bash
Test Suites: 2 passed, 2 total
Tests:       2 passed, 2 total
Snapshots:   0 total
Time:        0.983 s, estimated 1 s
Ran all test suites.
```

**Testes na aplicação**

Supondo uma função na aplicação, dentro do arquivo `server.ts`:

```ts
export function sum(a: number, b: number) {
    return a + b
}
```

Dentro do arquivo `sum.spec.ts`, parametrizando o teste sobre essa função:

```ts
import { sum } from '../src/server'

test('sum', () => {
    const result = sum(3, 7)
    expect(Number.isInteger(result)).toBe(true)      // Verifica se o resultado é um inteiro
    expect(result).toBe(11)                          // Verifica se o resultado é 10
})

/* Importando a FN 'sum' da aplicação e testando seu resultado que deve ser um número inteiro de valor 10 (expect). */
```

A função `expect` do `jest` tem diversos métodos para parametrizar a espectativa do retorno esperado. No caso, espera-se que seja um número inteiro e exatamente 11. Caso seja, passará no teste. Nos params acima, passará no 1º `expect` pois é um nº inteiro (10) mas falhará no 2º (10 <> 11). Rodando `npx jest src/sum.spec.ts` no terminal, teremos:

```bash
FAIL  src/sum.spec.ts
  × sum (2 ms)

  ● sum

    expect(received).toBe(expected) // Object.is equality

    Expected: 11
    Received: 10

      4 |     const result = sum(3, 7)
      5 |     expect(Number.isInteger(result)).toBe(true)      // Verifica se o resultado é um inteiro
    > 6 |     expect(result).toBe(11)                          // Verifica se o resultado é 10
        |                    ^
      7 | })
      8 |
      9 | /*

      at Object.<anonymous> (src/sum.spec.ts:6:20)

Test Suites: 1 failed, 1 total
Tests:       1 failed, 1 total
Snapshots:   0 total
Time:        0.917 s, estimated 1 s
Ran all test suites matching /src\\sum.spec.ts/i.
```

**Configurando testes automatizados**

No `package.json`, basta inserir um comando para o `jest` com a flag `--watchAll`:

```json
  "scripts": {
    "test": "jest",
    "dev": "tsx watch src/server.ts",
    "test": "jest --watchAll"
  }
```

No terminal:

```bash
npm test --watchAll
```

**Agrupando testes**

Supondo que haja mais de uma função a ser testada dentro de um memo arquivo, é possível agrupá-los com a função `describe`, que recebe o nome do bloco de testes e uma função com as funções a serem testadas. Ex.: No arquivo `sum.spec.ts`, por exemplo:

```ts
import { describe } from 'node:test'
import { sum } from '../src/server'

describe('sum', () => {
    // teste 1
    test('sum', () => {
        const result = sum(3, 7)
        expect(Number.isInteger(result)).toBe(true)      // Verifica se o resultado é um inteiro
        expect(result).toBe(11)                          // Verifica se o resultado é 10
    })
    
    // teste 2
    test('sum', () => {
        const result = sum(3, 8)
        expect(Number.isInteger(result)).toBe(true)      // Verifica se o resultado é um inteiro
        expect(result).toBe(11)                          // Verifica se o resultado é 10
    })
})
```

No terminal, ao testar:

```bash
FAIL  src/sum.spec.ts
  ● sum

    expect(received).toBe(expected) // Object.is equality

    Expected: 11
    Received: 10

       8 |         const result = sum(3, 7)
       9 |         expect(Number.isInteger(result)).toBe(true)      // Verifica se o resultado é um inteiro
    > 10 |         expect(result).toBe(11)                          // Verifica se o resultado é 10
         |                        ^
      11 |     
```

**beforeAll e afterAll**

São métodos de testes para executar comandos antes ou depois dos testes. No arquivo `sum.spec.ts`:

```ts
import { describe } from 'node:test'
import { sum } from '../src/server'

// bloco 'sum'
describe('sum', () => {

    let sumResult: number

    beforeAll(() => {
        console.log('antes de todos os testes')
        sumResult = 11                                      // setando um valor para uma variável (antes dos testes)
    })

    // teste 1
    test('sum', () => {
        const result = sum(4, 7)
        expect(Number.isInteger(result)).toBe(true)         // Verifica se o resultado é um inteiro
        expect(result).toBe(sumResult)                      // Verifica se o resultado é 11
    })
    
    // teste 2
    test('sum', () => {
        const result = sum(3, 8)
        expect(Number.isInteger(result)).toBe(true)         // Verifica se o resultado é um inteiro
        expect(result).toBe(sumResult)                      // Verifica se o resultado é 11
    })

    afterAll(() => {
        console.log('depois de todos os testes')
        sumResult = 0                                       // redefinindo o valor da variável (depois dos testes)
        console.log(sumResult)
    })
})
```

**Teste E2E (end to end)**

Primeiro, vamos rearrumar o projeto para definir uma rota. Dentro de `src`, 2 arquivos:

* `app.ts` que conterá uma API simples com uma única rota GET:

```ts
import http from 'node:http'

const products = [
    {'id': 1, 'name': 'Camiseta', "price":29.99},
    {'id': 2, 'name': 'Jaqueta', "price":129.99},
    {'id': 3, 'name': 'Sapato', "price":59.99},
]

const app = http.createServer((request, response) => {
    const { method, url } = request
    response.setHeader('Content-Type', 'application/json')

    if(method !== 'GET' || url !== '/products') {
        return response.writeHead(404).end()
    }

    return response.end(JSON.stringify(products))

})

export { app }
```

* `server.ts` que iniciará a API numa determinada porta:

```ts
import { app } from './app'

app.listen(3333, () => {
    console.log('Server is running on port 3333')
})
```

No `package.json`, inserir a flag do comando `dev`, caso ainda não tenha feito:

```json
  "scripts": {
    "test": "jest",
    "dev": "tsx watch src/server.ts",     /* esta */
    "test": "jest --watch"
  },
```

No terminal, rodar `npm run dev` e testar a porta `localhost:3333/products` no navegador, devendo retornar:

```json
[{"id":1,"name":"Camiseta","price":29.99},{"id":2,"name":"Jaqueta","price":129.99},{"id":3,"name":"Sapato","price":59.99}]
```

Agora, instalar o pacote que fará os testes `E2E` além da tipagem:

```bash
npm i supertest@7.0.0 @types/supertest@6.0.2 -D
```

Criar o arquivo de teste da função/controller da rota chamado `products.spec.ts` na pasta `src` contendo:

```ts
import request from 'supertest'
import { describe } from "node:test"
import { app } from './app'

describe('products', () => {
    test('should list products', async () => {
        const response = await request(app).get('/products')
        console.log(response.body)

        expect(response.status).toBe(200)
    })
})
```

Executando um teste sobre o arquivo `products.spec.ts`:

```bash
npm test products.spec.ts
```

O retorno:

```bash
console.log
    [
      { id: 1, name: 'Camiseta', price: 29.99 },
      { id: 2, name: 'Jaqueta', price: 129.99 },
      { id: 3, name: 'Sapato', price: 59.99 }   
    ]

      at Object.<anonymous> (src/products.spec.ts:8:17)

 PASS  src/products.spec.ts
  √ should list products (34 ms)

1..1
# tests 0
# suites 1
# pass 0
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 41.1693
Test Suites: 1 passed, 1 total
Tests:       1 passed, 1 total
Snapshots:   0 total
Time:        1.607 s, estimated 2 s
Ran all test suites matching /products.spec.ts/i.
```
