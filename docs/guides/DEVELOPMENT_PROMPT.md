# Enhanced Prompt for AI Development

Docs Index: `docs/INDEX.md`


## Project Context

You are building an **Goblin Coding Interview Platform**. This is an educational platform designed to help developers prepare for technical interviews.

## Project Overview

### Mission
Transform the static online content into an engaging, interactive learning experience that tracks user progress and provides immediate feedback.

### MVP Scope (3 Problems)
- **Problem 1**: Is Unique (Easy) - String/Array manipulation
- **Problem 2**: Check Permutation (Easy) - String comparison
- **Problem 3**: URLify (Medium) - String manipulation with constraints

### Core Features
1. **Interactive Code Sandbox**: Multi-language support (JavaScript, Python, Java) with Monaco Editor
2. **Progressive Hint System**: 3-5 hints per problem, tracked per user
3. **User Authentication**: NextAuth.js with email/OAuth (Google, GitHub)
4. **Progress Tracking**: Database storage of attempts, completion status, and hints used
5. **Leaderboard**: Ranking system based on problems solved, speed, and efficiency
6. **Behavioral Questions**: STAR framework guidance interspersed with coding practice
7. **Big O Education**: Interactive complexity analysis tutorials and quizzes

## Technical Architecture

### Stack
- **Frontend**: Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL (hosted on Supabase)
- **Auth**: NextAuth.js v4
- **Code Execution**: Judge0 API (sandboxed execution)
- **Deployment**: Vercel
- **UI Components**: shadcn/ui, Lucide React icons

### Project Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Main app pages
│   ├── api/               # API routes
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── code-editor/      # Monaco editor wrapper
│   ├── problem/          # Problem-related components
│   └── leaderboard/      # Leaderboard components
├── lib/                  # Utilities
│   ├── prisma.ts         # Prisma client
│   ├── auth.ts           # Auth configuration
│   └── utils.ts          # Helper functions
├── types/                # TypeScript definitions
└── data/                 # Static data (problems, questions)
```

## Development Guidelines

### When Implementing Features:

1. **Always Reference Documentation**
   - Check `docs/architecture/ARCHITECTURE.md` for system design
   - Follow `docs/reference/AI_REFERENCE.md` for coding patterns
   - Update `docs/status/ROADMAP.md` as tasks complete

2. **Code Quality Standards**
   - Use TypeScript strict mode (no `any` types)
   - Implement proper error handling (try-catch blocks)
   - Add input validation with Zod schemas
   - Write semantic, accessible HTML
   - Follow naming conventions from docs/reference/AI_REFERENCE.md

3. **Component Development**
   - Create reusable, composable components
   - Implement loading and error states
   - Ensure mobile responsiveness
   - Add proper TypeScript types for props

4. **API Development**
   - Validate all inputs server-side
   - Return consistent response formats
   - Implement rate limiting for code execution
   - Use proper HTTP status codes
   - Add authentication checks

5. **Database Operations**
   - Use Prisma for type-safe queries
   - Implement proper indexes
   - Handle transactions appropriately
   - Consider query performance

### Security Considerations

- Never expose API keys in client code
- Sanitize user inputs before code execution
- Implement CSRF protection
- Use secure session management
- Set resource limits for code execution (CPU, memory, time)

### Performance Optimization

- Code split large components
- Optimize images with Next.js Image
- Cache frequent queries
- Minimize bundle size
- Use React.memo for expensive renders

## Feature Development Order

### Phase 1: Core Setup
1. Install all dependencies
2. Configure database connection
3. Run Prisma migrations
4. Set up authentication

### Phase 2: Problem System
1. Create problem list view
2. Build problem detail page
3. Implement code editor
4. Add test case runner
5. Create hint system

### Phase 3: User Features
1. Build user dashboard
2. Implement progress tracking
3. Create leaderboard
4. Add achievement system

### Phase 4: Educational Content
1. Add behavioral questions
2. Create Big O tutorials
3. Integrate learning tips

## AI Assistant Instructions

When working on this project:

1. **Always check existing code** before creating new files
2. **Reference the schema** (prisma/schema.prisma) for data structures
3. **Use established patterns** from docs/reference/AI_REFERENCE.md
4. **Maintain consistency** with existing component structure
5. **Test thoroughly** after each feature
6. **Update documentation** as you build
7. **Ask clarifying questions** if requirements are unclear
8. **Consider edge cases** in your implementation
9. **Optimize for user experience** (loading states, error messages)
10. **Keep accessibility in mind** (ARIA labels, keyboard navigation)

## Questions to Guide Development

Before implementing a feature, ask:
- Does this align with the MVP scope?
- Is there existing code I can reuse?
- What are the edge cases?
- How will this affect performance?
- Is this accessible to all users?
- What happens if this fails?
- How will we test this?

## Success Criteria

The MVP is complete when:
- [ ] Users can sign up and log in
- [ ] All 3 problems are accessible and functional
- [ ] Code can be written, executed, and tested
- [ ] Hints can be revealed progressively
- [ ] Progress is saved and tracked
- [ ] Leaderboard shows rankings
- [ ] Behavioral questions are integrated
- [ ] Big O content is accessible
- [ ] Platform is deployed and stable

## Resources

- **Prisma Docs**: https://www.prisma.io/docs
- **Next.js Docs**: https://nextjs.org/docs
- **NextAuth.js**: https://next-auth.js.org
- **Judge0 API**: https://ce.judge0.com
- **shadcn/ui**: https://ui.shadcn.com
