import Investigacion from '../models/investigacion.model.js';
import Usuario from '../models/usuario.model.js';
import Caso from '../models/caso.model.js';

const LIMITE_PLUS = 4;

export const guardarInvestigacionService = async (investigacionData) => {
    const { usuario: usuarioId, caso: casoId } = investigacionData;

    const casoEncontrado = await Caso.findById(casoId);
    if (!casoEncontrado) {
        return { error: "CASO_NO_ENCONTRADO" };
    }
    if (casoEncontrado.estado !== "publicado") {
        return { error: "CASO_NO_PUBLICADO" };
    }

    const usuarioEncontrado = await Usuario.findById(usuarioId);

    if (usuarioEncontrado.plan === "plus") {
        const cantidadEnCurso = await Investigacion.countDocuments({
            usuario: usuarioId,
            estado: "en_curso"
        });
        if (cantidadEnCurso >= LIMITE_PLUS) {
            return { error: "LIMITE_ALCANZADO" };
        }
    }

    const investigacionNueva = new Investigacion(investigacionData);
    await investigacionNueva.save();
    return { investigacion: investigacionNueva };
}

export const obtenerInvestigacionesService = async (usuarioId, page = 1, limit = 10, estado) => {
    const skip = (page - 1) * limit;
    const filtro = { usuario: usuarioId };

    if (estado) {
        filtro.estado = estado;
    }

    const [investigaciones, total] = await Promise.all([
        Investigacion.find(filtro).skip(skip).limit(limit),
        Investigacion.countDocuments(filtro)
    ]);

    return {
        investigaciones,
        total,
        page: Number(page),
        totalPages: Math.ceil(total / limit)
    };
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