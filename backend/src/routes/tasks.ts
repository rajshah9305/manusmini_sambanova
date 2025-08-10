import express from 'express';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({ message: 'Tasks retrieved successfully' });
});

router.post('/', (_req, res) => {
  res.json({ message: 'Task created successfully' });
});

router.get('/:id', (_req, res) => {
  res.json({ message: 'Task retrieved successfully' });
});

export default router;
