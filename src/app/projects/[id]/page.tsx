import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import prisma from "@/lib/prisma";
import { ArrowLeft, CheckCircle2, MapPin, ShieldCheck, TrendingUp } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectStats from "./project-stats";

async function getProject(id: string) {
    // Mock data fallback
    if (id === "1") {
        return {
            id: "1",
            title: "Solar Upgrade for Textile Unit",
            description: "Replacing diesel generators with 50kW rooftop solar for a textile factory in Surat. This project will reduce carbon emissions by 40 tons annually and provide reliable power to the manufacturing unit.",
            targetAmount: 1500000,
            raisedAmount: 850000,
            returnRate: 12.5,
            minInvestment: 500,
            duration: 36,
            location: "Surat, Gujarat",
            risk: "Low",
            details: "The textile unit currently relies on diesel generators for 30% of its power needs due to grid instability. This solar installation will offset that usage, providing immediate cost savings. The repayment is secured by an escrow account linked to the company's main revenue stream.",
        };
    }

    const project = await prisma.project.findUnique({
        where: { id },
    });

    return project;
}

export default async function ProjectDetailsPage({ params }: { params: { id: string } }) {
    const project = await getProject(params.id);

    if (!project) {
        // For demo purposes, if not found in DB or mock, show not found
        // But since we are linking from mock list, we might need to handle that better.
        // For now, let's just show the mock data for id 1 if it fails.
        return notFound();
    }

    return (
        <main className="min-h-screen bg-background flex flex-col">
            <Navbar />
            <div className="flex-1 container px-4 md:px-8 max-w-screen-2xl py-12">
                <Link href="/projects" className="inline-flex items-center text-sm font-bold hover:underline mb-8">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Projects
                </Link>

                <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
                    <div className="lg:col-span-2 space-y-6 md:space-y-8">
                        <div className="bg-white border-3 border-black shadow-neo p-4 md:p-8">
                            <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
                                <h1 className="text-2xl md:text-4xl font-black uppercase">{project.title}</h1>
                                <span className="bg-accent border-2 border-black px-3 py-1 text-sm font-black uppercase shadow-sm whitespace-nowrap">
                                    {project.risk} Risk
                                </span>
                            </div>

                            <div className="flex items-center text-lg font-bold text-gray-500 mb-6">
                                <MapPin className="h-5 w-5 mr-2" />
                                {project.location}
                            </div>

                            <div className="h-64 bg-gray-200 border-3 border-black mb-8 flex items-center justify-center">
                                <span className="text-gray-400 font-bold uppercase tracking-widest">Project Image / Video</span>
                            </div>

                            <h2 className="text-2xl font-black uppercase mb-4">About the Project</h2>
                            <p className="text-lg font-medium text-gray-700 mb-6">
                                {project.description}
                            </p>
                            <p className="text-lg font-medium text-gray-700">
                                {(project as any).details || project.description}
                            </p>
                        </div>

                        <div className="bg-white border-3 border-black shadow-neo p-8">
                            <h2 className="text-2xl font-black uppercase mb-6">Key Highlights</h2>
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div className="flex items-start gap-3">
                                    <CheckCircle2 className="h-6 w-6 text-primary mt-1" />
                                    <div>
                                        <h3 className="font-bold uppercase">Verified Savings</h3>
                                        <p className="text-sm text-gray-600">Audited by KISEM partners.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <ShieldCheck className="h-6 w-6 text-primary mt-1" />
                                    <div>
                                        <h3 className="font-bold uppercase">Escrow Secured</h3>
                                        <p className="text-sm text-gray-600">Repayments routed via escrow.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <TrendingUp className="h-6 w-6 text-primary mt-1" />
                                    <div>
                                        <h3 className="font-bold uppercase">Stable Returns</h3>
                                        <p className="text-sm text-gray-600">Fixed monthly repayments.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-1">
                        <ProjectStats
                            projectId={project.id}
                            initialRaised={project.raisedAmount}
                            targetAmount={project.targetAmount}
                            minInvestment={project.minInvestment}
                            duration={project.duration}
                            returnRate={project.returnRate}
                        />
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
