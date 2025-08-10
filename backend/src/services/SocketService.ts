import { Server as SocketIOServer } from 'socket.io';
import { Server as HTTPServer } from 'http';

export class SocketService {
  private io: SocketIOServer;

  constructor(server: HTTPServer) {
    this.io = new SocketIOServer(server, {
      cors: {
        origin: process.env['FRONTEND_URL'] || "http://localhost:3000",
        methods: ["GET", "POST"]
      }
    });

    this.setupEventHandlers();
  }

  private setupEventHandlers() {
    this.io.on('connection', (socket) => {
      console.log('Client connected:', socket.id);

      socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
      });

      socket.on('join-session', (sessionId: string) => {
        socket.join(sessionId);
        console.log(`Client ${socket.id} joined session: ${sessionId}`);
      });

      socket.on('leave-session', (sessionId: string) => {
        socket.leave(sessionId);
        console.log(`Client ${socket.id} left session: ${sessionId}`);
      });
    });
  }

  public emitToSession(sessionId: string, event: string, data: any) {
    this.io.to(sessionId).emit(event, data);
  }

  public emitToAll(event: string, data: any) {
    this.io.emit(event, data);
  }

  public getIO() {
    return this.io;
  }
}
