// src/validators/inventorySchema.js
import Joi from 'joi';

// Semua field wajib diisi (kecuali description dan classification)
export const createRambuSchema = Joi.object({
    name: Joi.string()
        .max(255)
        .required()
        .messages({ 'any.required': 'Nama rambu wajib diisi.' }),

    description: Joi.string()
        .allow(null, '')
        .optional(),

    location: Joi.string() // Ini biasanya STA Urut
        .max(255)
        .required()
        .messages({ 'any.required': 'Lokasi (STA) wajib diisi.' }),

    direction: Joi.string() // Arah/Jalur (e.g., Arah ke Gempol, Jalur B)
        .max(50)
        .required()
        .messages({ 'any.required': 'Arah/Jalur wajib diisi.' }),

    signType: Joi.string() // Jenis Rambu (e.g., Rambu Biru, Rambu Larangan)
        .max(100)
        .allow(null, '')
        .optional(),

    // Condition harus salah satu dari Enum
    condition: Joi.string()
        .valid('Baik', 'Rusak', 'Perlu_Perbaikan', 'Unknown')
        .required()
        .messages({ 'any.required': 'Kondisi rambu wajib diisi.' }),

    latitude: Joi.number()
        .precision(8) // Presisi maksimal 8 digit desimal
        .required()
        .messages({
            'any.required': 'Latitude wajib diisi.',
            'number.base': 'Latitude harus berupa angka.'
        }),

    longitude: Joi.number()
        .precision(8) // Presisi maksimal 8 digit desimal
        .required()
        .messages({
            'any.required': 'Longitude wajib diisi.',
            'number.base': 'Longitude harus berupa angka.'
        }),

    quantity: Joi.number()
        .integer()
        .min(1)
        .required()
        .messages({
            'any.required': 'Jumlah (Quantity) wajib diisi.',
            'number.base': 'Quantity harus berupa bilangan bulat.'
        }),

    classification: Joi.string()
        .max(100)
        .allow(null, '')
        .optional(),
});