import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

let usuarios = [];


export const login = (req, res) => {
    const { email, password } = req.validatedBody;
    if (!email || !password) {
        return res.status(400).json({ message: "Email y contraseña son requeridos" });
    }
    const userFound = usuarios.find(u => u.email === email);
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

export const register = (req, res) => {
    const { nombre, email, password } = req.validatedBody;

    const userFound = usuarios.find(u => u.email === email);
    if (userFound) {
        return res.status(409).json({ message: "Usuario ya existe" });
    }
    const hashedPassword = bcrypt.hashSync(password, Number(process.env.SALTING_ROUNDS));
    const newUser = {
        nombre,
        email,
        hashedPassword
    };

<<<<<<< Updated upstream
    usuarios.push(newUser);
    const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "1h" });
=======
    const usuarioGuardado = await guardarUsuarioService(newUser);

const token = jwt.sign(
    { id: usuarioGuardado._id, email, rol: usuarioGuardado.rol },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
);
>>>>>>> Stashed changes
    res.status(201).json({ message: "Usuario registrado exitosamente", token });
} 