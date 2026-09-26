import express from 'express';
import { validateBodyMiddleware } from '../middlewares/validateBody.middleware.js';
import { validateQueryMiddleware } from '../middlewares/validateQuery.middleware.js';
import { verificarToken } from '../middlewares/auth.middleware.js';
import { crearInvestigacionSchema, analizarHipotesisSchema, presentarVeredictoSchema } from '../validators/investigaciones.validators.js';
import { paginacionSchema } from '../validators/common.validators.js';
import {
    guardarInvestigacion,
    obtenerInvestigaciones,
    obtenerInvestigacionPorId,
    usarPista,
    analizarHipotesis,
    presentarVeredicto,
    eliminarInvestigacion
} from '../controllers/investigaciones.controllers.js';

const router = express.Router({ mergeParams: true });

router.get('/', verificarToken, validateQueryMiddleware(paginacionSchema), obtenerInvestigaciones);
router.get('/:id', verificarToken, obtenerInvestigacionPorId);
router.post('/', verificarToken, validateBodyMiddleware(crearInvestigacionSchema), guardarInvestigacion);
router.post('/:id/pistas', verificarToken, usarPista);
router.post('/:id/hipotesis', verificarToken, validateBodyMiddleware(analizarHipotesisSchema), analizarHipotesis);
router.post('/:id/veredicto', verificarToken, validateBodyMiddleware(presentarVeredictoSchema), presentarVeredicto);
router.delete('/:id', verificarToken, eliminarInvestigacion);

export default router;