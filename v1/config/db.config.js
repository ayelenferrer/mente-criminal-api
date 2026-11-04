import mongoose from "mongoose";

let conexionEnCurso = null;

// En Vercel cada instancia reutiliza la conexión; si falla, se vuelve a intentar en el próximo pedido
const connectDB = async () => {
    if (mongoose.connection.readyState === 1) return;

    if (!conexionEnCurso) {
        conexionEnCurso = mongoose
            .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 })
            .then(() => console.log("Conectado a la base de datos"))
            .catch((error) => {
                conexionEnCurso = null;
                throw error;
            });
    }

    await conexionEnCurso;
};

export default connectDB;
