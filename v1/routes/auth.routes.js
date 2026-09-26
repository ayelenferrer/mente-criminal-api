import express from 'express';
import { login, register, confirmarCuenta } from "../controllers/auth.controllers.js";
import { agregarUsuarioSchema, loginUsuarioSchema } from '../validators/usuarios.validators.js';
import { validateBodyMiddleware } from '../middlewares/validateBody.middleware.js';

const router = express.Router({ mergeParams: true });

router.post('/register', validateBodyMiddleware(agregarUsuarioSchema), register);
router.post('/login', validateBodyMiddleware(loginUsuarioSchema), login);
router.get('/confirmar/:token', confirmarCuenta);

export default router;