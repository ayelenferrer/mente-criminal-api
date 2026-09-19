import Investigacion from '../models/investigacion.model.js';

export const guardarInvestigacionService = async (investigacionData) => {
    const investigacionNueva = new Investigacion(investigacionData);
    await investigacionNueva.save();
    return investigacionNueva;
}

export const obtenerInvestigacionesService = async () => {
    const investigaciones = await Investigacion.find();
    return investigaciones;
}

export const obtenerInvestigacionPorIdService = async (id) => {
    const investigacion = await Investigacion.findById(id);
    return investigacion;
}

export const editarInvestigacionService = async (id, investigacionData) => {
    const investigacionEditada = await Investigacion.findByIdAndUpdate(id, investigacionData, { new: true });
    return investigacionEditada;
}

export const eliminarInvestigacionService = async (id) => {
    const investigacionEliminada = await Investigacion.findByIdAndDelete(id);
    return investigacionEliminada;
}