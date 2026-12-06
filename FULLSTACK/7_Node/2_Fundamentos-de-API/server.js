import http from 'http'

const server = http.createServer(async(req, res) => {
    const { method,url } = req                                         // o método da requisição pode ser acessado no obj da requisição (req)
    
    // tratando uma rota de produtos de requisição GET
    if(method === 'GET' && url === '/products'){
        return res.writeHead(200).end(`
            Método: ${method}
            url: ${url}
            Retornar a lista de produtos!`)
    }

    // tratando uma rota de produtos de requisição POST
    if(method === 'POST' && url === '/products'){
        const buffers = []

        for await (const chunk of req) {
            buffers.push(chunk)
        }
        const product = Buffer.concat(buffers).toString()
        console.log(product)

        return res.writeHead(201).end(`Produto cadastrado!\n${product}`)
        }

    // caso nenhuma rota seja encontrada
    return res.writeHead(404).end(`Rota não encontrada!`)
    }
)

server.listen(3333)


