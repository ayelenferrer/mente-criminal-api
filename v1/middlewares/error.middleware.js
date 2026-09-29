export const errorMiddleware = (err, req, res, next) => {
    console.error("Error capturado:", err);

    if (err.name === "CastError") {
        return res.status(400).json({ message: "El identificador o valor enviado no es válido" });
    }

    if (err.name === "ValidationError") {
        return res.status(400).json({
            message: "Datos inválidos",
            error: Object.values(err.errors).map(e => e.message)
        });
    }
    
    const statusCode = err.statusCode || 500;
    const mensaje = err.statusCode ? err.message : "Ocurrió un error interno en el servidor";

    res.status(statusCode).json({ message: mensaje });
}