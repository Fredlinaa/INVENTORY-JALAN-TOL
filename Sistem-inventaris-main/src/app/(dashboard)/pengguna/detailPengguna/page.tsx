// src/app/(dashboard)/users/detail/page.tsx
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState, useEffect } from "react";
import { ArrowLeft, Edit, Mail, Phone, Building, Calendar, User, Trash2, Loader2 } from "lucide-react";
import ConfirmDeleteModal from "../../../components/ui/ConfirmDeleteModal";
import { userApi } from '../../../lib/api';

interface User {
    id: string;
    name: string;
    email: string;
    role: "Admin" | "Teknisi";
    phoneNumber?: string;
    division?: string;
    createdAt: string;
    updatedAt: string;
}

function DetailContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const id = searchParams.get("id");

    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [deleteModal, setDeleteModal] = useState<{
        isOpen: boolean;
        userId: string | null;
        userName: string;
    }>({
        isOpen: false,
        userId: null,
        userName: "",
    });

    // ✅ FETCH USER DATA FROM API
    useEffect(() => {
        if (id) {
            fetchUserDetail();
        }
    }, [id]);

    const fetchUserDetail = async () => {
        try {
            setIsLoading(true);
            const response = await userApi.getUserById(id!);

            console.log('📥 User detail response:', response);

            if (response.status === 'success') {
                setUser(response.data);
            } else {
                throw new Error(response.message || 'Failed to fetch user details');
            }
        } catch (err) {
            console.error('Error fetching user detail:', err);
            setError(err instanceof Error ? err.message : 'Terjadi kesalahan');
        } finally {
            setIsLoading(false);
        }
    };

    const openDeleteModal = () => {
        if (user) {
            setDeleteModal({
                isOpen: true,
                userId: user.id,
                userName: user.name,
            });
        }
    };

    const closeDeleteModal = () => {
        setDeleteModal({
            isOpen: false,
            userId: null,
            userName: "",
        });
    };

    const handleDelete = async () => {
        if (deleteModal.userId) {
            try {
                const response = await userApi.deleteUser(deleteModal.userId);

                if (response.status === 'success') {
                    closeDeleteModal();
                    router.push("/pengguna");
                } else {
                    throw new Error(response.message || 'Failed to delete user');
                }
            } catch (err) {
                console.error('Error deleting user:', err);
                setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat menghapus');
            }
        }
    };

    // Loading state
    if (isLoading) {
        return (
            <div className="p-8 bg-white">
                <div className="flex justify-center items-center h-64">
                    <div className="text-center">
                        <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto" />
                        <p className="mt-4 text-gray-600">Memuat detail pengguna...</p>
                    </div>
                </div>
            </div>
        );
    }

    // Error state
    if (error || !user) {
        return (
            <div className="p-8 bg-white">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-700">
                        {error || 'Data pengguna tidak ditemukan'}
                    </p>
                    <div className="mt-4 flex space-x-3">
                        <button
                            onClick={() => router.back()}
                            className="px-4 py-2 text-sm border border-gray-300 rounded hover:bg-gray-50"
                        >
                            Kembali
                        </button>
                        <button
                            onClick={fetchUserDetail}
                            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                        >
                            Coba Lagi
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // Helper function untuk role color
    const getRoleColor = (role: string) => {
        return role === 'Admin'
            ? 'text-purple-600 bg-purple-50'
            : 'text-blue-600 bg-blue-50';
    };

    return (
        <div className="p-8 bg-white">
            {/* Header */}
            <div className="mb-6 flex justify-between items-center">
                <div>
                    <button
                        onClick={() => router.back()}
                        className="flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors mb-2"
                    >
                        <ArrowLeft className="w-4 h-4 mr-1" />
                        Kembali
                    </button>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Detail Pengguna</h3>
                    <p className="text-gray-600 hidden sm:block">
                        Berikut adalah detail informasi pengguna yang dipilih:
                    </p>
                </div>
                <div className="flex space-x-3">
                    <button
                        onClick={openDeleteModal}
                        className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Hapus
                    </button>
                    <button
                        onClick={() => router.push(`/pengguna/editPengguna?id=${user.id}`)}
                        className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors"
                    >
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                    </button>
                </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Column - Personal Info */}
                <div className="space-y-6">
                    {/* Personal Info Card */}
                    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                            <User className="w-5 h-5 mr-2" />
                            Informasi Pribadi
                        </h2>

                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-medium text-gray-500">
                                    ID Pengguna
                                </label>
                                <p className="mt-1 text-base text-gray-900 font-mono">
                                    #{user.id.slice(-6).toUpperCase()}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-500">
                                    Nama Lengkap
                                </label>
                                <p className="mt-1 text-base text-gray-900">{user.name}</p>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-500">
                                    Email
                                </label>
                                <p className="mt-1 text-base text-gray-900 flex items-center">
                                    <Mail className="w-4 h-4 mr-2 text-gray-400" />
                                    {user.email}
                                </p>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-500">
                                    Nomor Telepon
                                </label>
                                <p className="mt-1 text-base text-gray-900 flex items-center">
                                    <Phone className="w-4 h-4 mr-2 text-gray-400" />
                                    {user.phoneNumber || 'Tidak ada'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Work Info */}
                <div className="space-y-6">
                    {/* Work Info Card */}
                    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                            <Building className="w-5 h-5 mr-2" />
                            Informasi Pekerjaan
                        </h2>

                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-medium text-gray-500">
                                    Role
                                </label>
                                <div className="mt-1">
                                    <span
                                        className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${getRoleColor(user.role)}`}
                                    >
                                        {user.role}
                                    </span>
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-500">
                                    Divisi
                                </label>
                                <p className="mt-1 text-base text-gray-900 flex items-center">
                                    <Building className="w-4 h-4 mr-2 text-gray-400" />
                                    {user.division || 'Tidak ditentukan'}
                                </p>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-500">
                                    Tanggal Dibuat
                                </label>
                                <p className="mt-1 text-base text-gray-900 flex items-center">
                                    <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                                    {new Date(user.createdAt).toLocaleDateString("id-ID", {
                                        day: "numeric",
                                        month: "long",
                                        year: "numeric",
                                    })}
                                </p>
                            </div>

                            <div>
                                <label className="text-sm font-medium text-gray-500">
                                    Terakhir Diupdate
                                </label>
                                <p className="mt-1 text-base text-gray-900 flex items-center">
                                    <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                                    {new Date(user.updatedAt).toLocaleDateString("id-ID", {
                                        day: "numeric",
                                        month: "long",
                                        year: "numeric",
                                    })}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal Konfirmasi Hapus */}
            <ConfirmDeleteModal
                isOpen={deleteModal.isOpen}
                onClose={closeDeleteModal}
                onConfirm={handleDelete}
                title="Hapus Pengguna"
                message={`Apakah Anda yakin ingin menghapus pengguna "${deleteModal.userName}"? Tindakan ini tidak dapat dibatalkan.`}
                confirmText="Ya, Hapus"
                cancelText="Batal"
            />
        </div>
    );
}

export default function DetailPenggunaPage() {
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
            <DetailContent />
        </Suspense>
    );
}