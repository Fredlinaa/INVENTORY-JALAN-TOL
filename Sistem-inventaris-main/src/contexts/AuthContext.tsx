"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode, useMemo } from 'react';
import { useRouter } from 'next/navigation';

// Import AuthService (Kita akan buat ini nanti, ini menangani API call)
// import * as AuthService from '../services/AuthService'; 

// ----------------------------------------------------------------------
// 1. Tipe Data
// ----------------------------------------------------------------------

// Tipe data untuk user yang tersimpan di state
interface UserData {
    id: string;
    username: string;
    role: 'admin' | 'user' | 'guest'; // Sesuaikan dengan role Anda
    // Tambahkan properti user lainnya
}

// Tipe data untuk Context Value
interface AuthContextType {
    user: UserData | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (token: string, userData: UserData) => void; // Fungsi untuk menyimpan token/user
    logout: () => void; // Fungsi untuk menghapus token/user
    // Optional: Tambahkan fungsi login/register API jika tidak di component
    // signIn: (credentials: any) => Promise<void>; 
}

// ----------------------------------------------------------------------
// 2. Initial Context Value
// ----------------------------------------------------------------------

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ----------------------------------------------------------------------
// 3. Auth Provider Component
// ----------------------------------------------------------------------

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<UserData | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    // ----------------------------------------------------------------------
    // Efek samping: Muat state dari LocalStorage/Cookies saat aplikasi dimuat
    // ----------------------------------------------------------------------
    useEffect(() => {
        const storedToken = localStorage.getItem('jwtToken');
        const storedUser = localStorage.getItem('currentUser');

        if (storedToken && storedUser) {
            try {
                const userData: UserData = JSON.parse(storedUser);
                setToken(storedToken);
                setUser(userData);
            } catch (error) {
                console.error("Gagal parse stored user data:", error);
                // Jika data rusak, hapus
                localStorage.removeItem('jwtToken');
                localStorage.removeItem('currentUser');
            }
        }
        setIsLoading(false);
    }, []);

    // ----------------------------------------------------------------------
    // Fungsi Otentikasi
    // ----------------------------------------------------------------------

    // Dipanggil setelah login API sukses
    const login = (newToken: string, userData: UserData) => {
        localStorage.setItem('jwtToken', newToken);
        localStorage.setItem('currentUser', JSON.stringify(userData));
        setToken(newToken);
        setUser(userData);
        // router.push('/dashboard'); // Opsional: Redirect ke dashboard
    };

    // Dipanggil untuk logout
    const logout = () => {
        localStorage.removeItem('jwtToken');
        localStorage.removeItem('currentUser');
        setToken(null);
        setUser(null);
        // router.push('/login'); // Opsional: Redirect ke halaman login
    };

    // Gunakan useMemo untuk mencegah re-render yang tidak perlu
    const value = useMemo(() => ({
        user,
        token,
        isAuthenticated: !!token && !!user,
        isLoading,
        login,
        logout,
    }), [user, token, isLoading]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// ----------------------------------------------------------------------
// 4. Custom Hook useAuth
// ----------------------------------------------------------------------

// Ini akan dipindahkan ke file terpisah (useAuth.ts)
export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};