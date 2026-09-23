import express from 'express';
import authRouter from './routes/auth.routes.js';
import usuariosRouter from './routes/usuarios.routes.js';
import categoriasRouter from './routes/categorias.routes.js';
import casosRouter from './routes/casos.routes.js';
import investigacionesRouter from './routes/investigaciones.routes.js';
import aiRouter from "./routes/ai.routes.js";
import uploadsRouter from "./routes/uploads.routes.js";
import { authorizeRoles } from './middlewares/authorizeRoles.middleware.js';    

const router = express.Router({ mergeParams: true });

router.use(authenticateToken);

router.use('/auth', authRouter);
router.use("/ai", aiRouter);
router.use("/uploads", uploadsRouter);

//Rutas protegidas
router.use('/usuarios', usuariosRouter);
router.use('/categorias', categoriasRouter);
router.use('/casos', casosRouter);
router.use('/investigaciones', investigacionesRouter);

export default router;