import {
    guardarInvestigacionService,
    obtenerInvestigacionesService,
    obtenerInvestigacionPorIdService,
    editarInvestigacionService,
    eliminarInvestigacionService
} from '../services/investigaciones.services.js';

export const guardarInvestigacion = async (req, res) => {
    const investigacionData = req.body;
    const investigacionGuardada = await guardarInvestigacionService(investigacionData);
    res.status(201).json({ investigacionGuardada });
}

export const obtenerInvestigaciones = async (req, res) => {
    const investigaciones = await obtenerInvestigacionesService();
    res.status(200).json({ investigaciones });
}

export const obtenerInvestigacionPorId = async (req, res) => {
    const { id } = req.params;
    const investigacion = await obtenerInvestigacionPorIdService(id);
    if (!investigacion) return res.status(404).json({ message: "Investigación no encontrada" });
    res.status(200).json({ investigacion });
}

export const editarInvestigacion = async (req, res) => {
    const { id } = req.params;
    const investigacionData = req.body;
    const investigacionEditada = await editarInvestigacionService(id, investigacionData);
    if (!investigacionEditada) return res.status(404).json({ message: "Investigación no encontrada" });
    res.status(200).json({ investigacionEditada });
}

export const eliminarInvestigacion = async (req, res) => {
    const { id } = req.params;
    const investigacionEliminada = await eliminarInvestigacionService(id);
    if (!investigacionEliminada) return res.status(404).json({ message: "Investigación no encontrada" });
    res.status(200).json({ investigacionEliminada });
}