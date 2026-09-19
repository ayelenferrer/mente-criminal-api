import {
        guardarCategoriaService,
        obtenerCategoriasService,
        obtenerCategoriaPorIdService, 
        editarCategoriaService,
        eliminarCategoriaService
} from "../services/categorias.services.js";

export const guardarCategoria = async (req, res) => {
    const categoriaData = req.body;
    const categoriaGuardada = await guardarCategoriaService(categoriaData);
    res.status(201).json({ categoriaGuardada });
}

export const obtenerCategorias = async (req, res) => {
    const categorias = await obtenerCategoriasService();
    res.status(200).json({ categorias });
}

export const obtenerCategoriaPorId = async (req, res) => {
    const { id } = req.params;
    const categoria = await obtenerCategoriaPorIdService(id);
    if (!categoria) return res.status(404).json({ message: "Categoría no encontrada" });
    res.status(200).json({ categoria });
}

export const editarCategoria = async (req, res) => {
    const { id } = req.params;
    const categoriaData = req.body;
    const categoriaEditada = await editarCategoriaService(id, categoriaData);
    if (!categoriaEditada) return res.status(404).json({ message: "Categoría no encontrada" });
    res.status(200).json({ categoriaEditada });
}

export const eliminarCategoria = async (req, res) => {

    // Bloquear el borrado si hay casos asociados a esta categoria

    const { id } = req.params;
    const categoriaEliminada = await eliminarCategoriaService(id);
    if (!categoriaEliminada) return res.status(404).json({ message: "Categoría no encontrada" });
    res.status(200).json({ categoriaEliminada });
}