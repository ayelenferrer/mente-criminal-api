import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { obtenerUsuarioPorEmailService, guardarUsuarioService } from "../services/usuarios.services.js";


export const login = async (req, res) => {
    const { email, password } = req.validatedBody;
    if (!email || !password) {
        return res.status(400).json({ message: "Email y contraseña son requeridos" });
    }
    const userFound = await obtenerUsuarioPorEmailService(email);
    if (!userFound) {
        return res.status(401).json({ message: "Email y/o contraseña incorrectos" });
    }
    const valid = bcrypt.compareSync(password, userFound.hashedPassword);
    if (!valid) {
        return res.status(401).json({ message: "Email y/o contraseña incorrectos" });
    }

    const token = jwt.sign(
    { id: userFound._id, email, rol: userFound.rol },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
);
    res.json({ message: "Login exitoso", token });
}

export const register = async (req, res) => {
    const { nombre, email, password } = req.validatedBody;

    const userFound = await obtenerUsuarioPorEmailService(email);
    if (userFound) {
        return res.status(409).json({ message: "Usuario ya existe" });
    }
    const hashedPassword = bcrypt.hashSync(password, Number(process.env.SALTING_ROUNDS));
    const newUser = {
        nombre,
        email,
        hashedPassword
    };

    const usuarioGuardado = await guardarUsuarioService(newUser);

const token = jwt.sign(
    { id: usuarioGuardado._id, email, rol: usuarioGuardado.rol },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
);

    const usuarioCreado = await guardarUsuarioService(newUser);

    const token = jwt.sign(
        { id: usuarioCreado._id, email: usuarioCreado.email, rol: usuarioCreado.rol },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    );

    res.status(201).json({ message: "Usuario registrado exitosamente", token });
} 