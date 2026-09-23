import express from 'express';
import { validateBodyMiddleware } from '../middlewares/validateBody.middleware.js';
import { validateQueryMiddleware } from '../middlewares/validateQuery.middleware.js';
import { verificarToken } from '../middlewares/auth.middleware.js';
import { crearInvestigacionSchema } from '../validators/investigaciones.validators.js';
import { paginacionSchema } from '../validators/common.validators.js';
import {
    guardarInvestigacion,
    obtenerInvestigaciones,
    obtenerInvestigacionPorId,
    editarInvestigacion,
    eliminarInvestigacion
} from '../controllers/investigaciones.controllers.js';

const router = express.Router({ mergeParams: true });

router.get('/', verificarToken, validateQueryMiddleware(paginacionSchema), obtenerInvestigaciones);
router.get('/:id', verificarToken, obtenerInvestigacionPorId);
router.post('/', verificarToken, validateBodyMiddleware(crearInvestigacionSchema), guardarInvestigacion);
router.patch('/:id', verificarToken, editarInvestigacion);
router.delete('/:id', verificarToken, eliminarInvestigacion);

export default router;