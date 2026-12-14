"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, CheckSquare, Users, LogOut, FileText, Package } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { userApi } from '../../lib/api';

interface UserProfile {
    id: string;
    name: string;
    role: 'Admin' | 'Teknisi';
}

export default function Sidebar() {
    const pathname = usePathname();
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    // Fetch user profile data
    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                setLoading(true);
                const response = await userApi.getProfile();
                setUserProfile(response.data);
            } catch (error) {
                console.error("Gagal mengambil data user:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchUserProfile();
    }, []);

    // Menu items berdasarkan role
    const getMenuItems = () => {
        const allMenuItems = [
            {
                href: '/dashboard',
                icon: BarChart3,
                label: 'Beranda',
                isActive: pathname === '/dashboard',
                roles: ['Admin', 'Teknisi'] as ('Admin' | 'Teknisi')[]
            },
            {
                href: '/inventaris',
                icon: CheckSquare,
                label: 'Inventaris',
                isActive: pathname.startsWith('/inventaris'),
                roles: ['Admin', 'Teknisi'] as ('Admin' | 'Teknisi')[]
            },
            {
                href: '/pengguna',
                icon: Users,
                label: 'Pengguna',
                isActive: pathname.startsWith('/pengguna'),
                roles: ['Admin'] as ('Admin' | 'Teknisi')[] // Hanya Admin
            },
            {
                href: '/laporan',
                icon: FileText,
                label: 'Laporan',
                isActive: pathname.startsWith('/laporan'),
                roles: ['Admin'] as ('Admin' | 'Teknisi')[] // Hanya Admin
            }
        ];

        // Filter menu items berdasarkan role user
        if (!userProfile) return allMenuItems; // Tampilkan semua saat loading
        
        return allMenuItems.filter(item => 
            item.roles.includes(userProfile.role)
        );
    };

    const menuItems = getMenuItems();

    // Handle logout
    const handleLogout = () => {
        localStorage.removeItem('authToken');
        // Hapus juga cookies jika ada
        document.cookie = 'authToken=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
        document.cookie = 'userRole=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
        window.location.href = '/login';
    };

    return (
        <aside className="w-auto bg-white border-r border-gray-200 h-screen flex flex-col">
            {/* Header */}
            <div className="p-6 border-b border-gray-100">
                <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                        <Image
                            src="/LogoJasaMarga.svg"
                            alt="Jasa Marga Logo"
                            width={32}
                            height={32}
                            className="w-8 h-8"
                        />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">Sistem Inventaris</h3>
                        <p className="text-sm text-gray-500">Rambu Jalan</p>
                    </div>
                </div>

                {/* User Info */}
                {/* {!loading && userProfile && (
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm font-medium text-gray-900">{userProfile.name}</p>
                        <div className="flex items-center justify-between mt-1">
                            <span className={`text-xs px-2 py-1 rounded-full capitalize ${
                                userProfile.role === 'Admin' 
                                    ? 'bg-purple-100 text-purple-800 border border-purple-200' 
                                    : 'bg-blue-100 text-blue-800 border border-blue-200'
                            }`}>
                                {userProfile.role}
                            </span>
                            <button
                                onClick={handleLogout}
                                className="text-xs text-gray-500 hover:text-gray-700 flex items-center"
                            >
                                <LogOut className="w-3 h-3 mr-1" />
                                Logout
                            </button>
                        </div>
                    </div>
                )} */}
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4">
                <ul className="space-y-1">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                                        item.isActive
                                            ? 'bg-gray-100 text-gray-900 font-bold'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-regular hover:font-bold'
                                    }`}
                                >
                                    <Icon className="w-5 h-5" />
                                    <span>{item.label}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Loading State */}
            {loading && (
                <div className="p-4">
                    <div className="animate-pulse">
                        <div className="h-4 bg-gray-200 rounded mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    </div>
                </div>
            )}
        </aside>
    );
}