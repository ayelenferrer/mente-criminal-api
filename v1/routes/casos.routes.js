import express from 'express';
import { guardarCaso, obtenerCasos, obtenerCasoPorId, publicarCaso, editarCaso, eliminarCaso } from '../controllers/casos.controllers.js';
import { validateBodyMiddleware } from '../middlewares/validateBody.middleware.js';
import { verificarToken, esAdmin } from '../middlewares/auth.middleware.js';
import { agregarCasoSchema, editarCasoSchema } from '../validators/casos.validators.js';
const router = express.Router({ mergeParams: true });

router.post('/', verificarToken, esAdmin, validateBodyMiddleware(agregarCasoSchema), guardarCaso);
router.get('/', verificarToken, obtenerCasos);
router.patch('/:id/publicar', verificarToken, esAdmin, publicarCaso);
router.get('/:id', verificarToken, obtenerCasoPorId);
router.patch('/:id', verificarToken, esAdmin, validateBodyMiddleware(editarCasoSchema), editarCaso);
router.delete('/:id', verificarToken, esAdmin, eliminarCaso);

export default router;