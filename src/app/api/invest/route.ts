import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import prisma from "@/lib/prisma";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.email) {
        return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    try {
        const { projectId, shares, razorpay_payment_id, razorpay_order_id, razorpay_signature } = await req.json();

        if (!projectId || !shares || !razorpay_payment_id || !razorpay_order_id || !razorpay_signature) {
            return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
        }

        // Verify Signature
        const crypto = require("crypto");
        const body = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
            .update(body.toString())
            .digest("hex");

        if (expectedSignature !== razorpay_signature) {
            return NextResponse.json({ message: "Invalid payment signature" }, { status: 400 });
        }

        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
        });

        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        const amount = shares * 100;

        const investment = await prisma.investment.create({
            data: {
                amount: amount,
                shares: shares,
                userId: user.id,
                projectId: projectId,
                razorpayPaymentId: razorpay_payment_id,
            },
        });

        // Update Transaction Status
        await prisma.transaction.update({
            where: { razorpayOrderId: razorpay_order_id },
            data: {
                status: "SUCCESS",
                razorpayPaymentId: razorpay_payment_id,
                razorpaySignature: razorpay_signature,
                investmentId: investment.id,
            },
        });

        // Update project raised amount
        const updatedProject = await prisma.project.update({
            where: { id: projectId },
            data: {
                raisedAmount: {
                    increment: amount,
                },
            },
        });

        // Notify WebSocket server
        try {
            const { io } = require("socket.io-client");
            const socket = io(process.env.NEXT_PUBLIC_WS_URL || "http://localhost:3001");
            socket.emit("invest", {
                projectId: projectId,
                raisedAmount: updatedProject.raisedAmount,
                sharesSold: Math.floor(updatedProject.raisedAmount / 100) // Assuming 100 per share
            });
        } catch (err) {
            console.error("Failed to emit socket event:", err);
        }

        // Send Investment Email
        try {
            const { sendInvestmentEmail } = require("@/lib/mail");
            await sendInvestmentEmail(
                user.email,
                user.name || "",
                updatedProject.title,
                shares,
                amount,
                investment.id
            );
        } catch (emailError) {
            console.error("Failed to send investment email:", emailError);
        }

        return NextResponse.json(investment, { status: 201 });
    } catch (error) {
        console.error("Investment error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
