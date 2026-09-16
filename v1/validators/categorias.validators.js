import joi from "joi";

export const agregarCategoriaSchema = joi.object({
    nombre: joi.string().min(3).max(30).required().messages({
        'string.min': 'El nombre debe tener al menos {#limit} caracteres',
        'string.max': 'El nombre no puede tener más de {#limit} caracteres',
        'any.required': 'El nombre es obligatorio'
    }),
    descripcion: joi.string().max(200).required().messages({
        'string.max': 'La descripción no puede tener más de {#limit} caracteres',
        'any.required': 'La descripción es obligatoria'
    })
});

export const editarCategoriaSchema = joi.object({
    nombre: joi.string().min(3).max(30).required().messages({
        'string.min': 'El nombre debe tener al menos {#limit} caracteres',
        'string.max': 'El nombre no puede tener más de {#limit} caracteres'
    }),
    descripcion: joi.string().max(200).required().messages({
        'string.max': 'La descripción no puede tener más de {#limit} caracteres'
    })
}).min(1).messages({
    'object.min': 'Debe proporcionar al menos un campo para actualizar'
});