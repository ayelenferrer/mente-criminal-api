import joi from "joi";
import { paginacionSchema } from './common.validators.js';

export const crearInvestigacionSchema = joi.object({
    caso: joi.string().hex().length(24).required().messages({
        'string.hex': 'El caso debe ser un id válido',
        'string.length': 'El caso debe ser un id válido',
        'any.required': 'El caso es obligatorio'
    })
});

export const editarInvestigacionSchema = joi.object({
    notas: joi.string().max(500).allow("").required().messages({
        'string.base': 'Las notas deben ser un texto',
        'string.max': 'Las notas no pueden tener más de {#limit} caracteres',
        'any.required': 'Las notas son obligatorias'
    })
});

export const analizarHipotesisSchema = joi.object({
    hipotesis: joi.string().min(10).max(1000).required().messages({
        'string.min': 'La hipótesis debe tener al menos {#limit} caracteres',
        'string.max': 'La hipótesis no puede tener más de {#limit} caracteres',
        'any.required': 'La hipótesis es obligatoria'
    })
});

export const presentarVeredictoSchema = joi.object({
    sospechosoElegido: joi.string().hex().length(24).required().messages({
        'string.hex': 'El sospechoso elegido debe ser un id válido',
        'string.length': 'El sospechoso elegido debe ser un id válido',
        'any.required': 'Debés elegir un sospechoso'
    }),
    justificacion: joi.string().min(20).max(1000).required().messages({
        'string.min': 'La justificación debe tener al menos {#limit} caracteres',
        'string.max': 'La justificación no puede tener más de {#limit} caracteres',
        'any.required': 'La justificación es obligatoria'
    }),
    evidenciasMarcadas: joi.array().items(
        joi.string().hex().length(24).messages({
            'string.hex': 'Cada evidencia marcada debe ser un id válido',
            'string.length': 'Cada evidencia marcada debe ser un id válido'
        })
    ).min(1).required().messages({
        'array.min': 'Debés marcar al menos {#limit} evidencia relevante',
        'any.required': 'Las evidencias marcadas son obligatorias'
    })
});

export const filtrosInvestigacionesSchema = paginacionSchema.keys({
    estado: joi.string().valid("en_curso", "resuelto_correcto", "resuelto_incorrecto").messages({
        'any.only': 'El estado debe ser en_curso, resuelto_correcto o resuelto_incorrecto'
    })
}).unknown(false);

export const editarInvestigacionSchema = joi.object({
    notas: joi.string().max(500).allow('').required().messages({
        'string.max': 'Las notas no pueden tener más de {#limit} caracteres',
        'any.required': 'Las notas son obligatorias'
    })
});