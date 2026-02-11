import { prisma } from "@/lib/prisma";

async function main() {
    try {
        const barbershop = await prisma.barbershop.findFirst();
        if (barbershop) {
            console.log(`Barbershop ID: ${barbershop.id}`);
        } else {
            console.log("No barbershops found.");
        }
    } catch (error) {
        console.error("Error fetching barbershop:", error);
    } finally {
        await prisma.$disconnect();
    }
}

main();
