import Caso from '../models/caso.model.js';

export const guardarCasoService = async (casoData) => {
    const casoNuevo = new Caso(casoData);
    await casoNuevo.save();
    return casoNuevo;
}

<<<<<<< Updated upstream
export const obtenerCasosService = async () => {
    const casos = await Caso.find({ estado: "publicado" }).select("-solucion");
    return casos;
=======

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
>>>>>>> Stashed changes
}

export const obtenerCasoPorIdService = async (id) => {
    const caso = await Caso.findById(id).select("-solucion");
    return caso;
}

export const publicarCasoService = async (id) => {
    const casoPublicado = await Caso.findByIdAndUpdate(id, { estado: "publicado" }, { new: true });
    return casoPublicado;
}

export const eliminarCasoService = async (id) => {
    const casoEliminado = await Caso.findByIdAndDelete(id);
    return casoEliminado;
}