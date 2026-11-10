import mongoose, { Schema } from "mongoose";

const sospechosoSchema = new Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String, required: true },
    esCulpable: { type: Boolean, required: true, default: false },
    // Foto tipo ficha policial; la sube el admin al revisar el caso
    imagen: { type: String, default: null }
});

const evidenciaSchema = new Schema({
    tipo: { type: String, required: true },
    descripcion: { type: String, required: true },
    contenido: { type: String, required: true }
});

const casoSchema = new Schema({
    titulo: { type: String, required: true },
    introduccion: { type: String, required: true },
    categoria: { type: Schema.Types.ObjectId, ref: 'Categoria', required: true },
    dificultad: { type: String, enum: ["facil", "medio", "dificil"], required: true },
    ubicacion: { type: String, required: true },
    imagen: { type: String, default: null },
    sospechosos: { type: [sospechosoSchema], required: true },
    evidencias: { type: [evidenciaSchema], required: true },
    pistas: {
        type: [String],
        validate: {
            validator: (array) => array.length <= 3,
            message: "No se pueden agregar más de 3 pistas por caso"
        },
        default: []
    },
    solucion: {
        culpableId : { type: Schema.Types.ObjectId, required: true },
        motivo: { type: String, required: true },
        explicacionFinal: { type: String, required: true }
    },
    estado: { type: String, enum: ["borrador", "publicado", "archivado"], default: "borrador" }
});

export default mongoose.model("Caso", casoSchema);
