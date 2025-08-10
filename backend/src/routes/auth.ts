import express from 'express';

const router = express.Router();

router.post('/register', (_req, res) => {
  res.json({ message: 'User registered successfully' });
});

router.post('/login', (_req, res) => {
  res.json({ message: 'User logged in successfully' });
});

router.post('/logout', (_req, res) => {
  res.json({ message: 'User logged out successfully' });
});

export default router;
