const { PrismaClient } = require('@prisma/client')

const prismaClient = new PrismaClient()

async function main() {
    const projects = [
        {
            id: "1",
            title: "Solar Upgrade for Textile Unit",
            description: "Replacing diesel generators with 50kW rooftop solar for a textile factory in Surat.",
            targetAmount: 1500000,
            raisedAmount: 850000,
            returnRate: 12.5,
            minInvestment: 500,
            duration: 36,
            location: "Surat, Gujarat",
            risk: "Low",
        },
        {
            id: "2",
            title: "HVAC Optimization for Hotel",
            description: "Upgrading chiller plant and installing IoT controls for a 4-star hotel in Bangalore.",
            targetAmount: 2500000,
            raisedAmount: 1200000,
            returnRate: 13.2,
            minInvestment: 1000,
            duration: 48,
            location: "Bangalore, Karnataka",
            risk: "Medium",
        },
        {
            id: "3",
            title: "LED Retrofit for Auto Parts Maker",
            description: "Replacing 500+ high-bay lights with industrial LEDs for an auto component manufacturer.",
            targetAmount: 800000,
            raisedAmount: 300000,
            returnRate: 11.8,
            minInvestment: 100,
            duration: 24,
            location: "Pune, Maharashtra",
            risk: "Low",
        },
    ]

    for (const project of projects) {
        await prismaClient.project.upsert({
            where: { id: project.id },
            update: {},
            create: project,
        })
    }
    console.log('Seeding finished.')
}

main()
    .then(async () => {
        await prismaClient.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prismaClient.$disconnect()
        process.exit(1)
    })
