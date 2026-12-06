import { PrismaClient } from "@prisma/client"       // interface para interagir com o banco

// Nova instância do PrismaClient. Exportando-a, torna a instância acessível em outros arquivos (log é opcional).
export const prisma = new PrismaClient({
    log: ['query', 'info', 'warn', 'error'],
})

