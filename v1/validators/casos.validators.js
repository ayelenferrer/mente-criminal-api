import joi from "joi";
import { paginacionSchema } from './common.validators.js';

// Al editar, el front manda el _id de cada sospechoso y evidencia:
// así Mongoose los conserva y las investigaciones ya jugadas siguen apuntando a ellos
const idSubdocumento = joi.string().hex().length(24).messages({
    'string.hex': 'El identificador debe ser un id válido',
    'string.length': 'El identificador debe ser un id válido'
});

const sospechosoSchema = joi.object({
    _id: idSubdocumento,
    nombre: joi.string().min(2).max(80).required().messages({
        'string.min': 'El nombre del sospechoso debe tener al menos {#limit} caracteres',
        'string.max': 'El nombre del sospechoso no puede tener más de {#limit} caracteres',
        'any.required': 'El nombre del sospechoso es obligatorio'
    }),
    descripcion: joi.string().min(10).max(500).required().messages({
        'string.min': 'La descripción del sospechoso debe tener al menos {#limit} caracteres',
        'string.max': 'La descripción del sospechoso no puede tener más de {#limit} caracteres',
        'any.required': 'La descripción del sospechoso es obligatoria'
    }),
    esCulpable: joi.boolean().required().messages({
        'any.required': 'Debe indicarse si el sospechoso es culpable o no'
    }),
    imagen: joi.string().uri().allow(null).messages({
        'string.uri': 'La foto del sospechoso debe ser una URL válida'
    })
});

const evidenciaSchema = joi.object({
    _id: idSubdocumento,
    tipo: joi.string().min(2).max(40).required().messages({
        'string.min': 'El tipo de evidencia debe tener al menos {#limit} caracteres',
        'string.max': 'El tipo de evidencia no puede tener más de {#limit} caracteres',
        'any.required': 'El tipo de evidencia es obligatorio'
    }),
    descripcion: joi.string().min(10).max(500).required().messages({
        'string.min': 'La descripción de la evidencia debe tener al menos {#limit} caracteres',
        'string.max': 'La descripción de la evidencia no puede tener más de {#limit} caracteres',
        'any.required': 'La descripción de la evidencia es obligatoria'
    }),
    contenido: joi.string().min(1).required().messages({
        'string.min': 'El contenido de la evidencia no puede estar vacío',
        'any.required': 'El contenido de la evidencia es obligatorio'
    })
});

