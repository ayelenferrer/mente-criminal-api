import {
    guardarCasoService,
    obtenerCasosService,
    obtenerCasoPorIdService,
    publicarCasoService,
    editarCasoService,
    eliminarCasoService,
    sanitizarCasoParaJugador
} from '../services/casos.services.js';
import { generarCasoConIAService } from '../services/ai.services.js';
import Categoria from '../models/categoria.model.js';
import { agregarCasoSchema } from '../validators/casos.validators.js';

export const guardarCaso = async (req, res) => {
    const casoData = req.validatedBody;
    const casoGuardado = await guardarCasoService(casoData);
    res.status(201).json({ casoGuardado });
}

export const obtenerCasos = async (req, res) => {
    const esAdmin = req.usuario?.rol === "admin";
    const { page = 1, limit = 10, categoria, dificultad } = req.query;

    const resultado = await obtenerCasosService(esAdmin, Number(page), Number(limit), { categoria, dificultad });
    const casosSanitizados = esAdmin ? resultado.casos : resultado.casos.map(sanitizarCasoParaJugador);

    res.status(200).json({ ...resultado, casos: casosSanitizados });
}

export const obtenerCasoPorId = async (req, res) => {
    const { id } = req.params;
    const caso = await obtenerCasoPorIdService(id);
    if (!caso) return res.status(404).json({ message: "Caso no encontrado" });

    const esAdmin = req.usuario?.rol === "admin";

    if (!esAdmin && caso.estado !== "publicado") {
        return res.status(404).json({ message: "Caso no encontrado" });
    }

    const respuesta = esAdmin ? caso : sanitizarCasoParaJugador(caso);
    res.status(200).json({ caso: respuesta });
}

export const publicarCaso = async (req, res) => {
    const { id } = req.params;
    const casoPublicado = await publicarCasoService(id);
    if (!casoPublicado) return res.status(404).json({ message: "Caso no encontrado" });
    res.status(200).json({ casoPublicado });
}

export const editarCaso = async (req, res) => {
    const { id } = req.params;
    const casoData = req.validatedBody;
    const casoEditado = await editarCasoService(id, casoData);
    if (!casoEditado) return res.status(404).json({ message: "Caso no encontrado" });
    res.status(200).json({ casoEditado });
}

export const eliminarCaso = async (req, res) => {
    const { id } = req.params;
    const casoEliminado = await eliminarCasoService(id);
    if (!casoEliminado) return res.status(404).json({ message: "Caso no encontrado" });
    res.status(200).json({ casoEliminado });
}

// La IA solo propone el caso: no se guarda hasta que el admin lo acepta (POST /casos)
export const generarCasoConIA = async (req, res) => {
    const { categoria: categoriaId, dificultad, tema } = req.validatedBody;

    const categoriaEncontrada = await Categoria.findById(categoriaId);
    if (!categoriaEncontrada) {
        return res.status(404).json({ message: "La categoría indicada no existe" });
    }

    let casoGeneradoIA;
    try {
        casoGeneradoIA = await generarCasoConIAService(categoriaEncontrada.nombre, dificultad, tema);
    } catch (error) {
        console.error("Error al generar caso con IA:", error);
        return res.status(503).json({ message: "El servicio de IA no está disponible en este momento. Intentá de nuevo en unos minutos." });
    }

    const casoData = {
        ...casoGeneradoIA,
        categoria: categoriaId,
        dificultad
    };

    // Se valida con el mismo esquema que POST /casos: si pasa acá, se va a poder guardar
    const { error, value: casoPropuesto } = agregarCasoSchema.validate(casoData, {
        abortEarly: false,
        stripUnknown: true
    });

    if (error) {
        console.error("El caso generado por la IA no cumple el formato esperado:", error.details);
        return res.status(503).json({ message: "La IA generó un caso con formato inválido. Intentá generarlo de nuevo." });
    }

    res.status(200).json({ casoPropuesto });
}
