export default function BusinessModel() {
    return (
        <section id="business-model" className="py-16 md:py-24 border-b-3 border-black">
            <div className="container px-4 md:px-8 max-w-screen-2xl">
                <div className="grid lg:grid-cols-2 gap-16">
                    <div>
                        <h2 className="text-4xl font-black tracking-tighter text-black sm:text-5xl mb-8 uppercase">
                            Business Model & Economics
                        </h2>
                        <div className="overflow-hidden border-3 border-black shadow-neo">
                            <table className="w-full text-sm text-left">
                                <thead className="bg-primary text-black border-b-3 border-black">
                                    <tr>
                                        <th className="px-6 py-4 font-black uppercase text-lg border-r-3 border-black">Revenue Stream</th>
                                        <th className="px-6 py-4 font-black uppercase text-lg">Details</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y-3 divide-black bg-white">
                                    <tr>
                                        <td className="px-6 py-4 font-bold border-r-3 border-black">Platform Fee</td>
                                        <td className="px-6 py-4 text-black font-medium">1–2% of project value, collected upfront at funding</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 font-bold border-r-3 border-black">Savings Share</td>
                                        <td className="px-6 py-4 text-black font-medium">20–40% of annual energy-cost savings over contract term</td>
                                    </tr>
                                    <tr>
                                        <td className="px-6 py-4 font-bold border-r-3 border-black">Asset-Mgmt Fee</td>
                                        <td className="px-6 py-4 text-black font-medium">1% p.a. on outstanding AUM (investor balances)</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="bg-accent text-black p-8 border-3 border-black shadow-neo-lg">
                        <h3 className="text-3xl font-black mb-6 uppercase">Illustrative Case</h3>
                        <div className="space-y-6">
                            <div className="flex justify-between border-b-3 border-black pb-4">
                                <span className="text-black font-bold text-lg">Project Capex</span>
                                <span className="font-black text-xl">₹8 Lakhs</span>
                            </div>
                            <div className="flex justify-between border-b-3 border-black pb-4">
                                <span className="text-black font-bold text-lg">Annual Savings</span>
                                <span className="font-black text-xl">₹2 Lakhs</span>
                            </div>
                            <div className="pt-2">
                                <h4 className="font-black text-black mb-4 uppercase text-lg">Typical Margin</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-white border-3 border-black p-4 shadow-neo-sm">
                                        <p className="text-xs font-bold uppercase mb-1">Immediate Cash</p>
                                        <p className="text-2xl font-black">15–25% IRR</p>
                                        <p className="text-xs font-bold">to SPV</p>
                                    </div>
                                    <div className="bg-white border-3 border-black p-4 shadow-neo-sm">
                                        <p className="text-xs font-bold uppercase mb-1">Recurring</p>
                                        <p className="text-2xl font-black">~12% XIRR</p>
                                        <p className="text-xs font-bold">to Investors</p>
                                    </div>
                                </div>
                            </div>
                            <p className="text-sm font-bold italic mt-4 border-t-2 border-dashed border-black pt-4">
                                * MSME pays 80% of savings (₹1.6 L/yr for 4 yrs). Platform earns fees + share of savings.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
