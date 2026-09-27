export const errorMiddleware = (err, req, res, next) => {
    console.error("Error capturado:", err);

    const statusCode = err.statusCode || 500;
    const mensaje = err.statusCode ? err.message : "Ocurrió un error interno en el servidor";

    res.status(statusCode).json({ message: mensaje });
}