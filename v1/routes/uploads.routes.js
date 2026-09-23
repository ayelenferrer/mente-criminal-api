import express from "express";
import { subirImagen } from "../controllers/uploads.controllers.js";
import { verificarToken } from "../middlewares/auth.middleware.js";

const router = express.Router({ mergeParams: true });

router.post("/cloudinary", verificarToken, subirImagen);

export default router;