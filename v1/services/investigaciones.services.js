import Investigacion from '../models/investigacion.model.js';
import Usuario from '../models/usuario.model.js';
import Caso from '../models/caso.model.js';
import { analizarHipotesisIAService } from './ai.services.js';
import { obtenerSolucionCasoService } from './casos.services.js';

const LIMITE_PLUS = 4;
const MAX_PISTAS = 3;
const PUNTAJE_BASE = 100;
const PENALIZACION_PISTA = 10;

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
        const cantidadTotal = await Investigacion.countDocuments({ usuario: usuarioId });
        if (cantidadTotal >= LIMITE_PLUS) {
            return { error: "LIMITE_ALCANZADO" };
        }
    }

    const investigacionNueva = new Investigacion(investigacionData);
    await investigacionNueva.save();
    return { investigacion: investigacionNueva };
}

export const obtenerInvestigacionesService = async (usuarioId, page = 1, limit = 10, estado) => {
    const skip = (page - 1) * limit;
    const filtro = { usuario: usuarioId, eliminada: { $ne: true } };

    if (estado) {
        filtro.estado = estado;
    }

    const [investigaciones, total, usadas] = await Promise.all([
        Investigacion.find(filtro).sort({ createdAt: -1 }).skip(skip).limit(limit),
        Investigacion.countDocuments(filtro),
        Investigacion.countDocuments({ usuario: usuarioId })
    ]);

    return {
        investigaciones,
        total,
        usadas,
        page: Number(page),
        totalPages: Math.ceil(total / limit)
    };
}

export const obtenerInvestigacionPorIdService = async (id) => {
    const investigacion = await Investigacion.findOne({ _id: id, eliminada: { $ne: true } });
    return investigacion;
}

export const editarInvestigacionService = async (id, notas) => {
    const investigacionEditada = await Investigacion.findByIdAndUpdate(
        id,
        { notas },
        { new: true }
    );
    return investigacionEditada;
}

export const eliminarInvestigacionService = async (id) => {
    const investigacionEliminada = await Investigacion.findByIdAndUpdate(
        id,
        { eliminada: true },
        { new: true }
    );
    return investigacionEliminada;
}

export const usarPistaService = async (investigacionId, usuarioId) => {
    const investigacion = await Investigacion.findOne({ _id: investigacionId, eliminada: { $ne: true } });
    if (!investigacion) return { error: "INVESTIGACION_NO_ENCONTRADA" };
    if (investigacion.usuario.toString() !== usuarioId) return { error: "SIN_ACCESO" };
    if (investigacion.estado !== "en_curso") return { error: "INVESTIGACION_CERRADA" };
    if (investigacion.pistasUsadas.length >= MAX_PISTAS) return { error: "LIMITE_PISTAS_ALCANZADO" };

    const caso = await Caso.findById(investigacion.caso);
    if (!caso) return { error: "CASO_NO_ENCONTRADO" };

    const siguienteIndice = investigacion.pistasUsadas.length;
    if (siguienteIndice >= caso.pistas.length) return { error: "SIN_PISTAS_DISPONIBLES" };

    const pista = caso.pistas[siguienteIndice];
    investigacion.pistasUsadas.push(pista);
    await investigacion.save();

    return { pista, pistasUsadas: investigacion.pistasUsadas };
}

export const analizarHipotesisService = async (investigacionId, usuarioId, hipotesis) => {
    const investigacion = await Investigacion.findOne({ _id: investigacionId, eliminada: { $ne: true } });
    if (!investigacion) return { error: "INVESTIGACION_NO_ENCONTRADA" };
    if (investigacion.usuario.toString() !== usuarioId) return { error: "SIN_ACCESO" };
    if (investigacion.estado !== "en_curso") return { error: "INVESTIGACION_CERRADA" };
    if (investigacion.analisisHipotesis.yaAnalizado) return { error: "YA_ANALIZADO" };

    const caso = await Caso.findById(investigacion.caso);
    if (!caso) return { error: "CASO_NO_ENCONTRADO" };

    let resultadoIA;
    try {
        resultadoIA = await analizarHipotesisIAService(caso, hipotesis);
    } catch (error) {
        console.error("Error al analizar hipótesis con IA:", error);
        return { error: "IA_NO_DISPONIBLE" };
    }

    investigacion.analisisHipotesis = {
        hipotesis,
        resultadoIA: JSON.stringify(resultadoIA),
        yaAnalizado: true
    };
    await investigacion.save();

    return { analisisHipotesis: investigacion.analisisHipotesis, feedback: resultadoIA };
}

export const presentarVeredictoService = async (investigacionId, usuarioId, veredictoData) => {
    const investigacion = await Investigacion.findOne({ _id: investigacionId, eliminada: { $ne: true } });
    if (!investigacion) return { error: "INVESTIGACION_NO_ENCONTRADA" };
    if (investigacion.usuario.toString() !== usuarioId) return { error: "SIN_ACCESO" };
    if (investigacion.estado !== "en_curso") return { error: "INVESTIGACION_CERRADA" };

    const caso = await Caso.findById(investigacion.caso);
    if (!caso) return { error: "CASO_NO_ENCONTRADO" };

    const { sospechosoElegido, justificacion, evidenciasMarcadas } = veredictoData;

    const sospechosoValido = caso.sospechosos.some(s => s._id.toString() === sospechosoElegido);
    if (!sospechosoValido) return { error: "SOSPECHOSO_INVALIDO" };

    const esCorrecto = caso.solucion.culpableId.toString() === sospechosoElegido;

    let puntaje = 0;
    if (esCorrecto) {
        puntaje = PUNTAJE_BASE - investigacion.pistasUsadas.length * PENALIZACION_PISTA;
    }

    investigacion.veredicto = { sospechosoElegido, justificacion, evidenciasMarcadas };
    investigacion.puntaje = puntaje;
    investigacion.estado = esCorrecto ? "resuelto_correcto" : "resuelto_incorrecto";
    await investigacion.save();

    return {
        investigacion,
        esCorrecto,
        solucion: await obtenerSolucionCasoService(caso._id)
    };
}

// Cuántas investigaciones activas tiene un caso (las eliminadas por el jugador no cuentan)
export const contarInvestigacionesDeCasoService = async (casoId) => {
    return Investigacion.countDocuments({ caso: casoId, eliminada: { $ne: true } });
}

// Ids de los casos que el jugador está investigando o ya investigó
export const obtenerCasosInvestigadosService = async (usuarioId) => {
    return Investigacion.distinct("caso", { usuario: usuarioId, eliminada: { $ne: true } });
}