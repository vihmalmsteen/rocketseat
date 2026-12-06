import fs from 'node:fs/promises'

const DATABASE_PATH = new URL('db.json', import.meta.url)

export class Database {
    constructor() {
        fs.readFile(DATABASE_PATH, 'utf-8')
            .then(data => this.#database = JSON.parse(data))
            .catch(() => this.#persist())
    }

    #database = {}

    #persist() {
        fs.writeFile(DATABASE_PATH, JSON.stringify(this.#database, null, 2))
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

    select(table, filters) {
        let data = this.#database[table] ?? []

        if(filters) {
            data = data.filter((entry) => {
                const test = Object.entries(filters).some(([key, value]) => {
                    return entry[key].toLowerCase().includes(value.toLowerCase())
                })
                console.log(test)
                return test
            })
        }

        return data
    }


    update(table, id, data){
        const rowIndex = this.#database[table].findIndex(entry => entry.id === id)

        if(rowIndex > -1) {
            this.#database[table][rowIndex] = {
                ...this.#database[table][rowIndex],
                ...data
            }
            this.#persist()
        }
    }


    delete(table, id) {
        const rowIndex = this.#database[table].findIndex(entry => entry.id === id)

        if(rowIndex > -1) {
            this.#database[table].splice(rowIndex, 1)
            this.#persist()
        }
    }
}

