# Architecture Documentation

Docs Index: `docs/INDEX.md`


## System Overview

The Goblin Coder Interactive Platform is a full-stack web application designed to provide an engaging, gamified learning experience for coding interview preparation.

## Architecture Principles

### 1. Modular Architecture
- **Feature-based organization**: Each major feature (problems, sandbox, leaderboard) is self-contained
- **Separation of concerns**: Clear boundaries between UI, business logic, and data layers
- **Reusable components**: Shared UI components and utilities

### 2. Type Safety
- **TypeScript everywhere**: Frontend, backend, and database schemas
- **Runtime validation**: Input validation with Zod
- **API contracts**: Strongly typed API routes

### 3. Performance First
- **Static generation**: Pre-render static content
- **Code splitting**: Dynamic imports for large components
- **Caching**: Redis for session and frequent data
- **CDN**: Static assets served via CDN

## System Components

### Frontend Layer
```
┌─────────────────────────────────────┐
│              Browser                │
│  ┌─────────────────────────────────┐│
│  │         Next.js App             ││
│  │  ┌─────────────────────────────┐││
│  │  │     React Components        │││
│  │  └─────────────────────────────┘││
│  └─────────────────────────────────┘│
└─────────────────────────────────────┘
```

### Backend Layer
```
┌─────────────────────────────────────┐
│           Next.js API               │
│  ┌─────────────────────────────────┐│
│  │        API Routes               ││
│  │  ┌─────────────────────────────┐││
│  │  │      Business Logic         │││
│  │  └─────────────────────────────┘││
│  └─────────────────────────────────┘│
└─────────────────────────────────────┘
```

### Data Layer
```
┌─────────────────────────────────────┐
│           PostgreSQL                │
│  ┌─────────────────────────────────┐│
│  │         Prisma ORM              ││
│  │  ┌─────────────────────────────┐││
│  │  │       Database Schema       │││
│  │  └─────────────────────────────┘││
│  └─────────────────────────────────┘│
└─────────────────────────────────────┘
```

## Data Flow

### User Authentication Flow
1. User submits login credentials
2. NextAuth.js validates against database
3. JWT token issued and stored in secure cookie
4. Subsequent requests include token for authorization

### Problem Solving Flow
1. User selects a problem
2. Problem data loaded from database
3. Code editor initialized with starter code
4. User writes solution in sandbox
5. Code submitted to Judge0 API for execution
6. Results returned and progress updated

### Leaderboard Flow
1. User completes problem
2. Submission time and attempts recorded
3. Score calculated based on completion time, attempts, and hints used
4. Leaderboard updated in real-time via WebSocket or polling

## Database Schema

### Core Entities
- **Users**: Authentication and profile data
- **Problems**: Problem statements, examples, constraints
- **Submissions**: User code submissions and results
- **Progress**: User completion status and scores
- **Hints**: Progressive hint system
- **Leaderboard**: Cached ranking data

## Security Considerations

### Authentication
- **JWT tokens** with short expiration
- **Refresh token** rotation
- **Role-based access** control

### Code Execution
- **Sandboxed environment** via Judge0
- **Input validation** and sanitization
- **Rate limiting** on submissions
- **Resource limits** (time, memory)

### Data Protection
- **Encrypted** sensitive data
- **HTTPS** everywhere
- **CORS** configuration
- **SQL injection** protection via Prisma

## Scalability Strategy

### Horizontal Scaling
- **Stateless backend**: API can run on multiple instances
- **Database connection pooling**: Efficient connection management
- **CDN**: Static asset distribution

### Caching Strategy
- **Browser caching**: Static assets
- **API response caching**: Frequently accessed data
- **Database query optimization**: Indexed queries

### Monitoring
- **Application metrics**: Response times, error rates
- **User analytics**: Feature usage, completion rates
- **Performance monitoring**: Database query performance
