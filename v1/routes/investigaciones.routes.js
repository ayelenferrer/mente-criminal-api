import express from 'express';
const router = express.Router({ mergeParams: true });

router.get('/', (req, res) => res.send('GET /investigaciones'));
router.get('/:id', (req, res) => res.send('GET /investigaciones/:id'));
router.post('/', (req, res) => res.send('POST /investigaciones'));
router.patch('/:id', (req, res) => res.send('PATCH /investigaciones/:id'));
router.post('/:id/pista', (req, res) => res.send('POST /investigaciones/:id/pista'));
router.patch('/:id/veredicto', (req, res) => res.send('PATCH /investigaciones/:id/veredicto'));
router.delete('/:id', (req, res) => res.send('DELETE /investigaciones/:id'));

export default router;