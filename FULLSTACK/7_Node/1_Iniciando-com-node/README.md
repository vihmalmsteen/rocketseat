**O que é**

Serve para rodar JavaScript na máquina. Baixar no site do node e instalar.

Trabalhar com node no VSC:

1. Abrir um projeto (pasta);
2. No terminal, escrever `npm init -y`;
3. Para trabalhar com `module`, no arquivo package.json criado, inserir a linha `type: module`.

**Um servidor simples:**

```js
import http from 'http'

const server = http.createServer((req, res) => {    
    return res.end('hello world. Serever running on port 3333.')
})

server.listen(3333)    // http://localhost:3333 
```

Executar no terminal o arquivo com o script acima (`node path/to/file.js`).

**NOTA:** Todo servidor precisa dar uma resposta (*response*). Caso contrário, a requisição ficará carregando infinitamente, 
esperando uma resposta do servidor.

**Atalhos de execução**

No `package.json`, na parte de scripts, inserir uma chave-valor em que a chave será o nome do comando e o valor o comando em si:

```json
{
    "type":"module",
    "scripts": {
        "start-server": "node --watch server.js",
        }
}
```

No terminal, basta chamar `npm run start-server`.
