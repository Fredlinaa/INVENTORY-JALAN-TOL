// src/services/inventoryService.js
import { PrismaClient } from '@prisma/client';
import { createRambuSchema } from '../validators/inventorySchema.js'; // Import skema

const prisma = new PrismaClient();

// --- FUNGSI BARU: Create Rambu ---
export async function handleCreateRambu(rambuData) {
    // 1. Validasi Input dengan JOI
    const { error, value } = createRambuSchema.validate(rambuData);

    if (error) {
        throw new Error(error.details[0].message);
    }

    // 2. Simpan Rambu Baru ke Database
    // Pastikan koordinat diubah ke tipe Decimal/Float jika diperlukan di sisi DB
    const newRambu = await prisma.rambu.create({
        data: {
            name: value.name,
            description: value.description,
            location: value.location,
            direction: value.direction,
            signType: value.signType,
            condition: value.condition, // Langsung dari Joi (Enum)
            latitude: value.latitude, // Prisma akan menangani konversi tipe data
            longitude: value.longitude,
            quantity: value.quantity,
            classification: value.classification,
        },
    });

    return newRambu;
}