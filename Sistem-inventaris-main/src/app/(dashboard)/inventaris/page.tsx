"use client";

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Package, MapPin, CheckCircle, Filter, Navigation, Ruler } from 'lucide-react';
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
    return `Lat: ${coord.lat.toFixed(6)}, Lng: ${coord.lng.toFixed(6)}`;
}

// Helper untuk memotong teks
function truncateText(text: string, maxLength: number) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

export default function InventarisPage() {
    const router = useRouter();

    const [data, setData] = useState<InventoryItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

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
    const mapData = useMemo(() => {
        return filteredData.map(item => ({
            id: item.id,
            name: item.name,
            location: item.location,
            condition: item.condition,
            inventoryType: item.inventoryType,
            position: item.startLatitude && item.startLongitude ? {
                lat: item.startLatitude,
                lng: item.startLongitude
            } : null,
            endPosition: item.endLatitude && item.endLongitude ? {
                lat: item.endLatitude,
                lng: item.endLongitude
            } : null,
            lengthMeters: item.lengthMeters
        })).filter(item => item.position !== null);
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
                    <p className="mt-4 text-gray-600">Memuat data inventaris dari API...</p>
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
            {/* Main Content Area */}
            <div className="p-4 lg:p-6">
                {/* Header Section */}
                <div className="mb-6">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Management Inventaris</h3>
                    <p className="text-gray-600">Kelola dan pantau semua rambu jalan.</p>
                </div>


                {/* SEARCH, FILTER & ADD CONTROLS */}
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

                {/* Maps Section */}
                <div className="bg-white rounded-lg border border-gray-200 shadow-sm mb-6">
                    <div className="px-4 py-3 border-b border-gray-200">
                        <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                            <Navigation className="w-5 h-5 mr-2 text-blue-600" />
                            Peta Lokasi Inventaris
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

                        {/* Main Map dengan fixed height container */}
                        <div className="h-full w-full rounded-lg overflow-hidden border border-gray-200 bg-gray-100">
                            <DashboardMap mapData={mapData} />
                        </div>
                    </div>
                </div>

                {/* Data Cards Section */}
                <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
                    <div className="px-4 py-3 border-b border-gray-200">
                        <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                            <Package className="w-5 h-5 mr-2 text-blue-600" />
                            Data Inventaris
                            <span className="ml-2 bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded-full">
                                {filteredData.length} Items
                            </span>
                        </h4>
                    </div>

                    <div className="p-4">
                        {filteredData.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                {filteredData.map((item) => (
                                    <div
                                        key={item.id}
                                        onClick={() => handleDetail(item.id)}
                                        className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md hover:border-blue-300 transition-all duration-200 cursor-pointer group"
                                    >
                                        {/* Header */}
                                        <div className="flex justify-between items-start mb-3">
                                            <h5 className="font-semibold text-gray-900 text-sm group-hover:text-blue-600 transition-colors line-clamp-2">
                                                {item.name}
                                            </h5>
                                            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${item.condition === 'Baik' ? 'text-green-800 bg-green-100' :
                                                    item.condition === 'Rusak' ? 'text-red-800 bg-red-100' :
                                                        'text-yellow-800 bg-yellow-100'
                                                }`}>
                                                {item.condition}
                                            </span>
                                        </div>

                                        {/* Content */}
                                        <div className="space-y-2">
                                            <div className="flex items-center text-xs text-gray-600">
                                                <Package className="w-3 h-3 mr-2 text-gray-400" />
                                                <span>{item.signType || 'Tidak ada tipe'}</span>
                                            </div>

                                            <div className="flex items-start text-xs text-gray-600">
                                                <MapPin className="w-3 h-3 mr-2 text-gray-400 mt-0.5 flex-shrink-0" />
                                                <span className="line-clamp-2">{item.location}</span>
                                            </div>

                                            {item.startLatitude && item.startLongitude && (
                                                <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded border">
                                                    <div className="font-medium mb-1">Koordinat:</div>
                                                    <div>Lat: {item.startLatitude}</div>
                                                    <div>Lng: {item.startLongitude}</div>
                                                </div>
                                            )}

                                            {item.lengthMeters && (
                                                <div className="flex items-center text-xs text-gray-600">
                                                    <Ruler className="w-3 h-3 mr-2 text-gray-400" />
                                                    <span>Panjang: {item.lengthMeters}m</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Footer */}
                                        <div className="mt-3 pt-3 border-t border-gray-100">
                                            <div className="flex justify-between items-center text-xs text-gray-500">
                                                <span>Klik untuk detail</span>
                                                <div className="w-2 h-2 bg-gray-300 rounded-full group-hover:bg-blue-500 transition-colors"></div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                <h5 className="text-lg font-medium text-gray-900 mb-2">Tidak ada data</h5>
                                <p className="text-gray-500 mb-4">
                                    Tidak ada inventaris yang sesuai dengan filter yang dipilih.
                                </p>
                                <button
                                    onClick={() => {
                                        setSignTypeFilter('Semua Tipe');
                                        setDirectionFilter('Semua Arah');
                                        setNameFilter('Semua Nama');
                                        setSearchFilter('');
                                    }}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                                >
                                    Reset Filter
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}