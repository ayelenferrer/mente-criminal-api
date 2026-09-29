import joi from "joi";

export const agregarUsuarioSchema = joi.object({
    nombre: joi.string().min(3).max(30).required().messages({
        'string.min': 'El nombre debe tener al menos {#limit} caracteres',
        'string.max': 'El nombre no puede tener mas de {#limit} caracteres',
        'any.required': 'El nombre es obligatorio'
    }),
    email: joi.string().email().required().messages({
        'string.email': 'El email debe tener un formato válido',
        'any.required': 'El email es obligatorio'
    }),
    password: joi.string().min(6).pattern(/^(?=.*[a-zA-Z])(?=.*\d)/).required().messages({
        'string.min': 'La contraseña debe tener al menos {#limit} caracteres',
        'string.pattern.base': 'La contraseña debe tener al menos una letra y un número',
        'any.required': 'La contraseña es obligatoria'
    }),
    repeatPassword: joi.string().valid(joi.ref('password')).required().messages({
        'any.only': 'Las contraseñas no coinciden',
        'any.required': 'Repetir contraseña es obligatorio'
    }),
});

export const loginUsuarioSchema = joi.object({
    email: joi.string().email().required().messages({
        'string.email': 'El email debe tener un formato válido',
        'any.required': 'El email es obligatorio'
    }),
    password: joi.string().min(6).pattern(/^(?=.*[a-zA-Z])(?=.*\d)/).required().messages({
        'string.min': 'La contraseña debe tener al menos {#limit} caracteres',
        'string.pattern.base': 'La contraseña debe tener al menos una letra y un número',
        'any.required': 'La contraseña es obligatoria'
    })
});

export const reenviarConfirmacionSchema = joi.object({
    email: joi.string().email().required().messages({
        'string.email': 'El email debe tener un formato válido',
        'any.required': 'El email es obligatorio'
    })
});