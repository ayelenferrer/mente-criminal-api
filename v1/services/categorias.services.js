import Categoria from '../models/categoria.model.js';

export const guardarCategoriaService = async (categoriaData) => {
    const categoriaNueva = new Categoria(categoriaData);
    await categoriaNueva.save();
    return categoriaNueva;
}

export const obtenerCategoriasService = async () => {
    const categorias = await Categoria.find();
    return categorias;
}

export const obtenerCategoriaPorIdService = async (id) => {
    const categoria = await Categoria.findById(id);
    return categoria;
}

export const editarCategoriaService = async (id, categoriaData) => {
    const categoriaEditada = await Categoria.findByIdAndUpdate(id, categoriaData, { new: true });
    return categoriaEditada;
}

export const eliminarCategoriaService = async (id) => {
    const categoriaEliminada = await Categoria.findByIdAndDelete(id);
    return categoriaEliminada;
}