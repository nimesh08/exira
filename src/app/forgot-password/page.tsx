"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/auth/forgot-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            if (res.ok) {
                setSubmitted(true);
            } else {
                alert("Something went wrong. Please try again.");
            }
        } catch (error) {
            console.error(error);
            alert("An error occurred.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md bg-white border-3 border-black shadow-neo p-8">
                <Link href="/login" className="inline-flex items-center text-sm font-bold hover:underline mb-6">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Login
                </Link>

                <h1 className="text-3xl font-black uppercase mb-2">Forgot Password?</h1>
                <p className="text-gray-600 font-medium mb-8">
                    Enter your email address and we'll send you a link to reset your password.
                </p>

                {submitted ? (
                    <div className="bg-green-100 border-2 border-green-600 p-4 text-center">
                        <p className="font-bold text-green-800 uppercase mb-2">Check your email</p>
                        <p className="text-sm text-green-700 font-medium">
                            If an account exists for <strong>{email}</strong>, we have sent a password reset link.
                        </p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="email" className="block text-sm font-bold uppercase mb-2">
                                Email Address
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full border-2 border-black p-3 pl-10 font-medium focus:outline-none focus:shadow-neo-sm transition-shadow"
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary border-2 border-black py-3 font-black uppercase shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? "Sending..." : "Send Reset Link"}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
