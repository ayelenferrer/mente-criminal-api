import express from "express";
import { groq } from "../controllers/ai.controllers.js";
import { verificarToken } from "../middlewares/auth.middleware.js";

const router = express.Router({ mergeParams: true });

router.post("/groq", verificarToken, groq);

export default router;