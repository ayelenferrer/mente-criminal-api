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