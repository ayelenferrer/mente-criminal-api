import joi from "joi";

export const paginacionSchema = joi.object({
    page: joi.number().integer().min(1).default(1).messages({
        'number.base': 'La página debe ser un número',
        'number.min': 'La página debe ser mayor o igual a 1'
    }),
    limit: joi.number().integer().min(1).max(50).default(10).messages({
        'number.base': 'El límite debe ser un número',
        'number.min': 'El límite debe ser mayor o igual a 1',
        'number.max': 'El límite no puede ser mayor a {#limit}'
    })
}).unknown(true);