**Autenticação e autorização**

**Autenticação** é o processo de verificar se um usuário existe e se as informações passadas conferem, devolvendo um token de acesso (como um crachá de acesso). 

![alt text](./pics/fluxo-autenticacao.png)

Já **autorização** é referente às permissões que este usuário possui. Após checar as credenciais do usuário (token) por um Middleware, as requisições do usuário poderão ou não serem realizadas, a depender se ele tem permissão ou não para realizar as ações. Geralmente, os usuários são separados em grupos com permissões diferentes (`roles`).

![alt text](./pics/fluxo-autoricacao.png)


Em resumo, **autenticação** é o "quem você é" e **autorização** é "o que você pode fazer".