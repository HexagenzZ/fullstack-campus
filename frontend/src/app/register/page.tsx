"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { register } from "@/lib/api";
import Link from "next/link";
import { FiMail, FiLock, FiUser, FiMoreHorizontal } from "react-icons/fi";

export default function RegisterPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [busy, setBusy] = useState(false);
    const [err, setErr] = useState<string | null>(null);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setErr(null);
        setBusy(true);
        try {
            await register(email, password);
            router.push("/login?registered=true");
        } catch (error: any) {
            setErr(error.message || "Registration failed");
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="auth-container">
            {/* Left Side: Form */}
            <div className="auth-form-side">
                <Link href="/" className="auth-logo hover:opacity-80 transition-opacity">
                    <div className="w-8 h-8 bg-[#53c2c1] rounded-lg flex items-center justify-center">
                        <div className="w-4 h-4 bg-white/30 rounded-sm"></div>
                    </div>
                    Mist Academy
                </Link>

                <div className="auth-form-content">
                    <div className="profile-circle">
                        <FiUser size={32} />
                    </div>

                    <h2 className="text-xl font-bold mb-8 text-center text-gray-800">Create Account</h2>

                    <form onSubmit={handleSubmit}>
                        <div className="input-with-icon">
                            <i><FiMail size={18} /></i>
                            <input
                                className="input"
                                type="email"
                                placeholder="EMAIL ADDRESS"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-with-icon">
                            <i><FiLock size={18} /></i>
                            <input
                                className="input"
                                type="password"
                                placeholder="CHOOSE PASSWORD"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-auth w-full text-white" disabled={busy}>
                            {busy ? "CREATING ACCOUNT..." : "REGISTER"}
                        </button>
                    </form>

                    {err && (
                        <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100 italic">
                            {err}
                        </div>
                    )}
                </div>

                <div className="text-gray-300 flex justify-center">
                    <FiMoreHorizontal size={24} />
                </div>
            </div>

            {/* Right Side: Visual */}
            <div className="auth-visual-side">
                <div
                    className="auth-visual-content"
                    style={{ backgroundImage: `url('/home/xenza/.gemini/antigravity/brain/c0b8cc3b-bf8a-43b6-bf90-8250f8933177/muichiro_mist_gradient_1769510388242.png')` }}
                >
                    <div className="auth-visual-text">
                        <h1 className="leading-none mb-6 text-[#53c2c1]">JOIN THE<br />MIST.</h1>
                        <p>
                            Master the art of discipline with our cutting-edge academic management. Unclouded, precise, and powerful.
                        </p>
                    </div>
                    <div className="absolute top-10 right-10 flex gap-8 text-xs font-bold text-white/70 uppercase tracking-widest z-20">
                        <Link href="/" className="hover:text-white transition-colors">About</Link>
                        <Link href="/" className="hover:text-white transition-colors">Download</Link>
                        <Link href="/" className="hover:text-white transition-colors">Pricing</Link>
                        <Link href="/" className="hover:text-white transition-colors">Contact</Link>
                        <Link href="/login" className="px-6 py-2 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-all font-bold">Sign In</Link>
                    </div>

                    <div className="absolute bottom-10 right-10 z-20 text-sm">
                        <span className="text-white/60">Already have an account? </span>
                        <Link href="/login" className="text-white font-bold hover:underline">Sign in now</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
