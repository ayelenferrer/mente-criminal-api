import express from 'express';
import { agregarCategoriaSchema, editarCategoriaSchema } from '../validators/categorias.validators.js';
import { validateBodyMiddleware } from '../middlewares/validateBody.middleware.js';
import { verificarToken, esAdmin } from '../middlewares/auth.middleware.js';
import { guardarCategoria,
        obtenerCategorias,
        obtenerCategoriaPorId,
        editarCategoria,
        eliminarCategoria }
from '../controllers/categorias.controllers.js';

const router = express.Router({ mergeParams: true });

router.get('/', verificarToken, obtenerCategorias);
router.get('/:id', verificarToken, obtenerCategoriaPorId);
router.post('/', verificarToken, esAdmin, validateBodyMiddleware(agregarCategoriaSchema), guardarCategoria);
router.patch('/:id', verificarToken, esAdmin, validateBodyMiddleware(editarCategoriaSchema), editarCategoria);
router.delete('/:id', verificarToken, esAdmin, eliminarCategoria);

export default router;