// src/app/(dashboard)/laporan/page.tsx
"use client";

import { useState, useEffect } from "react";
import { Download, FileText, MapPin, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { rambuApi } from '../../lib/api';

// Define types - Update dengan semua field dari API
interface InventoryItem {
    id: string;
    name: string;
    description: string;
    location: string;
    direction: string;
    signType: string;
    condition: string;
    quantity: number;
    classification: string;
    inventoryType: string;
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

export default function LaporanPage() {
    const [exportFormat, setExportFormat] = useState<"pdf" | "excel">("pdf");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(5);

    // State untuk data dari API
    const [inventoryData, setInventoryData] = useState<InventoryItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isExporting, setIsExporting] = useState(false);

    // ✅ FETCH DATA DARI API
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setIsLoading(true);
            setError(null);

            const response = await rambuApi.getAllRambu();
            if (response.success) {
                setInventoryData(response.data);
            } else {
                throw new Error(response.message || 'Failed to fetch inventory data');
            }
        } catch (err) {
            console.error('Error fetching data:', err);
            setError(err instanceof Error ? err.message : 'Terjadi kesalahan');
        } finally {
            setIsLoading(false);
        }
    };

    // Helper function untuk condition color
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

    // ✅ FUNGSI EXPORT PDF DENGAN KOORDINAT LENGKAP
    const exportToPDF = async () => {
        try {
            setIsExporting(true);

            // Dynamic import untuk mengurangi bundle size
            const { jsPDF } = await import('jspdf');

            // Buat PDF baru
            const pdf = new jsPDF('l', 'mm', 'a4');
            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();
            const margin = 10;
            const contentWidth = pageWidth - (2 * margin);

            let yPosition = 15;

            // Header
            pdf.setFontSize(16);
            pdf.setFont('helvetica', 'bold');
            pdf.text('LAPORAN INVENTARIS PERLENGKAPAN JALAN TOL', pageWidth / 2, yPosition, { align: 'center' });

            yPosition += 10;
            pdf.setFontSize(10);
            pdf.setFont('helvetica', 'normal');
            pdf.text(`Sistem Inventaris Perlengkapan Jalan Tol - ${new Date().toLocaleDateString('id-ID')}`, pageWidth / 2, yPosition, { align: 'center' });

            // Summary Statistics
            yPosition += 15;
            pdf.setFontSize(11);
            pdf.setFont('helvetica', 'bold');
            pdf.text('Ringkasan Statistik:', margin, yPosition);

            yPosition += 7;
            pdf.setFont('helvetica', 'normal');
            const totalItems = inventoryData.length;
            const goodCondition = inventoryData.filter(item => item.condition === "Baik").length;
            const needsRepair = inventoryData.filter(item => item.condition === "Perlu_Perbaikan").length;
            const damaged = inventoryData.filter(item => item.condition === "Rusak").length;

            pdf.text(`• Total Inventaris: ${totalItems}`, margin, yPosition);
            pdf.text(`• Kondisi Baik: ${goodCondition}`, margin + 60, yPosition);
            pdf.text(`• Perlu Perbaikan: ${needsRepair}`, margin + 120, yPosition);
            pdf.text(`• Rusak: ${damaged}`, margin + 180, yPosition);

            // Table configuration - Dengan koordinat lengkap
            yPosition += 15;
            const rowHeight = 8;
            const colWidths = [30, 30, 15, 20, 15, 10, 20, 20, 20, 15, 18];
            const headers = [
                'Nama', 'Lokasi', 'Arah', 'Tipe', 'Kondisi', 'Jml',
                'Lat Start', 'Lng Start', 'Lat End', 'Lng End', 'Terakhir Diperbaiki'
            ];

            // Draw table headers
            pdf.setFillColor(240, 240, 240);
            pdf.rect(margin, yPosition, contentWidth, rowHeight, 'F');
            pdf.setFont('helvetica', 'bold');
            pdf.setFontSize(7);

            let xPosition = margin;
            headers.forEach((header, index) => {
                pdf.text(header, xPosition + 1, yPosition + 5);
                xPosition += colWidths[index];
            });

            yPosition += rowHeight;

            // Draw table rows
            pdf.setFont('helvetica', 'normal');
            pdf.setFontSize(6);

            inventoryData.forEach((item, index) => {
                // Check if we need a new page
                if (yPosition + rowHeight > pageHeight - margin) {
                    pdf.addPage();
                    yPosition = margin;

                    // Draw headers on new page
                    pdf.setFillColor(240, 240, 240);
                    pdf.rect(margin, yPosition, contentWidth, rowHeight, 'F');
                    pdf.setFont('helvetica', 'bold');
                    pdf.setFontSize(7);

                    xPosition = margin;
                    headers.forEach((header, index) => {
                        pdf.text(header, xPosition + 1, yPosition + 5);
                        xPosition += colWidths[index];
                    });

                    yPosition += rowHeight;
                    pdf.setFont('helvetica', 'normal');
                    pdf.setFontSize(6);
                }

                // Alternate row colors
                if (index % 2 === 0) {
                    pdf.setFillColor(250, 250, 250);
                    pdf.rect(margin, yPosition, contentWidth, rowHeight, 'F');
                }

                xPosition = margin;
                const rowData = [
                    item.name.length > 20 ? item.name.substring(0, 18) + '...' : item.name,
                    item.location.length > 20 ? item.location.substring(0, 18) + '...' : item.location,
                    item.direction,
                    item.inventoryType,
                    item.condition.replace('_', ' '),
                    item.quantity.toString(),
                    item.startLatitude.toFixed(4),
                    item.startLongitude.toFixed(4),
                    item.endLatitude ? item.endLatitude.toFixed(4) : '-',
                    item.endLongitude ? item.endLongitude.toFixed(4) : '-',
                    item.lastMaintenance ? new Date(item.lastMaintenance).toLocaleDateString('id-ID') : '-'
                ];

                rowData.forEach((data, dataIndex) => {
                    pdf.text(data, xPosition + 1, yPosition + 5);
                    xPosition += colWidths[dataIndex];
                });

                yPosition += rowHeight;
            });

            // Footer
            const footerY = pageHeight - 10;
            pdf.setFontSize(8);
            pdf.setFont('helvetica', 'italic');
            pdf.text(`Dibuat pada: ${new Date().toLocaleString('id-ID')} - Total Data: ${inventoryData.length}`, margin, footerY);

            // Simpan PDF
            const fileName = `laporan_inventaris_${new Date().toISOString().split('T')[0]}.pdf`;
            pdf.save(fileName);

        } catch (err) {
            console.error('Error exporting to PDF:', err);
            alert('Terjadi kesalahan saat mengekspor PDF. Silakan coba export sebagai Excel atau coba lagi.');
        } finally {
            setIsExporting(false);
        }
    };

    // ✅ FUNGSI EXPORT EXCEL DENGAN SEMUA FIELD
    const exportToExcel = async () => {
        try {
            setIsExporting(true);

            // Dynamic import untuk mengurangi bundle size
            const XLSX = await import('xlsx');

            // Definisikan interface untuk data Excel
            interface ExcelData {
                'ID': string;
                'Nama': string;
                'Deskripsi': string;
                'Lokasi': string;
                'Arah': string;
                'Tipe Rambu': string;
                'Kondisi': string;
                'Jumlah': number;
                'Klasifikasi': string;
                'Tipe Inventaris': string;
                'Latitude Awal': number;
                'Longitude Awal': number;
                'Latitude Akhir': string | number;
                'Longitude Akhir': string | number;
                'Panjang (meter)': string | number;
                'Tanggal Instalasi': string;
                'Pemeliharaan Terakhir': string;
                'Dibuat Pada': string;
                'Diupdate Pada': string;
            }

            const data: ExcelData[] = inventoryData.map(item => ({
                'ID': item.id,
                'Nama': item.name,
                'Deskripsi': item.description || '-',
                'Lokasi': item.location,
                'Arah': item.direction,
                'Tipe Rambu': item.signType || '-',
                'Kondisi': item.condition.replace('_', ' '),
                'Jumlah': item.quantity,
                'Klasifikasi': item.classification || '-',
                'Tipe Inventaris': item.inventoryType,
                'Latitude Awal': item.startLatitude,
                'Longitude Awal': item.startLongitude,
                'Latitude Akhir': item.endLatitude || '-',
                'Longitude Akhir': item.endLongitude || '-',
                'Panjang (meter)': item.lengthMeters || '-',
                'Tanggal Instalasi': item.installedDate ? new Date(item.installedDate).toLocaleDateString('id-ID') : '-',
                'Pemeliharaan Terakhir': item.lastMaintenance ? new Date(item.lastMaintenance).toLocaleDateString('id-ID') : '-',
                'Dibuat Pada': new Date(item.createdAt).toLocaleDateString('id-ID'),
                'Diupdate Pada': new Date(item.updatedAt).toLocaleDateString('id-ID')
            }));

            const fileName = `laporan_inventaris_${new Date().toISOString().split('T')[0]}.xlsx`;

            const ws = XLSX.utils.json_to_sheet(data);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'Laporan Inventaris');

            // Auto adjust column widths - PERBAIKAN TYPE SAFETY
            const columns = Object.keys(data[0]) as (keyof ExcelData)[];
            const colWidths = columns.map(key => {
                const maxDataLength = Math.max(...data.map(row => {
                    const value = row[key];
                    return String(value || '').length;
                }));
                const headerLength = String(key).length;
                return { wch: Math.max(maxDataLength, headerLength) + 2 };
            });
            ws['!cols'] = colWidths;

            XLSX.writeFile(wb, fileName);

        } catch (err) {
            console.error('Error exporting to Excel:', err);
            alert('Terjadi kesalahan saat mengekspor Excel');
        } finally {
            setIsExporting(false);
        }
    };

    // ✅ HANDLE EXPORT
    const handleExport = async () => {
        if (exportFormat === 'pdf') {
            await exportToPDF();
        } else {
            await exportToExcel();
        }
    };

    // Calculate summary statistics
    const totalItems = inventoryData.length;
    const goodCondition = inventoryData.filter(item => item.condition === "Baik").length;
    const needsRepair = inventoryData.filter(item => item.condition === "Perlu_Perbaikan").length;
    const damaged = inventoryData.filter(item => item.condition === "Rusak").length;

    // Pagination calculations
    const totalPages = Math.ceil(inventoryData.length / itemsPerPage);

    const currentInventoryData = inventoryData.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    // Responsive items per page
    useEffect(() => {
        const checkMobile = () => {
            if (window.innerWidth < 768) {
                setItemsPerPage(5);
            } else {
                setItemsPerPage(10);
            }
        };

        checkMobile();
        window.addEventListener("resize", checkMobile);

        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    const handlePreviousPage = () => {
        setCurrentPage(prev => Math.max(prev - 1, 1));
    };

    const handleNextPage = () => {
        setCurrentPage(prev => Math.min(prev + 1, totalPages));
    };

    // Format date untuk display
    const formatDate = (dateString: string | null) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleDateString('id-ID');
    };

    // Loading state
    if (isLoading) {
        return (
            <div className="p-4 sm:p-8 bg-white">
                <div className="flex justify-center items-center h-64">
                    <div className="text-center">
                        <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto" />
                        <p className="mt-4 text-gray-600">Memuat data inventaris...</p>
                    </div>
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="p-4 sm:p-8 bg-white">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-700">Error: {error}</p>
                    <button
                        onClick={fetchData}
                        className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                        Coba Lagi
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4 sm:p-8 bg-white">
            {/* Header */}
            <div className="mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Laporan Inventaris</h3>
                <p className="text-gray-600 text-sm sm:text-base">Monitoring dan export data inventaris rambu jalan.</p>
            </div>

            {/* Summary Statistics */}
            {inventoryData.length > 0 && (
                <div className="mb-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="text-2xl font-bold text-blue-600">{totalItems}</div>
                        <div className="text-sm text-blue-500">Total Inventaris</div>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="text-2xl font-bold text-green-600">{goodCondition}</div>
                        <div className="text-sm text-green-500">Kondisi Baik</div>
                    </div>
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <div className="text-2xl font-bold text-yellow-600">{needsRepair}</div>
                        <div className="text-sm text-yellow-500">Perlu Perbaikan</div>
                    </div>
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="text-2xl font-bold text-red-600">{damaged}</div>
                        <div className="text-sm text-red-500">Rusak</div>
                    </div>
                </div>
            )}

            {/* Export Controls */}
            <div className="mb-6 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                <div className="flex items-center space-x-4">
                    <span className="text-sm font-medium text-gray-700">Export sebagai:</span>
                    <select
                        value={exportFormat}
                        onChange={(e) => setExportFormat(e.target.value as "pdf" | "excel")}
                        className="px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
                    >
                        <option value="pdf">PDF</option>
                        <option value="excel">Excel</option>
                    </select>
                </div>
                <div className="flex space-x-3">
                    <button
                        onClick={handleExport}
                        disabled={isExporting || inventoryData.length === 0}
                        className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-lg shadow hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isExporting ? (
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        ) : (
                            <Download className="w-4 h-4 mr-2" />
                        )}
                        {isExporting ? 'Mengekspor...' : 'Export Laporan'}
                    </button>
                </div>
            </div>

            {/* Content untuk Tampilan Web */}
            <div className="space-y-6">
                {inventoryData.length === 0 ? (
                    <div className="text-center py-8">
                        <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500">Tidak ada data inventaris</p>
                        <button
                            onClick={fetchData}
                            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                        >
                            Muat Ulang Data
                        </button>
                    </div>
                ) : (
                    <>
                        {/* Desktop Table - TAMPILKAN FIELD PENTING SAJA */}
                        <div className="hidden md:block bg-white border border-gray-200 rounded-lg shadow-sm">
                            <div className="p-6 border-b border-gray-200">
                                <h2 className="text-lg font-semibold text-gray-900">Data Inventaris</h2>
                                <p className="text-gray-600 mt-1">Daftar semua perlengkapan jalan tol</p>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full">
                                    <thead className="bg-blue-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-blue-500 uppercase tracking-wider">
                                                Nama
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-blue-500 uppercase tracking-wider">
                                                Lokasi
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-blue-500 uppercase tracking-wider">
                                                Arah
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-blue-500 uppercase tracking-wider">
                                                Tipe
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-blue-500 uppercase tracking-wider">
                                                Kondisi
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-blue-500 uppercase tracking-wider">
                                                Jumlah
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-blue-500 uppercase tracking-wider">
                                                Koordinat
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {currentInventoryData.map((item) => (
                                            <tr key={item.id} className="hover:bg-blue-50">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                    {item.name}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {item.location}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {item.direction}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {item.inventoryType}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getConditionColor(item.condition)}`}>
                                                        {item.condition.replace('_', ' ')}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                                                    {item.quantity}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {item.startLatitude.toFixed(6)}, {item.startLongitude.toFixed(6)}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Mobile Cards */}
                        <div className="block md:hidden space-y-4">
                            {currentInventoryData.map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white rounded-lg border border-gray-200 shadow-sm p-4"
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <div>
                                            <h4 className="font-semibold text-gray-900">{item.name}</h4>
                                            <p className="text-sm text-gray-500 mt-1">{item.location}</p>
                                        </div>
                                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getConditionColor(item.condition)}`}>
                                            {item.condition.replace('_', ' ')}
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                                        <div>
                                            <span className="font-medium">Arah:</span> {item.direction}
                                        </div>
                                        <div>
                                            <span className="font-medium">Tipe:</span> {item.inventoryType}
                                        </div>
                                        <div>
                                            <span className="font-medium">Jumlah:</span> {item.quantity}
                                        </div>
                                        <div>
                                            <span className="font-medium">Koordinat:</span> {item.startLatitude.toFixed(4)}, {item.startLongitude.toFixed(4)}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="flex items-center justify-between mt-6">
                            <div className="text-sm text-gray-500">
                                Menampilkan {currentInventoryData.length} dari {inventoryData.length} data
                            </div>
                            <div className="flex items-center space-x-2">
                                <button
                                    onClick={handlePreviousPage}
                                    disabled={currentPage === 1}
                                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                </button>
                                <span className="text-sm text-gray-500 px-3">
                                    {currentPage} / {totalPages}
                                </span>
                                <button
                                    onClick={handleNextPage}
                                    disabled={currentPage === totalPages}
                                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}