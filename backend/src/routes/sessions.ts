import express from 'express';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({ message: 'Sessions retrieved successfully' });
});

router.post('/', (_req, res) => {
  res.json({ message: 'Session created successfully' });
});

router.delete('/:id', (_req, res) => {
  res.json({ message: 'Session deleted successfully' });
});

export default router;
