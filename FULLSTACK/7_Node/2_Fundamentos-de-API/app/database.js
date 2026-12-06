import fs from 'node:fs/promises'

const DATABASE_PATH = new URL('db.json', import.meta.url)

export class Database {
    constructor() {
        fs.readFile(DATABASE_PATH, 'utf-8')
          .then(data => this.#database = JSON.parse(data))
          .catch(() => this.#persist())
    }

    #database = {}            // jogo da velha nao expoe o objeto ao usar ponto

    #persist() {
        fs.writeFile(DATABASE_PATH, JSON.stringify(this.#database))
    }

    insert(table, data) {
        if(Array.isArray(this.#database[table])) {
            // se a tabela existe, insere o dado nela
            this.#database[table].push(data)
        } else {
            // se a tabela nao existir, cria ela e insere o dado
            this.#database[table] = [data]
        }

        this.#persist()
    }

    select(table) {
        return this.#database[table] ?? []
    }
}





/*
Como funcionará o armazenamento em arquivo JSON:

database = {
    users: [{"name": "John", "age": 30}, {"name": "Jane", "age": 25}],
    products: [{"name": "Product 1", "price": 10 }, { "name": "Product 2", "price": 20 }],
    stores: [{"name": "Store 1", "address": "123 Main St"}, {"name": "Store 2", "address": "456 Elm St"}],
    ...
}
*/