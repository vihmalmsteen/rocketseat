import { prisma } from "../prisma"

async function seed() {
    await prisma.user.createMany({
        data: [
            {
                name: 'ana',
                email: 'ana@email.com',
            },
            {
                name: 'beto',
                email: 'beto@email.com',
            },
            {
                name: 'claudio',
                email: 'claudio@email.com',
            }
        ]
    })
}

seed().then(() => {
    console.log('Seed executado com sucesso.')
    prisma.$disconnect()
})
