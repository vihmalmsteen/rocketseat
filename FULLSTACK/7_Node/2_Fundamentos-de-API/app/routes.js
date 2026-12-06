import { parseRoutePath } from './utils/parseRoutePath.js'

export const routes = [
    {
        method: 'GET',
        path: '/products',
        controller: ({req, res, database}) => {
            const products = database.select('products')
            return res.writeHead(200).end(JSON.stringify(products))
        }
    },
    {
        method: 'POST',
        path: '/products',
        controller: ({req, res, database}) => {
            const bodyContentParsed = JSON.stringify(req.body)
            const {name, price} = req.body
            database.insert('products', {name, price})
            return res.writeHead(201).end(`Produto cadastrado!\n\n${bodyContentParsed}`)
        }
    },
    {
        method: 'DELETE',
        path: '/products/:id',
        controller: ({req, res}) => {
            console.log(req.params)
            return res.end(`Removido!`)
        }
    }
].map((route) => ({
        ...route,
        path: parseRoutePath(route.path)
    })
)