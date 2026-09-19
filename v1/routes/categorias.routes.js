import express from 'express';
import { agregarCategoriaSchema, editarCategoriaSchema } from '../validators/categorias.validators.js';
import { validateBodyMiddleware } from '../middlewares/validateBody.middleware.js';
import { guardarCategoria,
        obtenerCategorias,
        obtenerCategoriaPorId,
        editarCategoria,
        eliminarCategoria }
from '../controllers/categorias.controllers.js';

const router = express.Router({ mergeParams: true });


//solo admin
router.get('/', obtenerCategorias);
router.get('/:id', obtenerCategoriaPorId);
router.post('/', validateBodyMiddleware(agregarCategoriaSchema), guardarCategoria);
router.patch('/:id', validateBodyMiddleware(editarCategoriaSchema), editarCategoria);
router.delete('/:id', eliminarCategoria);

export default router;