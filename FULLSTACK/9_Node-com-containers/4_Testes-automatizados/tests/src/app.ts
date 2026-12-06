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