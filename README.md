# Goblin Coder - Interactive Platform

An interactive web platform for coding interview preparation based on common Tech problems.

## MVP Features

### Core Features
- **Problem Bank**: 100 initial problems from the book with progressive difficulty
- **Interactive Code Sandbox**: In-browser code editor with multiple language support
- **Hint System**: Progressive hints for when users get stuck
- **User Authentication**: Login/signup with progress tracking
- **Progress Tracking**: Database storage of user progress and completed problems
- **Leaderboard**: Community rankings and achievements

### Additional Features
- **Behavioral Questions**: Practice behavioral interview questions
- **Big O Analysis**: Interactive tutorials and quizzes on time/space complexity
- **Tips & Insights**: Interspersed tips from the book throughout the user journey

## Tech Stack

### Frontend
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Shadcn/ui** for component library
- **Monaco Editor** for code sandbox
- **React Query** for data fetching

### Backend
- **Next.js API Routes**
- **Prisma** ORM for database management
- **PostgreSQL** for production database
- **NextAuth.js** for authentication
- **Judge0 API** for code execution

### Infrastructure
- **Cloudflare** for deployment
- **Supabase** for database hosting
- **Docker** for local development

## Project Structure

```
Goblin-Coder-Platform/
├── src/
│   ├── app/                    # Next.js App Router
│   ├── components/             # Reusable UI components
│   ├── lib/                   # Utilities and configurations
│   ├── types/                 # TypeScript type definitions
│   └── data/                  # Static data (problems, tips)
├── prisma/                    # Database schema and migrations
├── public/                    # Static assets
├── docker/                    # Dockerfiles, compose, and DB init scripts
├── docs/                      # Architecture and design docs
└── config files
```

## Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables
4. Run database migrations: `npx prisma migrate dev`
5. Start development server: `npm run dev`

## Documentation

Start with `docs/INDEX.md` for a guided map of the docs, including quickstart, architecture, and status updates.

## Architecture

This platform follows a modern full-stack architecture with:
- **Modular Design**: Each feature is self-contained
- **Type Safety**: Full TypeScript coverage
- **Responsive Design**: Mobile-first approach
- **Performance**: Optimized for speed and SEO
- **Scalability**: Designed to handle growth

## Development Approach

- **MVP First**: Start with 100 problems and core features
- **Progressive Enhancement**: Add features incrementally
- **User-Centered**: Focus on learning experience
- **Data-Driven**: Track user engagement and success metrics
