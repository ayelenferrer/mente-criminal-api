import Categoria from '../models/categoria.model.js';

export const guardarCategoriaService = async (categoriaData) => {
    const categoriaNueva = new Categoria(categoriaData);
    await categoriaNueva.save();
    return categoriaNueva;
}

export const obtenerCategoriasService = async (page = 1, limit = 10) => {
    const skip = (page - 1) * limit;

    const [categorias, total] = await Promise.all([
        Categoria.find().skip(skip).limit(limit),
        Categoria.countDocuments()
    ]);

    return {
        categorias,
        total,
        page: Number(page),
        totalPages: Math.ceil(total / limit)
    };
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