export const validate = (schema) => (req, res, next) => {
    // Diasumsikan Joi sudah terimpor di sini atau di tempat lain
    const { error, value } = schema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true
    });

    if (error) {
        const errorMessage = error.details.map(detail => detail.message).join('; ');
        return res.status(400).json({
            success: false,
            message: `Validasi data gagal: ${errorMessage}`,
        });
    }

    req.body = value;
    next();
};