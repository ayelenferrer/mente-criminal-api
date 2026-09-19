import joi from "joi";

export const generarCasoSchema = joi.object({
    categoria: joi.string().hex().length(24).required().messages({
        'string.hex': 'La categoría debe ser un id válido',
        'string.length': 'La categoría debe ser un id válido',
        'any.required': 'La categoría es obligatoria'
    }),
    dificultad: joi.string().valid("facil", "medio", "dificil").required().messages({
        'any.only': 'La dificultad debe ser facil, medio o dificil',
        'any.required': 'La dificultad es obligatoria'
    }),
    tema: joi.string().max(200).allow('').optional()
});