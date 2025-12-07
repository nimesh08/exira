import Link from "next/link";
import { ArrowRight, Leaf, TrendingUp } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-background pt-16 md:pt-24 lg:pt-32 pb-16 border-b-3 border-black">
            <div className="container px-4 md:px-8 max-w-screen-2xl">
                <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 items-center">
                    <div className="flex flex-col gap-6">
                        <div className="inline-flex items-center border-2 border-black bg-accent px-3 py-1 text-sm font-bold text-black w-fit shadow-neo-sm">
                            <Leaf className="mr-2 h-4 w-4" />
                            Sustainable Finance for India
                        </div>
                        <h1 className="text-5xl font-black tracking-tighter text-black sm:text-6xl md:text-7xl">
                            CROWDFUNDED ENERGY EFFICIENCY FOR <span className="text-primary underline decoration-4 underline-offset-4">MSMEs</span>
                        </h1>
                        <p className="text-lg font-medium text-black md:text-xl border-l-4 border-primary pl-4">
                            A digital aggregator channeling small investments into pay-as-you-save energy upgrades.
                            Retail savers earn stable returns while manufacturing MSMEs cut waste.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 mt-4">
                            <Link
                                href="#"
                                className="inline-flex h-14 items-center justify-center border-2 border-black bg-primary px-8 text-base font-bold text-black shadow-neo transition-all hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none"
                            >
                                Start Investing
                                <TrendingUp className="ml-2 h-5 w-5" />
                            </Link>
                            <Link
                                href="#"
                                className="inline-flex h-14 items-center justify-center border-2 border-black bg-white px-8 text-base font-bold text-black shadow-neo transition-all hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none hover:bg-muted"
                            >
                                For MSMEs
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </div>
                        <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t-3 border-black">
                            <div className="bg-white border-2 border-black p-4 shadow-neo-sm">
                                <p className="text-3xl font-black text-black">40%</p>
                                <p className="text-sm font-bold text-gray-600">Avoidable Waste</p>
                            </div>
                            <div className="bg-white border-2 border-black p-4 shadow-neo-sm">
                                <p className="text-3xl font-black text-black">₹100+</p>
                                <p className="text-sm font-bold text-gray-600">Min Investment</p>
                            </div>
                            <div className="bg-white border-2 border-black p-4 shadow-neo-sm">
                                <p className="text-3xl font-black text-black">12%</p>
                                <p className="text-sm font-bold text-gray-600">Target XIRR</p>
                            </div>
                        </div>
                    </div>
                    <div className="relative aspect-square lg:aspect-[4/3] border-3 border-black bg-white shadow-neo-lg flex items-center justify-center p-8">
                        {/* Placeholder for an image or illustration */}
                        <div className="absolute inset-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
                        <div className="relative z-10 p-8 text-center border-2 border-dashed border-black bg-accent/50 rotate-2">
                            <p className="text-black font-bold text-xl italic">
                                "High energy bills plague manufacturing MSMEs... <br />
                                Retail savers seek stable, impact-driven returns."
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
