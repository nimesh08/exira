import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import prisma from "@/lib/prisma";
import { ArrowRight, MapPin, TrendingUp } from "lucide-react";

async function getProjects() {
    // Mock data if DB is empty, or fetch from DB
    const projects = await prisma.project.findMany();
    if (projects.length === 0) {
        return [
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
        ];
    }
    return projects;
}

export default async function ProjectsPage() {
    const projects = await getProjects();

    return (
        <main className="min-h-screen bg-background flex flex-col">
            <Navbar />
            <div className="flex-1 container px-4 md:px-8 max-w-screen-2xl py-12">
                <div className="flex flex-col md:flex-row justify-between md:items-end mb-8 md:mb-12 gap-4">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-black uppercase mb-2">Explore Projects</h1>
                        <p className="text-base md:text-lg font-medium text-gray-600">Invest in high-impact energy efficiency projects.</p>
                    </div>
                    <div>
                        <div className="inline-flex items-center border-2 border-black bg-white px-4 py-2 font-bold shadow-neo-sm text-sm md:text-base">
                            <TrendingUp className="mr-2 h-4 w-4 md:h-5 md:w-5 text-primary" />
                            Avg Return: 12.5%
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <Link href={`/projects/${project.id}`} key={project.id} className="group">
                            <div className="bg-white border-3 border-black shadow-neo group-hover:translate-x-[4px] group-hover:translate-y-[4px] group-hover:shadow-none transition-all h-full flex flex-col">
                                <div className="h-48 bg-gray-200 border-b-3 border-black relative">
                                    {/* Placeholder Image */}
                                    <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-bold uppercase tracking-widest">
                                        Project Image
                                    </div>
                                    <div className="absolute top-4 right-4 bg-accent border-2 border-black px-2 py-1 text-xs font-black uppercase shadow-sm">
                                        {project.risk} Risk
                                    </div>
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <h3 className="text-xl font-black uppercase mb-2 line-clamp-2">{project.title}</h3>
                                    <div className="flex items-center text-sm font-bold text-gray-500 mb-4">
                                        <MapPin className="h-4 w-4 mr-1" />
                                        {project.location}
                                    </div>
                                    <p className="text-gray-700 font-medium mb-6 line-clamp-3 flex-1">
                                        {project.description}
                                    </p>

                                    <div className="space-y-4">
                                        <div>
                                            <div className="flex justify-between text-sm font-black mb-1">
                                                <span>Raised: ₹{(project.raisedAmount / 100000).toFixed(1)}L</span>
                                                <span>Target: ₹{(project.targetAmount / 100000).toFixed(1)}L</span>
                                            </div>
                                            <div className="h-3 w-full border-2 border-black bg-gray-100 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-primary"
                                                    style={{ width: `${(project.raisedAmount / project.targetAmount) * 100}%` }}
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4 pt-4 border-t-2 border-dashed border-gray-300">
                                            <div>
                                                <p className="text-xs font-bold text-gray-500 uppercase">Return</p>
                                                <p className="text-lg font-black text-primary">{project.returnRate}%</p>
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-gray-500 uppercase">Min Inv.</p>
                                                <p className="text-lg font-black">₹{project.minInvestment}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
            <Footer />
        </main>
    );
}
