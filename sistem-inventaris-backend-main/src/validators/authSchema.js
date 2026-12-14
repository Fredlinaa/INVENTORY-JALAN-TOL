// src/validators/authSchema.js
import Joi from 'joi';

// Skema Validasi untuk Endpoint Login
export const loginSchema = Joi.object({
    email: Joi.string()
        .email({ tlds: { allow: false } })
        .required()
        .messages({
            'string.email': 'Format email tidak valid.',
            'any.required': 'Email wajib diisi.',
        }),

    password: Joi.string()
        .min(6) // Minimal 6 karakter
        .required()
        .messages({
            'string.min': 'Password minimal {#limit} karakter.',
            'any.required': 'Password wajib diisi.',
        }),
});

export const registerSchema = Joi.object({
    email: Joi.string()
        .email({ tlds: { allow: false } })
        .required()
        .messages({ 'any.required': 'Email wajib diisi.' }),

    password: Joi.string()
        .min(8) // Minimal 8 karakter untuk password baru
        .required()
        .messages({ 'string.min': 'Password minimal {#limit} karakter.' }),

    name: Joi.string()
        .max(100)
        .required()
        .messages({ 'any.required': 'Nama lengkap wajib diisi.' }),

    // Hanya boleh Admin atau Teknisi
    role: Joi.string()
        .valid('Admin', 'Teknisi')
        .required()
        .messages({ 'any.required': 'Peran wajib diisi.', 'any.only': 'Peran hanya boleh Admin atau Technician.' }),

    // Field opsional (nullable)
    phoneNumber: Joi.string().max(20).allow(null, ''),
    division: Joi.string().max(100).allow(null, ''),
});

export const updateUserSchema = Joi.object({
    // ID Karyawan bisa diubah, tapi harus unik jika diisi
    id: Joi.string()
        .max(50)
        .allow(null, '')
        .optional(),

    email: Joi.string()
        .email({ tlds: { allow: false } })
        .optional()
        .messages({ 'string.email': 'Format email tidak valid.' }),

    // Password di-update melalui endpoint terpisah atau opsional
    password: Joi.string()
        .min(8)
        .optional()
        .messages({ 'string.min': 'Password minimal {#limit} karakter.' }),

    name: Joi.string()
        .max(100)
        .optional(),

    role: Joi.string()
        .valid('Admin', 'Teknisi')
        .optional()
        .messages({ 'any.only': 'Peran hanya boleh Admin atau Teknisi.' }),

    phoneNumber: Joi.string().max(20).allow(null, '').optional(),
    division: Joi.string().max(100).allow(null, '').optional(),
})
    // Pastikan minimal ada satu field yang diisi (kecuali password)
    .min(1)
    .messages({
        'object.min': 'Setidaknya satu field (kecuali password) harus diisi untuk update.'
    });