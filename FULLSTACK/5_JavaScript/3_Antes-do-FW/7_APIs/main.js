/*
API

Application Programming Interface (API) é um conjunto de métodos e propriedades que 
disponibilizam funcionalidades para outras aplicações. Ex.: de CEPs, previsao do tempo, 
cotacao de moedas, etc. Exemplo:

https://meuservidor.exemplo.com/products    (uma app pode fazer requisições sobre produtos acessando a API pelo link)

https -> protocolo de comunicação
meuservidor.exemplo.com -> nome do servidor
/products -> recurso da API acessado via endpoint (rota)

Ainda, os métodos HTTP servem para definir o tipo de requisição, o que fazer na API.
  . GET -> ler
  . POST -> escrever
  . PUT -> atualizar
  . DELETE -> deletar
  . PATCH -> atualizar parcialmente

JSON (JavaScript Object Notation) é uma notação padrão de dados para APIs. Amplamente utilizado entre 
servidores e clientes (aplicações). Ex.:

[
    {
        username: 'john',
        age: 30,
        children: ['anna', 'bob'],
        address: {
                street: '123 Main St',
                city: 'New York',
                state: 'NY',
                zip: '10001'
            }
    },
    {
        username: 'jane',
        age: 25,
        children: ['sarah'],
        address: {
                street: '456 Elm St',
                city: 'Los Angeles',
                state: 'CA',
                zip: '90001'
            }
    }
]


Para praticar, pode-se usar o pacote json-server.

Instalação:
npm install json-server

No package.json:
scripts": {
    "server": "json-server path\\to\\file.json -- port=XXXX",
  }

No terminal: 
npm run server
*/


