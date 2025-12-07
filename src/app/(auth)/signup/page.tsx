"use default";
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function SignupPage() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        const res = await fetch("/api/auth/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password }),
        });

        if (res.ok) {
            router.push("/login");
        } else {
            const data = await res.json();
            setError(data.message || "Something went wrong");
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
            <Link href="/" className="absolute top-8 left-8 flex items-center text-sm font-bold hover:underline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
            </Link>
            <div className="w-full max-w-md bg-white border-3 border-black shadow-neo p-8">
                <h1 className="text-3xl font-black uppercase mb-6 text-center">Sign Up</h1>
                {error && (
                    <div className="bg-red-100 border-2 border-red-500 text-red-700 p-3 mb-4 text-sm font-bold">
                        {error}
                    </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold mb-1">Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full border-2 border-black p-2 focus:outline-none focus:ring-2 focus:ring-primary shadow-neo-sm"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border-2 border-black p-2 focus:outline-none focus:ring-2 focus:ring-primary shadow-neo-sm"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border-2 border-black p-2 focus:outline-none focus:ring-2 focus:ring-primary shadow-neo-sm"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-primary border-2 border-black py-3 font-black uppercase shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"
                    >
                        Create Account
                    </button>
                </form>
                <p className="mt-4 text-center text-sm font-medium">
                    Already have an account?{" "}
                    <Link href="/login" className="text-primary font-bold hover:underline">
                        Log in
                    </Link>
                </p>
            </div>
        </div>
    );
}
