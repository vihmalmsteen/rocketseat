**Rota**

Ponto de extremidade que associa uma URL específica a uma função que manipula requisições HTTP.
Em outras palavras, uma rota é o caminho pelo qual o servidor responde requisições HTTP.

https://meuservidor.com.br/products

1. **https://** -> protocolo;
2. **meuservidor.com.br** -> endereço do servidor;
3. **/products** -> rota.

**API Clients**

Por padrão, o navegador só consegue fazer requisições do tipo GET. Existem ferramentas para testar APIs de modo a permitir
requisições de outros tipos (GET, POST, DELETE, PATCH, UPDATE). São eles:

1. [Insomnia](https://insomnia.rest/download)
2. [Postman](https://www.postman.com/downloads/)

Também existem extensões do próprio VSCode para testar APIs, como a **Thunder Client**.

**Métodos HTTP**

São requisições feitas à API. Como criar um registro, consultar registros, atualizar, deletar, etc. Necessariamente:

1. O servidor deve retornar uma resposta para uma requisição;
2. O lado do cliente deve dizer qual ação ele deseja fazer (método http).

![alt text](image.png)

**Status da requisição** são códigos de resposta HTTP que indicam o status da requisição e são enviados ao cliente
para informar se a requisição feita falhou ou não e o motivo. Cada código (de 3 dígitos) segue uma regra:

![alt text](image-1.png)

Alguns outros exemplos:

![alt text](image-2.png)

```js
import http from 'http'

const server = http.createServer((req, res) => {
    const { method,url } = req                                         // o método da requisição pode ser acessado no obj da requisição (req)
    return res.writeHead(404).end(`Método: ${method}\nurl:${url}`)     // 404 é o cod de status 'not found'
})

server.listen(3333)
```

**Enviando dados**

Quando um cliente (ex, navegador) envia uma requisição à API, ela pode incluir dados em um corpo (body):

![alt text](image-3.png)

O corpo da requisição não é imediatamente disponibilizado para porque pode ser muito grande (como uma base de usuários em um GET ou o 
cadastro de muitos produtos em um POST). Pode chegar ao servidor como um fluxo de dados (stream) dividido em pedaços (chunks):

![alt text](image-4.png)

Por essas razões, as operações entre cliente e servidor são assíncronas.

**Middlewares**

Middleware é um termo utilizado em desenvolvimento de software, especialmente em aplicações web, para descrever um tipo de software que atua como intermediário entre diferentes partes de um sistema, facilitando a comunicação e a troca de dados entre elas. Em aplicações web, o middleware geralmente refere-se a funções que manipulam requisições e respostas antes que elas cheguem aos controladores (controllers) ou depois que estas saem, permitindo a realização de várias tarefas ao longo do ciclo de vida de uma requisição HTTP. Principais funcionalidades dos middlewares:

1. *Manipulação de Requisições e Respostas:* Middleware pode interceptar, modificar ou processar as requisições que entram e as respostas que saem de uma aplicação.

2. **Autenticação e Autorização:** Muitas vezes, middlewares são usados para verificar se um usuário está autenticado ou se tem permissões adequadas para acessar um determinado recurso.

3. **Logging:** Middleware pode registrar informações sobre requisições, como tempos de resposta, erros e outros dados úteis para análise e depuração.

4. **Tratamento de Erros:** Middlewares podem capturar erros que ocorrem durante a execução da aplicação e retornar respostas adequadas aos usuários.

5. **CORS (Cross-Origin Resource Sharing):** Middleware pode ser usado para configurar políticas de CORS, permitindo ou restringindo o acesso a recursos de diferentes origens.

6. **Compressão:** Alguns middlewares podem compactar dados de resposta para reduzir o tempo de carregamento e a largura de banda utilizada.

**Exemplo de Uso:** Em frameworks como Express.js (para Node.js), middlewares são frequentemente utilizados da seguinte forma:

```js
const express = require('express');
const app = express();

// Middleware para validação de dados em uma rota específica
const validateUserData = (req, res, next) => {
    const { username, age } = req.body;

    if (!username || typeof username !== 'string') {
        return res.status(400).send('O nome de usuário é obrigatório e deve ser uma string.');
    }

    if (age !== undefined && (typeof age !== 'number' || age < 0)) {
        return res.status(400).send('A idade deve ser um número não negativo.');
    }

    // Se os dados forem válidos, passa para o próximo middleware ou rota
    next();
};

// Rota com middleware específico
app.post('/users', validateUserData, (req, res) => {
    // Se o middleware validar os dados, essa função será chamada
    res.send(`Usuário ${req.body.username} criado com sucesso!`);
});

// Iniciar servidor
app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
```


**Estratégias para armazenar dados**

![alt text](image-5.png)

Dos meios permanentes, pode-se usar arquivos JSON ou em bancos de dados. Caso os dados capturados pela API 
são temporários, não havendo necessidade de armazenamento de longo prazo, pode-se usar a opção in-memory. Nesta, 
sempre que a aplicação for recarregada, os dados na memória (temporária) se perdem.