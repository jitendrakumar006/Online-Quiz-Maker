# Online Quiz Maker - Git Contribution Guidelines

## Overview
This document outlines the guidelines for contributing to the Online Quiz Maker project.

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud)

### Setup
1. Clone the repository
2. Copy `.env.example` files to `.env` in both backend and frontend
3. Configure your MongoDB connection
4. Install dependencies in both directories

## Branching Strategy
- `main` - Production-ready code
- `develop` - Development branch
- Feature branches - `feature/feature-name`
- Bug fixes - `bugfix/bug-name`
- Hotfixes - `hotfix/hotfix-name`

## Commit Message Format
```
type(scope): subject

body

footer
```

### Types
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Changes that don't affect code meaning
- `refactor`: Code change that neither fixes bugs nor adds features
- `perf`: Code change that improves performance
- `test`: Adding or updating tests
- `chore`: Changes to build process or dependencies

### Example
```
feat(auth): add password reset functionality

Add email-based password reset feature with token validation.
User receives reset link via email and can update password.

Closes #123
```

## Pull Request Process
1. Create feature branch from `develop`
2. Commit changes with clear messages
3. Push to feature branch
4. Create Pull Request with detailed description
5. Ensure all tests pass
6. Request code review
7. Merge after approval

## Code Style
- Use TypeScript for type safety
- Follow ESLint configuration
- Use Prettier for code formatting
- Maintain consistent naming conventions

## Testing
- Write tests for new features
- Ensure existing tests pass
- Aim for >80% code coverage

## Reporting Issues
- Use GitHub Issues
- Provide clear title and description
- Include steps to reproduce
- Attach screenshots if applicable

## Questions?
- Open a GitHub Discussion
- Email the maintainers

Thank you for contributing!
