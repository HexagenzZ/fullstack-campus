"use client";

import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import Link from "next/link";
import { FiSearch, FiBell, FiChevronRight } from "react-icons/fi";

function TopHeader() {
    const pathname = usePathname();
    const segments = pathname?.split("/").filter(Boolean) || [];

    return (
        <header className="top-header">
            <div className="header-left">
                <FiSearch size={18} />
                <div className="flex items-center gap-2">
                    <Link href="/dashboard" className="hover:text-gray-900 transition-colors">Home</Link>
                    {segments.map((segment, i) => (
                        <div key={i} className="flex items-center gap-2">
                            <FiChevronRight size={14} className="text-gray-400" />
                            <span className="capitalize text-gray-900 font-medium">{segment}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="header-right">
                <div className="icon-button">
                    <FiSearch size={18} />
                </div>
                <div className="icon-button relative">
                    <FiBell size={18} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-white"></span>
                </div>

                <div className="user-profile">
                    <div className="text-right mr-3 hidden sm:block">
                        <div className="text-[14px] font-black text-gray-900 tracking-tight">Admin</div>
                    </div>
                    <div className="relative">
                        <img
                            src="https://ui-avatars.com/api/?name=Admin&background=2563eb&color=fff"
                            alt="User"
                            className="avatar w-9 h-9 border-none shadow-sm"
                        />
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></span>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default function LayoutShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    const isFullPage =
        pathname === "/" ||
        pathname === "/login" ||
        pathname === "/register" ||
        pathname === "/verify-otp";

    if (isFullPage) {
        return (
            <main className="min-h-screen bg-[var(--background)] w-full block">
                {children}
            </main>
        );
    }

    return (
        <div className="flex">
            <Sidebar />
            <div className="main-wrapper flex-1">
                <TopHeader />
                <main className="page-container">
                    {children}
                </main>
            </div>
        </div>
    );
}
