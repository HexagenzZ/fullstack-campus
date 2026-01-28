"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getToken } from "@/utils/auth";
import { useRouter } from "next/navigation";
import { FiMenu, FiUser, FiArrowRight, FiMousePointer } from "react-icons/fi";

export default function LandingPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = getToken();
        if (token) {
            router.push("/dashboard");
        } else {
            setLoading(false);
        }
    }, [router]);

    if (loading) return null;

    return (
        <div className="bg-[var(--background)] min-h-screen relative overflow-hidden font-sans">

            {/* Floating Nav Elements */}
            <div className="nav-pill">
                <FiMenu size={20} />
                <span>Home</span>
            </div>

            <div className="nav-auth">
                <span className="text-gray-500">No Account?</span>
                <Link href="/register" className="text-[var(--primary)] font-bold hover:underline">
                    Sign Up
                </Link>
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200">
                    <FiUser size={16} />
                </div>
            </div>

            {/* Main Bento Layout */}
            <div className="bento-section">

                {/* Left Column: Text */}
                <div className="bento-hero-text">
                    <div className="flex items-center gap-3 mb-6 text-gray-500 font-medium">
                        <span className="w-8 h-[2px] bg-gray-400"></span>
                        Making Student Life Easier
                    </div>

                    <h1 className="text-5xl md:text-[5.5rem] font-black text-[#111820] tracking-tighter leading-[0.9] mb-8">
                        MIST <br />
                        <span className="text-[#53c2c1]">ACADEMY</span>
                    </h1>

                    <Link
                        href="/login"
                        className="btn bg-[var(--primary)] hover:bg-[#45a7a6] text-white px-10 py-4 rounded-xl font-bold text-lg shadow-lg shadow-[#53c2c1]/20 inline-block"
                    >
                        Log In
                    </Link>
                </div>

                {/* Right Column: Bento Grid */}
                <div className="bento-grid">
                    <div className="bento-item-large">
                        <img src="/assets/student_vertical.png" alt="Student working" />
                    </div>

                    <div className="bento-card-blue cursor-pointer group">
                        <h3 className="text-3xl font-bold leading-tight">
                            Learn More<br />
                            About The<br />
                            Program.
                        </h3>
                        <div className="self-end">
                            <FiArrowRight size={32} className="group-hover:translate-x-2 transition-transform" />
                        </div>
                    </div>

                    <div className="bento-item-small">
                        <img src="/assets/students_group.png" alt="Students group" />
                    </div>
                </div>
            </div>

        </div>
    );
}
