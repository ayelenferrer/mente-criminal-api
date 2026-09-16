import Usuario from '../models/usuario.model.js';

export const guardarUsuarioService = async (usuarioData) => {
    const nuevoUsuario = new Usuario(usuarioData);
    await nuevoUsuario.save();
    return nuevoUsuario;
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

export const eliminarUsuarioService = async (id) => {
    const usuarioEliminado = await Usuario.findByIdAndDelete(id);
    return usuarioEliminado;
}