export const generarCasoIASchema = joi.object({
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

export const agregarCasoSchema = joi.object({
    titulo: joi.string().min(3).max(100).required().messages({
        'string.min': 'El título debe tener al menos {#limit} caracteres',
        'string.max': 'El título no puede tener más de {#limit} caracteres',
        'any.required': 'El título es obligatorio'
    }),
    introduccion: joi.string().min(20).max(2000).required().messages({
        'string.min': 'La introducción debe tener al menos {#limit} caracteres',
        'string.max': 'La introducción no puede tener más de {#limit} caracteres',
        'any.required': 'La introducción es obligatoria'
    }),
    categoria: joi.string().hex().length(24).required().messages({
        'string.hex': 'La categoría debe ser un id válido',
        'string.length': 'La categoría debe ser un id válido',
        'any.required': 'La categoría es obligatoria'
    }),
    dificultad: joi.string().valid("facil", "medio", "dificil").required().messages({
        'any.only': 'La dificultad debe ser facil, medio o dificil',
        'any.required': 'La dificultad es obligatoria'
    }),
    tema: joi.string().max(200).allow('').optional(),
    ubicacion: joi.string().min(2).max(100).required().messages({
        'string.min': 'La ubicación debe tener al menos {#limit} caracteres',
        'string.max': 'La ubicación no puede tener más de {#limit} caracteres',
        'any.required': 'La ubicación es obligatoria'
    }),
    sospechosos: joi.array().items(sospechosoSchema).min(2).required()
    .custom((sospechosos, helpers) => {
        const culpables = sospechosos.filter(s => s.esCulpable === true);
        if (culpables.length !== 1) {
            return helpers.message('Debe haber exactamente un sospechoso marcado como culpable');
        }
        return sospechosos;
    })
    .messages({
        'array.min': 'Debe haber al menos {#limit} sospechosos',
        'any.required': 'Los sospechosos son obligatorios'
    }),
    evidencias: joi.array().items(evidenciaSchema).min(1).required().messages({
        'array.min': 'Debe haber al menos {#limit} evidencia',
        'any.required': 'Las evidencias son obligatorias'
    }),
    pistas: joi.array().items(
        joi.string().min(5).max(300)
    ).max(3).optional().messages({
        'array.max': 'No puede haber más de {#limit} pistas'
    }),
    solucion: joi.object({
        motivo: joi.string().min(10).max(500).required().messages({
            'string.min': 'El motivo de la solución debe tener al menos {#limit} caracteres',
            'string.max': 'El motivo de la solución no puede tener más de {#limit} caracteres',
            'any.required': 'El motivo es obligatorio'
        }),
        explicacionFinal: joi.string().min(20).max(2000).required().messages({
            'string.min': 'La explicación final debe tener al menos {#limit} caracteres',
            'string.max': 'La explicación final no puede tener más de {#limit} caracteres',
            'any.required': 'La explicación final es obligatoria'
        })
    }).required().messages({
        'any.required': 'La solución es obligatoria'
    })
});

export const editarCasoSchema = joi.object({
    titulo: joi.string().min(3).max(100).messages({
        'string.min': 'El título debe tener al menos {#limit} caracteres',
        'string.max': 'El título no puede tener más de {#limit} caracteres'
    }),
    introduccion: joi.string().min(20).max(2000).messages({
        'string.min': 'La introducción debe tener al menos {#limit} caracteres',
        'string.max': 'La introducción no puede tener más de {#limit} caracteres'
    }),
    categoria: joi.string().hex().length(24).messages({
        'string.hex': 'La categoría debe ser un id válido',
        'string.length': 'La categoría debe ser un id válido'
    }),
    dificultad: joi.string().valid("facil", "medio", "dificil").messages({
        'any.only': 'La dificultad debe ser facil, medio o dificil'
    }),
    ubicacion: joi.string().min(2).max(100).messages({
        'string.min': 'La ubicación debe tener al menos {#limit} caracteres',
        'string.max': 'La ubicación no puede tener más de {#limit} caracteres'
    }),
    imagen: joi.string().uri().allow(null).messages({
        'string.uri': 'La imagen debe ser una URL válida'
    }),
    sospechosos: joi.array().items(sospechosoSchema).min(2)
        .custom((sospechosos, helpers) => {
            const culpables = sospechosos.filter(s => s.esCulpable === true);
            if (culpables.length !== 1) {
                return helpers.message('Debe haber exactamente un sospechoso marcado como culpable');
            }
            return sospechosos;
        })
        .messages({
            'array.min': 'Debe haber al menos {#limit} sospechosos'
        }),
    evidencias: joi.array().items(evidenciaSchema).min(1).messages({
        'array.min': 'Debe haber al menos {#limit} evidencia'
    }),
    pistas: joi.array().items(
        joi.string().min(5).max(300)
    ).max(3).optional().messages({
        'array.max': 'No puede haber más de {#limit} pistas'
    }),
    solucion: joi.object({
        motivo: joi.string().min(10).max(500).messages({
            'string.min': 'El motivo debe tener al menos {#limit} caracteres',
            'string.max': 'El motivo no puede tener más de {#limit} caracteres'
        }),
        explicacionFinal: joi.string().min(20).max(2000).messages({
            'string.min': 'La explicación final debe tener al menos {#limit} caracteres',
            'string.max': 'La explicación final no puede tener más de {#limit} caracteres'
        })
    })
}).min(1).messages({
    'object.min': 'Debe proporcionar al menos un campo para actualizar'

});

export const filtrosCasosSchema = paginacionSchema.keys({
    categoria: joi.string().hex().length(24).messages({
        'string.hex': 'La categoría debe ser un id válido',
        'string.length': 'La categoría debe ser un id válido'
    }),
    dificultad: joi.string().valid("facil", "medio", "dificil").messages({
        'any.only': 'La dificultad debe ser facil, medio o dificil'
    })
}).unknown(false);
