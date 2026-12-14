import express from 'express';
import { RambuController } from '../controllers/rambuController.js';
import { authenticateToken, authorizeRoles } from '../middleware/authMiddleware.js'; // Asumsi file auth Anda juga tanpa titik
import { RambuValidation } from '../validators/rambuSchema.js';
import { validate } from '../middleware/validationMiddleware.js';

const router = express.Router();

const ALLOWED_ROLES = ['Admin', 'Teknisi'];
const VIEW_ROLES = ['Admin', 'Teknisi'];
const UPDATE_ROLES = ['Admin', 'Teknisi'];
const DELETE_ROLES = ['Admin', 'Teknisi'];

router.get(
    '/',
    authenticateToken,
    authorizeRoles(VIEW_ROLES),
    RambuController.handleGetAllRambu // Handler yang baru kita buat
);
// POST /api/v1/rambu/
router.post(
    '/',
    authenticateToken,          
    authorizeRoles(ALLOWED_ROLES),
    validate(RambuValidation.createRambuSchema),
    RambuController.handleCreateRambu
);

router.get(
    '/options',
    authenticateToken,
    authorizeRoles(VIEW_ROLES),
    RambuController.handleGetRambuOptions 
);

router.get(
    '/detail',
    authenticateToken,
    authorizeRoles(VIEW_ROLES),
    RambuController.handleGetRambuDetail 
);

router.get(
    '/:id',
    authenticateToken,
    authorizeRoles(VIEW_ROLES),
    RambuController.handleGetRambuById
);

router.patch(
    '/:id',
    authenticateToken,
    authorizeRoles(UPDATE_ROLES),
    validate(RambuValidation.updateRambuSchema), 
    RambuController.handleUpdateRambu 
);

router.delete(
    '/:id',
    authenticateToken,
    authorizeRoles(DELETE_ROLES), 
    RambuController.handleDeleteRambu 
);



export default router;