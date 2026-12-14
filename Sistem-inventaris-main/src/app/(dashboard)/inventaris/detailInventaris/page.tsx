"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Edit, MapPin, Navigation, Ruler, Calendar, Package, AlertCircle, CheckCircle, Clock, Loader2, Trash2 } from "lucide-react";
import dynamic from "next/dynamic";
import { rambuApi } from '../../../lib/api';
import type { Rambu } from '../../../types/rambu';
import ConfirmDeleteModal from "../../../components/ui/ConfirmDeleteModal";

// Dynamic import untuk Map Component (disable SSR)
const MapComponent = dynamic(() => import("../../../components/ui/MapComponent"), {
    ssr: false,
    loading: () => (
        <div className="h-64 w-full rounded-lg border bg-gray-100 animate-pulse flex items-center justify-center">
            <p className="text-gray-500">Loading map...</p>
        </div>
    ),
});

// Interface untuk data inventaris - sesuaikan dengan model Prisma
interface Coordinate {
    lat: number;
    lng: number;
}

interface InventoryData {
    id: string;
    name: string;
    condition: 'Baik' | 'Rusak' | 'Perlu_Perbaikan' | 'Unknown';
    description: string | null;
    location: string;
    direction: string;
    signType: string | null;
    classification: string | null;
    quantity: number;
    inventoryType: 'point' | 'line';
    startLatitude: number;
    startLongitude: number;
    endLatitude: number | null;
    endLongitude: number | null;
    lengthMeters: number | null;
    installedDate: string | null;
    lastMaintenance: string | null;
    createdAt: string;
    updatedAt: string;
}

