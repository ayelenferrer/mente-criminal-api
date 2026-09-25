import { Groq } from 'groq-sdk';

const groq = new Groq();

export const groqService = async (prompt) => {
    const chatCompletion = await groq.chat.completions.create({
        messages: [{ role: "user", content: prompt }],
        model: "openai/gpt-oss-120b",
        temperature: 1,
        max_completion_tokens: 2048,
        top_p: 1,
        stream: true,
        reasoning_effort: "medium",
        stop: null
    });

    let result = '';
    for await (const chunk of chatCompletion) {
        result += chunk.choices[0]?.delta?.content || '';
    }
    return result;
}

export const generarCasoConIAService = async (categoriaNombre, dificultad, tema) => {
    const prompt = `Generá un caso de investigación policial para un juego estilo "Mente Criminal" con estas características:
- Categoría: ${categoriaNombre}
- Dificultad: ${dificultad}
${tema ? `- Tema/ambientación sugerida: ${tema}` : ''}

Respondé EXCLUSIVAMENTE con un JSON válido (sin texto adicional, sin markdown, sin \`\`\`), con esta estructura exacta:
{
  "titulo": "string, título llamativo del caso",
  "introduccion": "string de al menos 50 palabras, narrando el contexto del caso",
  "ubicacion": "string, lugar donde ocurre",
  "sospechosos": [
    { "nombre": "string", "descripcion": "string de al menos 20 palabras explicando quién es y por qué podría ser sospechoso", "esCulpable": true o false }
  ],
  "evidencias": [
    { "tipo": "string, ej: Testimonio, Objeto, Informe", "descripcion": "string breve", "contenido": "string con el detalle de la evidencia" }
  ],
  "solucion": {
    "motivo": "string explicando el móvil del culpable",
    "explicacionFinal": "string de al menos 30 palabras explicando cómo se resuelve el caso"
  }
}

Reglas obligatorias:
- Debe haber entre 2 y 4 sospechosos.
- Exactamente UNO debe tener "esCulpable": true, los demás false.
- Debe haber al menos 2 evidencias.
- Todo el contenido en español.`;

    const chatCompletion = await groq.chat.completions.create({
        messages: [{ role: "user", content: prompt }],
        model: "openai/gpt-oss-120b",
        temperature: 0.8,
        max_completion_tokens: 2048,
        top_p: 1,
        stream: false
    });

    const respuestaTexto = chatCompletion.choices[0]?.message?.content || '';
    const jsonLimpio = respuestaTexto.replace(/```json|```/g, '').trim();

    return JSON.parse(jsonLimpio);
}