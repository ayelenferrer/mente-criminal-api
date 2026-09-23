import {
    guardarInvestigacionService,
    obtenerInvestigacionesService,
    obtenerInvestigacionPorIdService,
    editarInvestigacionService,
    eliminarInvestigacionService
} from '../services/investigaciones.services.js';

export const guardarInvestigacion = async (req, res) => {
    const { caso } = req.validatedBody;
    const usuarioId = req.usuario.id;

    const resultado = await guardarInvestigacionService({ usuario: usuarioId, caso });

    if (resultado.error === "CASO_NO_ENCONTRADO") {
        return res.status(404).json({ message: "El caso indicado no existe" });
    }
    if (resultado.error === "CASO_NO_PUBLICADO") {
        return res.status(400).json({ message: "No se puede investigar un caso que no está publicado" });
    }
    if (resultado.error === "LIMITE_ALCANZADO") {
        return res.status(403).json({ message: "Alcanzaste el límite de 4 investigaciones en curso para el plan plus. Mejorá a premium para continuar." });
    }

    res.status(201).json({ investigacionGuardada: resultado.investigacion });
}

export const obtenerInvestigaciones = async (req, res) => {
    const usuarioId = req.usuario.id;
    const { page = 1, limit = 10, estado } = req.query;

    const resultado = await obtenerInvestigacionesService(usuarioId, Number(page), Number(limit), estado);
    res.status(200).json(resultado);
}

export const obtenerInvestigacionPorId = async (req, res) => {
    const { id } = req.params;
    const investigacion = await obtenerInvestigacionPorIdService(id);
    if (!investigacion) return res.status(404).json({ message: "Investigación no encontrada" });

    if (investigacion.usuario.toString() !== req.usuario.id) {
        return res.status(403).json({ message: "No tenés acceso a esta investigación" });
    }

    res.status(200).json({ investigacion });
}

export const editarInvestigacion = async (req, res) => {
    const { id } = req.params;
    const investigacionData = req.validatedBody;

    const investigacionExistente = await obtenerInvestigacionPorIdService(id);
    if (!investigacionExistente) return res.status(404).json({ message: "Investigación no encontrada" });
    if (investigacionExistente.usuario.toString() !== req.usuario.id) {
        return res.status(403).json({ message: "No tenés acceso a esta investigación" });
    }

    const investigacionEditada = await editarInvestigacionService(id, investigacionData);
    res.status(200).json({ investigacionEditada });
}

export const eliminarInvestigacion = async (req, res) => {
    const { id } = req.params;

    const investigacionExistente = await obtenerInvestigacionPorIdService(id);
    if (!investigacionExistente) return res.status(404).json({ message: "Investigación no encontrada" });
    if (investigacionExistente.usuario.toString() !== req.usuario.id) {
        return res.status(403).json({ message: "No tenés acceso a esta investigación" });
    }

    const investigacionEliminada = await eliminarInvestigacionService(id);
    res.status(200).json({ investigacionEliminada });
}