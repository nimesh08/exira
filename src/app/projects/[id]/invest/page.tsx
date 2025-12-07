import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import InvestForm from "./invest-form";

async function getProject(id: string) {
    const project = await prisma.project.findUnique({
        where: { id },
    });
    return project;
}

export default async function InvestPage({ params }: { params: { id: string } }) {
    const project = await getProject(params.id);

    if (!project) {
        return notFound();
    }

    return (
        <main className="min-h-screen bg-background flex flex-col">
            <Navbar />
            <div className="flex-1 container px-4 md:px-8 max-w-screen-md py-12 mx-auto">
                <Link href={`/projects/${params.id}`} className="inline-flex items-center text-sm font-bold hover:underline mb-8">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Project
                </Link>

                <InvestForm projectId={project.id} projectTitle={project.title} />
            </div>
            <Footer />
        </main>
    );
}
