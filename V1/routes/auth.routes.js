import express from 'express';
const router = express.Router({ mergeParams: true });

router.post('/register', (req, res) => res.send('POST /auth/register'));
router.post('/login', (req, res) => res.send('POST /auth/login'));

export default router;