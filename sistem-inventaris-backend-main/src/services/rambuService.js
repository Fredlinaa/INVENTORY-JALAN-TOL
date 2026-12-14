import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
// import { prisma } from '../../lib/prisma';

/**
 * Membuat data Rambu baru di database.
 * @param {object} data - Data rambu yang sudah divalidasi.
 */
async function createRambu(data) {
    const { inventoryType, condition, ...rest } = data;

    // Convert condition string ke Enum value
    let conditionEnum;
    switch (condition) {
        case 'Baik':
            conditionEnum = 'Baik';
            break;
        case 'Rusak':
            conditionEnum = 'Rusak';
            break;
        case 'Perlu_Perbaikan':
            conditionEnum = 'Perlu_Perbaikan';
            break;
        default:
            conditionEnum = 'Unknown';
    }

    let createData = {
        ...rest,
        inventoryType,
        condition: conditionEnum,
    };

    if (inventoryType === 'point') {
        createData.endLatitude = null;
        createData.endLongitude = null;
        createData.lengthMeters = null;
    }

    try {
        const newRambu = await prisma.rambu.create({
            data: createData,
        });
        return newRambu;
    } catch (error) {
        console.error('❌ Error createRambu:', error);
        throw error;
    }
}

async function getRambuById(id) {
    try {
        const rambu = await prisma.rambu.findUnique({
            where: {
                id: id,
            },
            // Anda bisa menambahkan `select` atau `include` di sini jika diperlukan
        });
        return rambu;
    } catch (error) {
        console.error(`Error saat mencari rambu ID ${id} (Service):`, error);
        throw error; // Biarkan Controller yang menangani error 500
    }
}

async function updateRambu(id, updateData) {
    try {
        const updatedRambu = await prisma.rambu.update({
            where: {
                id: id,
            },
            data: updateData, // Prisma secara otomatis mengabaikan field yang tidak dikirim di updateData
        });
        return updatedRambu;
    } catch (error) {
        // P2025: Record to update not found (ID tidak ditemukan)
        if (error.code === 'P2025') {
            return null;
        }
        console.error(`Error saat memperbarui rambu ID ${id} (Service):`, error);
        throw error;
    }
}

async function deleteRambu(id) {
    try {
        const deletedRambu = await prisma.rambu.delete({
            where: {
                id: id,
            },
        });
        return deletedRambu;
    } catch (error) {
        // P2025: Record to delete not found (ID tidak ditemukan)
        if (error.code === 'P2025') {
            return null;
        }
        console.error(`Error saat menghapus rambu ID ${id} (Service):`, error);
        throw error;
    }
}

async function getRambuOptions({ signType, direction, groupBy }) {

    // 1. Buat Filter Dinamis (Prisma 'where')
    const whereClause = {};
    if (signType) whereClause.signType = signType;
    if (direction) whereClause.direction = direction;

    try {
        // 2. Gunakan Prisma.groupBy untuk mendapatkan nilai unik
        const options = await prisma.rambu.groupBy({
            by: [groupBy],
            where: whereClause,
        });


        // 3. Format Hasil: [{ value: '...', label: '...' }]
        const formattedOptions = options
            // Pastikan nilai tidak null/kosong sebelum ditampilkan
            .filter(item => item[groupBy] !== null && item[groupBy] !== '')
            .map(item => ({
                value: item[groupBy],
                label: item[groupBy]
            }));


        return formattedOptions;

    } catch (error) {
        console.error(`Error saat mengambil opsi rambu (Service):`, error);
        throw error;
    }
}

async function getRambuDetail({ signType, direction, name }) {
    try {
        // Cari semua data rambu yang cocok dengan 3 filter spesifik
        const detailedData = await prisma.rambu.findMany({
            where: {
                signType,
                direction,
                name,
            },
        });

        return detailedData;

    } catch (error) {
        console.error(`Error saat mengambil data detail rambu (Service):`, error);
        throw error;
    }
}

async function getAllRambu() {
    try {
        // Menggunakan findMany() tanpa klausa where untuk mengambil semua data
        const allRambu = await prisma.rambu.findMany({
            // Opsional: Anda bisa menambahkan select atau orderBy di sini
            orderBy: {
                createdAt: 'desc', // Urutkan berdasarkan yang terbaru
            },
        });
        return allRambu;
    } catch (error) {
        console.error('Error saat mengambil semua rambu (Service):', error);
        throw error;
    }
}

export const RambuService = {
    createRambu,
    getRambuById,
    updateRambu,
    getRambuDetail,
    getRambuOptions,
    deleteRambu,
    getAllRambu,
};