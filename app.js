import "dotenv/config";
import express from 'express';
import rateLimit from 'express-rate-limit';
import cors from "cors";
import connectDB from "./v1/config/db.config.js"
import v1Router from './v1/v1.routes.js';
import { errorMiddleware } from "./v1/middlewares/error.middleware.js";

connectDB();
const app = express();
app.use(cors());

const limiter = rateLimit ({
    windowMs: 1 * 60 * 1000 , // 1 minuto 
    max: 50 , // máximo 10 requests por IP 
    message: 'Demasiadas solicitudes desde esta IP, intenta más tarde', 
});
app. use( limiter );

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.json({ message: "Mente Criminal API", version: "v1" });
});

app.use('/v1', v1Router);

app.use((req, res) => {
    res.status(404).json({ message: "Endpoint no encontrado" });
});

app.use(errorMiddleware);

export default app;