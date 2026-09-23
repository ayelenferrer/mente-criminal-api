import express from 'express';
import { validateBodyMiddleware } from '../middlewares/validateBody.middleware.js';
import { validateQueryMiddleware } from '../middlewares/validateQuery.middleware.js';
import { verificarToken, esAdmin } from '../middlewares/auth.middleware.js';
import { agregarCasoSchema, editarCasoSchema } from '../validators/casos.validators.js';
import { paginacionSchema } from '../validators/common.validators.js';
import {
    guardarCaso,
    obtenerCasos,
    obtenerCasoPorId,
    publicarCaso,
    editarCaso,
    eliminarCaso
} from '../controllers/casos.controllers.js';

const router = express.Router({ mergeParams: true });

router.post('/', verificarToken, esAdmin, validateBodyMiddleware(agregarCasoSchema), guardarCaso);
router.get('/', verificarToken, validateQueryMiddleware(paginacionSchema), obtenerCasos);
router.get('/:id', verificarToken, obtenerCasoPorId);
router.patch('/:id/publicar', verificarToken, esAdmin, publicarCaso);
router.patch('/:id', verificarToken, esAdmin, validateBodyMiddleware(editarCasoSchema), editarCaso);
router.delete('/:id', verificarToken, esAdmin, eliminarCaso);

export default router;