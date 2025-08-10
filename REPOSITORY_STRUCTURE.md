# ManusMini Repository Structure

This document provides a complete overview of the repository structure and organization.

## 📁 Repository Structure

```
manusmini/
├── 📄 README.md                          # Main project documentation
├── 📄 LICENSE                            # MIT License
├── 📄 CONTRIBUTING.md                    # Contribution guidelines
├── 📄 REPOSITORY_STRUCTURE.md            # This file
├── 📄 .gitignore                         # Git ignore rules
├── 📄 docker-compose.yml                 # Docker orchestration
├── 🔧 .github/                          # GitHub workflows and templates
│   └── workflows/
│       └── ci-cd.yml                     # CI/CD pipeline
├── 📱 frontend/                          # Next.js frontend application
│   ├── 📦 package.json                   # Frontend dependencies
│   ├── ⚙️ next.config.js                # Next.js configuration
│   ├── 🎨 tailwind.config.ts            # Tailwind CSS configuration
│   ├── 📝 tsconfig.json                 # TypeScript configuration
│   ├── 🔧 env.local.example             # Environment variables template
│   ├── 📱 src/
│   │   ├── 🧩 components/               # React components
│   │   │   ├── ui/                      # Base UI components
│   │   │   │   ├── Button.tsx
│   │   │   │   └── LoadingSpinner.tsx
│   │   │   ├── auth/                    # Authentication components
│   │   │   ├── chat/                    # Chat interface components
│   │   │   │   ├── ChatInterface.tsx
│   │   │   │   ├── MessageBubble.tsx
│   │   │   │   └── ProgressTracker.tsx
│   │   │   ├── files/                   # File management components
│   │   │   ├── code/                    # Code execution components
│   │   │   ├── dashboard/               # Dashboard components
│   │   │   ├── layout/                  # Layout components
│   │   │   └── shared/                  # Shared components
│   │   ├── 📚 lib/                      # Core business logic
│   │   │   ├── ai/                      # AI service integrations
│   │   │   │   ├── sambanova.ts
│   │   │   │   ├── agents/              # AI agent implementations
│   │   │   │   └── tools/               # AI tools and utilities
│   │   │   ├── files/                   # File processing utilities
│   │   │   │   ├── parsers/             # File parsers (PDF, Excel, etc.)
│   │   │   │   └── generators/          # Document generators
│   │   │   ├── code/                    # Code execution utilities
│   │   │   ├── utils/                   # Utility functions
│   │   │   │   └── cn.ts
│   │   │   └── types/                   # TypeScript type definitions
│   │   ├── 🎣 hooks/                    # Custom React hooks
│   │   └── 🎨 styles/                   # Global styles
│   └── 🌍 public/                       # Static assets
├── 🔙 backend/                          # Express.js backend application
│   ├── 📦 package.json                   # Backend dependencies
│   ├── 📝 tsconfig.json                 # TypeScript configuration
│   ├── 🔧 env.example                   # Environment variables template
│   ├── 🔙 src/
│   │   ├── 🚀 server.ts                 # Main server file
│   │   ├── 🛣️ routes/                    # API route handlers
│   │   ├── 🔧 middleware/               # Express middleware
│   │   ├── 🎯 services/                 # Business logic services
│   │   │   ├── SambaNovaService.ts
│   │   │   └── TaskPlanner.ts
│   │   ├── 🔨 utils/                    # Utility functions
│   │   └── 📊 types/                    # TypeScript type definitions
│   └── 🧪 tests/                        # Test files
├── 🗄️ database/                         # Database schema and migrations
│   ├── 📋 schema.prisma                 # Prisma database schema
│   ├── 📂 migrations/                   # Database migration files
│   └── 🌱 seeds/                        # Database seed files
├── 📖 docs/                             # Documentation
│   ├── 📚 api-reference.md              # Complete API documentation
│   ├── 🚀 deployment.md                 # Deployment guide
│   ├── 🏗️ architecture.md               # System architecture
│   └── 👨‍💻 development.md                # Development guide
├── 🔧 scripts/                          # Utility scripts
│   ├── setup.sh                        # Development setup script
│   ├── migrate.sh                       # Database migration script
│   └── deploy.sh                        # Deployment script
└── ⚙️ config/                           # Configuration files
    ├── nginx.conf                       # Nginx configuration
    ├── prometheus.yml                   # Monitoring configuration
    └── ssl/                             # SSL certificates
```

## 📋 File Categories

### 🎯 Core Application Files
- **Frontend**: Next.js 14 with TypeScript and Tailwind CSS
- **Backend**: Express.js with TypeScript and Prisma ORM
- **Database**: PostgreSQL with Prisma schema management

### 🔧 Configuration Files
- **Package Management**: package.json files for dependencies
- **TypeScript**: tsconfig.json for type checking
- **Styling**: tailwind.config.ts for design system
- **Environment**: .env templates for configuration
- **Docker**: docker-compose.yml for containerization

### 📚 Documentation
- **README.md**: Main project overview and quick start
- **API Reference**: Complete API documentation
- **Deployment Guide**: Production deployment instructions
- **Contributing**: Guidelines for contributors

