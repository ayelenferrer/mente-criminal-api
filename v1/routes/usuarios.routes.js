import express from 'express';
const router = express.Router({ mergeParams: true });

router.patch('/:id/plan', (req, res) => res.send('PATCH /usuarios/:id/plan'));

export default router;