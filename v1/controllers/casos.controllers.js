import {
    guardarCasoService,
    obtenerCasosService,
    obtenerCasoPorIdService,
    publicarCasoService,
    editarCasoService,
    eliminarCasoService,
    sanitizarCasoParaJugador
} from '../services/casos.services.js';

export const guardarCaso = async (req, res) => {
    const casoData = req.body;
    const casoGuardado = await guardarCasoService(casoData);
    res.status(201).json({ casoGuardado });
}

export const obtenerCasos = async (req, res) => {
    const esAdmin = req.usuario?.rol === "admin";
    const casos = await obtenerCasosService(esAdmin); // admin -> incluye borradores | normal -> solo publicados
    const respuesta = esAdmin ? casos : casos.map(sanitizarCasoParaJugador);
    res.status(200).json({ casos: respuesta });
}

export const obtenerCasoPorId = async (req, res) => {
    const { id } = req.params;
    const caso = await obtenerCasoPorIdService(id);
    if (!caso) return res.status(404).json({ message: "Caso no encontrado" });
    res.status(200).json({ caso });
}

export const publicarCaso = async (req, res) => {
    const { id } = req.params;
    const casoPublicado = await publicarCasoService(id);
    if (!casoPublicado) return res.status(404).json({ message: "Caso no encontrado" });
    res.status(200).json({ casoPublicado });
}

export const editarCaso = async (req, res) => {
    const { id } = req.params;
    const casoData = req.body;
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