### 🚀 DevOps & CI/CD
- **GitHub Actions**: Automated testing and deployment
- **Docker**: Containerization and orchestration
- **Monitoring**: Prometheus and Grafana configurations
- **Security**: SSL/TLS and security configurations

## 🧩 Component Organization

### Frontend Components

```
components/
├── ui/                    # Base design system components
│   ├── Button.tsx         # Reusable button component
│   ├── Input.tsx          # Form input components
│   ├── Modal.tsx          # Modal dialog component
│   └── LoadingSpinner.tsx # Loading indicators
├── chat/                  # Chat interface components
│   ├── ChatInterface.tsx  # Main chat container
│   ├── MessageBubble.tsx  # Individual message display
│   ├── ProgressTracker.tsx # Task progress visualization
│   └── InputForm.tsx      # Message input form
├── auth/                  # Authentication components
│   ├── LoginForm.tsx      # User login form
│   ├── RegisterForm.tsx   # User registration form
│   └── AuthGuard.tsx      # Route protection component
└── dashboard/             # Dashboard components
    ├── Sidebar.tsx        # Navigation sidebar
    ├── Header.tsx         # Top navigation bar
    └── StatsCards.tsx     # Dashboard statistics
```

### Backend Services

```
services/
├── SambaNovaService.ts    # AI model integration
├── TaskPlanner.ts         # Task planning and execution
├── FileProcessor.ts       # File upload and processing
├── DocumentGenerator.ts   # PDF/Excel generation
├── CodeExecutor.ts        # Safe code execution
└── WebSearchService.ts    # Internet search integration
```

## 🎨 Design System

### Color Palette
- **Primary**: Indigo-based (#6366f1)
- **Secondary**: Slate-based (#64748b)
- **Success**: Green-based (#22c55e)
- **Warning**: Yellow-based (#f59e0b)
- **Error**: Red-based (#ef4444)

### Typography
- **Font Family**: Inter (system fallback)
- **Monospace**: JetBrains Mono (code blocks)

### Spacing System
- **Base Unit**: 4px (0.25rem)
- **Scale**: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64px

## 📊 Database Schema

### Core Tables
- **users**: User accounts and profiles
- **sessions**: Chat sessions and conversations
- **messages**: Individual chat messages
- **files**: Uploaded file metadata
- **tasks**: Background task tracking
- **documents**: Generated document storage

### Relationships
- Users have many sessions, messages, files
- Sessions have many messages and tasks
- Tasks have many task steps
- Files can be attached to messages

## 🔒 Security Features

### Authentication
- JWT token-based authentication
- Secure password hashing with bcrypt
- Session management with Redis
- API key encryption with AES-256

### Data Protection
- Input validation with Zod schemas
- SQL injection prevention via Prisma ORM
- XSS protection with Content Security Policy
- Rate limiting to prevent abuse

### File Security
- File type validation
- Size limits and virus scanning
- Secure file storage with signed URLs
- Access control for file downloads

## 🚀 Deployment Options

### Development
- Local development with hot reload
- Docker Compose for full stack
- Database seeding and migrations

### Production
- **Vercel**: Frontend deployment with edge functions
- **Railway/Render**: Backend API deployment
- **AWS/GCP**: Full infrastructure deployment
- **Docker**: Containerized deployment

### Monitoring
- **Sentry**: Error tracking and performance monitoring
- **Prometheus**: Metrics collection
- **Grafana**: Visualization dashboards
- **Health Checks**: Automated uptime monitoring

## 📈 Performance Optimizations

### Frontend
- Next.js optimizations (SSR, SSG, ISR)
- Image optimization with next/image
- Code splitting and lazy loading
- Bundle analysis and tree shaking

### Backend
- Database query optimization
- Redis caching layer
- Connection pooling
- Response compression

### Infrastructure
- CDN for static assets
- Load balancing for high availability
- Auto-scaling based on demand
- Database read replicas

## 🧪 Testing Strategy

### Unit Tests
- Component testing with React Testing Library
- Service testing with Jest
- Utility function testing
- Database model testing

### Integration Tests
- API endpoint testing
- Database integration testing
- File upload/processing testing
- Authentication flow testing

### End-to-End Tests
- User journey testing
- Cross-browser compatibility
- Mobile responsiveness
- Performance testing

## 📝 Code Quality

### Linting & Formatting
- ESLint for code quality
- Prettier for code formatting
- TypeScript for type safety
- Husky for pre-commit hooks

### Code Standards
- Conventional commits
- Semantic versioning
- Code review requirements
- Documentation standards

## 🔄 Development Workflow

1. **Feature Development**: Create feature branch from develop
2. **Code Review**: Submit PR with comprehensive description
3. **Testing**: Automated CI/CD pipeline validation
4. **Deployment**: Automated deployment to staging/production
5. **Monitoring**: Real-time error tracking and performance metrics

This repository structure provides a solid foundation for building, maintaining, and scaling the ManusMini AI agent platform. Each directory and file has a specific purpose and follows industry best practices for modern web application development.
