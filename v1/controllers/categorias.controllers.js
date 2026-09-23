import {
        guardarCategoriaService,
        obtenerCategoriasService,
        obtenerCategoriaPorIdService, 
        editarCategoriaService,
        eliminarCategoriaService
} from "../services/categorias.services.js";
import Caso from '../models/caso.model.js';

export const guardarCategoria = async (req, res) => {
    const categoriaData = req.validatedBody;
    const categoriaGuardada = await guardarCategoriaService(categoriaData);
    res.status(201).json({ categoriaGuardada });
}

export const obtenerCategorias = async (req, res) => {
    const { page = 1, limit = 10 } = req.query;
    const resultado = await obtenerCategoriasService(Number(page), Number(limit));
    res.status(200).json(resultado);
}

export const obtenerCategoriaPorId = async (req, res) => {
    const { id } = req.params;
    const categoria = await obtenerCategoriaPorIdService(id);
    if (!categoria) return res.status(404).json({ message: "Categoría no encontrada" });
    res.status(200).json({ categoria });
}

export const editarCategoria = async (req, res) => {
    const { id } = req.params;
    const categoriaData = req.validatedBody;
    const categoriaEditada = await editarCategoriaService(id, categoriaData);
    if (!categoriaEditada) return res.status(404).json({ message: "Categoría no encontrada" });
    res.status(200).json({ categoriaEditada });
}

export const eliminarCategoria = async (req, res) => {
    const { id } = req.params;

    const categoriaExistente = await obtenerCategoriaPorIdService(id);
    if (!categoriaExistente) return res.status(404).json({ message: "Categoría no encontrada" });

    const casosAsociados = await Caso.countDocuments({ categoria: id });
    if (casosAsociados > 0) {
        return res.status(409).json({ message: `No se puede eliminar: hay ${casosAsociados} caso(s) asociado(s) a esta categoría` });
    }

    const categoriaEliminada = await eliminarCategoriaService(id);
    res.status(200).json({ categoriaEliminada });
}