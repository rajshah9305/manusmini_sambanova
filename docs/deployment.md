# Deployment Guide

This guide covers different deployment options for ManusMini, from local development to production environments.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Local Development](#local-development)
3. [Docker Deployment](#docker-deployment)
4. [Vercel Deployment](#vercel-deployment)
5. [AWS Deployment](#aws-deployment)
6. [Environment Variables](#environment-variables)
7. [Database Setup](#database-setup)
8. [Monitoring](#monitoring)

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Redis 6+
- Docker (for containerized deployment)
- SambaNova API key
- Serper API key (optional, for web search)

## Local Development

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/manusmini.git
cd manusmini
```

### 2. Install Dependencies

```bash
# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### 3. Environment Setup

```bash
# Copy environment templates
cp frontend/env.local.example frontend/.env.local
cp backend/env.example backend/.env

# Edit the files with your configuration
```

### 4. Database Setup

```bash
cd backend

# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed the database (optional)
npm run prisma:seed
```

### 5. Start Development Servers

```bash
# Terminal 1: Start backend
cd backend
npm run dev

# Terminal 2: Start frontend
cd frontend
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Documentation: http://localhost:5000/api/health

## Docker Deployment

### 1. Using Docker Compose (Recommended)

```bash
# Copy environment file
cp .env.example .env

# Edit .env with your configuration
# Then start all services
docker-compose up -d
```

This will start:
- Frontend (port 3000)
- Backend (port 5000)
- PostgreSQL (port 5432)
- Redis (port 6379)
- Nginx (ports 80/443)

### 2. Individual Docker Images

```bash
# Build frontend image
docker build -t manusmini-frontend ./frontend

# Build backend image
docker build -t manusmini-backend ./backend

# Run with custom network
docker network create manusmini-network

# Run PostgreSQL
docker run -d --name postgres \
  --network manusmini-network \
  -e POSTGRES_DB=manusmini \
  -e POSTGRES_USER=admin \
  -e POSTGRES_PASSWORD=secure_password \
  -p 5432:5432 \
  postgres:15-alpine

# Run Redis
docker run -d --name redis \
  --network manusmini-network \
  -p 6379:6379 \
  redis:7-alpine

# Run backend
docker run -d --name backend \
  --network manusmini-network \
  -e DATABASE_URL=postgresql://admin:secure_password@postgres:5432/manusmini \
  -e REDIS_URL=redis://redis:6379 \
  -e SAMBANOVA_API_KEY=your_key_here \
  -p 5000:5000 \
  manusmini-backend

# Run frontend
docker run -d --name frontend \
  --network manusmini-network \
  -e NEXT_PUBLIC_API_URL=http://backend:5000 \
  -p 3000:3000 \
  manusmini-frontend
```

## Vercel Deployment

### 1. Frontend Deployment

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy from frontend directory
cd frontend
vercel --prod
```

### 2. Environment Variables

Configure these environment variables in Vercel dashboard:

```bash
NEXTAUTH_SECRET=your-nextauth-secret
NEXTAUTH_URL=https://your-domain.vercel.app
NEXT_PUBLIC_API_URL=https://your-backend-url
DATABASE_URL=your-database-url
```

### 3. Backend Deployment

For the backend, you can use:
- Vercel Serverless Functions (recommended for API routes)
- Railway
- Render
- AWS Lambda

## AWS Deployment

### 1. Using AWS ECS (Elastic Container Service)

```bash
# Build and push images to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin your-account.dkr.ecr.us-east-1.amazonaws.com

# Tag and push frontend
docker tag manusmini-frontend:latest your-account.dkr.ecr.us-east-1.amazonaws.com/manusmini-frontend:latest
docker push your-account.dkr.ecr.us-east-1.amazonaws.com/manusmini-frontend:latest

# Tag and push backend
docker tag manusmini-backend:latest your-account.dkr.ecr.us-east-1.amazonaws.com/manusmini-backend:latest
docker push your-account.dkr.ecr.us-east-1.amazonaws.com/manusmini-backend:latest
```

### 2. Infrastructure as Code (Terraform)

```hcl
# main.tf
provider "aws" {
  region = "us-east-1"
}

# VPC and networking
resource "aws_vpc" "main" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_hostnames = true
  enable_dns_support   = true

  tags = {
    Name = "manusmini-vpc"
  }
}

# ECS Cluster
resource "aws_ecs_cluster" "main" {
  name = "manusmini-cluster"

  setting {
    name  = "containerInsights"
    value = "enabled"
  }
}

# RDS PostgreSQL
resource "aws_db_instance" "postgres" {
  identifier             = "manusmini-db"
  engine                 = "postgres"
  engine_version         = "15.4"
  instance_class         = "db.t3.micro"
  allocated_storage      = 20
  storage_encrypted      = true
  db_name                = "manusmini"
  username               = "admin"
  password               = var.db_password
  vpc_security_group_ids = [aws_security_group.db.id]
  db_subnet_group_name   = aws_db_subnet_group.main.name
  skip_final_snapshot    = true

  tags = {
    Name = "manusmini-db"
  }
}

# ElastiCache Redis
resource "aws_elasticache_subnet_group" "main" {
  name       = "manusmini-cache-subnet"
  subnet_ids = aws_subnet.private[*].id
}

resource "aws_elasticache_cluster" "redis" {
  cluster_id           = "manusmini-redis"
  engine               = "redis"
  node_type            = "cache.t3.micro"
  num_cache_nodes      = 1
  parameter_group_name = "default.redis7"
  port                 = 6379
  subnet_group_name    = aws_elasticache_subnet_group.main.name
  security_group_ids   = [aws_security_group.redis.id]

  tags = {
    Name = "manusmini-redis"
  }
}
```

## Environment Variables

### Production Environment Variables

Create a `.env.production` file with:

```bash
# Database
DATABASE_URL=postgresql://user:password@your-db-host:5432/manusmini
DIRECT_URL=postgresql://user:password@your-db-host:5432/manusmini

# Redis
REDIS_URL=redis://your-redis-host:6379

# Authentication
JWT_SECRET=your-super-secure-jwt-secret-key
NEXTAUTH_SECRET=your-super-secure-nextauth-secret
ENCRYPTION_KEY=your-32-character-encryption-key

# AI Services
SAMBANOVA_API_KEY=your-sambanova-api-key
SERPER_API_KEY=your-serper-api-key

# File Storage
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key
AWS_S3_BUCKET=manusmini-production-files
AWS_REGION=us-east-1

# Monitoring
SENTRY_DSN=your-sentry-dsn

# Security
CORS_ORIGIN=https://your-domain.com
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## Database Setup

### 1. PostgreSQL Configuration

For production, use a managed database service:

**AWS RDS:**
```bash
# Create RDS instance
aws rds create-db-instance \
  --db-instance-identifier manusmini-prod \
  --db-instance-class db.t3.small \
  --engine postgres \
  --engine-version 15.4 \
  --master-username admin \
  --master-user-password your-secure-password \
  --allocated-storage 100 \
  --storage-type gp2 \
  --storage-encrypted \
  --vpc-security-group-ids sg-xxxxxxxx \
  --db-subnet-group-name your-subnet-group
```

**Google Cloud SQL:**
```bash
gcloud sql instances create manusmini-prod \
  --database-version=POSTGRES_15 \
  --tier=db-f1-micro \
  --region=us-central1 \
  --storage-size=100GB \
  --storage-type=SSD
```

### 2. Database Migrations

```bash
# Run migrations in production
NODE_ENV=production npm run prisma:migrate deploy

# Generate Prisma client
npm run prisma:generate
```

### 3. Database Backup

```bash
# Automated backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="manusmini_backup_$DATE.sql"

pg_dump $DATABASE_URL > $BACKUP_FILE

# Upload to S3
aws s3 cp $BACKUP_FILE s3://your-backup-bucket/database-backups/

# Clean up local backup
rm $BACKUP_FILE
```

## Monitoring

### 1. Health Checks

```bash
# Basic health check endpoint
curl https://your-api-domain.com/api/health

# Expected response:
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "version": "1.0.0",
  "environment": "production"
}
```

### 2. Application Monitoring

**Sentry Integration:**

```javascript
// frontend/src/lib/sentry.ts
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});
```

**Backend Monitoring:**

```javascript
// backend/src/middleware/monitoring.ts
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});
```

### 3. Metrics and Alerting

**Prometheus Configuration:**

```yaml
# prometheus.yml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'manusmini-backend'
    static_configs:
      - targets: ['backend:5000']
    metrics_path: '/metrics'
    scrape_interval: 10s

  - job_name: 'postgres'
    static_configs:
      - targets: ['postgres-exporter:9187']

  - job_name: 'redis'
    static_configs:
      - targets: ['redis-exporter:9121']
```

**Grafana Dashboards:**

Import these dashboard IDs:
- Node.js Application Metrics: 11159
- PostgreSQL Database: 9628
- Redis: 763
- NGINX: 12708

### 4. Log Management

**Structured Logging:**

```javascript
// backend/src/utils/logger.ts
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: { service: 'manusmini-backend' },
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
    new winston.transports.Console({
      format: winston.format.simple()
    })
  ]
});
```

## SSL/TLS Configuration

### 1. Let's Encrypt with Nginx

```nginx
# nginx.conf
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com;

    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512;
    ssl_prefer_server_ciphers off;

    location / {
        proxy_pass http://frontend:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location /api {
        proxy_pass http://backend:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### 2. Automatic Certificate Renewal

```bash
# Add to crontab
0 12 * * * /usr/bin/certbot renew --quiet
```

## Performance Optimization

### 1. Frontend Optimization

```javascript
// next.config.js
module.exports = {
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  
  images: {
    domains: ['your-cdn-domain.com'],
    formats: ['image/webp', 'image/avif'],
  },
  
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};
```

### 2. Database Optimization

```sql
-- Add indexes for common queries
CREATE INDEX CONCURRENTLY idx_messages_session_created 
ON messages(session_id, created_at DESC);

CREATE INDEX CONCURRENTLY idx_tasks_user_status 
ON tasks(user_id, status);

CREATE INDEX CONCURRENTLY idx_files_user_type 
ON files(user_id, file_type);

-- Enable query optimization
ANALYZE;
```

### 3. Redis Caching

```javascript
// Implement caching strategy
const cache = {
  async get(key) {
    return await redis.get(key);
  },
  
  async set(key, value, ttl = 3600) {
    return await redis.setex(key, ttl, JSON.stringify(value));
  },
  
  async invalidate(pattern) {
    const keys = await redis.keys(pattern);
    if (keys.length > 0) {
      await redis.del(...keys);
    }
  }
};
```

## Troubleshooting

### Common Issues

1. **Database Connection Issues**
   ```bash
   # Check database connectivity
   pg_isready -h your-db-host -p 5432 -U your-username
   
   # Test connection
   psql -h your-db-host -U your-username -d manusmini -c "SELECT 1;"
   ```

2. **Redis Connection Issues**
   ```bash
   # Test Redis connectivity
   redis-cli -h your-redis-host -p 6379 ping
   ```

3. **File Upload Issues**
   ```bash
   # Check disk space
   df -h
   
   # Check file permissions
   ls -la /app/uploads
   ```

4. **Memory Issues**
   ```bash
   # Monitor memory usage
   docker stats
   
   # Check Node.js memory usage
   node --max-old-space-size=4096 dist/server.js
   ```

### Logs and Debugging

```bash
# View application logs
docker logs manusmini-backend
docker logs manusmini-frontend

# Follow logs in real-time
docker logs -f manusmini-backend

# Database logs
docker logs postgres

# System metrics
docker stats --no-stream
```

This deployment guide provides comprehensive instructions for deploying ManusMini in various environments. Choose the deployment method that best fits your infrastructure requirements and scale.
