import Joi from 'joi';

const ConditionEnum = ['Baik', 'Rusak', 'Perlu_Perbaikan', 'Unknown'];
const InventoryTypeEnum = ['point', 'line'];

const createRambuSchema = Joi.object({
    // FIELD WAJIB UMUM
    name: Joi.string().max(255).required(),
    location: Joi.string().max(255).required(),
    direction: Joi.string().max(50).required(),
    quantity: Joi.number().integer().min(1).required(),

    // KOLOM GEOSPATIAL (WAJIB)
    startLatitude: Joi.number().min(-90).max(90).required(),
    startLongitude: Joi.number().min(-180).max(180).required(),

    // PENENTU TIPE
    inventoryType: Joi.string().valid(...InventoryTypeEnum).default('point'),

    // FIELD OPSIONAL
    description: Joi.string().optional().allow(null, ''),
    signType: Joi.string().max(50).optional().allow(null, ''),
    condition: Joi.string().valid(...ConditionEnum).default('Unknown'),
    classification: Joi.string().max(100).optional().allow(null, ''),
    installedDate: Joi.date().iso().optional().allow(null),
    lastMaintenance: Joi.date().iso().optional().allow(null),

    // KOLOM LINE (Kondisional) - PERBAIKAN DI SINI
    endLatitude: Joi.alternatives()
        .try(
            Joi.number().min(-90).max(90).required().when('inventoryType', {
                is: 'line',
                then: Joi.required()
            }),
            Joi.valid(null)
        )
        .when('inventoryType', {
            is: 'point',
            then: Joi.optional().allow(null)
        }),

    endLongitude: Joi.alternatives()
        .try(
            Joi.number().min(-180).max(180).required().when('inventoryType', {
                is: 'line',
                then: Joi.required()
            }),
            Joi.valid(null)
        )
        .when('inventoryType', {
            is: 'point',
            then: Joi.optional().allow(null)
        }),

    lengthMeters: Joi.number().optional().allow(null),
});

const updateRambuSchema = Joi.object({
    // Semua field OPTIONAL
    name: Joi.string().max(255).optional(),
    location: Joi.string().max(255).optional(),
    direction: Joi.string().max(50).optional(),
    quantity: Joi.number().integer().min(1).optional(),
    startLatitude: Joi.number().min(-90).max(90).optional(),
    startLongitude: Joi.number().min(-180).max(180).optional(),
    inventoryType: Joi.string().valid(...InventoryTypeEnum).optional(),
    description: Joi.string().optional().allow(null, ''),
    signType: Joi.string().max(50).optional().allow(null, ''),
    condition: Joi.string().valid(...ConditionEnum).optional(),
    classification: Joi.string().max(100).optional().allow(null, ''),
    installedDate: Joi.date().iso().optional().allow(null),
    lastMaintenance: Joi.date().iso().optional().allow(null),
    endLatitude: Joi.number().min(-90).max(90).optional().allow(null),
    endLongitude: Joi.number().min(-180).max(180).optional().allow(null),
    lengthMeters: Joi.number().optional().allow(null),
});

export const RambuValidation = {
    createRambuSchema,
    updateRambuSchema
};