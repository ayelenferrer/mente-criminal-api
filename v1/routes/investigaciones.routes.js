import express from 'express';
import { validateBodyMiddleware } from '../middlewares/validateBody.middleware.js';
import { validateQueryMiddleware } from '../middlewares/validateQuery.middleware.js';
import { verificarToken } from '../middlewares/auth.middleware.js';
import { crearInvestigacionSchema, analizarHipotesisSchema, presentarVeredictoSchema, filtrosInvestigacionesSchema, editarInvestigacionSchema } from '../validators/investigaciones.validators.js';
import {
    guardarInvestigacion,
    obtenerInvestigaciones,
    obtenerInvestigacionPorId,
    editarInvestigacion,
    usarPista,
    analizarHipotesis,
    presentarVeredicto,
    eliminarInvestigacion,
    editarInvestigacion
} from '../controllers/investigaciones.controllers.js';

const router = express.Router({ mergeParams: true });

router.get('/', verificarToken, validateQueryMiddleware(filtrosInvestigacionesSchema), obtenerInvestigaciones);
router.get('/:id', verificarToken, obtenerInvestigacionPorId);
router.post('/', verificarToken, validateBodyMiddleware(crearInvestigacionSchema), guardarInvestigacion);
router.patch('/:id', verificarToken, validateBodyMiddleware(editarInvestigacionSchema), editarInvestigacion);
router.post('/:id/pistas', verificarToken, usarPista);
router.post('/:id/hipotesis', verificarToken, validateBodyMiddleware(analizarHipotesisSchema), analizarHipotesis);
router.post('/:id/veredicto', verificarToken, validateBodyMiddleware(presentarVeredictoSchema), presentarVeredicto);
router.patch('/:id', verificarToken, validateBodyMiddleware(editarInvestigacionSchema), editarInvestigacion);
router.delete('/:id', verificarToken, eliminarInvestigacion);

export default router;