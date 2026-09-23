import express from 'express';
import { verificarToken } from '../middlewares/auth.middleware.js';
import { cambiarPlan } from '../controllers/usuarios.controllers.js';

const router = express.Router({ mergeParams: true });

router.patch('/:id/plan', verificarToken, cambiarPlan);

export default router;