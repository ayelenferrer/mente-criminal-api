import joi from "joi";

export const crearInvestigacionSchema = joi.object({
    caso: joi.string().hex().length(24).required().messages({
        'string.hex': 'El caso debe ser un id válido',
        'string.length': 'El caso debe ser un id válido',
        'any.required': 'El caso es obligatorio'
    })
});