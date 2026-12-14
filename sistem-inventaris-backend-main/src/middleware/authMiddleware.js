// src/middlewares/authMiddleware.js
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'KUNCI_RAHASIA_SUPER_ACAK_DAN_PANJANG_ANDA';

// 1. Middleware untuk memverifikasi JWT
export const authenticateToken = async (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ status: 'error', message: 'Akses ditolak. Token tidak ditemukan.' });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded; // Menempelkan payload { userId, userRole } ke objek request

        const user = await prisma.user.findUnique({
            where: { id: req.user.userId }
        });

        if (!user) {
            return res.status(401).json({ status: 'error', message: 'Token tidak valid. Pengguna tidak ditemukan.' });
        }

        next();
    } catch (err) {
        return res.status(403).json({ status: 'error', message: 'Token tidak valid atau kadaluarsa.' });
    }
};

// 2. Middleware untuk Otorisasi (Hanya peran tertentu yang boleh lanjut)
export const authorizeRole = (requiredRole) => {
    return (req, res, next) => {
        // req.user sudah terisi dari authenticateToken
        if (!req.user || req.user.userRole !== requiredRole) {
            // Jika user tidak memiliki peran yang dibutuhkan (misal: bukan ADMIN)
            return res.status(403).json({ status: 'error', message: 'Akses terlarang. Hanya Admin yang dapat menambah akun.' });
        }
        next();
    };
};

export const authorizeRoles = (requiredRoles = []) => {
    return (req, res, next) => {
        // req.user diambil dari authenticateToken
        if (!req.user || !requiredRoles.includes(req.user.userRole)) {
            const allowedRoles = requiredRoles.join(' atau ');
            return res.status(403).json({
                status: 'error',
                message: `Akses terlarang. Peran yang diizinkan: ${allowedRoles}.`
            });
        }
        next();
    };
};