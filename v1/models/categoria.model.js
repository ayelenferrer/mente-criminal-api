import mongoose, { Schema } from "mongoose";

const categoriaSchema = new Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String, required: true }
});

export default mongoose.model("Categoria", categoriaSchema);