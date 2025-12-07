import { CheckCircle2, FileText, Users, Wrench, BarChart3 } from "lucide-react";

export default function Solution() {
    return (
        <section id="solution" className="py-16 md:py-24 border-b-3 border-black">
            <div className="container px-4 md:px-8 max-w-screen-2xl">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl font-black tracking-tighter text-black sm:text-5xl mb-6 uppercase">
                            Our Solution: <br /><span className="text-primary underline decoration-4 underline-offset-4">Digital Aggregator</span>
                        </h2>
                        <p className="text-xl font-bold text-black mb-8 border-l-4 border-black pl-4">
                            We channel small investments (₹100+) into pay-as-you-save energy-efficiency upgrades for MSMEs, handling the complexity so you don't have to.
                        </p>
                        <div className="space-y-6">
                            <div className="flex gap-4 items-start">
                                <div className="mt-1 bg-primary border-2 border-black p-2 shadow-neo-sm h-fit">
                                    <CheckCircle2 className="h-6 w-6 text-black" />
                                </div>
                                <div>
                                    <h3 className="font-black text-xl uppercase">Audit & Validation</h3>
                                    <p className="text-black font-medium">KISEM and certified partners conduct free, detailed energy audits and baseline analyses.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 items-start">
                                <div className="mt-1 bg-accent border-2 border-black p-2 shadow-neo-sm h-fit">
                                    <FileText className="h-6 w-6 text-black" />
                                </div>
                                <div>
                                    <h3 className="font-black text-xl uppercase">Project Packaging</h3>
                                    <p className="text-black font-medium">We structure each opportunity—capex, projected kWh and ₹ savings, repayment schedule—and list it.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 items-start">
                                <div className="mt-1 bg-white border-2 border-black p-2 shadow-neo-sm h-fit">
                                    <Users className="h-6 w-6 text-black" />
                                </div>
                                <div>
                                    <h3 className="font-black text-xl uppercase">Crowd-Funding</h3>
                                    <p className="text-black font-medium">Retail investors fund projects via escrow; no minimum ticket beyond ₹100.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 items-start">
                                <div className="mt-1 bg-primary border-2 border-black p-2 shadow-neo-sm h-fit">
                                    <Wrench className="h-6 w-6 text-black" />
                                </div>
                                <div>
                                    <h3 className="font-black text-xl uppercase">Vendor Implementation</h3>
                                    <p className="text-black font-medium">Pre-vetted third-party vendors (EPC/OEMs) install equipment; ownership resides with our SPV.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 items-start">
                                <div className="mt-1 bg-accent border-2 border-black p-2 shadow-neo-sm h-fit">
                                    <BarChart3 className="h-6 w-6 text-black" />
                                </div>
                                <div>
                                    <h3 className="font-black text-xl uppercase">Repayment & Reconciliation</h3>
                                    <p className="text-black font-medium">MSMEs pay a share of verified savings. Investor returns align with actual performance via IoT dashboards.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-black rounded-none p-8 text-white border-3 border-black shadow-neo-lg relative overflow-hidden">

                        <h3 className="text-3xl font-black mb-6 relative z-10 uppercase text-primary">Why Exira?</h3>
                        <ul className="space-y-4 relative z-10">
                            <li className="flex items-center gap-3">
                                <div className="h-4 w-4 border-2 border-white bg-accent shadow-[2px_2px_0px_0px_#fff]"></div>
                                <span className="font-bold text-lg">No engineering or audit roles for us</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="h-4 w-4 border-2 border-white bg-accent shadow-[2px_2px_0px_0px_#fff]"></div>
                                <span className="font-bold text-lg">Escrow-backed security</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="h-4 w-4 border-2 border-white bg-accent shadow-[2px_2px_0px_0px_#fff]"></div>
                                <span className="font-bold text-lg">IoT-enabled M&V dashboards</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="h-4 w-4 border-2 border-white bg-accent shadow-[2px_2px_0px_0px_#fff]"></div>
                                <span className="font-bold text-lg">2–5 year contract terms</span>
                            </li>
                        </ul>

                        <div className="mt-10 pt-8 border-t-2 border-dashed border-white/30 relative z-10">
                            <p className="text-sm font-bold uppercase tracking-wider mb-2 text-white">Impact Goal</p>
                            <p className="text-4xl font-black text-accent shadow-black drop-shadow-md">ZERO UPFRONT COST</p>
                            <p className="text-lg font-medium text-gray-300">For MSMEs to go green</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
