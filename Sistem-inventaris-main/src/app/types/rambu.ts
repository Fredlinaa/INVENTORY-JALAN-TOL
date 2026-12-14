// src/types/rambu.ts
export interface Rambu {
    id: string;
    name: string;
    description: string | null;
    location: string;
    direction: string;
    signType: string | null;
    condition: 'Baik' | 'Rusak' | 'Perlu_Perbaikan' | 'Unknown';
    quantity: number;
    classification: string | null;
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

export interface InventoryItem {
    id: string;
    name: string;
    condition: 'Baik' | 'Rusak' | 'Perlu_Perbaikan' | 'Unknown';
    conditionColor: string;
    location: string;
    description: string;
    quantity: number;
    signType: string | null;
    direction: string;
    classification: string | null;
    inventoryType: 'point' | 'line';
    startLatitude: number;
    startLongitude: number;
    endLatitude: number | null;
    endLongitude: number | null;
    lengthMeters: number | null;
}