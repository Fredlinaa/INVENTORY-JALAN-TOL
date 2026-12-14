// src/config/prisma.js

import { PrismaClient } from '@prisma/client';

// Inisialisasi Prisma Client
const prisma = new PrismaClient({
    // Opsi log untuk melihat query yang dijalankan (opsional, bagus untuk debugging)
    log: ['query', 'info', 'warn', 'error'],
});

export default prisma;