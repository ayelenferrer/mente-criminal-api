import mongoose, {Schema} from "mongoose";

const usuarioSchema = new Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true },
    hashedPassword: { type: String, required: true }
});

export default mongoose.model("Usuario", usuarioSchema);