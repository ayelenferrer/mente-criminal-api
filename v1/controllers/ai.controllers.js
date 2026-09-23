import { groqService } from "../services/ai.services.js";

export const groq = async (req, res) => {
    const {prompt} = req.body;
    const promptDepurado = `Dame cinco caracteristicas de  esta ciudad: ${prompt}`;
    const aiResponse = await groqService(promptDepurado);
    res.json({response: aiResponse});
}