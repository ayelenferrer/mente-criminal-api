import {
    guardarInvestigacionService,
    obtenerInvestigacionesService,
    obtenerInvestigacionPorIdService,
    editarInvestigacionService,
    usarPistaService,
    analizarHipotesisService,
    presentarVeredictoService,
    eliminarInvestigacionService,
    editarInvestigacionService
} from '../services/investigaciones.services.js';
import { obtenerCasoPorIdService } from '../services/casos.services.js';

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
        return res.status(403).json({ message: "Alcanzaste el límite de 4 investigaciones del plan plus. Mejorá a premium para continuar." });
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

    // La solución solo se revela cuando la investigación ya está resuelta
    let solucion = null;
    if (investigacion.estado !== "en_curso") {
        const caso = await obtenerCasoPorIdService(investigacion.caso);
        if (caso) {
            solucion = {
                motivo: caso.solucion.motivo,
                explicacionFinal: caso.solucion.explicacionFinal
            };
        }
    }

    res.status(200).json({ investigacion, solucion });
}

export const editarInvestigacion = async (req, res) => {
    const { id } = req.params;
    const { notas } = req.validatedBody;

    const investigacionExistente = await obtenerInvestigacionPorIdService(id);
    if (!investigacionExistente) return res.status(404).json({ message: "Investigación no encontrada" });
    if (investigacionExistente.usuario.toString() !== req.usuario.id) {
        return res.status(403).json({ message: "No tenés acceso a esta investigación" });
    }

    const investigacionEditada = await editarInvestigacionService(id, notas);
    res.status(200).json({ investigacionEditada });
}

export const usarPista = async (req, res) => {
    const { id } = req.params;
    const usuarioId = req.usuario.id;

    const resultado = await usarPistaService(id, usuarioId);

    if (resultado.error === "INVESTIGACION_NO_ENCONTRADA") return res.status(404).json({ message: "Investigación no encontrada" });
    if (resultado.error === "SIN_ACCESO") return res.status(403).json({ message: "No tenés acceso a esta investigación" });
    if (resultado.error === "INVESTIGACION_CERRADA") return res.status(400).json({ message: "Esta investigación ya está resuelta" });
    if (resultado.error === "LIMITE_PISTAS_ALCANZADO") return res.status(403).json({ message: "Ya usaste el máximo de 3 pistas para esta investigación" });
    if (resultado.error === "CASO_NO_ENCONTRADO") return res.status(404).json({ message: "El caso asociado no existe" });
    if (resultado.error === "SIN_PISTAS_DISPONIBLES") return res.status(404).json({ message: "No hay más pistas disponibles para este caso" });

    res.status(200).json(resultado);
}

export const analizarHipotesis = async (req, res) => {
    const { id } = req.params;
    const { hipotesis } = req.validatedBody;
    const usuarioId = req.usuario.id;

    const resultado = await analizarHipotesisService(id, usuarioId, hipotesis);

    if (resultado.error === "INVESTIGACION_NO_ENCONTRADA") return res.status(404).json({ message: "Investigación no encontrada" });
    if (resultado.error === "SIN_ACCESO") return res.status(403).json({ message: "No tenés acceso a esta investigación" });
    if (resultado.error === "INVESTIGACION_CERRADA") return res.status(400).json({ message: "Esta investigación ya está resuelta" });
    if (resultado.error === "YA_ANALIZADO") return res.status(409).json({ message: "Ya usaste tu análisis de hipótesis para esta investigación" });
    if (resultado.error === "CASO_NO_ENCONTRADO") return res.status(404).json({ message: "El caso asociado no existe" });
    if (resultado.error === "IA_NO_DISPONIBLE") return res.status(503).json({ message: "El servicio de IA no está disponible en este momento. Podés seguir investigando y presentar tu veredicto cuando quieras." });

    res.status(200).json(resultado);
}

export const presentarVeredicto = async (req, res) => {
    const { id } = req.params;
    const veredictoData = req.validatedBody;
    const usuarioId = req.usuario.id;

    const resultado = await presentarVeredictoService(id, usuarioId, veredictoData);

    if (resultado.error === "INVESTIGACION_NO_ENCONTRADA") return res.status(404).json({ message: "Investigación no encontrada" });
    if (resultado.error === "SIN_ACCESO") return res.status(403).json({ message: "No tenés acceso a esta investigación" });
    if (resultado.error === "INVESTIGACION_CERRADA") return res.status(400).json({ message: "Esta investigación ya está resuelta" });
    if (resultado.error === "CASO_NO_ENCONTRADO") return res.status(404).json({ message: "El caso asociado no existe" });
    if (resultado.error === "SOSPECHOSO_INVALIDO") return res.status(400).json({ message: "El sospechoso elegido no pertenece a este caso" });

    res.status(200).json(resultado);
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

export const editarInvestigacion = async (req, res) => {
    const { id } = req.params;

    const investigacionExistente = await obtenerInvestigacionPorIdService(id);
    if (!investigacionExistente) return res.status(404).json({ message: "Investigación no encontrada" });
    if (investigacionExistente.usuario.toString() !== req.usuario.id) {
        return res.status(403).json({ message: "No tenés acceso a esta investigación" });
    }

    const investigacionEditada = await editarInvestigacionService(id, req.validatedBody);
    res.status(200).json({ investigacionEditada });
}