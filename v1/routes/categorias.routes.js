import express from 'express';
const router = express.Router({ mergeParams: true });

router.get('/', (req, res) => res.send('GET /categorias'));
router.get('/:id', (req, res) => res.send('GET /categorias/:id'));
router.post('/', (req, res) => res.send('POST /categorias'));
router.patch('/:id', (req, res) => res.send('PATCH /categorias/:id'));
router.delete('/:id', (req, res) => res.send('DELETE /categorias/:id'));

export default router;