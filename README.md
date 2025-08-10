# 🚀 ManusMini - Autonomous AI Agent Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14+-black.svg)](https://nextjs.org/)

**ManusMini** is a sophisticated autonomous AI agent platform that replicates and enhances Manus.ai functionality using SambaNova's high-speed inference for personal productivity automation.

## ✨ Key Features

🤖 **Autonomous Task Execution** - AI agents that plan and complete complex multi-step tasks independently  
⚡ **Real-time Transparency** - Live progress updates showing exactly what the AI is doing  
📊 **Professional Deliverables** - Creates actual reports, documents, and applications  
🔧 **Multi-Agent Architecture** - Specialized agents working together seamlessly  
📁 **File Processing** - Upload and analyze PDFs, Excel files, CSVs, and more  
💻 **Code Execution** - Safe sandboxed environment for running JavaScript and Python  
📄 **Document Generation** - Create professional PDFs, Excel reports, and presentations  
🔐 **Enterprise Security** - JWT authentication, encrypted API keys, and secure file storage  

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, Socket.io for real-time updates
- **Database**: PostgreSQL with Prisma ORM
- **AI**: SambaNova Cloud API (Llama 3.1-70B), Serper for web search
- **Storage**: AWS S3 or Cloudinary for file storage
- **Cache**: Redis for session management and caching
- **Deployment**: Vercel with automated CI/CD

### Project Structure
```
manusmini/
├── frontend/                 # Next.js application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── lib/             # Core business logic
│   │   ├── hooks/           # Custom React hooks
│   │   └── styles/          # Global styles
├── backend/                 # Express.js API server
│   ├── src/
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic services
│   │   └── middleware/      # Express middleware
├── database/                # Database schema and migrations
├── docs/                   # Documentation
└── scripts/               # Deployment and utility scripts
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- Redis 6+
- SambaNova API key ([Get one here](https://cloud.sambanova.ai))

### 1. Clone and Install
```bash
git clone https://github.com/yourusername/manusmini.git
cd manusmini

# Install frontend dependencies
cd frontend && npm install

# Install backend dependencies
cd ../backend && npm install
```

### 2. Environment Setup
```bash
# Copy environment templates
cp frontend/.env.local.example frontend/.env.local
cp backend/.env.example backend/.env

# Edit the .env files with your API keys and database URLs
```

### 3. Database Setup
```bash
cd backend
npx prisma generate
npx prisma db push
npx prisma db seed
```

### 4. Start Development Servers
```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend  
cd frontend && npm run dev
```

Visit http://localhost:3000 and start building with AI agents!

## 📋 Usage Examples

### Simple Tasks
- "Summarize the latest AI trends"
- "Create a weekly meal plan"
- "Write a professional email template"

### Complex Tasks
- "Research the renewable energy market and create an investment analysis"
- "Develop a marketing strategy for a SaaS startup"
- "Analyze customer feedback data and provide actionable insights"

### File Processing
- Upload CSV files for data analysis
- Process PDF documents for content extraction
- Generate Excel reports with charts and formulas

### Code Execution
- Run Python data analysis scripts
- Execute JavaScript for web scraping
- Test algorithms in a safe sandbox environment

## 🔧 Configuration

### Environment Variables

**Frontend (.env.local):**
```env
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
```

**Backend (.env):**
```env
DATABASE_URL=postgresql://user:password@localhost:5432/manusmini
REDIS_URL=redis://localhost:6379
SAMBANOVA_API_KEY=your-sambanova-api-key
SERPER_API_KEY=your-serper-api-key
JWT_SECRET=your-jwt-secret
```

### Feature Flags
Enable/disable features through the database:
- `file_processing` - File upload and analysis
- `code_execution` - Code sandbox execution
- `document_generation` - PDF/Excel generation
- `web_search` - Internet search capabilities

## 🧪 Testing

```bash
# Run frontend tests
cd frontend && npm run test

# Run backend tests
cd backend && npm run test

# Run integration tests
npm run test:integration

# Run end-to-end tests
npm run test:e2e
```

## 📚 API Documentation

### Authentication
```typescript
POST /api/auth/login
POST /api/auth/register
GET /api/auth/me
```

### Chat & AI
```typescript
POST /api/chat/enhanced     # Send message to AI agent
GET /api/sessions          # List chat sessions
POST /api/sessions         # Create new session
```

### File Management
```typescript
POST /api/files/upload     # Upload file for processing
GET /api/files            # List user files
GET /api/files/:id        # Get file details
```

### Task Management
```typescript
GET /api/tasks            # List tasks
GET /api/tasks/:id        # Get task details
POST /api/tasks/:id/cancel # Cancel running task
```

For complete API documentation, see [docs/api-reference.md](./docs/api-reference.md).

## 🚀 Deployment

### Production Deployment on Vercel

1. **Deploy to Vercel:**
```bash
npm install -g vercel
vercel --prod
```

2. **Configure Environment Variables:**
Set all required environment variables in Vercel dashboard.

3. **Database Setup:**
Use Neon, Supabase, or Railway for PostgreSQL hosting.

4. **Redis Setup:**
Use Upstash Redis for caching and session management.

### Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up -d

# Or build individual services
docker build -t manusmini-frontend ./frontend
docker build -t manusmini-backend ./backend
```

## 🔐 Security Features

- **JWT Authentication** with secure token refresh
- **API Key Encryption** using AES-256
- **Rate Limiting** to prevent abuse
- **CORS Protection** with configurable origins
- **Input Validation** with Zod schemas
- **SQL Injection Protection** via Prisma ORM
- **File Upload Security** with type validation and virus scanning

## 📊 Monitoring & Analytics

- **Real-time Performance Metrics** via Vercel Analytics
- **Error Tracking** with Sentry integration
- **Usage Analytics** with custom dashboards
- **AI Cost Tracking** for SambaNova and Serper usage
- **Database Performance** monitoring with query analysis

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTING.md) for details.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## 🙏 Acknowledgments

- **SambaNova** for providing high-speed LLM inference
- **Serper** for web search capabilities
- **Vercel** for seamless deployment platform
- **Prisma** for excellent database tooling

## 📞 Support

- 📧 Email: support@manusmini.ai
- 💬 Discord: [Join our community](https://discord.gg/manusmini)
- 📖 Documentation: [docs.manusmini.ai](https://docs.manusmini.ai)
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/manusmini/issues)

---

**Built with ❤️ using SambaNova's lightning-fast inference**

Ready to experience autonomous AI agents? Star ⭐ this repo and start building the future of productivity automation!
