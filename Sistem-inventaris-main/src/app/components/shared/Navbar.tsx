// components/Navbar.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { User, LogOut, Menu, BarChart3, CheckSquare, Users, FileText } from "lucide-react";
import Link from "next/link";
import { userApi } from "../../lib/api";

interface UserProfile {
    id: string;
    name: string;
    role: 'Admin' | 'Teknisi'; // Tambahkan tipe role
}

export default function Navbar() {
    const [openUser, setOpenUser] = useState(false);
    const [openMenu, setOpenMenu] = useState(false);
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const menuRef = useRef<HTMLDivElement>(null);
    const userRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();

    // Fetch user profile data
    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                setLoading(true);
                const response = await userApi.getProfile();
                setUserProfile(response.data);
            } catch (error) {
                console.error("Gagal mengambil data user:", error);
                // Redirect ke login jika tidak bisa mengambil profile
                router.push('/login');
            } finally {
                setLoading(false);
            }
        };

        fetchUserProfile();
    }, [router]);

    // Menu items berdasarkan role
    const getMenuItems = () => {
        const baseItems = [
            { href: "/dashboard", label: "Beranda", icon: BarChart3, roles: ['Admin', 'Teknisi'] as ('Admin' | 'Teknisi')[] },
            { href: "/inventaris", label: "Inventaris", icon: CheckSquare, roles: ['Admin', 'Teknisi'] as ('Admin' | 'Teknisi')[] },
            { href: "/pengguna", label: "Pengguna", icon: Users, roles: ['Admin'] as ('Admin' | 'Teknisi')[] },
            { href: "/laporan", label: "Laporan", icon: FileText, roles: ['Admin'] as ('Admin' | 'Teknisi')[] },
        ];

        // Filter menu items berdasarkan role user
        return baseItems.filter(item =>
            userProfile && item.roles.includes(userProfile.role)
        );
    };

    // mapping path ke judul
    const pageTitleMap: Record<string, string> = {
        "/dashboard": "Beranda",
        "/inventaris": "Inventaris",
        "/pengguna": "Pengguna",
        "/laporan": "Laporan",
    };

    let title = "Dashboard";
    for (const key in pageTitleMap) {
        if (pathname.startsWith(key)) {
            title = pageTitleMap[key];
            break;
        }
    }

    // close dropdown kalau klik di luar
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpenMenu(false);
            }
            if (userRef.current && !userRef.current.contains(event.target as Node)) {
                setOpenUser(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Handle logout
    const handleLogout = () => {
        localStorage.removeItem('authToken');
        window.location.href = '/login';
    };

    const menuItems = getMenuItems();

    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm relative">
            {/* Left side */}
            <div className="flex items-center space-x-3">
                {/* Mobile Menu Button */}
                <div className="relative md:hidden" ref={menuRef}>
                    <button
                        className="p-2 rounded-lg hover:bg-gray-100"
                        onClick={() => setOpenMenu(!openMenu)}
                        disabled={loading}
                    >
                        <Menu className="w-6 h-6 text-gray-700" />
                    </button>

                    {openMenu && !loading && (
                        <div className="absolute left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                            {menuItems.map(({ href, label, icon: Icon }) => (
                                <Link
                                    key={href}
                                    href={href}
                                    className={`flex items-center px-4 py-2 text-sm ${pathname.startsWith(href)
                                        ? "bg-gray-100 font-semibold text-gray-900"
                                        : "text-gray-700 hover:bg-gray-50"
                                        }`}
                                    onClick={() => setOpenMenu(false)}
                                >
                                    <Icon className="w-4 h-4 mr-2" />
                                    {label}
                                </Link>
                            ))}
                        </div>
                    )}
                </div>

                <h1 className="text-lg font-semibold text-gray-800">
                    {loading ? "Memuat..." : title}
                </h1>
            </div>

            {/* Right side */}
            <div className="flex items-center space-x-4">
                {/* Role Badge
                {!loading && userProfile && (
                    <span className={`text-xs px-2 py-1 rounded-full capitalize ${userProfile.role === 'Admin'
                            ? 'bg-purple-100 text-purple-800 border border-purple-200'
                            : 'bg-blue-100 text-blue-800 border border-blue-200'
                        }`}>
                        {userProfile.role}
                    </span>
                )} */}

                {/* Avatar + Dropdown */}
                <div className="relative" ref={userRef}>
                    <button
                        onClick={() => setOpenUser(!openUser)}
                        className="flex items-center space-x-2 cursor-pointer hover:bg-gray-100 px-3 py-1 rounded-lg"
                        disabled={loading}
                    >
                        <User className="w-5 h-5 text-gray-600" />
                        <span className="text-sm font-medium text-gray-700">
                            {loading ? "Loading..." : userProfile?.name || "User"}
                        </span>
                    </button>

                    {openUser && !loading && userProfile && (
                        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                            {/* User Info */}
                            <div className="px-4 py-2 border-b border-gray-100">
                                <p className="text-sm font-medium text-gray-900">{userProfile.name}</p>
                                <p className="text-xs text-gray-500 capitalize">{userProfile.role}</p>
                            </div>

                            {/* Logout Button */}
                            <button
                                className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                onClick={handleLogout}
                            >
                                <LogOut className="w-4 h-4 mr-2 text-gray-600" />
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}