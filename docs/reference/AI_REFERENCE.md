# AI Development Reference

Docs Index: `docs/INDEX.md`


This document serves as a reference for AI-assisted development of the  Tech Interview Platform.

## Development Guidelines

### Code Style and Standards
- **TypeScript**: Strict mode enabled, no any types
- **ESLint + Prettier**: Automated formatting and linting
- **Naming Conventions**: 
  - Components: PascalCase
  - Variables/Functions: camelCase
  - Constants: UPPER_SNAKE_CASE
  - Files: kebab-case

### Component Structure
```typescript
// Preferred component structure
interface ComponentProps {
  // Props definition
}

export function ComponentName({ prop1, prop2 }: ComponentProps) {
  // Hooks at the top
  // Event handlers
  // Render logic
  return (
    // JSX
  );
}
```

### API Route Pattern
```typescript
// api/problems/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const requestSchema = z.object({
  // Request validation schema
});

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Implementation
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Message' }, { status: 500 });
  }
}
```

## Feature Development Patterns

### Problem Management
- Each problem stored as structured data
- Progressive hint system (3-5 hints per problem)
- Multiple test cases with hidden/visible distinction
- Difficulty categorization (Easy, Medium, Hard)
- Topic tagging (Arrays, Trees, Dynamic Programming, etc.)

### User Progress Tracking
- Completion status (Not Started, In Progress, Completed)
- Attempt history with timestamps
- Hint usage tracking
- Performance metrics (time to completion, attempts)

### Code Sandbox Integration
- Monaco Editor for code editing
- Language support: JavaScript, Python, Java, C++
- Real-time syntax highlighting and error detection
- Code execution via Judge0 API
- Test case validation

## Database Patterns

### Prisma Schema Guidelines
```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  // Relations
  submissions Submission[]
  progress    Progress[]
}
```

### Query Optimization
- Use `include` and `select` to fetch only needed data
- Implement pagination for large datasets
- Use database indexes for frequently queried fields
- Cache frequently accessed data

## UI/UX Patterns

### Design System
- Consistent color palette and typography
- Responsive breakpoints: mobile (sm), tablet (md), desktop (lg)
- Dark mode support via Tailwind CSS
- Accessibility compliance (WCAG 2.1)

### Interactive Elements
- Loading states for all async operations
- Error boundaries for graceful error handling
- Toast notifications for user feedback
- Progressive disclosure for complex features

## Performance Optimization

### Frontend
- Code splitting via dynamic imports
- Image optimization with Next.js Image component
- Bundle analysis to identify large dependencies
- Lazy loading for non-critical components

### Backend
- Database connection pooling
- Query optimization and monitoring
- API response caching
- Rate limiting implementation

## Testing Strategy

### Unit Testing
- Jest + React Testing Library for components
- Test utilities and custom hooks
- Mock external dependencies (Judge0 API, database)

### Integration Testing
- API route testing with test database
- End-to-end user flows
- Database transaction testing

### Performance Testing
- Load testing for API endpoints
- Code execution timeout testing
- Concurrent user simulation

## Security Checklist

### Authentication & Authorization
- Secure session management
- Input validation on all endpoints
- Rate limiting on sensitive operations
- CSRF protection

### Code Execution Security
- Sandboxed code execution environment
- Input sanitization for user code
- Resource limits (CPU, memory, time)
- Malicious code detection

## Deployment Considerations

### Environment Configuration
- Separate configs for dev, staging, production
- Secret management via environment variables
- Database migration strategies
- CI/CD pipeline setup

### Monitoring & Logging
- Application performance monitoring
- Error tracking and alerting
- User analytics and feature usage
- Database performance monitoring

## Content Management

### Problem Content Structure
```typescript
interface Problem {
  id: string;
  title: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  category: string;
  description: string;
  examples: Example[];
  constraints: string[];
  hints: Hint[];
  testCases: TestCase[];
  solution?: Solution;
}
```

### Behavioral Question Structure
```typescript
interface BehaviorQuestion {
  id: string;
  category: 'LEADERSHIP' | 'TEAMWORK' | 'CONFLICT' | 'GROWTH';
  question: string;
  tips: string[];
  framework: 'STAR' | 'CAR';
  examples: string[];
}
```

### Big O Content Structure
```typescript
interface BigOConcept {
  id: string;
  title: string;
  complexity: string; // O(n), O(log n), etc.
  description: string;
  visualizations: Visualization[];
  examples: CodeExample[];
  quiz: QuizQuestion[];
}
```

## AI Assistant Guidelines

When working on this project:

1. **Always validate user inputs** with Zod schemas
2. **Implement proper error handling** with try-catch blocks
3. **Use TypeScript types** for all data structures
4. **Follow the established patterns** shown in this document
5. **Consider performance implications** of new features
6. **Maintain accessibility standards** in UI components
7. **Write tests** for new functionality
8. **Document complex logic** with clear comments
9. **Use semantic HTML** elements where appropriate
10. **Implement progressive enhancement** for JavaScript features
