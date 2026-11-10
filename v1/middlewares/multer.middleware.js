import multer from "multer";

const TIPOS_PERMITIDOS = ["image/jpeg", "image/png", "image/webp"];
const MAX_MB = 4;

const storage = multer.memoryStorage();

// Mismos límites que valida el front: solo imágenes y hasta 4 MB
// (Vercel no acepta pedidos de más de 4,5 MB)
export const upload = multer({
    storage,
    limits: { fileSize: MAX_MB * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (!TIPOS_PERMITIDOS.includes(file.mimetype)) {
            const error = new Error("El archivo tiene que ser una imagen JPG, PNG o WEBP");
            error.code = "TIPO_NO_PERMITIDO";
            return cb(error);
        }
        cb(null, true);
    }
});
