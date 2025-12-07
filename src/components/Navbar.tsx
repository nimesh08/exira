"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const { data: session } = useSession();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 w-full border-b-3 border-black bg-background">
            <div className="container flex h-20 max-w-screen-2xl items-center justify-between px-4 md:px-8">
                <div className="flex items-center">
                    <button
                        className="mr-4 md:hidden"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                    <Link href="/" className="mr-8 flex items-center space-x-2">
                        <span className="font-black text-2xl tracking-tighter border-2 border-black px-2 py-1 bg-primary shadow-neo-sm">Exira</span>
                    </Link>
                    <div className="hidden md:flex gap-8 items-center text-sm font-bold text-black">
                        <Link href="/projects" className="hover:underline decoration-2 underline-offset-4">Projects</Link>
                        <Link href="/#problem" className="hover:underline decoration-2 underline-offset-4">Problem</Link>
                        <Link href="/#solution" className="hover:underline decoration-2 underline-offset-4">Solution</Link>
                        <Link href="/#process" className="hover:underline decoration-2 underline-offset-4">How It Works</Link>
                        <Link href="/#business-model" className="hover:underline decoration-2 underline-offset-4">Business Model</Link>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    {session ? (
                        <>
                            <Link href="/dashboard" className="text-sm font-bold hover:underline decoration-2 underline-offset-4 hidden sm:block">
                                Dashboard
                            </Link>
                            <button
                                onClick={() => signOut({ callbackUrl: "/" })}
                                className="text-sm font-bold hover:underline decoration-2 underline-offset-4 hidden sm:block"
                            >
                                Logout
                            </button>
                            <div className="h-10 w-10 rounded-full bg-primary border-2 border-black flex items-center justify-center font-black shadow-neo-sm">
                                {session.user?.name?.[0] || "U"}
                            </div>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className="text-sm font-bold hover:underline decoration-2 underline-offset-4 hidden sm:block">
                                Login
                            </Link>
                            <Link href="/signup" className="inline-flex h-10 items-center justify-center border-2 border-black bg-primary px-6 py-2 text-sm font-bold text-black shadow-neo transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black">
                                Get Started
                            </Link>
                        </>
                    )}
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden border-t-2 border-black bg-background p-4 flex flex-col gap-4">
                    <Link href="/projects" className="text-lg font-bold hover:underline" onClick={() => setIsMenuOpen(false)}>Projects</Link>
                    <Link href="/#problem" className="text-lg font-bold hover:underline" onClick={() => setIsMenuOpen(false)}>Problem</Link>
                    <Link href="/#solution" className="text-lg font-bold hover:underline" onClick={() => setIsMenuOpen(false)}>Solution</Link>
                    <Link href="/#process" className="text-lg font-bold hover:underline" onClick={() => setIsMenuOpen(false)}>How It Works</Link>
                    <Link href="/#business-model" className="text-lg font-bold hover:underline" onClick={() => setIsMenuOpen(false)}>Business Model</Link>
                    <hr className="border-black" />
                    {session ? (
                        <>
                            <Link href="/dashboard" className="text-lg font-bold hover:underline" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
                            <button onClick={() => { signOut({ callbackUrl: "/" }); setIsMenuOpen(false); }} className="text-lg font-bold hover:underline text-left">Logout</button>
                        </>
                    ) : (
                        <Link href="/login" className="text-lg font-bold hover:underline" onClick={() => setIsMenuOpen(false)}>Login</Link>
                    )}
                </div>
            )}
        </nav>
    );
}
