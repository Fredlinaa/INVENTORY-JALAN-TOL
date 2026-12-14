// src/app/(dashboard)/dashboard/page.tsx
"use client";

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Package, MapPin, CheckCircle, Filter, Navigation } from 'lucide-react';
import AddButton from "../../components/ui/AddButton";
import DashboardMap from "../../components/ui/DashboardMap";
import { rambuApi } from '../../lib/api';
import type { InventoryItem, Rambu } from '../../types/rambu';

// Helper function to map API data
function mapRambuToInventoryItem(rambu: Rambu): InventoryItem {
    const getConditionColor = (condition: string) => {
        switch (condition) {
            case 'Baik':
                return 'text-green-600 bg-green-50';
            case 'Rusak':
                return 'text-red-600 bg-red-50';
            case 'Perlu_Perbaikan':
                return 'text-yellow-600 bg-yellow-50';
            default:
                return 'text-gray-600 bg-gray-50';
        }
    };

    return {
        id: rambu.id,
        name: rambu.name,
        condition: rambu.condition,
        conditionColor: getConditionColor(rambu.condition),
        location: rambu.location,
        description: rambu.description || 'Tidak ada deskripsi',
        quantity: rambu.quantity,
        signType: rambu.signType,
        direction: rambu.direction,
        classification: rambu.classification,
        inventoryType: rambu.inventoryType,
        startLatitude: rambu.startLatitude,
        startLongitude: rambu.startLongitude,
        endLatitude: rambu.endLatitude,
        endLongitude: rambu.endLongitude,
        lengthMeters: rambu.lengthMeters,
    };
}

// Helper untuk format koordinat
function displayCoordinate(coord: { lat: number; lng: number }) {
    return `Lat: ${coord.lat}, Lng: ${coord.lng}`;
}

