import express from "express";
import { subirImagen } from "../controllers/uploads.controllers.js";
import { verificarToken, esAdmin } from "../middlewares/auth.middleware.js";

const router = express.Router({ mergeParams: true });

router.post("/cloudinary", verificarToken, esAdmin, subirImagen);

export default router;