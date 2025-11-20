import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    const demoUserId = "f79f5e24-ec70-4eec-8c77-69d175050e13";
    
    await prisma.product.deleteMany({
        where: { userId: demoUserId }
    });
    
    await prisma.product.createMany({
        data: Array.from({ length: 25 }).map((_, i) => ({
            userId: demoUserId,
            name: `Product ${i + 1}`,
            price: parseFloat((Math.random() * 90 + 10).toFixed(2)),
            quantity: Math.floor(Math.random() * 20),
            lowStockAt: Math.floor(Math.random() * 5) + 1,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * (i * 5)),
        })),
    });
    console.log("✅ Seeding completed!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });