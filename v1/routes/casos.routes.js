import express from 'express';
const router = express.Router({ mergeParams: true });

router.get('/', (req, res) => res.send('GET /casos'));
router.get('/:id', (req, res) => res.send('GET /casos/:id'));
router.post('/generar', (req, res) => res.send('POST /casos/generar'));
router.patch('/:id/publicar', (req, res) => res.send('PATCH /casos/:id/publicar'));
router.delete('/:id', (req, res) => res.send('DELETE /casos/:id'));
router.get('/:idCaso/evidencia', (req, res) => res.send('GET /casos/:idCaso/evidencia'));

export default router;