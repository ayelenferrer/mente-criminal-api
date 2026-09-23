import Caso from '../models/caso.model.js';

export const guardarCasoService = async (casoData) => {
    const casoNuevo = new Caso(casoData);
    const sospechosoCulpable = casoNuevo.sospechosos.find(s => s.esCulpable === true);
    casoNuevo.solucion.culpableId = sospechosoCulpable._id;
    await casoNuevo.save();
    return casoNuevo;
}


export const obtenerCasosService = async (esAdmin, page = 1, limit = 10, filtros = {}) => {
    const skip = (page - 1) * limit;
    const filtro = esAdmin ? {} : { estado: "publicado" };

    if (filtros.categoria) {
        filtro.categoria = filtros.categoria;
    }
    if (filtros.dificultad) {
        filtro.dificultad = filtros.dificultad;
    }

    const [casos, total] = await Promise.all([
        Caso.find(filtro).skip(skip).limit(limit),
        Caso.countDocuments(filtro)
    ]);

    return {
        casos,
        total,
        page: Number(page),
        totalPages: Math.ceil(total / limit)
    };
}

export const obtenerCasoPorIdService = async (id) => {
    const caso = await Caso.findById(id).select("-solucion");

export const obtenerCasosService = async (incluirBorradores) => {
    const filtro = incluirBorradores ? {} : { estado: "publicado" };
    const casos = await Caso.find(filtro);
    return casos;
}

export const obtenerCasoPorIdService = async (id) => {
    const caso = await Caso.findById(id);

    return caso;
}

export const publicarCasoService = async (id) => {
    const casoPublicado = await Caso.findByIdAndUpdate(id, { estado: "publicado" }, { new: true });
    return casoPublicado;
}

export const editarCasoService = async (id, casoData) => {
    if (casoData.sospechosos) {
        const caso = await Caso.findById(id);
        if (!caso) return null;
        caso.set(casoData);
        const sospechosoCulpable = caso.sospechosos.find(s => s.esCulpable === true);
        caso.solucion.culpableId = sospechosoCulpable._id;
        await caso.save();
        return caso;
    }
    const casoEditado = await Caso.findByIdAndUpdate(id, casoData, { new: true });
    return casoEditado;
}

export const eliminarCasoService = async (id) => {
    const casoEliminado = await Caso.findByIdAndDelete(id);
    return casoEliminado;
}

export const sanitizarCasoParaJugador = (caso) => {
    const casoObj = caso.toObject();
    delete casoObj.solucion;
    casoObj.sospechosos = casoObj.sospechosos.map(({ esCulpable, ...resto }) => resto);
    return casoObj;
}