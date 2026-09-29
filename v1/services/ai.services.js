import { Groq } from 'groq-sdk';

let groqClient = null;

const getGroqClient = () => {
    if (!groqClient) {
        groqClient = new Groq();
    }
    return groqClient;
}

export const groqService = async (prompt) => {
    const chatCompletion = await getGroqClient().chat.completions.create({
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
  "pistas": [
    "string, pista corta y orientativa que ayude a acercarse al culpable sin revelarlo directamente"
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
- Debe haber exactamente 3 pistas, ordenadas de más sutil a más reveladora.
- Todo el contenido en español.`;

    const chatCompletion = await getGroqClient().chat.completions.create({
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

export const analizarHipotesisIAService = async (caso, hipotesis) => {
    const evidenciasTexto = caso.evidencias
        .map((e, i) => `${i + 1}. [${e.tipo}] ${e.descripcion}`)
        .join('\n');

    const prompt = `Sos un asistente que da feedback orientativo en un juego de investigación policial. NUNCA reveles quién es el culpable ni menciones nombres de sospechosos como respuesta directa.

Caso: "${caso.titulo}"
Introducción: ${caso.introduccion}

Evidencias disponibles para el jugador:
${evidenciasTexto}

Hipótesis del jugador: "${hipotesis}"

Evaluá qué tan coherente es la hipótesis con las evidencias disponibles, sin decir quién es el culpable. Respondé EXCLUSIVAMENTE con un JSON válido (sin texto adicional, sin markdown), con esta estructura exacta:
{
  "coherencia": número entero entre 0 y 100 indicando qué tan bien sostenida está la hipótesis por las evidencias,
  "evidenciasARevisar": ["array de 1 a 3 strings cortos, tipos o descripciones breves de evidencias que convendría revisar de nuevo"],
  "comentario": "string de 2 a 3 oraciones con feedback orientativo, sin revelar la solución"
}`;

    const chatCompletion = await getGroqClient().chat.completions.create({
        messages: [{ role: "user", content: prompt }],
        model: "openai/gpt-oss-120b",
        temperature: 0.7,
        max_completion_tokens: 800,
        top_p: 1,
        stream: false
    });

    const respuestaTexto = chatCompletion.choices[0]?.message?.content || '';
    const jsonLimpio = respuestaTexto.replace(/```json|```/g, '').trim();

    return JSON.parse(jsonLimpio);
}