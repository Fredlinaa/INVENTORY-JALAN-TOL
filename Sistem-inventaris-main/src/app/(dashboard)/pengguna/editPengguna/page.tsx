// src/app/(dashboard)/users/edit/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Save, Loader2, Eye, EyeOff } from "lucide-react";
import { Suspense } from "react";
import { userApi } from '../../../lib/api';

interface UserFormData {
    name: string;
    email: string;
    role: "Admin" | "Teknisi";
    phoneNumber: string;
    division: string;
    password: string;
    confirmPassword: string;
}

function EditContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const id = searchParams.get("id");

    const [formData, setFormData] = useState<UserFormData>({
        name: "",
        email: "",
        role: "Teknisi",
        phoneNumber: "",
        division: "",
        password: "",
        confirmPassword: ""
    });

    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // ✅ FETCH USER DATA FROM API
    useEffect(() => {
        if (id) {
            fetchUserData();
        }
    }, [id]);

    const fetchUserData = async () => {
        try {
            setIsFetching(true);
            const response = await userApi.getUserById(id!);

            console.log('📥 User data for edit:', response);

            if (response.status === 'success') {
                const user = response.data;
                setFormData({
                    name: user.name || "",
                    email: user.email || "",
                    role: user.role || "Teknisi",
                    phoneNumber: user.phoneNumber || "",
                    division: user.division || "",
                    password: "", // Password selalu kosong untuk keamanan
                    confirmPassword: ""
                });
            } else {
                throw new Error(response.message || 'Failed to fetch user data');
            }
        } catch (err) {
            console.error('Error fetching user data:', err);
            setError(err instanceof Error ? err.message : 'Terjadi kesalahan');
        } finally {
            setIsFetching(false);
        }
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        // Validation
        if (!formData.name || !formData.email) {
            setError('Nama dan email harus diisi');
            return;
        }

        // Password validation (jika diisi)
        if (formData.password || formData.confirmPassword) {
            if (formData.password.length < 6) {
                setError('Password harus minimal 6 karakter');
                return;
            }

            if (formData.password !== formData.confirmPassword) {
                setError('Password dan konfirmasi password tidak cocok');
                return;
            }
        }

        try {
            setIsLoading(true);

            // Prepare data untuk API
            const updateData: any = {
                name: formData.name,
                email: formData.email,
                role: formData.role,
                phoneNumber: formData.phoneNumber,
                division: formData.division
            };

            // Hanya kirim password jika diisi
            if (formData.password) {
                updateData.password = formData.password;
            }

            console.log("📤 Mengupdate data pengguna:", {
                id: id,
                ...updateData
            });

            // ✅ UPDATE USER DATA TO API
            const response = await userApi.updateUser(id!, updateData);

            console.log('✅ Update response:', response);

            if (response.status === 'success') {
                // Redirect ke halaman pengguna setelah berhasil update
                router.push("/pengguna");
            } else {
                throw new Error(response.message || 'Failed to update user');
            }

        } catch (err) {
            console.error('Error updating user:', err);
            setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat menyimpan');
        } finally {
            setIsLoading(false);
        }
    };

    // Loading state saat fetch data
    if (isFetching) {
        return (
            <div className="p-8 bg-white">
                <div className="flex justify-center items-center h-64">
                    <div className="text-center">
                        <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto" />
                        <p className="mt-4 text-gray-600">Memuat data pengguna...</p>
                    </div>
                </div>
            </div>
        );
    }

    // Error state saat fetch data
    if (error && isFetching) {
        return (
            <div className="p-8 bg-white">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-700">Error: {error}</p>
                    <div className="mt-4 flex space-x-3">
                        <button
                            onClick={() => router.back()}
                            className="px-4 py-2 text-sm border border-gray-300 rounded hover:bg-gray-50"
                        >
                            Kembali
                        </button>
                        <button
                            onClick={fetchUserData}
                            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                        >
                            Coba Lagi
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-8 bg-white">
            {/* Header */}
            <div className="mb-6">
                <button
                    onClick={() => router.back()}
                    className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors mb-4"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Kembali
                </button>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Edit Pengguna</h3>
                <p className="text-gray-600">
                    Perbarui informasi pengguna di bawah ini
                </p>
            </div>

            {/* Error Message */}
            {error && !isFetching && (
                <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-700 text-sm">{error}</p>
                </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Personal Information */}
                    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">
                            Informasi Pribadi
                        </h2>

                        <div className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                    Nama Lengkap *
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                    placeholder="Masukkan nama lengkap"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                    Email *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                    placeholder="email@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-1">
                                    Nomor Telepon
                                </label>
                                <input
                                    type="tel"
                                    id="phoneNumber"
                                    name="phoneNumber"
                                    value={formData.phoneNumber}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                    placeholder="+62 812-3456-7890"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Work Information */}
                    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">
                            Informasi Pekerjaan
                        </h2>

                        <div className="space-y-4">
                            <div>
                                <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                                    Role *
                                </label>
                                <select
                                    id="role"
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                >
                                    <option value="Teknisi">Teknisi</option>
                                    <option value="Admin">Admin</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="division" className="block text-sm font-medium text-gray-700 mb-1">
                                    Divisi
                                </label>
                                <input
                                    type="text"
                                    id="division"
                                    name="division"
                                    value={formData.division}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                    placeholder="Masukkan divisi"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Password Section */}
                <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">
                        Ubah Password
                    </h2>
                    <p className="text-sm text-gray-500 mb-4">
                        Kosongkan field password jika tidak ingin mengubah password.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                Password Baru
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none pr-10"
                                    placeholder="Masukkan password baru"
                                    minLength={6}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">Minimal 6 karakter</p>
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                                Konfirmasi Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none pr-10"
                                    placeholder="Konfirmasi password baru"
                                    minLength={6}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                                >
                                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-3 pt-6">
                    <button
                        type="button"
                        onClick={() => router.back()}
                        disabled={isLoading}
                        className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                    >
                        Batal
                    </button>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="flex items-center justify-center px-6 py-2.5 text-sm font-medium text-white bg-blue-500 rounded-lg shadow hover:bg-blue-600 transition-colors disabled:opacity-50"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                Menyimpan...
                            </>
                        ) : (
                            <>
                                <Save className="w-4 h-4 mr-2" />
                                Simpan Perubahan
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default function EditPenggunaPage() {
    return (
        <Suspense fallback={
            <div className="p-8 bg-white">
                <div className="flex justify-center items-center h-64">
                    <div className="text-center">
                        <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto" />
                        <p className="mt-4 text-gray-600">Memuat...</p>
                    </div>
                </div>
            </div>
        }>
            <EditContent />
        </Suspense>
    );
}