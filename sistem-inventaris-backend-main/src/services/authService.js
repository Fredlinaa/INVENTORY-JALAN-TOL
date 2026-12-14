// src/services/authService.js
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { loginSchema, registerSchema, updateUserSchema } from '../validators/authSchema.js';

const prisma = new PrismaClient();
// Ambil Secret Key dari environment variable
const JWT_SECRET = process.env.JWT_SECRET || 'KUNCI_RAHASIA_SUPER_ACAK_DAN_PANJANG_ANDA';


export async function handleLogin(credentials) {
    // 1. Validasi Input dengan JOI
    const { error, value } = loginSchema.validate(credentials);

    if (error) {
        throw new Error(error.details[0].message);
    }

    const { email, password } = value;

    // 2. Cari User
    const user = await prisma.user.findUnique({
        where: { email },
    });

    if (!user) {
        throw new Error('Email atau Password salah.');
    }

    // 3. Bandingkan Password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        throw new Error('Email atau Password salah.');
    }

    // 4. Generate Token JWT
    const jwtPayload = {
        userId: user.id,
        userRole: user.role,
    };

    const token = jwt.sign(
        jwtPayload,
        JWT_SECRET,
        { expiresIn: '1d' }
    );

    // 5. Kembalikan respons yang akan dikirim ke Frontend
    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    };
}

export async function handleRegister(userData) {
    // 1. Validasi Input dengan JOI
    const { error, value } = registerSchema.validate(userData);

    if (error) {
        throw new Error(error.details[0].message);
    }

    // 2. Cek duplikasi Email
    const existingUser = await prisma.user.findUnique({
        where: { email: value.email },
    });

    if (existingUser) {
        throw new Error('Email sudah terdaftar. Gunakan email lain.');
    }

    // 3. Hash Password sebelum disimpan
    const hashedPassword = await bcrypt.hash(value.password, 10);

    // 4. Buat User Baru di Database
    const newUser = await prisma.user.create({
        data: {
            email: value.email,
            password: hashedPassword,
            name: value.name,
            role: value.role, // Disimpan sesuai input ADMIN/TECHNICIAN
            phoneNumber: value.phoneNumber || null,
            division: value.division || null,
        },
        // Hanya kembalikan field yang aman (tanpa password)
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
            division: true,
            createdAt: true,
        }
    });

    return newUser;
}

export async function handleDeleteUser(userIdToDelete, currentUserId) {
    // 1. Cek User yang akan dihapus
    const userToDelete = await prisma.user.findUnique({
        where: { id: userIdToDelete },
    });

    if (!userToDelete) {
        throw new Error('Akun pengguna tidak ditemukan.');
    }

    // 2. Pencegahan: Admin tidak bisa menghapus dirinya sendiri
    if (userIdToDelete === currentUserId) {
        throw new Error('Anda tidak dapat menghapus akun Anda sendiri.');
    }

    // 3. Pencegahan (Opsional tapi Direkomendasikan): Mencegah Admin menghapus Admin lain
    //    Jika Anda hanya ingin Teknisi yang bisa dihapus:
    if (userToDelete.role === 'ADMIN') {
        throw new Error('Tidak dapat menghapus akun Admin lain.');
    }

    // 4. Proses Hapus
    await prisma.user.delete({
        where: { id: userIdToDelete },
    });

    // Kembalikan objek yang dihapus (tanpa password)
    return {
        id: userToDelete.id,
        name: userToDelete.name,
        email: userToDelete.email,
        role: userToDelete.role
    };
}

export async function handleUpdateUser(userIdToUpdate, updatedData, currentUserId) {
    // 1. Validasi Input dengan JOI
    const { error, value } = updateUserSchema.validate(updatedData);

    if (error) {
        throw new Error(error.details[0].message);
    }

    // 2. Pencegahan: Admin tidak bisa mengubah ID-nya sendiri
    if (userIdToUpdate === currentUserId) {
        throw new Error('Anda tidak dapat mengubah data Anda sendiri melalui endpoint ini. Gunakan endpoint profil.');
    }

    // 3. Cek keberadaan user
    const user = await prisma.user.findUnique({
        where: { id: userIdToUpdate },
    });

    if (!user) {
        throw new Error('Akun pengguna yang akan diubah tidak ditemukan.');
    }

    // 4. Cek duplikasi jika email atau employeeId diubah
    if (value.email && value.email !== user.email) {
        const existingEmail = await prisma.user.findUnique({ where: { email: value.email } });
        if (existingEmail) throw new Error('Email baru sudah digunakan oleh user lain.');
    }
    if (value.employeeId && value.employeeId !== user.employeeId) {
        const existingId = await prisma.user.findUnique({ where: { employeeId: value.employeeId } });
        if (existingId) throw new Error('ID Karyawan baru sudah digunakan oleh user lain.');
    }

    // 5. Hash password jika password diubah
    if (value.password) {
        value.password = await bcrypt.hash(value.password, 10);
    }

    // 6. Proses Update
    const updatedUser = await prisma.user.update({
        where: { id: userIdToUpdate },
        data: value,
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
            division: true,
            updatedAt: true,
        }
    });

    return updatedUser;
}

export async function handleGetUserById(userId) {
    const user = await prisma.user.findUnique({
        where: { id: userId }, // Mencari berdasarkan ID CUID
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
            phoneNumber: true,
            division: true,
            createdAt: true,
            updatedAt: true,
        }
    });

    if (!user) {
        throw new Error('Akun pengguna tidak ditemukan.');
    }

    return user;
}

export async function handleGetAllTechnicians() {
    // Mencari semua user dengan peran TECHNICIAN
    const technicians = await prisma.user.findMany({
        where: {
            role: 'Teknisi'
        },
        // Memilih field yang aman untuk dikembalikan
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
            phoneNumber: true,
            division: true,
            createdAt: true,
            updatedAt: true,
        },
        orderBy: {
            name: 'asc',
        }
    });

    return technicians;
}

export async function handleLogout(req, res) {
    try {
        // 1. Cek token di cookie (opsional)
        const token = req.cookies && req.cookies.jwt;

        // 2. Overwrite Cookie JWT
        // Menggunakan setting expires ke masa lalu atau maxAge 0 untuk menghapus cookie segera.
        res.cookie('jwt', 'loggedOut', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            // Set kedaluwarsa ke masa lalu
            expires: new Date(Date.now() - 3600000),
            maxAge: 0,
            sameSite: 'strict',
        });

        // Mengembalikan objek sukses yang akan direspon oleh route handler
        return {
            success: true,
            message: 'Token cookie telah direset. User berhasil log out.'
        };

    } catch (error) {
        // Jika ada masalah saat memanipulasi cookie (sangat jarang)
        console.error("Error setting logout cookie:", error);
        throw new Error('Gagal mereset sesi token.');
    }
}