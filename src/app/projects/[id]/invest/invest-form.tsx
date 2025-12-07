"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Minus, Plus } from "lucide-react";

export default function InvestForm({ projectId, projectTitle }: { projectId: string, projectTitle: string }) {
    const router = useRouter();
    const [shares, setShares] = useState(1);
    const [loading, setLoading] = useState(false);
    const SHARE_PRICE = 100;

    const handleInvest = async () => {
        if (!shares || shares <= 0) return;
        setLoading(true);

        try {
            const totalAmount = shares * SHARE_PRICE; // Define totalAmount here

            // 1. Create Order
            const orderRes = await fetch("/api/payment/create-order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ amount: totalAmount }),
            });

            if (!orderRes.ok) throw new Error("Failed to create order");
            const order = await orderRes.json();

            // 2. Load Razorpay Script
            const loadScript = (src: string) => {
                return new Promise((resolve) => {
                    const script = document.createElement("script");
                    script.src = src;
                    script.onload = () => resolve(true);
                    script.onerror = () => resolve(false);
                    document.body.appendChild(script);
                });
            };

            const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");

            if (!res) {
                alert("Razorpay SDK failed to load. Are you online?");
                return;
            }

            // 3. Open Checkout
            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
                amount: order.amount,
                currency: order.currency,
                name: "Exira",
                description: "Investment in Project",
                order_id: order.id,
                handler: async function (response: any) {
                    // 4. Verify & Record Investment
                    const investRes = await fetch("/api/invest", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            projectId,
                            shares,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_signature: response.razorpay_signature,
                        }),
                    });

                    if (investRes.ok) {
                        router.push("/dashboard?invest=success");
                    } else {
                        alert("Investment failed verification");
                    }
                },
                prefill: {
                    name: "Investor",
                    email: "investor@exira.io",
                },
                theme: {
                    color: "#00ff00",
                },
            };

            const paymentObject = new (window as any).Razorpay(options);
            paymentObject.open();

        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    const incrementShares = () => setShares(prev => prev + 1);
    const decrementShares = () => setShares(prev => Math.max(1, prev - 1));

    return (
        <div className="bg-white border-3 border-black shadow-neo p-8">
            <h1 className="text-3xl font-black uppercase mb-8 text-center">Confirm Investment</h1>

            <div className="mb-8 p-4 bg-gray-50 border-2 border-black">
                <p className="text-sm font-bold text-gray-500 uppercase mb-1">Project</p>
                <p className="text-xl font-black">{projectTitle}</p>
            </div>

            <div className="mb-8">
                <label className="block text-sm font-bold mb-2 uppercase">Number of Shares</label>
                <div className="flex items-center gap-4">
                    <button
                        onClick={decrementShares}
                        className="h-12 w-12 flex items-center justify-center border-2 border-black bg-white shadow-neo-sm hover:translate-y-[1px] hover:shadow-none transition-all active:bg-gray-100"
                    >
                        <Minus className="h-6 w-6" />
                    </button>
                    <div className="flex-1 relative">
                        <input
                            type="number"
                            min="1"
                            value={shares}
                            onChange={(e) => setShares(Math.max(1, parseInt(e.target.value) || 1))}
                            className="w-full text-center text-3xl font-black border-2 border-black h-12 focus:outline-none focus:border-primary"
                        />
                    </div>
                    <button
                        onClick={incrementShares}
                        className="h-12 w-12 flex items-center justify-center border-2 border-black bg-white shadow-neo-sm hover:translate-y-[1px] hover:shadow-none transition-all active:bg-gray-100"
                    >
                        <Plus className="h-6 w-6" />
                    </button>
                </div>
                <p className="text-sm font-bold text-gray-500 mt-2 text-center">1 Share = ₹{SHARE_PRICE}</p>
            </div>

            <div className="flex justify-between items-center mb-8 text-sm font-bold">
                <span>Total Investment</span>
                <span>₹{(shares * SHARE_PRICE).toLocaleString()}</span>
            </div>

            <div className="flex justify-between items-center mb-8 text-xl font-black border-t-2 border-black pt-4">
                <span>Total Payable</span>
                <span>₹{(shares * SHARE_PRICE).toLocaleString()}</span>
            </div>

            <button
                onClick={handleInvest}
                disabled={loading}
                className="w-full bg-primary border-2 border-black py-4 font-black uppercase shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
                {loading ? "Processing..." : (
                    <>
                        <Lock className="mr-2 h-4 w-4" />
                        Pay Securely
                    </>
                )}
            </button>
        </div>
    );
}
