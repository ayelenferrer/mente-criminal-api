import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { obtenerUsuarioPorEmailService, guardarUsuarioService, confirmarCuentaService } from "../services/usuarios.services.js";
import { enviarEmailConfirmacionService } from "../services/email.services.js";

const generarTokenConfirmacion = (usuarioId) => {
    return jwt.sign(
        { id: usuarioId, proposito: "confirmacion" },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
}

const generarTokenSesion = (usuario) =>
    jwt.sign(
        { id: usuario._id, email: usuario.email, rol: usuario.rol },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    );

const datosPublicosUsuario = (u) => ({
    id: u._id, nombre: u.nombre, email: u.email, rol: u.rol, plan: u.plan
});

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
    if (!userFound.cuentaConfirmada) {
        return res.status(403).json({ message: "Tenés que confirmar tu cuenta desde el email que te enviamos antes de poder ingresar" });
    }

    const token = generarTokenSesion(userFound);
    res.json({
        message: "Login exitoso",
        token,
        usuario: datosPublicosUsuario(userFound)
    });
}

export const register = async (req, res) => {
    const { nombre, email, password } = req.validatedBody;

    const userFound = await obtenerUsuarioPorEmailService(email);
    if (userFound) {
        return res.status(409).json({ message: "Usuario ya existe" });
    }
    const hashedPassword = bcrypt.hashSync(password, Number(process.env.SALTING_ROUNDS));
    const newUser = { nombre, email, hashedPassword };

    const usuarioCreado = await guardarUsuarioService(newUser);

    const tokenConfirmacion = generarTokenConfirmacion(usuarioCreado._id);

    try {
        await enviarEmailConfirmacionService(usuarioCreado.email, usuarioCreado.nombre, tokenConfirmacion);
    } catch (error) {
        console.error("Error al enviar el mail de confirmación:", error);
    }

    res.status(201).json({ message: "Usuario registrado exitosamente. Revisá tu email para confirmar la cuenta antes de iniciar sesión." });
}

export const confirmarCuenta = async (req, res) => {
    const { token } = req.params;

    let payload;
    try {
        payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        return res.status(400).json({ message: "El link de confirmación es inválido o expiró" });
    }

    if (payload.proposito !== "confirmacion") {
        return res.status(400).json({ message: "El link de confirmación es inválido" });
    }

    const resultado = await confirmarCuentaService(payload.id);

    if (resultado.error === "USUARIO_NO_ENCONTRADO") {
        return res.status(404).json({ message: "Usuario no encontrado" });
    }
    if (resultado.error === "YA_CONFIRMADA") {
        return res.status(200).json({ message: "Tu cuenta ya estaba confirmada" });
    }

    res.status(200).json({
        message: "¡Cuenta confirmada! Ya podés iniciar sesión",
        token: generarTokenSesion(resultado.usuario),
        usuario: datosPublicosUsuario(resultado.usuario)
    });
}

export const reenviarConfirmacion = async (req, res) => {
    const { email } = req.validatedBody;

    const mensajeGenerico = "Si el email corresponde a una cuenta pendiente de confirmación, te enviamos un nuevo link";

    const usuario = await obtenerUsuarioPorEmailService(email);
    if (!usuario || usuario.cuentaConfirmada) {
        return res.status(200).json({ message: mensajeGenerico });
    }

    const tokenConfirmacion = generarTokenConfirmacion(usuario._id);

    try {
        await enviarEmailConfirmacionService(usuario.email, usuario.nombre, tokenConfirmacion);
    } catch (error) {
        console.error("Error al reenviar el mail de confirmación:", error);
        return res.status(503).json({ message: "No pudimos enviar el email en este momento. Intentá de nuevo más tarde." });
    }

    res.status(200).json({ message: mensajeGenerico });
}