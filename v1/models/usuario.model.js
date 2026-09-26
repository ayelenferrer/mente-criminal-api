import mongoose, { Schema } from "mongoose";

const usuarioSchema = new Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    hashedPassword: { type: String, required: true },
    rol: { type: String, enum: ["usuario", "admin"], default: "usuario" },
    plan: { type: String, enum: ["plus", "premium"], default: "plus" },
    cuentaConfirmada: { type: Boolean, default: false }
});

export default mongoose.model("Usuario", usuarioSchema);