export default function DetailInventoryPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const id = searchParams.get('id');

    const [inventoryData, setInventoryData] = useState<InventoryData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [deleteModal, setDeleteModal] = useState<{
        isOpen: boolean;
        itemId: string | null;
        itemName: string;
    }>({
        isOpen: false,
        itemId: null,
        itemName: "",
    });
    const [isDeleting, setIsDeleting] = useState(false);

    // Fetch data dari API berdasarkan ID
    useEffect(() => {
        const fetchInventoryData = async () => {
            if (!id) {
                setError("ID tidak valid");
                setIsLoading(false);
                return;
            }

            try {
                setIsLoading(true);
                setError(null);

                // Gunakan endpoint get by ID yang sudah ada
                const response = await rambuApi.getRambuById(id);

                if (response.success) {
                    setInventoryData(mapRambuToInventoryData(response.data));
                } else {
                    throw new Error(response.message || 'Failed to fetch data');
                }
            } catch (err) {
                console.error('Error fetching inventory data:', err);
                setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat mengambil data');
            } finally {
                setIsLoading(false);
            }
        };

        fetchInventoryData();
    }, [id]);

    // Helper function untuk map data dari API
    const mapRambuToInventoryData = (rambu: Rambu): InventoryData => {
        return {
            id: rambu.id,
            name: rambu.name,
            condition: rambu.condition,
            description: rambu.description,
            location: rambu.location,
            direction: rambu.direction,
            signType: rambu.signType,
            classification: rambu.classification,
            quantity: rambu.quantity,
            inventoryType: rambu.inventoryType as 'point' | 'line',
            startLatitude: rambu.startLatitude,
            startLongitude: rambu.startLongitude,
            endLatitude: rambu.endLatitude,
            endLongitude: rambu.endLongitude,
            lengthMeters: rambu.lengthMeters,
            installedDate: rambu.installedDate,
            lastMaintenance: rambu.lastMaintenance,
            createdAt: rambu.createdAt,
            updatedAt: rambu.updatedAt
        };
    };

    const getConditionIcon = (condition: string) => {
        switch (condition) {
            case "Baik":
                return <CheckCircle className="w-5 h-5 text-green-600" />;
            case "Perlu_Perbaikan":
                return <Clock className="w-5 h-5 text-yellow-600" />;
            case "Rusak":
                return <AlertCircle className="w-5 h-5 text-red-600" />;
            default:
                return <Package className="w-5 h-5 text-gray-600" />;
        }
    };

    const getConditionColor = (condition: string) => {
        switch (condition) {
            case "Baik":
                return "text-green-800 bg-green-100 border-green-200";
            case "Perlu_Perbaikan":
                return "text-yellow-800 bg-yellow-100 border-yellow-200";
            case "Rusak":
                return "text-red-800 bg-red-100 border-red-200";
            default:
                return "text-gray-800 bg-gray-100 border-gray-200";
        }
    };

    const formatDate = (dateString: string | null) => {
        if (!dateString) return "-";
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });
        } catch {
            return "-";
        }
    };

    const handleEdit = () => {
        if (inventoryData) {
            router.push(`/inventaris/editInventaris?id=${inventoryData.id}`);
        }
    };

    const openDeleteModal = (id: string, name: string) => {
        setDeleteModal({
            isOpen: true,
            itemId: id,
            itemName: name,
        });
    };

    const closeDeleteModal = () => {
        setDeleteModal({
            isOpen: false,
            itemId: null,
            itemName: "",
        });
    };

    const handleDelete = async () => {
        if (!deleteModal.itemId) return;

        try {
            setIsDeleting(true);

            // Panggil API delete
            await rambuApi.deleteRambu(deleteModal.itemId);

            // Redirect ke halaman inventaris setelah berhasil hapus
            router.push('/inventaris');

        } catch (err) {
            console.error('Error deleting inventory:', err);
            alert('Gagal menghapus data: ' + (err instanceof Error ? err.message : 'Terjadi kesalahan'));
        } finally {
            setIsDeleting(false);
            closeDeleteModal();
        }
    };

    // Safe coordinate display
    const displayCoordinate = (lat: number, lng: number) => {
        return `${lat}, ${lng}`; // ✅ Tampilkan persis seperti di database
    };

    // Loading state
    if (isLoading) {
        return (
            <div className="p-8 bg-white min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="w-8 h-8 animate-spin text-blue-500 mx-auto mb-4" />
                    <p className="text-gray-600">Memuat data inventaris...</p>
                </div>
            </div>
        );
    }

    // Error state
    if (error || !inventoryData) {
        return (
            <div className="p-8 bg-white min-h-screen">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-2xl mx-auto">
                    <h3 className="text-red-800 font-semibold mb-2">Gagal memuat data</h3>
                    <p className="text-red-600 mb-4">{error || "Data tidak ditemukan"}</p>
                    <div className="flex space-x-3">
                        <button
                            onClick={() => router.back()}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            Kembali
                        </button>
                        <button
                            onClick={() => window.location.reload()}
                            className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
                        >
                            Coba Lagi
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // Prepare coordinates for map
    const position: Coordinate = {
        lat: inventoryData.startLatitude,
        lng: inventoryData.startLongitude
    };

    const endPosition: Coordinate | null = inventoryData.endLatitude && inventoryData.endLongitude ? {
        lat: inventoryData.endLatitude,
        lng: inventoryData.endLongitude
    } : null;

    return (
        <div className="p-8 bg-white min-h-screen">
            {/* Header */}
            <div className="mb-6">
                <div className="flex justify-between items-start">
                    <div>
                        <button
                            onClick={() => router.back()}
                            className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
                        >
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Kembali ke Dashboard
                        </button>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                            {inventoryData.name}
                        </h3>
                        <p className="text-gray-600">
                            Informasi lengkap inventaris rambu jalan
                        </p>
                    </div>
                    <div className="flex space-x-3">
                        <button
                            onClick={() => openDeleteModal(inventoryData.id, inventoryData.name)}
                            className="flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg shadow hover:bg-red-700 transition-colors"
                        >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Hapus
                        </button>
                        <button
                            onClick={handleEdit}
                            className="flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg shadow hover:bg-blue-700 transition-colors"
                        >
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                        </button>
                    </div>
                </div>
            </div>

            {/* Informasi Utama */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Card Informasi */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Informasi Umum */}
                    <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                                <Package className="w-5 h-5 mr-2 text-blue-600" />
                                Informasi Umum
                            </h4>
                        </div>
                        <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Nama Rambu
                                    </label>
                                    <p className="text-lg font-semibold text-gray-900">
                                        {inventoryData.name}
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Tipe Rambu
                                    </label>
                                    <p className="text-lg font-semibold text-gray-900">
                                        {inventoryData.signType || '-'}
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Klasifikasi
                                    </label>
                                    <p className="text-lg font-semibold text-gray-900">
                                        {inventoryData.classification || '-'}
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Arah
                                    </label>
                                    <p className="text-lg font-semibold text-gray-900">
                                        {inventoryData.direction}
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Jumlah
                                    </label>
                                    <p className="text-lg font-semibold text-gray-900">
                                        {inventoryData.quantity} unit
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Kondisi
                                    </label>
                                    <span className={`inline-flex items-center gap-2 px-3 py-1 text-sm font-medium rounded-full border ${getConditionColor(inventoryData.condition)}`}>
                                        {getConditionIcon(inventoryData.condition)}
                                        {inventoryData.condition.replace('_', ' ')}
                                    </span>
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Deskripsi
                                    </label>
                                    <p className="text-gray-700 leading-relaxed">
                                        {inventoryData.description || 'Tidak ada deskripsi'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Koordinat */}
                    <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                                <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                                Koordinat Lokasi
                            </h4>
                        </div>
                        <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        {inventoryData.inventoryType === "line" ? "Latitude Awal" : "Latitude"}
                                    </label>
                                    <p className="text-lg font-mono text-gray-900 bg-gray-50 p-2 rounded border">
                                        {inventoryData.startLatitude}
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        {inventoryData.inventoryType === "line" ? "Longitude Awal" : "Longitude"}
                                    </label>
                                    <p className="text-lg font-mono text-gray-900 bg-gray-50 p-2 rounded border">
                                        {inventoryData.startLongitude}
                                    </p>
                                </div>
                            </div>

                            {inventoryData.inventoryType === "line" && endPosition && (
                                <>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Latitude Akhir
                                            </label>
                                            <p className="text-lg font-mono text-gray-900 bg-gray-50 p-2 rounded border">
                                                {inventoryData.endLatitude || "-"}
                                            </p>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Longitude Akhir
                                            </label>
                                            <p className="text-lg font-mono text-gray-900 bg-gray-50 p-2 rounded border">
                                                {inventoryData.endLongitude || "-"}
                                            </p>
                                        </div>
                                    </div>

                                    {inventoryData.lengthMeters && (
                                        <div className="max-w-xs">
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Panjang
                                            </label>
                                            <div className="flex items-center space-x-2">
                                                <Ruler className="w-4 h-4 text-gray-400" />
                                                <p className="text-lg font-semibold text-gray-900">
                                                    {inventoryData.lengthMeters} meter
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* Sidebar - Informasi Tambahan */}
                <div className="space-y-6">
                    {/* Status & Timeline */}
                    <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                                <Calendar className="w-5 h-5 mr-2 text-blue-600" />
                                Timeline
                            </h4>
                        </div>
                        <div className="p-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Tanggal Instalasi
                                    </label>
                                    <div className="flex items-center space-x-2">
                                        <Calendar className="w-4 h-4 text-gray-400" />
                                        <p className="text-gray-900 font-medium">
                                            {formatDate(inventoryData.installedDate)}
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Pemeliharaan Terakhir
                                    </label>
                                    <div className="flex items-center space-x-2">
                                        <Calendar className="w-4 h-4 text-gray-400" />
                                        <p className="text-gray-900 font-medium">
                                            {formatDate(inventoryData.lastMaintenance)}
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Dibuat Pada
                                    </label>
                                    <div className="flex items-center space-x-2">
                                        <Calendar className="w-4 h-4 text-gray-400" />
                                        <p className="text-gray-900 font-medium">
                                            {formatDate(inventoryData.createdAt)}
                                        </p>
                                    </div>
                                </div>

                                {/* Status indicator */}
                                {/* <div className="pt-4 border-t border-gray-200">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Status
                                    </label>
                                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getConditionColor(inventoryData.condition)}`}>
                                        {getConditionIcon(inventoryData.condition)}
                                        <span className="ml-1">
                                            {inventoryData.condition === 'Baik' ? 'Aktif' :
                                                inventoryData.condition === 'Perlu_Perbaikan' ? 'Perlu Perbaikan' :
                                                    inventoryData.condition === 'Rusak' ? 'Nonaktif' : 'Tidak Diketahui'}
                                        </span>
                                    </div>
                                </div> */}
                            </div>
                        </div>
                    </div>

                    {/* Lokasi */}
                    <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                                <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                                Lokasi
                            </h4>
                        </div>
                        <div className="p-6">
                            <p className="text-gray-700 font-medium">
                                {inventoryData.location}
                            </p>
                            <p className="text-sm text-gray-500 mt-1">
                                {inventoryData.direction}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Peta Lokasi */}
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                        <Navigation className="w-5 h-5 mr-2 text-blue-600" />
                        Peta Lokasi
                    </h4>
                </div>
                <div className="p-6">
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {inventoryData.inventoryType === "point"
                                ? "Posisi di peta:"
                                : "Garis posisi di peta:"}
                        </label>
                    </div>

                    <div className="relative z-0">
                        <MapComponent
                            position={position}
                            endPosition={endPosition}
                            isLine={inventoryData.inventoryType === "line"}
                        />
                    </div>

                    <div className="mt-4 space-y-2">
                        <p className="text-sm text-gray-600">
                            <MapPin className="w-4 h-4 inline mr-1" />
                            <strong>
                                {inventoryData.inventoryType === "line" ? "Start:" : "Position:"}
                            </strong>
                            {displayCoordinate(inventoryData.startLatitude, inventoryData.startLongitude)}
                        </p>
                        {endPosition && inventoryData.inventoryType === "line" && (
                            <>
                                <p className="text-sm text-gray-600">
                                    <Navigation className="w-4 h-4 inline mr-1" />
                                    <strong>End:</strong> {displayCoordinate(endPosition.lat, endPosition.lng)}
                                </p>
                                {inventoryData.lengthMeters && (
                                    <p className="text-sm text-gray-600">
                                        <Ruler className="w-4 h-4 inline mr-1" />
                                        <strong>Panjang:</strong> {inventoryData.lengthMeters} meter
                                    </p>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Bottom Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-3 pt-6">
                <button
                    onClick={() => router.back()}
                    className="flex items-center justify-center px-6 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Kembali ke Dashboard
                </button>
                <button
                    onClick={() => openDeleteModal(inventoryData.id, inventoryData.name)}
                    className="flex items-center justify-center px-6 py-2.5 text-sm font-medium text-white bg-red-600 rounded-lg shadow hover:bg-red-700 transition-colors"
                >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Hapus Inventaris
                </button>
                <button
                    onClick={handleEdit}
                    className="flex items-center justify-center px-6 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg shadow hover:bg-blue-700 transition-colors"
                >
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Inventaris
                </button>
            </div>

            {/* Modal Konfirmasi Hapus */}
            <ConfirmDeleteModal
                isOpen={deleteModal.isOpen}
                onClose={closeDeleteModal}
                onConfirm={handleDelete}
                title="Hapus Inventaris"
                message={`Apakah Anda yakin ingin menghapus "${deleteModal.itemName}"? Tindakan ini tidak dapat dibatalkan.`}
                confirmText={isDeleting ? "Menghapus..." : "Ya, Hapus"}
                cancelText="Batal"
                disabled={isDeleting}
            />
        </div>
    );
}