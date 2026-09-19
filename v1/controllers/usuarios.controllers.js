import {
        guardarUsuarioService,
        obtenerUsuariosService,
        obtenerUsuarioPorEmailService,
        obtenerUsuarioPorIdService,
        eliminarUsuarioService } 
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