import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BarChart3, Leaf, TrendingUp, Wallet } from "lucide-react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import DashboardClient from "./dashboard-client";

async function getUserData() {
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.email) {
        return null;
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: {
            investments: {
                include: {
                    project: true,
                },
                orderBy: {
                    createdAt: 'desc'
                }
            },
        },
    });

    if (!user) return null;

    const totalInvested = user.investments.reduce((acc, inv) => acc + inv.amount, 0);
    // Mock current value calculation (e.g. +5% flat for demo)
    const currentValue = totalInvested * 1.05;
    // Mock CO2 offset (e.g. 1 ton per 10k invested)
    const co2Offset = (totalInvested / 10000).toFixed(2);

    return {
        totalInvested,
        currentValue,
        co2Offset,
        investments: user.investments,
    };
}

export default async function DashboardPage() {
    const data = await getUserData();

    if (!data) {
        redirect("/login");
    }

    return (
        <main className="min-h-screen bg-background flex flex-col">
            <Navbar />
            <div className="flex-1 container px-4 md:px-8 max-w-screen-2xl py-12">
                <DashboardClient data={data} />
            </div>
            <Footer />
        </main>
    );
}
