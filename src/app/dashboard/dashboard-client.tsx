"use client";

import { BarChart3, Leaf, TrendingUp, Wallet } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function DashboardContent({ data }: { data: any }) {
    const searchParams = useSearchParams();
    const showSuccess = searchParams.get("success") === "true";

    return (
        <>
            {showSuccess && (
                <div className="bg-green-100 border-2 border-green-600 text-green-800 p-4 mb-8 font-bold shadow-neo-sm flex items-center">
                    <Leaf className="mr-2 h-5 w-5" />
                    Investment Successful! Your portfolio has been updated.
                </div>
            )}

            <h1 className="text-4xl font-black uppercase mb-8">My Dashboard</h1>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
                <div className="bg-white border-3 border-black shadow-neo p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold uppercase text-gray-500">Total Invested</h3>
                        <Wallet className="h-6 w-6 text-black" />
                    </div>
                    <p className="text-4xl font-black">₹{data.totalInvested.toLocaleString()}</p>
                    <p className="text-sm font-bold text-green-600 mt-2 flex items-center">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        +₹{(data.totalInvested * 0.05).toLocaleString()} (est.)
                    </p>
                </div>
                <div className="bg-white border-3 border-black shadow-neo p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold uppercase text-gray-500">Current Value</h3>
                        <BarChart3 className="h-6 w-6 text-black" />
                    </div>
                    <p className="text-4xl font-black">₹{data.currentValue.toLocaleString()}</p>
                    <p className="text-sm font-bold text-primary mt-2">
                        ~5% Growth
                    </p>
                </div>
                <div className="bg-white border-3 border-black shadow-neo p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold uppercase text-gray-500">CO2 Offset</h3>
                        <Leaf className="h-6 w-6 text-black" />
                    </div>
                    <p className="text-4xl font-black">{data.co2Offset} Tons</p>
                    <p className="text-sm font-bold text-gray-500 mt-2">
                        Estimated Impact
                    </p>
                </div>
            </div>

            <h2 className="text-2xl font-black uppercase mb-6">Investment History</h2>
            <div className="bg-white border-3 border-black shadow-neo overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-100 border-b-3 border-black">
                        <tr>
                            <th className="p-4 font-black uppercase text-sm">Project</th>
                            <th className="p-4 font-black uppercase text-sm">Date</th>
                            <th className="p-4 font-black uppercase text-sm">Shares</th>
                            <th className="p-4 font-black uppercase text-sm">Amount</th>
                            <th className="p-4 font-black uppercase text-sm">Payment ID</th>
                            <th className="p-4 font-black uppercase text-sm">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y-2 divide-black">
                        {data.investments.length > 0 ? (
                            data.investments.map((inv: any) => (
                                <tr key={inv.id}>
                                    <td className="p-4 font-bold">{inv.project.title}</td>
                                    <td className="p-4 font-medium text-gray-600">{new Date(inv.createdAt).toLocaleDateString()}</td>
                                    <td className="p-4 font-bold">{inv.shares || Math.floor(inv.amount / 100)}</td>
                                    <td className="p-4 font-black">₹{inv.amount.toLocaleString()}</td>
                                    <td className="p-4 font-mono text-sm">{inv.razorpayPaymentId || "-"}</td>
                                    <td className="p-4">
                                        <span className="bg-green-100 text-green-800 border-2 border-green-600 px-2 py-1 text-xs font-black uppercase">Active</span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} className="p-4 text-center font-medium text-gray-500">
                                    No investments yet. Start investing to see your history here.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
}

export default function DashboardClient({ data }: { data: any }) {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <DashboardContent data={data} />
        </Suspense>
    );
}
