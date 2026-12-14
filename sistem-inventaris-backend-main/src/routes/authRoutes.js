// src/routes/authRoutes.js
import express from 'express';
import { handleLogin, handleRegister, handleDeleteUser, handleUpdateUser, handleGetUserById, handleGetAllTechnicians, handleLogout } from '../services/authService.js';
import { authenticateToken, authorizeRole } from '../middleware/authMiddleware.js';


const authRouter = express.Router();

// Route: POST /api/v1/auth/login
authRouter.post('/login', async (req, res) => {
    try {
        const result = await handleLogin(req.body);

        // Response Sukses
        res.status(200).json({
            status: 'success',
            message: 'Login berhasil.',
            data: result
        });

    } catch (error) {
        console.error("Login Error:", error.message);

        let errorMessage = 'Gagal melakukan login. Silakan coba lagi.';

        // Menampilkan pesan error spesifik (Joi atau kredensial)
        if (error.message.includes('wajib diisi') || error.message.includes('tidak valid') || error.message.includes('minimal')) {
            errorMessage = error.message;
        } else if (error.message.includes('Email atau Password salah')) {
            errorMessage = 'Email atau password yang Anda masukkan salah.';
        }

        res.status(401).json({
            status: 'error',
            message: errorMessage,
        });
    }
});

authRouter.post(
    '/register',
    authenticateToken, // WAJIB LOGIN dulu
    authorizeRole('Admin'), // WAJIB ADMIN
    async (req, res) => {
        try {
            const newUser = await handleRegister(req.body);

            res.status(201).json({
                status: 'success',
                message: `Akun ${newUser.role} berhasil dibuat.`,
                data: newUser
            });

        } catch (error) {
            console.error("Register Error:", error.message);

            // Mengirim respons error yang sesuai
            const statusCode = error.message.includes('sudah terdaftar') ? 409 : 400; // Conflict atau Bad Request

            res.status(statusCode).json({
                status: 'error',
                message: error.message,
            });
        }
    }
);

authRouter.delete(
    '/user/:id',
    authenticateToken,         // WAJIB LOGIN dulu
    authorizeRole('Admin'),     // WAJIB ADMIN
    async (req, res) => {
        try {
            const userIdToDelete = req.params.id;
            // ID Admin yang sedang login (diambil dari JWT)
            const currentUserId = req.user.userId;

            const deletedUser = await handleDeleteUser(userIdToDelete, currentUserId);

            res.status(200).json({
                status: 'success',
                message: `Akun ${deletedUser.name} (${deletedUser.role}) berhasil dihapus.`,
                data: deletedUser
            });

        } catch (error) {
            console.error("Delete User Error:", error.message);

            // Tentukan status code: 404 (Not Found) atau 400/403 (Forbidden/Bad Request)
            let statusCode = 400; // Default Bad Request

            if (error.message.includes('tidak ditemukan')) {
                statusCode = 404;
            } else if (error.message.includes('Admin') || error.message.includes('Anda tidak dapat menghapus')) {
                // Untuk error otorisasi internal
                statusCode = 403;
            }

            res.status(statusCode).json({
                status: 'error',
                message: error.message,
            });
        }
    }
);

authRouter.patch(
    '/user/:id',
    authenticateToken,      // WAJIB LOGIN dulu
    authorizeRole('Admin'), // WAJIB ADMIN
    async (req, res) => {
        try {
            const userIdToUpdate = req.params.id;
            const currentUserId = req.user.userId;

            const updatedUser = await handleUpdateUser(userIdToUpdate, req.body, currentUserId);

            res.status(200).json({
                status: 'success',
                message: `Akun ${updatedUser.name} berhasil diperbarui.`,
                data: updatedUser
            });

        } catch (error) {
            console.error("Update User Error:", error.message);

            let statusCode = 400;

            if (error.message.includes('tidak ditemukan')) {
                statusCode = 404;
            } else if (error.message.includes('Anda tidak dapat mengubah') || error.message.includes('sudah digunakan')) {
                // Self-update atau duplikasi ID/Email
                statusCode = 403;
            }

            res.status(statusCode).json({
                status: 'error',
                message: error.message,
            });
        }
    }
);

authRouter.get(
    '/user/:id',
    authenticateToken,      // WAJIB LOGIN dulu
    authorizeRole('Admin'), // WAJIB ADMIN
    async (req, res) => {
        try {
            const userId = req.params.id; // Mengambil ID dari URL

            const userDetail = await handleGetUserById(userId);

            res.status(200).json({
                status: 'success',
                message: `Detail akun ${userDetail.name} berhasil diambil.`,
                data: userDetail
            });

        } catch (error) {
            console.error("Get User Detail Error:", error.message);

            let statusCode = 404; // Default Not Found jika user tidak ada

            res.status(statusCode).json({
                status: 'error',
                message: error.message,
            });
        }
    }
);

authRouter.get(
    '/teknisi',
    authenticateToken,      // WAJIB LOGIN dulu
    authorizeRole('Admin'), // WAJIB ADMIN
    async (req, res) => {
        try {
            const technicians = await handleGetAllTechnicians();

            res.status(200).json({
                status: 'success',
                message: `Berhasil mengambil ${technicians.length} data teknisi.`,
                data: technicians
            });

        } catch (error) {
            console.error("Get All Technicians Error:", error.message);

            res.status(500).json({
                status: 'error',
                message: 'Gagal mengambil data teknisi.',
            });
        }
    }
);

authRouter.post('/logout', async (req, res) => {
    try {
        // Panggil service untuk menghapus cookie.
        // req dan res HARUS dilewatkan karena service memanipulasi cookie (di res).
        await handleLogout(req, res); // Kita abaikan return value karena service sudah memanipulasi res

        // Response Sukses
        res.status(200).json({
            status: 'success',
            message: 'Logout berhasil.',
        });

    } catch (error) {
        console.error("Logout Error:", error.message);

        // Jika terjadi error di service (misalnya, gagal mereset sesi)
        res.status(500).json({
            status: 'error',
            message: error.message || 'Terjadi kesalahan saat logout.',
        });
    }
});

// src/routes/authRoutes.js - Tambahkan route ini

authRouter.get(
    '/profile',
    authenticateToken, // WAJIB LOGIN dulu
    async (req, res) => {
        try {
            const userId = req.user.userId; // Dari JWT token
            const userDetail = await handleGetUserById(userId);

            res.status(200).json({
                status: 'success',
                message: `Profile berhasil diambil.`,
                data: userDetail
            });

        } catch (error) {
            console.error("Get Profile Error:", error.message);

            let statusCode = 404;
            res.status(statusCode).json({
                status: 'error',
                message: error.message,
            });
        }
    }
);

export default authRouter;