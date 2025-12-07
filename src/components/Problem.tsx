import { AlertTriangle, Banknote, Lock } from "lucide-react";

export default function Problem() {
    return (
        <section id="problem" className="py-16 md:py-24 bg-accent/20 border-b-3 border-black">
            <div className="container px-4 md:px-8 max-w-screen-2xl">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-black tracking-tighter text-black sm:text-5xl uppercase">
                        The Problem
                    </h2>
                    <p className="mt-4 text-xl font-bold text-black">
                        A disconnect between energy efficiency potential and financing availability.
                    </p>
                </div>
                <div className="grid gap-8 md:grid-cols-3">
                    <div className="bg-white p-8 border-3 border-black shadow-neo hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all">
                        <div className="h-16 w-16 border-2 border-black bg-red-400 text-black flex items-center justify-center mb-6 shadow-neo-sm">
                            <AlertTriangle className="h-8 w-8" />
                        </div>
                        <h3 className="text-2xl font-black mb-3 uppercase">High Energy Waste</h3>
                        <p className="text-black font-medium">
                            High energy bills plague manufacturing MSMEs in India. Up to <strong>40% of consumption is avoidable waste</strong>, eating into margins.
                        </p>
                    </div>
                    <div className="bg-white p-8 border-3 border-black shadow-neo hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all">
                        <div className="h-16 w-16 border-2 border-black bg-orange-400 text-black flex items-center justify-center mb-6 shadow-neo-sm">
                            <Lock className="h-8 w-8" />
                        </div>
                        <h3 className="text-2xl font-black mb-3 uppercase">Capital Constraints</h3>
                        <p className="text-black font-medium">
                            Despite identified savings, &gt;60% of MSMEs don’t implement upgrades due to <strong>upfront capital constraints</strong> and collateral-heavy bank loans.
                        </p>
                    </div>
                    <div className="bg-white p-8 border-3 border-black shadow-neo hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all">
                        <div className="h-16 w-16 border-2 border-black bg-blue-400 text-black flex items-center justify-center mb-6 shadow-neo-sm">
                            <Banknote className="h-8 w-8" />
                        </div>
                        <h3 className="text-2xl font-black mb-3 uppercase">Limited Green Assets</h3>
                        <p className="text-black font-medium">
                            Retail savers seek stable, impact-driven returns but <strong>lack access to tangible green-asset investments</strong> beyond generic funds.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
