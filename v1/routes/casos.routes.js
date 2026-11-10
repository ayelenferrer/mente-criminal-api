import express from 'express';
import { validateBodyMiddleware } from '../middlewares/validateBody.middleware.js';
import { validateQueryMiddleware } from '../middlewares/validateQuery.middleware.js';
import { verificarToken, esAdmin } from '../middlewares/auth.middleware.js';
import { agregarCasoSchema, editarCasoSchema, generarCasoIASchema, filtrosCasosSchema } from '../validators/casos.validators.js';
import {
    guardarCaso,
    obtenerCasos,
    obtenerCasoPorId,
    publicarCaso,
    archivarCaso,
    editarCaso,
    eliminarCaso,
    generarCasoConIA
} from '../controllers/casos.controllers.js';

const router = express.Router({ mergeParams: true });

router.post('/', verificarToken, esAdmin, validateBodyMiddleware(agregarCasoSchema), guardarCaso);
router.post('/generar', verificarToken, esAdmin, validateBodyMiddleware(generarCasoIASchema), generarCasoConIA);
router.get('/', verificarToken, validateQueryMiddleware(filtrosCasosSchema), obtenerCasos);
// Publicar un borrador o desarchivar un archivado
router.patch('/:id/publicar', verificarToken, esAdmin, publicarCaso);
router.patch('/:id/archivar', verificarToken, esAdmin, archivarCaso);
router.get('/:id', verificarToken, obtenerCasoPorId);
router.patch('/:id', verificarToken, esAdmin, validateBodyMiddleware(editarCasoSchema), editarCaso);
router.delete('/:id', verificarToken, esAdmin, eliminarCaso);

export default router;