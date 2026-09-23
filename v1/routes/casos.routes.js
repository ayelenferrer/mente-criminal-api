import express from 'express';
const router = express.Router({ mergeParams: true });

router.get('/', (req, res) => res.send('GET /casos'));
router.get('/:id', (req, res) => res.send('GET /casos/:id'));
router.post('/generar', (req, res) => res.send('POST /casos/generar'));
router.patch('/:id/publicar', (req, res) => res.send('PATCH /casos/:id/publicar'));
router.delete('/:id', (req, res) => res.send('DELETE /casos/:id'));
router.get('/:idCaso/evidencia', (req, res) => res.send('GET /casos/:idCaso/evidencia'));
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
import { validateBodyMiddleware } from '../middlewares/validateBody.middleware.js';
import { verificarToken, esAdmin } from '../middlewares/auth.middleware.js';
import { agregarCasoSchema, editarCasoSchema } from '../validators/casos.validators.js';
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
router.get('/', verificarToken, obtenerCasos);
router.patch('/:id/publicar', verificarToken, esAdmin, publicarCaso);
router.get('/:id', verificarToken, obtenerCasoPorId);
router.patch('/:id', verificarToken, esAdmin, validateBodyMiddleware(editarCasoSchema), editarCaso);
router.delete('/:id', verificarToken, esAdmin, eliminarCaso);


export default router;