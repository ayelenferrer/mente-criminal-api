import express from 'express';
import { verificarToken, esAdmin } from '../middlewares/auth.middleware.js';
import { cambiarPlan, eliminarUsuarioPorEmail } from '../controllers/usuarios.controllers.js';

const router = express.Router({ mergeParams: true });

router.patch('/:id/plan', verificarToken, cambiarPlan);
router.delete('/email/:email', verificarToken, esAdmin, eliminarUsuarioPorEmail);

export default router;