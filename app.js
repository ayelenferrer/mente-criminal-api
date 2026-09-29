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

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res)=> {
    res.send("Nueva respuesta desde el servidor");
})

app.use('/v1', v1Router);

app.use(errorMiddleware);

const limiter = rateLimit ({
    windowMs: 1 * 60 * 1000 , // 1 minuto 
    max: 10 , // máximo 10 requests por IP 
    message: 'Demasiadas solicitudes desde esta IP, intenta más tarde', 
});
app. use( limiter );

export default app;