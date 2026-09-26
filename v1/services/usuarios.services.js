import Usuario from '../models/usuario.model.js';

export const guardarUsuarioService = async (usuarioData) => {
    const usuarioNuevo = new Usuario(usuarioData);
    await usuarioNuevo.save();
    return usuarioNuevo;
}

export const obtenerUsuariosService = async () => {
    const usuarios = await Usuario.find();
    return usuarios;
}

export const obtenerUsuarioPorEmailService = async (email) => {
    const usuario = await Usuario.findOne({ email });
    return usuario;
}

export const obtenerUsuarioPorIdService = async (id) => {
    const usuario = await Usuario.findById(id);
    return usuario;
}

export const editarUsuarioService = async (id, usuarioData) => {
    const usuarioEditado = await Usuario.findByIdAndUpdate(id, usuarioData, { new: true });
    return usuarioEditado;
}

export const eliminarUsuarioService = async (id) => {
    const usuarioEliminado = await Usuario.findByIdAndDelete(id);
    return usuarioEliminado;
}

export const cambiarPlanService = async (id) => {
    const usuario = await Usuario.findById(id);
    if (!usuario) return null;

    if (usuario.plan === "premium") {
        return { error: "YA_ES_PREMIUM" };
    }

    usuario.plan = "premium";
    await usuario.save();
    return { usuario };
}

export const confirmarCuentaService = async (id) => {
    const usuario = await Usuario.findById(id);
    if (!usuario) return { error: "USUARIO_NO_ENCONTRADO" };
    if (usuario.cuentaConfirmada) return { error: "YA_CONFIRMADA" };

    usuario.cuentaConfirmada = true;
    await usuario.save();
    return { usuario }
}