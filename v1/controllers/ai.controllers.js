import { groqService } from "../services/ai.services.js";

export const groq = async (req, res) => {
    try {
        const { prompt } = req.body;
        const promptDepurado = `Dame cinco caracteristicas de esta ciudad: ${prompt}`;
        const aiResponse = await groqService(promptDepurado);
        res.json({ response: aiResponse });
    } catch (error) {
        console.error("Error en endpoint de IA genérico:", error);
        res.status(503).json({ message: "El servicio de IA no está disponible en este momento" });
    }
}