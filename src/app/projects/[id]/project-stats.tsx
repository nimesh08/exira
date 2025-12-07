"use client";

import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import Link from "next/link";

interface ProjectStatsProps {
    projectId: string;
    initialRaised: number;
    targetAmount: number;
    minInvestment: number;
    duration: number;
    returnRate: number;
}

export default function ProjectStats({
    projectId,
    initialRaised,
    targetAmount,
    minInvestment,
    duration,
    returnRate
}: ProjectStatsProps) {
    const [raised, setRaised] = useState(initialRaised);
    const [sharesSold, setSharesSold] = useState(Math.floor(initialRaised / 100));

    useEffect(() => {
        const socket = io(process.env.NEXT_PUBLIC_WS_URL || "http://localhost:3001");

        socket.on("connect", () => {
            console.log("Connected to WebSocket server");
        });

        socket.on("project-updated", (data: any) => {
            if (data.projectId === projectId) {
                setRaised(data.raisedAmount);
                setSharesSold(data.sharesSold);
            }
        });

        return () => {
            socket.disconnect();
        };
    }, [projectId]);

    const percentage = Math.min(100, (raised / targetAmount) * 100);

    return (
        <div className="sticky top-24 bg-white border-3 border-black shadow-neo-lg p-6">
            <div className="mb-6">
                <p className="text-sm font-bold text-gray-500 uppercase mb-1">Target Return (XIRR)</p>
                <p className="text-4xl font-black text-primary">{returnRate}%</p>
            </div>

            <div className="space-y-4 mb-8">
                <div>
                    <div className="flex justify-between text-sm font-black mb-1">
                        <span>Raised: ₹{(raised / 100000).toFixed(2)}L</span>
                        <span>{percentage.toFixed(0)}%</span>
                    </div>
                    <div className="h-4 w-full border-2 border-black bg-gray-100 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-primary transition-all duration-500 ease-out"
                            style={{ width: `${percentage}%` }}
                        />
                    </div>
                    <div className="flex justify-between mt-1">
                        <p className="text-xs font-bold text-gray-500">Shares Sold: {sharesSold}</p>
                        <p className="text-xs font-bold text-gray-500 text-right">Target: ₹{(targetAmount / 100000).toFixed(2)}L</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t-2 border-dashed border-gray-300">
                    <div>
                        <p className="text-xs font-bold text-gray-500 uppercase">Min Inv.</p>
                        <p className="text-xl font-black">₹{minInvestment}</p>
                    </div>
                    <div>
                        <p className="text-xs font-bold text-gray-500 uppercase">Duration</p>
                        <p className="text-xl font-black">{duration} M</p>
                    </div>
                </div>
            </div>

            <Link
                href={`/projects/${projectId}/invest`}
                className="block w-full bg-primary border-2 border-black py-4 text-center font-black uppercase shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
            >
                Invest Now
            </Link>
            <p className="text-xs text-center font-bold text-gray-400 mt-4">
                * Capital at risk. Read offer documents carefully.
            </p>
        </div>
    );
}
