// server.ts - ManusMini Backend Server
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import { createServer } from 'http';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';

// Import routes
import authRoutes from './routes/auth';
import chatRoutes from './routes/chat';
import sessionRoutes from './routes/sessions';
import fileRoutes from './routes/files';
import taskRoutes from './routes/tasks';

// Import middleware
import { errorHandler } from './middleware/errorHandler';

// Import services
import { SocketService } from './services/SocketService';

dotenv.config();

const app = express();
const httpServer = createServer(app);

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env['FRONTEND_URL'] || "http://localhost:3000",
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use(limiter);

// General middleware
app.use(compression());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Initialize socket service (handles connections internally)
new SocketService(httpServer);

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/sessions', sessionRoutes);
app.use('/api/files', fileRoutes);
app.use('/api/tasks', taskRoutes);

// Health check endpoint
app.get('/api/health', (_, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    version: process.env['npm_package_version'] || '1.0.0',
    environment: process.env['NODE_ENV'] || 'development'
  });
});

// Socket.io connection handling is now handled by SocketService

// Error handling middleware (must be last)
app.use(errorHandler);

// 404 handler
app.use((_, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

const PORT = process.env['PORT'] || 5000;

httpServer.listen(PORT, () => {
  console.log('🚀 ManusMini Backend Server running on port', PORT);
  console.log('📊 Health check available at http://localhost:' + PORT + '/api/health');
  console.log('🤖 Ready to process autonomous AI agent requests');
  console.log('🌍 Environment:', process.env['NODE_ENV'] || 'development');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  httpServer.close(() => {
    console.log('Process terminated');
    process.exit(0);
  });
});

export default app;
