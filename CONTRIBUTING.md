# Contributing to ManusMini

Thank you for your interest in contributing to ManusMini! This document provides guidelines and information for contributors.

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Workflow](#development-workflow)
4. [Coding Standards](#coding-standards)
5. [Testing](#testing)
6. [Pull Request Process](#pull-request-process)
7. [Issue Guidelines](#issue-guidelines)

## Code of Conduct

By participating in this project, you agree to abide by our Code of Conduct:

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on what is best for the community
- Show empathy towards other community members
- Be collaborative and constructive in discussions

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Redis 6+
- Git
- Your favorite code editor

### Development Setup

1. **Fork the repository**
   ```bash
   # Fork the repo on GitHub, then clone your fork
   git clone https://github.com/YOUR_USERNAME/manusmini.git
   cd manusmini
   ```

2. **Set up the development environment**
   ```bash
   # Install frontend dependencies
   cd frontend && npm install

   # Install backend dependencies
   cd ../backend && npm install
   ```

3. **Configure environment variables**
   ```bash
   # Copy example environment files
   cp frontend/env.local.example frontend/.env.local
   cp backend/env.example backend/.env
   
   # Edit the files with your configuration
   ```

4. **Set up the database**
   ```bash
   cd backend
   npm run prisma:generate
   npm run prisma:migrate
   npm run prisma:seed
   ```

5. **Start development servers**
   ```bash
   # Terminal 1: Backend
   cd backend && npm run dev

   # Terminal 2: Frontend
   cd frontend && npm run dev
   ```

## Development Workflow

### Branch Strategy

We use a simplified Git flow:

- `main` - Production-ready code
- `develop` - Integration branch for features
- `feature/feature-name` - Feature development
- `bugfix/bug-description` - Bug fixes
- `hotfix/critical-fix` - Critical production fixes

### Creating a Feature Branch

```bash
# Create and switch to a new feature branch
git checkout -b feature/your-feature-name

# Make your changes
# Commit your changes with descriptive messages
git add .
git commit -m "feat: add user authentication system"

# Push your branch
git push origin feature/your-feature-name
```

### Commit Message Convention

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

**Types:**
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation changes
- `style` - Code style changes (formatting, etc.)
- `refactor` - Code refactoring
- `test` - Adding or updating tests
- `chore` - Maintenance tasks

**Examples:**
```bash
feat(auth): add JWT token authentication
fix(api): resolve database connection timeout
docs(readme): update installation instructions
style(frontend): format code with prettier
refactor(backend): extract service classes
test(api): add unit tests for user service
chore(deps): update dependencies to latest versions
```

## Coding Standards

### TypeScript/JavaScript

- Use TypeScript for all new code
- Follow ESLint and Prettier configurations
- Use meaningful variable and function names
- Write JSDoc comments for public APIs
- Prefer functional programming patterns
- Use async/await over Promises

### React/Next.js

- Use functional components with hooks
- Follow React best practices
- Use proper TypeScript types for props
- Implement proper error boundaries
- Use Next.js features appropriately (SSR, SSG, etc.)

### Backend/Node.js

- Use Express.js best practices
- Implement proper error handling
- Use middleware for cross-cutting concerns
- Follow RESTful API conventions
- Implement proper validation with Zod
- Use Prisma for database operations

### Database

- Write efficient SQL queries
- Use proper indexes
- Follow database naming conventions
- Write database migrations carefully
- Document schema changes

## Testing

### Frontend Testing

```bash
cd frontend

# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Backend Testing

```bash
cd backend

# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Testing Guidelines

- Write unit tests for all business logic
- Write integration tests for API endpoints
- Use meaningful test descriptions
- Mock external dependencies
- Aim for >80% code coverage
- Test both success and error scenarios

### Test Structure

```javascript
describe('UserService', () => {
  describe('createUser', () => {
    it('should create a new user with valid data', async () => {
      // Arrange
      const userData = {
        email: 'test@example.com',
        password: 'securepassword',
        name: 'Test User'
      };

      // Act
      const result = await userService.createUser(userData);

      // Assert
      expect(result).toHaveProperty('id');
      expect(result.email).toBe(userData.email);
    });

    it('should throw error when email already exists', async () => {
      // Arrange
      const userData = {
        email: 'existing@example.com',
        password: 'password',
        name: 'Test User'
      };

      // Act & Assert
      await expect(userService.createUser(userData))
        .rejects.toThrow('Email already exists');
    });
  });
});
```

## Pull Request Process

### Before Submitting

1. **Run tests and linting**
   ```bash
   # Frontend
   cd frontend
   npm run lint
   npm run type-check
   npm run test

   # Backend
   cd backend
   npm run lint
   npm run type-check
   npm run test
   ```

2. **Update documentation**
   - Update README.md if needed
   - Update API documentation
   - Add JSDoc comments for new functions
   - Update CHANGELOG.md

3. **Test your changes**
   - Test manually in development
   - Ensure all tests pass
   - Test edge cases
   - Verify no breaking changes

### Submitting a Pull Request

1. **Create the Pull Request**
   - Use a descriptive title
   - Fill out the PR template completely
   - Link related issues
   - Add screenshots for UI changes

2. **PR Title Format**
   ```
   feat(scope): short description of changes
   ```

3. **PR Description Template**
   ```markdown
   ## Description
   Brief description of what this PR does.

   ## Type of Change
   - [ ] Bug fix (non-breaking change which fixes an issue)
   - [ ] New feature (non-breaking change which adds functionality)
   - [ ] Breaking change (fix or feature that would cause existing functionality to not work as expected)
   - [ ] Documentation update

   ## Testing
   - [ ] Unit tests pass
   - [ ] Integration tests pass
   - [ ] Manual testing completed
   - [ ] Edge cases considered

   ## Screenshots (if applicable)
   Add screenshots for UI changes.

   ## Checklist
   - [ ] My code follows the project's coding standards
   - [ ] I have performed a self-review of my code
   - [ ] I have commented my code, particularly in hard-to-understand areas
   - [ ] I have made corresponding changes to the documentation
   - [ ] My changes generate no new warnings
   - [ ] I have added tests that prove my fix is effective or that my feature works
   - [ ] New and existing unit tests pass locally with my changes
   ```

### Review Process

1. **Automated Checks**
   - All CI/CD checks must pass
   - Code coverage must not decrease significantly
   - No linting errors

2. **Code Review**
   - At least one maintainer approval required
   - Address all review comments
   - Update code based on feedback

3. **Merge Requirements**
   - All conversations resolved
   - Up-to-date with target branch
   - All checks passing

## Issue Guidelines

### Bug Reports

Use the bug report template:

```markdown
**Describe the bug**
A clear and concise description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected behavior**
A clear and concise description of what you expected to happen.

**Screenshots**
If applicable, add screenshots to help explain your problem.

**Environment:**
- OS: [e.g. macOS, Windows, Linux]
- Browser: [e.g. Chrome, Safari, Firefox]
- Node.js version: [e.g. 18.17.0]
- App version: [e.g. 1.0.0]

**Additional context**
Add any other context about the problem here.
```

### Feature Requests

Use the feature request template:

```markdown
**Is your feature request related to a problem? Please describe.**
A clear and concise description of what the problem is.

**Describe the solution you'd like**
A clear and concise description of what you want to happen.

**Describe alternatives you've considered**
A clear and concise description of any alternative solutions or features you've considered.

**Additional context**
Add any other context or screenshots about the feature request here.
```

## Development Tips

### Useful Commands

```bash
# Format all code
npm run format

# Check for type errors
npm run type-check

# Run linter
npm run lint

# Fix linting issues
npm run lint:fix

# Generate Prisma client
npm run prisma:generate

# Reset database
npm run prisma:reset

# Open Prisma Studio
npm run prisma:studio
```

### Debugging

1. **Frontend Debugging**
   - Use React Developer Tools
   - Use browser DevTools
   - Add console.log statements
   - Use debugger statements

2. **Backend Debugging**
   - Use VS Code debugger
   - Add console.log statements
   - Check server logs
   - Use Prisma Studio for database inspection

### Performance Considerations

- Optimize database queries
- Use proper caching strategies
- Minimize bundle sizes
- Optimize images and assets
- Use lazy loading where appropriate
- Monitor memory usage

## Getting Help

- **Documentation**: Check the docs/ directory
- **Issues**: Search existing issues before creating new ones
- **Discussions**: Use GitHub Discussions for questions
- **Discord**: Join our community Discord server

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes for significant contributions
- Annual contributor spotlight

Thank you for contributing to ManusMini! 🚀
