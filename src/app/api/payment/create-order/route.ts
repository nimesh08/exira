import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { getServerSession } from "next-auth";
import prisma from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
    const session = await getServerSession(authOptions);

    if (!session) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const { amount } = await req.json();

        if (!amount) {
            return NextResponse.json({ message: "Amount is required" }, { status: 400 });
        }

        const razorpay = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID!,
            key_secret: process.env.RAZORPAY_KEY_SECRET!,
        });

        const options = {
            amount: amount * 100, // Razorpay expects amount in paise
            currency: "INR",
            receipt: `receipt_${Date.now()}`,
        };

        const order = await razorpay.orders.create(options);

        // Create Transaction Record
        const user = await prisma.user.findUnique({
            where: { email: session.user?.email! },
        });

        if (user) {
            await prisma.transaction.create({
                data: {
                    userId: user.id,
                    amount: amount,
                    status: "PENDING",
                    razorpayOrderId: order.id,
                },
            });
        }

        return NextResponse.json(order, { status: 200 });
    } catch (error) {
        console.error("Razorpay order creation failed:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
