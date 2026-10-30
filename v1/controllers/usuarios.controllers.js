import { guardarUsuarioService,
        obtenerUsuariosService,
        obtenerUsuarioPorEmailService,
        obtenerUsuarioPorIdService,
        eliminarUsuarioService,
        cambiarPlanService } 
from '../services/usuarios.services.js';

export const guardarUsuario = async (req, res) => {
    const usuarioData = req.body;
    const usuarioGuardado = await guardarUsuarioService(usuarioData);
    res.status(201).json({ usuarioGuardado });
}

export const obtenerUsuarios = async (req, res) => {
    const usuarios = await obtenerUsuariosService();
    res.status(200).json({ usuarios });
}

export const obtenerUsuarioPorEmail = async (req, res) => {
    const { email } = req.params;
    const usuario = await obtenerUsuarioPorEmailService(email);
    res.status(200).json({ usuario });
}

export const obtenerUsuarioPorId = async (req, res) => {
    const { id } = req.params;
    const usuario = await obtenerUsuarioPorIdService(id);
    res.status(200).json({ usuario });
}

export const eliminarUsuario = async (req, res) => {
    const { id } = req.params;
    const usuarioEliminado = await eliminarUsuarioService(id);
    res.status(200).json({ usuarioEliminado });
}

export const cambiarPlan = async (req, res) => {
    const { id } = req.params;

    if (id !== req.usuario.id) {
        return res.status(403).json({ message: "No podés cambiar el plan de otro usuario" });
    }

    const resultado = await cambiarPlanService(id);

    if (!resultado) return res.status(404).json({ message: "Usuario no encontrado" });
    if (resultado.error === "YA_ES_PREMIUM") {
        return res.status(409).json({ message: "El usuario ya tiene plan premium" });
    }

    const { _id, nombre, email, plan } = resultado.usuario;
    res.status(200).json({ usuario: { id: _id, nombre, email, plan } });
}




export const eliminarUsuarioPorEmail = async (req, res) => {
    const { email } = req.params;

    const usuario = await obtenerUsuarioPorEmailService(email);
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });

    // Para no borrar por error la cuenta con la que administrás
    if (usuario.rol === "admin") {
        return res.status(403).json({ message: "No se puede eliminar un usuario admin" });
    }

    await eliminarUsuarioService(usuario._id);
    res.status(200).json({ message: "Usuario eliminado", email: usuario.email });
}