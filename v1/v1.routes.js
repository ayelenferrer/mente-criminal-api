import express from 'express';
import authRouter from './routes/auth.routes.js';
import usuariosRouter from './routes/usuarios.routes.js';
import categoriasRouter from './routes/categorias.routes.js';
import casosRouter from './routes/casos.routes.js';
import investigacionesRouter from './routes/investigaciones.routes.js';

const router = express.Router({ mergeParams: true });

router.use('/auth', authRouter);

//Rutas protegidas
router.use('/usuarios', usuariosRouter);
router.use('/categorias', categoriasRouter);
router.use('/casos', casosRouter);
router.use('/investigaciones', investigacionesRouter);

export default router;