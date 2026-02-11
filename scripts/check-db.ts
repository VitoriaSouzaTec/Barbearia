
import 'dotenv/config'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    try {
        console.log('Connecting to database...')
        const barbershops = await prisma.barbershop.findMany({
            take: 5,
        })
        console.log('Barbershops found:', barbershops.length)
        if (barbershops.length === 0) {
            console.log('No barbershops found in the database.')
        }
        barbershops.forEach(b => {
            console.log(`ID: ${b.id}, Name: ${b.name}`)
        })
    } catch (error) {
        console.error('Error querying database:', error)
    } finally {
        await prisma.$disconnect()
    }
}

main()
