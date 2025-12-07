export default function Process() {
    const steps = [
        {
            number: "01",
            title: "Client Onboarding",
            description: "MSME signs a non-binding MoU; KYC & credit checks completed.",
        },
        {
            number: "02",
            title: "Audit & Proposal",
            description: "Audit team finalizes scope; we model cash flows and savings.",
        },
        {
            number: "03",
            title: "Investor Campaign",
            description: "Project goes live; investors subscribe via our portal; funds held in escrow.",
        },
        {
            number: "04",
            title: "Implementation",
            description: "Vendor installs equipment; commissioning & handover documented.",
        },
        {
            number: "05",
            title: "M&V & Repayment",
            description: "Automated meter data fuels monthly savings reports; MSME pays agreed share.",
        },
        {
            number: "06",
            title: "Completion",
            description: "After term, MSME gains full ownership and all savings.",
        },
    ];

    return (
        <section id="process" className="py-16 md:py-24 bg-accent/20 border-b-3 border-black">
            <div className="container px-4 md:px-8 max-w-screen-2xl">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-black tracking-tighter text-black sm:text-5xl uppercase">
                        How It Works
                    </h2>
                    <p className="mt-4 text-xl font-bold text-black">
                        A seamless process from onboarding to full ownership.
                    </p>
                </div>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {steps.map((step) => (
                        <div key={step.number} className="relative p-6 bg-white border-3 border-black shadow-neo hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all">
                            <span className="text-6xl font-black text-muted/40 absolute top-2 right-4 select-none">
                                {step.number}
                            </span>
                            <h3 className="text-xl font-black mb-2 relative z-10 uppercase">{step.title}</h3>
                            <p className="text-black font-medium relative z-10">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
