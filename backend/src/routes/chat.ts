import express from 'express';

const router = express.Router();

router.post('/message', (_req, res) => {
  res.json({ message: 'Message sent successfully' });
});

router.get('/history/:sessionId', (_req, res) => {
  res.json({ message: 'Chat history retrieved successfully' });
});

export default router;
