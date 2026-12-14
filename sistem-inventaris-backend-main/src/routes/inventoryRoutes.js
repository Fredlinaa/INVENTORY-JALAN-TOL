// src/routes/inventoryRoutes.js
import express from 'express';
import { handleCreateRambu } from '../services/inventoryService.js';
import { authenticateToken, authorizeRoles } from '../middleware/authMiddleware.js';

const inventoryRouter = express.Router();

// Endpoint: POST /api/v1/rambu (Create Rambu Baru)
inventoryRouter.post(
    '/',
    authenticateToken,
    // Otorisasi: Admin ATAU Teknisi boleh membuat data
    authorizeRoles(['Admin', 'Teknisi']),
    async (req, res) => {
        try {
            const newRambu = await handleCreateRambu(req.body);

            res.status(201).json({
                status: 'success',
                message: 'Data rambu baru berhasil ditambahkan.',
                data: newRambu
            });

        } catch (error) {
            console.error("Create Rambu Error:", error.message);

            res.status(400).json({
                status: 'error',
                message: error.message, // Menampilkan pesan error Joi
            });
        }
    }
);

export default inventoryRouter;