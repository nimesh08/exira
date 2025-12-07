import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-black text-white border-t-3 border-black">
            <div className="container flex flex-col gap-8 py-8 md:py-12 px-4 md:px-8 max-w-screen-2xl">
                <div className="flex flex-col md:flex-row justify-between gap-8">
                    <div className="flex flex-col gap-2">
                        <span className="text-3xl font-black text-primary uppercase tracking-tighter">Exira</span>
                        <p className="text-sm text-gray-300 max-w-xs font-medium">
                            Crowdfunded energy-efficiency financing for India’s MSMEs.
                            Invest in a greener future.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
                        <div className="flex flex-col gap-2">
                            <h3 className="font-bold text-lg text-primary uppercase">Platform</h3>
                            <Link href="#problem" className="text-sm text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-4">Problem</Link>
                            <Link href="#solution" className="text-sm text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-4">Solution</Link>
                            <Link href="#process" className="text-sm text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-4">Process</Link>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="font-bold text-lg text-primary uppercase">Company</h3>
                            <Link href="#" className="text-sm text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-4">About Us</Link>
                            <Link href="#" className="text-sm text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-4">Contact</Link>
                            <Link href="#" className="text-sm text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-4">Privacy Policy</Link>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="font-bold text-lg text-primary uppercase">Connect</h3>
                            <Link href="#" className="text-sm text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-4">Twitter</Link>
                            <Link href="#" className="text-sm text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-4">LinkedIn</Link>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t-2 border-dashed border-gray-800 pt-8">
                    <p className="text-xs text-gray-500 font-bold uppercase">
                        © {new Date().getFullYear()} Exira. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
