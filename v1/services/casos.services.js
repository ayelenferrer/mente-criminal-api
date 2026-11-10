import Caso from '../models/caso.model.js';

export const guardarCasoService = async (casoData) => {
    const casoNuevo = new Caso(casoData);
    const sospechosoCulpable = casoNuevo.sospechosos.find(s => s.esCulpable === true);
    casoNuevo.solucion.culpableId = sospechosoCulpable._id;
    await casoNuevo.save();
    return casoNuevo;
}

// Jugador: ve los publicados y, de los archivados, solo los que ya investigó
export const obtenerCasosService = async (esAdmin, page = 1, limit = 10, filtros = {}, idsInvestigados = []) => {
    const skip = (page - 1) * limit;
    const filtro = esAdmin
        ? {}
        : {
            $or: [
                { estado: "publicado" },
                { estado: "archivado", _id: { $in: idsInvestigados } }
            ]
        };

    if (filtros.categoria) filtro.categoria = filtros.categoria;
    if (filtros.dificultad) filtro.dificultad = filtros.dificultad;

    const [casos, total] = await Promise.all([
        Caso.find(filtro).skip(skip).limit(limit),
        Caso.countDocuments(filtro)
    ]);

    return { casos, total, page: Number(page), totalPages: Math.ceil(total / limit) };
}

export const obtenerCasoPorIdService = async (id) => {
    const caso = await Caso.findById(id);
    return caso;
}

// Publicar un borrador o desarchivar un archivado
export const publicarCasoService = async (id) => {
    const casoPublicado = await Caso.findByIdAndUpdate(id, { estado: "publicado" }, { new: true });
    return casoPublicado;
}

export const archivarCasoService = async (id) => {
    const casoArchivado = await Caso.findByIdAndUpdate(id, { estado: "archivado" }, { new: true });
    return casoArchivado;
}

export const editarCasoService = async (id, casoData) => {
    const caso = await Caso.findById(id);
    if (!caso) return null;

    // Separamos "solucion" del resto para no reemplazar el objeto entero
    const { solucion, ...resto } = casoData;
    caso.set(resto);

    // Cambiamos solo los campos de la solución que llegaron
    if (solucion) {
        if (solucion.motivo !== undefined) caso.solucion.motivo = solucion.motivo;
        if (solucion.explicacionFinal !== undefined) caso.solucion.explicacionFinal = solucion.explicacionFinal;
    }

    // Si cambiaron los sospechosos, recalculamos quién es el culpable
    if (resto.sospechosos) {
        const sospechosoCulpable = caso.sospechosos.find(s => s.esCulpable === true);
        caso.solucion.culpableId = sospechosoCulpable._id;
    }

    await caso.save();
    return caso;
}

export const eliminarCasoService = async (id) => {
    const casoEliminado = await Caso.findByIdAndDelete(id);
    return casoEliminado;
}

export const sanitizarCasoParaJugador = (caso) => {
    const casoObj = caso.toObject();
    delete casoObj.solucion;
    delete casoObj.pistas;
    casoObj.sospechosos = casoObj.sospechosos.map(({ esCulpable, ...resto }) => resto);
    return casoObj;
}

// Solución del caso para una investigación ya cerrada
export const obtenerSolucionCasoService = async (casoId) => {
    const caso = await Caso.findById(casoId);
    if (!caso || !caso.solucion) return null;

    // .id() busca un subdocumento por su _id dentro del array
    const culpable = caso.sospechosos.id(caso.solucion.culpableId);

    return {
        motivo: caso.solucion.motivo,
        explicacionFinal: caso.solucion.explicacionFinal,
        culpable: culpable
            ? { _id: culpable._id, nombre: culpable.nombre, imagen: culpable.imagen }
            : null
    };
}