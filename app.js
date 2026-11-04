import "dotenv/config";
import express from 'express';
import rateLimit from 'express-rate-limit';
import cors from "cors";
import connectDB from "./v1/config/db.config.js"
import v1Router from './v1/v1.routes.js';
import { errorMiddleware } from "./v1/middlewares/error.middleware.js";

const app = express();

// Vercel atiende detrás de un proxy: así el rate limit identifica la IP real de cada usuario
app.set('trust proxy', 1);

app.use(cors());

const limiter = rateLimit ({
    windowMs: 1 * 60 * 1000 , // 1 minuto 
    max: 300 , // máximo 300 requests por IP por minuto (Así podemos correr la colección de Psotman completa)
    message: 'Demasiadas solicitudes desde esta IP, intenta más tarde', 
});
app.use( limiter );

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Se asegura de que haya conexión a la base antes de atender cada pedido
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("Error al conectar a la base de datos", error);
        res.status(503).json({ message: "La base de datos no está disponible. Intentá de nuevo en unos segundos." });
    }
});

app.get("/", (req, res) => {
    res.json({ message: "Mente Criminal API", version: "v1" });
});

app.use('/v1', v1Router);

app.use((req, res) => {
    res.status(404).json({ message: "Endpoint no encontrado" });
});

app.use(errorMiddleware);

export default app;
