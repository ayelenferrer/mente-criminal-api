import mongoose, { Schema } from "mongoose";

const investigacionSchema = new Schema({
    usuario: { type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
    caso: { type: Schema.Types.ObjectId, ref: 'Caso', required: true },
    pistasUsadas: {
        type: [String],
        validate: {
            validator: (arr) => arr.length <= 3,
            message: "No se pueden usar más de 3 pistas por investigación"
        },
        default: []
    },
    analisisHipotesis: {
        hipotesis: { type: String, default: null },
        resultadoIA: { type: String, default: null },
        yaAnalizado: { type: Boolean, default: false }
    },
    veredicto: {
        sospechosoElegido: { type: Schema.Types.ObjectId, default: null },
        justificacion: { type: String, default: null },
        evidenciasMarcadas: { type: [Schema.Types.ObjectId], default: [] }
    },
    notas: { type: String, default: "" },
    puntaje: { type: Number, default: 0 },
    notas: { type: String, default: '', maxlength: 500 },
    estado: { type: String, enum: ["en_curso", "resuelto_correcto", "resuelto_incorrecto"], default: "en_curso" },
    eliminada: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Investigacion", investigacionSchema);