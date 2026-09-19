import Caso from '../models/caso.model.js';

export const guardarCasoService = async (casoData) => {
    const casoNuevo = new Caso(casoData);
    await casoNuevo.save();
    return casoNuevo;
}

export const obtenerCasosService = async () => {
    const casos = await Caso.find({ estado: "publicado" }).select("-solucion");
    return casos;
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