import http from 'http';

const server = http.createServer((req, res) => {
    res.end('Hello World');
});

server.listen(3333);

// no terminal  -> node FULLSTACK\7_Node\1_Iniciando-com-node\server.js
// no navegador -> localhost:3333