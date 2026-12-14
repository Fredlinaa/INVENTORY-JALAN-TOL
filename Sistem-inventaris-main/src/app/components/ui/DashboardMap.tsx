// src/components/ui/DashboardMap.tsx
"use client";

import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Dynamic import untuk Leaflet (hanya di client-side)
const loadLeaflet = async () => {
    if (typeof window === 'undefined') return null;

    // Fix for default markers
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    });

    return L;
};

interface DashboardMapProps {
    mapData: Array<{
        id: string;
        name: string;
        location: string;
        condition: string;
        inventoryType: 'point' | 'line';
        position: { lat: number; lng: number } | null;
        endPosition: { lat: number; lng: number } | null;
        lengthMeters: number | null;
    }>;
}

export default function DashboardMap({ mapData }: DashboardMapProps) {
    const mapRef = useRef<any>(null);
    const markersRef = useRef<any[]>([]);
    const linesRef = useRef<any[]>([]);
    const routeLinesRef = useRef<any[]>([]);
    const [isClient, setIsClient] = useState(false);
    const [leaflet, setLeaflet] = useState<any>(null);
    const [isLoadingRoutes, setIsLoadingRoutes] = useState(false);
    const [isMapInitialized, setIsMapInitialized] = useState(false);

    // Load Leaflet hanya di client-side
    useEffect(() => {
        setIsClient(true);

        const loadMap = async () => {
            const L = await loadLeaflet();
            if (L) {
                setLeaflet(L);
            }
        };

        loadMap();
    }, []);

    // Initialize map
    useEffect(() => {
        if (!isClient || !leaflet || mapData.length === 0) return;

        let isMounted = true;

        const initializeMap = () => {
            if (!isMounted) return;

            if (!mapRef.current) {
                // Initialize map dengan view yang lebih luas
                mapRef.current = leaflet.map('dashboard-map').setView([-7.2264993, 112.7217274], 13);

                leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '© OpenStreetMap contributors'
                }).addTo(mapRef.current);

                setIsMapInitialized(true);
            }
        };

        initializeMap();

        return () => {
            isMounted = false;
        };
    }, [isClient, leaflet, mapData]);

    // Cleanup map ketika komponen unmount
    useEffect(() => {
        return () => {
            if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
                setIsMapInitialized(false);
            }
        };
    }, []);

    // Function to get route from OSRM API
    const getRoute = async (start: { lat: number; lng: number }, end: { lat: number; lng: number }) => {
        try {
            const response = await fetch(
                `https://router.project-osrm.org/route/v1/driving/${start.lng},${start.lat};${end.lng},${end.lat}?overview=full&geometries=geojson`
            );

            const data = await response.json();

            if (data.routes && data.routes.length > 0) {
                const route = data.routes[0];
                const coordinates = route.geometry.coordinates.map((coord: [number, number]) =>
                    [coord[1], coord[0]] // Convert from [lng, lat] to [lat, lng]
                );

                return coordinates;
            }
        } catch (error) {
            console.error('Error fetching route:', error);
        }

        return null;
    };

    // Draw route on map dengan null check yang ketat
    const drawRoute = async (start: { lat: number; lng: number }, end: { lat: number; lng: number }) => {
        if (!mapRef.current || !leaflet || !isMapInitialized) {
            console.warn('Map not ready for drawing route');
            return;
        }

        try {
            // Get curved route from OSRM
            const routeCoordinates = await getRoute(start, end);

            if (!mapRef.current) {
                console.warn('Map removed during route drawing');
                return;
            }

            if (routeCoordinates) {
                // Draw curved route following roads (GARIS BIRU LENGKUNG)
                const routeLine = leaflet.polyline(routeCoordinates, {
                    color: '#3b82f6',
                    weight: 6,
                    opacity: 0.8,
                    lineCap: 'round',
                    lineJoin: 'round'
                }).addTo(mapRef.current);

                routeLinesRef.current.push(routeLine);

                // Also draw straight dashed line as reference (GARIS PUTUS-PUTUS)
                const straightLine = leaflet.polyline([
                    [start.lat, start.lng],
                    [end.lat, end.lng]
                ], {
                    color: '#ef4444',
                    weight: 2,
                    opacity: 0.5,
                    dashArray: '5, 5'
                }).addTo(mapRef.current);

                linesRef.current.push(straightLine);
            } else {
                // Fallback to straight line if routing fails
                const straightLine = leaflet.polyline([
                    [start.lat, start.lng],
                    [end.lat, end.lng]
                ], {
                    color: '#3b82f6',
                    weight: 4,
                    opacity: 0.8
                }).addTo(mapRef.current);

                linesRef.current.push(straightLine);
            }
        } catch (error) {
            console.error('Error drawing route:', error);
        }
    };

    // Update markers berdasarkan data
    useEffect(() => {
        if (!isClient || !leaflet || !isMapInitialized || mapData.length === 0) return;

        let isMounted = true;

        // Clear existing markers and lines
        const clearMap = () => {
            markersRef.current.forEach(marker => {
                if (mapRef.current && marker && marker.remove) {
                    marker.remove();
                }
            });
            linesRef.current.forEach(line => {
                if (mapRef.current && line && line.remove) {
                    line.remove();
                }
            });
            routeLinesRef.current.forEach(line => {
                if (mapRef.current && line && line.remove) {
                    line.remove();
                }
            });
            markersRef.current = [];
            linesRef.current = [];
            routeLinesRef.current = [];
        };

        // Process markers and lines
        const processMapData = async () => {
            if (!isMounted || !mapRef.current) return;

            setIsLoadingRoutes(true);
            clearMap();

            const bounds = leaflet.latLngBounds([]);

            try {
                // Add markers untuk semua data
                mapData.forEach(item => {
                    if (item.position && mapRef.current) {
                        const marker = leaflet.marker([item.position.lat, item.position.lng])
                            .addTo(mapRef.current)
                            .bindPopup(`
                                <div class="p-2">
                                    <strong>${item.name}</strong><br/>
                                    <span class="text-sm">${item.location}</span><br/>
                                    <span class="text-xs">${item.condition}</span>
                                </div>
                            `);

                        markersRef.current.push(marker);
                        bounds.extend([item.position.lat, item.position.lng]);

                        // Add end marker untuk tipe line
                        if (item.inventoryType === 'line' && item.endPosition && mapRef.current) {
                            const endMarker = leaflet.marker([item.endPosition.lat, item.endPosition.lng])
                                .addTo(mapRef.current)
                                .bindPopup(`
                                    <div class="p-2">
                                        <strong>${item.name} (Akhir)</strong><br/>
                                        <span class="text-sm">${item.location}</span><br/>
                                        <span class="text-xs">${item.condition}</span>
                                    </div>
                                `);

                            markersRef.current.push(endMarker);
                            bounds.extend([item.endPosition.lat, item.endPosition.lng]);
                        }
                    }
                });

                // Process routes untuk tipe line (async)
                const lineItems = mapData.filter(item =>
                    item.inventoryType === 'line' && item.position && item.endPosition
                );

                for (const item of lineItems) {
                    if (!isMounted || !mapRef.current) break;

                    if (item.position && item.endPosition) {
                        await drawRoute(item.position, item.endPosition);
                    }
                }

                // Fit bounds untuk menampilkan semua marker
                if (bounds.isValid() && mapRef.current) {
                    mapRef.current.fitBounds(bounds, { padding: [20, 20] });
                }
            } catch (error) {
                console.error('Error processing map data:', error);
            } finally {
                if (isMounted) {
                    setIsLoadingRoutes(false);
                }
            }
        };

        processMapData();

        return () => {
            isMounted = false;
        };
    }, [mapData, isClient, leaflet, isMapInitialized]);

    // Loading state untuk map
    if (!isClient || !leaflet) {
        return (
            <div className="h-96 bg-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-500 border border-dashed border-gray-400">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-4"></div>
                <p className="text-lg font-semibold">Memuat peta...</p>
            </div>
        );
    }

    if (mapData.length === 0) {
        return (
            <div className="h-96 bg-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-500 border border-dashed border-gray-400">
                <MapPin className="w-12 h-12 mb-4" />
                <p className="text-lg font-semibold">Tidak ada data untuk ditampilkan</p>
                <p className="text-sm">Ubah filter untuk melihat data di peta</p>
            </div>
        );
    }

    return (
        <div className="relative">
            {isLoadingRoutes && (
                <div className="absolute top-2 left-2 z-[1000] bg-blue-500 text-white px-3 py-1 rounded-lg text-sm font-medium">
                    Memuat rute jalan...
                </div>
            )}
            <div
                id="dashboard-map"
                className="h-96 w-full rounded-lg border border-gray-300"
            />
        </div>
    );
}