import express from 'express';

const router = express.Router();

router.post('/upload', (_req, res) => {
  res.json({ message: 'File uploaded successfully' });
});

router.get('/:id', (_req, res) => {
  res.json({ message: 'File retrieved successfully' });
});

router.delete('/:id', (_req, res) => {
  res.json({ message: 'File deleted successfully' });
});

export default router;