export default function DashboardPage() {
    const router = useRouter();

    const [data, setData] = useState<InventoryItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [mapKey, setMapKey] = useState(0); // Key untuk force remount map

    // Filter states
    const [signTypeFilter, setSignTypeFilter] = useState<string>('Semua Tipe');
    const [directionFilter, setDirectionFilter] = useState<string>('Semua Arah');
    const [nameFilter, setNameFilter] = useState<string>('Semua Nama');
    const [searchFilter, setSearchFilter] = useState<string>('');

    // Fetch data from API
    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);
                setError(null);

                const response = await rambuApi.getAllRambu();

                if (response.success) {
                    const inventoryItems = response.data.map(mapRambuToInventoryItem);
                    setData(inventoryItems);
                    // Force remount map setelah data berhasil di-fetch
                    setMapKey(prev => prev + 1);
                } else {
                    throw new Error(response.message || 'Failed to fetch data');
                }
            } catch (err) {
                console.error('Error fetching data:', err);
                setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat mengambil data');
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);

    // Re-fetch data ketika kembali dari halaman lain (untuk handle back navigation)
    useEffect(() => {
        const handleVisibilityChange = () => {
            // Refresh data ketika tab visible kembali
            if (document.visibilityState === 'visible') {
                const fetchData = async () => {
                    try {
                        const response = await rambuApi.getAllRambu();
                        if (response.success) {
                            const inventoryItems = response.data.map(mapRambuToInventoryItem);
                            setData(inventoryItems);
                            // Delay mapKey increment untuk ensure cleanup selesai
                            setTimeout(() => {
                                setMapKey(prev => prev + 1);
                            }, 100);
                        }
                    } catch (err) {
                        console.error('Error refreshing data:', err);
                    }
                };
                fetchData();
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);

        // Cleanup
        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, []);

    // Get unique values for filters - handle null values dan buat key unik
    const uniqueSignTypes = useMemo(() => {
        const types = Array.from(new Set(data.map(item => item.signType).filter(Boolean))) as string[];
        return ['Semua Tipe', ...types.sort()];
    }, [data]);

    const uniqueDirections = useMemo(() => {
        const directions = Array.from(new Set(data.map(item => item.direction).filter(Boolean))) as string[];
        return ['Semua Arah', ...directions.sort()];
    }, [data]);

    const uniqueNames = useMemo(() => {
        const names = Array.from(new Set(data.map(item => item.name).filter(Boolean))) as string[];
        return ['Semua Nama', ...names.sort()];
    }, [data]);

    // Filtered data for maps
    const filteredData = useMemo(() => {
        return data.filter(item => {
            const matchesSignType = signTypeFilter === 'Semua Tipe' || item.signType === signTypeFilter;
            const matchesDirection = directionFilter === 'Semua Arah' || item.direction === directionFilter;
            const matchesName = nameFilter === 'Semua Nama' || item.name === nameFilter;
            const matchesSearch = searchFilter === '' ||
                item.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
                item.location.toLowerCase().includes(searchFilter.toLowerCase()) ||
                (item.description && item.description.toLowerCase().includes(searchFilter.toLowerCase()));

            return matchesSignType && matchesDirection && matchesName && matchesSearch;
        });
    }, [data, signTypeFilter, directionFilter, nameFilter, searchFilter]);

    // Stats calculations
    const stats = useMemo(() => {
        const totalInventories = data.length;
        const totalGoodCondition = data.filter(item => item.condition === 'Baik').length;
        const totalLocations = [...new Set(data.map(item => item.location))].length;

        return { totalInventories, totalGoodCondition, totalLocations };
    }, [data]);

    // Prepare data for maps
    // Prepare data for maps - HANYA data dengan koordinat valid
    const mapData = useMemo(() => {
        return filteredData
            .filter(item =>
                item.startLatitude !== null &&
                item.startLongitude !== null &&
                !isNaN(item.startLatitude) &&
                !isNaN(item.startLongitude)
            )
            .map(item => ({
                id: item.id,
                name: item.name,
                location: item.location,
                condition: item.condition,
                inventoryType: item.inventoryType,
                position: {
                    lat: item.startLatitude!,
                    lng: item.startLongitude!
                },
                endPosition: item.endLatitude && item.endLongitude ? {
                    lat: item.endLatitude,
                    lng: item.endLongitude
                } : null,
                lengthMeters: item.lengthMeters
            }));
    }, [filteredData]);
    
    const handleAdd = () => {
        router.push("/inventaris/tambahInventaris");
    };

    const handleDetail = (id: string) => {
        router.push(`/inventaris/detailInventaris?id=${id}`);
    };

    // Loading state
    if (isLoading) {
        return (
            <div className="p-6 bg-gray-50 min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Memuat data rambu dari API...</p>
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="p-6 bg-gray-50 min-h-screen">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                    <h3 className="text-red-800 font-semibold mb-2">Gagal memuat data</h3>
                    <p className="text-red-600">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                        Coba Lagi
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Main Content Area dengan padding yang sesuai */}
            <div className="p-4 lg:p-6">
                {/* Header Section */}
                <div className="mb-6">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Dashboard Inventaris Rambu Jalan</h3>
                    <p className="text-gray-600">Lacak dan kelola Rambu Jalan.</p>
                </div>

                {/* Stats Cards - Layout lebih compact */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-sm font-medium text-gray-700 mb-1">Total Inventaris</h3>
                                <p className="text-2xl font-bold text-gray-900">{stats.totalInventories}</p>
                            </div>
                            <div className='bg-blue-100 p-3 rounded-full'><Package className="w-6 h-6 text-blue-500" /></div>
                        </div>
                    </div>

                    <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-sm font-medium text-gray-700 mb-1">Titik Penempatan</h3>
                                <p className="text-2xl font-bold text-gray-900">{stats.totalLocations}</p>
                            </div>
                            <div className='bg-orange-100 p-3 rounded-full'><MapPin className="w-6 h-6 text-orange-500" /></div>
                        </div>
                    </div>

                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-sm font-medium text-gray-700 mb-1">Kondisi Baik</h3>
                                <p className="text-2xl font-bold text-gray-900">{stats.totalGoodCondition}</p>
                            </div>
                            <div className='bg-green-100 p-3 rounded-full'><CheckCircle className="w-6 h-6 text-green-500" /></div>
                        </div>
                    </div>
                </div>

                {/* SEARCH, FILTER & ADD CONTROLS - DUA BARIS RAPI */}
                <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm mb-6">

                    {/* BARIS 1: Search dan Add Button */}
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-4 pb-4 border-b border-gray-200">
                        {/* Search Input */}
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Cari inventaris..."
                                value={searchFilter}
                                onChange={(e) => setSearchFilter(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                            />
                        </div>

                        {/* Add Button */}
                        <AddButton onClick={handleAdd} label="Tambah Inventaris" size="md" />
                    </div>

                    {/* BARIS 2: Filter Dropdowns */}
                    <div className="flex flex-col sm:flex-row gap-4 items-center">
                        <div className="flex items-center gap-2 text-gray-600 font-medium text-sm whitespace-nowrap">
                            <Filter className='w-4 h-4' /> Filter Data:
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 flex-1 w-full">
                            {/* Sign Type Filter */}
                            <select
                                value={signTypeFilter}
                                onChange={(e) => setSignTypeFilter(e.target.value)}
                                className="flex-1 py-2 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                            >
                                {uniqueSignTypes.map((option, index) => (
                                    <option key={`sign-type-${index}-${option}`} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>

                            {/* Direction Filter */}
                            <select
                                value={directionFilter}
                                onChange={(e) => setDirectionFilter(e.target.value)}
                                className="flex-1 py-2 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                            >
                                {uniqueDirections.map((option, index) => (
                                    <option key={`direction-${index}-${option}`} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>

                            {/* Name Filter */}
                            <select
                                value={nameFilter}
                                onChange={(e) => setNameFilter(e.target.value)}
                                className="flex-1 py-2 px-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                            >
                                {uniqueNames.map((option, index) => (
                                    <option key={`name-${index}-${option}`} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Maps Section - Full width dengan fixed height */}
                <div className="bg-white rounded-lg border border-gray-200 shadow-sm mb-6">
                    <div className="px-4 py-3 border-b border-gray-200">
                        <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                            <Navigation className="w-5 h-5 mr-2 text-blue-600" />
                            Peta Lokasi Rambu
                            <span className="ml-2 bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded-full">
                                {mapData.length} Titik
                            </span>
                        </h4>
                    </div>

                    <div className="p-4">
                        {/* Legend */}
                        <div className="mb-4 flex flex-wrap items-center gap-4 text-xs">
                            <div className="flex items-center">
                                <div className="w-3 h-3 bg-blue-500 rounded-full mr-1"></div>
                                <span className="text-gray-600">Rambu Titik</span>
                            </div>
                            <div className="flex items-center">
                                <div className="w-6 h-1 bg-blue-500 rounded mr-1"></div>
                                <span className="text-gray-600">Rambu Garis</span>
                            </div>
                            <div className="text-gray-500">
                                Menampilkan {filteredData.length} dari {data.length} data
                            </div>
                        </div>

                        {/* Main Map dengan fixed height container + key untuk force remount */}
                        <div className="h-full w-full rounded-lg overflow-hidden bg-gray-100">
                            <DashboardMap key={`map-${mapKey}-${mapData.length}`} mapData={mapData} />
                        </div>

                        {/* Data Summary */}
                        {mapData.length > 0 && (
                            <div className="mt-6">
                                <h5 className="font-semibold text-gray-900 mb-3">Data yang Ditampilkan:</h5>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                    {mapData.slice(0, 6).map((item) => (
                                        <div
                                            key={item.id}
                                            className="bg-gray-50 p-3 rounded-lg border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                                            onClick={() => handleDetail(item.id)}
                                        >
                                            <div className="flex justify-between items-start mb-2">
                                                <h6 className="font-medium text-gray-900 text-sm">{item.name}</h6>
                                                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${item.condition === 'Baik' ? 'text-green-600 bg-green-50' :
                                                    item.condition === 'Rusak' ? 'text-red-600 bg-red-50' :
                                                        'text-yellow-600 bg-yellow-50'
                                                    }`}>
                                                    {item.condition}
                                                </span>
                                            </div>
                                            <p className="text-xs text-gray-600 mb-1">{item.location}</p>
                                            {item.position && (
                                                <p className="text-xs text-gray-500">
                                                    <MapPin className="w-3 h-3 inline mr-1" />
                                                    {displayCoordinate(item.position)}
                                                </p>
                                            )}
                                        </div>
                                    ))}
                                </div>
                                {mapData.length > 6 && (
                                    <div className="mt-3 text-center">
                                        <p className="text-sm text-gray-500">
                                            ... dan {mapData.length - 6} lokasi lainnya
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}