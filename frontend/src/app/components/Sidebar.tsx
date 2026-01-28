"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { removeToken } from "@/utils/auth";
import {
    FiGrid,
    FiFileText,
    FiUsers,
    FiBookOpen,
    FiLayers,
    FiTrendingUp,
    FiSettings,
    FiLogOut,
    FiSearch,
    FiActivity
} from "react-icons/fi";

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const sections = [
        {
            title: "Academy",
            links: [
                { href: "/dashboard", label: "Dashboard", icon: <FiGrid size={18} /> },
            ]
        },
        {
            title: "Service",
            links: [
                { href: "/mahasiswa", label: "Mahasiswa", icon: <FiUsers size={18} /> },
                { href: "/matakuliah", label: "Matakuliah", icon: <FiBookOpen size={18} /> },
                { href: "/kelas", label: "Kelas", icon: <FiLayers size={18} /> },
            ]
        }
    ];

    const handleLogout = () => {
        removeToken();
        router.push("/login");
    };

    return (
        <aside className="sidebar-v2">
            <div className="sidebar-logo">
                <div className="logo-icon bg-[#53c2c1] shadow-[#53c2c1]/20">
                    <div className="w-4 h-4 bg-white/30 rounded-sm transform rotate-45"></div>
                </div>
                <span className="font-black text-xl tracking-tight text-white uppercase italic">Mist</span>
            </div>

            <div className="sidebar-content">
                {sections.map((section) => (
                    <div key={section.title} className="sidebar-section">
                        <h3 className="sidebar-section-title">{section.title}</h3>
                        <nav>
                            {section.links.map((link) => {
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={`sidebar-link ${isActive ? "active" : ""}`}
                                    >
                                        {link.icon}
                                        <span>{link.label}</span>
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>
                ))}
            </div>

            <div className="sidebar-footer">
                <Link href="#" className="sidebar-link">
                    <FiSettings size={18} />
                    <span>Settings</span>
                </Link>
                <button
                    onClick={handleLogout}
                    className="sidebar-link w-full text-left text-red-400 hover:bg-red-900/20 hover:text-red-300"
                >
                    <FiLogOut size={18} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
}
