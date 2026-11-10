import { Groq } from 'groq-sdk';

let groqClient = null;

const getGroqClient = () => {
    if (!groqClient) {
        groqClient = new Groq();
    }
    return groqClient;
}

// Para comparar nombres sin importar mayúsculas ni espacios
const normalizar = (texto) => (texto ?? '').trim().toLowerCase();

export const generarCasoConIAService = async (categoriaNombre, dificultad, tema) => {
    const prompt = `Generá un caso de investigación policial para un juego estilo "Mente Criminal" con estas características:
- Categoría: ${categoriaNombre}
- Dificultad: ${dificultad}
${tema ? `- Tema/ambientación sugerida: ${tema}` : ''}

Respondé EXCLUSIVAMENTE con un JSON válido (sin texto adicional, sin markdown, sin \`\`\`), con esta estructura exacta y en este orden:
{
  "solucion": {
    "culpable": "string, nombre completo del culpable, idéntico al de uno de los sospechosos",
    "motivo": "string explicando el móvil del culpable",
    "explicacionFinal": "string de al menos 30 palabras explicando cómo se resuelve el caso, nombrando al culpable"
  },
  "titulo": "string, título llamativo del caso",
  "introduccion": "string de al menos 50 palabras, narrando el contexto del caso",
  "ubicacion": "string, lugar donde ocurre",
  "sospechosos": [
    { "nombre": "string", "descripcion": "string de al menos 20 palabras explicando quién es y por qué podría ser sospechoso" }
  ],
  "evidencias": [
    { "tipo": "string, ej: Testimonio, Objeto, Informe", "descripcion": "string breve", "contenido": "string con el detalle de la evidencia" }
  ],
  "pistas": [
    "string, pista corta y orientativa que ayude a acercarse al culpable sin revelarlo directamente"
  ]
}

Reglas obligatorias:
- Primero decidí quién es el culpable y cómo se resuelve el caso. Todo lo demás (sospechosos, evidencias y pistas) tiene que ser coherente con esa solución.
- "solucion.culpable" tiene que ser exactamente el nombre de uno de los sospechosos.
- La explicación final tiene que señalar como autor a ese culpable y a ningún otro sospechoso.
- Debe haber entre 2 y 4 sospechosos (el culpable incluido).
- Debe haber al menos 2 evidencias.
- Debe haber exactamente 3 pistas, ordenadas de más sutil a más reveladora, que apunten al culpable.
- Todo el contenido en español.`;

    const chatCompletion = await getGroqClient().chat.completions.create({
        messages: [{ role: "user", content: prompt }],
        model: "openai/gpt-oss-120b",
        temperature: 0.7,
        max_completion_tokens: 2048,
        top_p: 1,
        stream: false
    });

    const respuestaTexto = chatCompletion.choices[0]?.message?.content || '';
    const jsonLimpio = respuestaTexto.replace(/```json|```/g, '').trim();
    const caso = JSON.parse(jsonLimpio);

    // El culpable sale de la solución, no de un flag que la IA puede marcar mal
    const nombreCulpable = normalizar(caso.solucion?.culpable);
    const culpable = caso.sospechosos?.find((s) => normalizar(s.nombre) === nombreCulpable);

    if (!culpable) {
        throw new Error("La IA no indicó un culpable que esté entre los sospechosos");
    }

    // La explicación tiene que nombrar al culpable (alcanza con su primer nombre)
    const primerNombre = nombreCulpable.split(' ')[0];
    if (!normalizar(caso.solucion.explicacionFinal).includes(primerNombre)) {
        throw new Error("La explicación final no coincide con el culpable");
    }

    // Marcamos esCulpable a partir de la solución: exactamente uno queda en true
    caso.sospechosos = caso.sospechosos.map((s) => ({ ...s, esCulpable: s === culpable }));
    delete caso.solucion.culpable;

    return caso;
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