export const validateQueryMiddleware = (schema) => (req, res, next) => {
    const { error, value } = schema.validate(req.query, { abortEarly: false });
    if (error) {
        return res.status(400).json({
            message: "Error en los parámetros de consulta",
            error: error.details
        });
    }
    Object.assign(req.query, value);
    next();
}