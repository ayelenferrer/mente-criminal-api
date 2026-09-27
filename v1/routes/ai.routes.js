import express from "express";
import { groq } from "../controllers/ai.controllers.js";
import { verificarToken, esAdmin } from "../middlewares/auth.middleware.js";

const router = express.Router({ mergeParams: true });

router.post("/groq", verificarToken, esAdmin, groq);

export default router;