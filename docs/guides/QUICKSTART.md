# QUICK START GUIDE - Goblin Coder Platform MVP

Docs Index: `docs/INDEX.md`


## FASTEST START (Single Command)

```bash
cd /home/phantom/Documents/code/experiments/Goblin-Coder-Platform && ./scripts/start.sh
```

**OR manually:**

```bash
cd /home/phantom/Documents/code/experiments/Goblin-Coder-Platform
npm run dev
```

Then visit: **http://localhost:3000**

---

## PROJECT STRUCTURE

```
goblin-coder-platform/
├── 📂 docs/                    # All documentation
│   ├── architecture/ARCHITECTURE.md         # System design
│   ├── reference/AI_REFERENCE.md            # Dev patterns
│   ├── status/ROADMAP.md                    # 10-week plan
│   ├── status/MVP_STATUS.md                 # MVP status
│   ├── guides/QUICKSTART.md                 # This file
│   └── ...
├── 📂 src/
│   ├── 📂 app/                 # Next.js 14 App Router
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   ├── problems/           # Problem pages
│   │   ├── leaderboard/        # Leaderboard page
│   │   └── login/              # Login page
│   ├── 📂 data/
│   │   ├── problems.ts         # 3 initial problems
│   │   ├── behavioral.ts       # STAR questions
│   │   └── big-o.ts            # Big O tutorials
│   ├── 📂 lib/
│   │   └── utils.ts            # Helper functions
│   └── 📂 types/
│       └── index.ts            # TypeScript types
├── 📂 prisma/
│   └── schema.prisma           # Database schema
├── package.json                # Dependencies
├── scripts/start.sh            # Quick start script
└── docs/guides/QUICKSTART.md               # This file
```

---

## AVAILABLE ROUTES

Once the dev server is running:

| Route | Description |
|-------|-------------|
| `/` | Home page with hero and featured problems |
| `/problems` | List of all problems (table view) |
| `/problems/is-unique` | Problem 1: Is Unique (Easy) |
| `/problems/check-permutation` | Problem 2: Check Permutation (Easy) |
| `/problems/urlify` | Problem 3: URLify (Easy) |
| `/leaderboard` | Top 10 users leaderboard |
| `/login` | Login page (UI only) |

---

## FEATURES INCLUDED (Phase 1)

### Fully Functional:
- **3 Complete Problems** from "Modern Coding Interviews"
- **Progressive Hints System** (click to reveal one at a time)
- **Problem Examples** with input/output
- **Test Cases** (visible and hidden)
- **Responsive Design** (mobile-friendly)
- **Dark Mode Support**
- **Leaderboard UI** with mock data
- **Difficulty Badges** (Easy/Medium/Hard)
- **Category Tags** (Arrays & Strings, etc.)
- **Clean Navigation**

### Coming in Phase 2:
- Real authentication (NextAuth)
- Code execution (Judge0 API)
- Monaco Editor (replacing textarea)
- Database integration (Prisma + PostgreSQL)
- User progress tracking
- Real-time leaderboard
- More problems (186 more!)

---

## TESTING CHECKLIST

### 1. Home Page (`/`)
- [ ] Hero section loads
- [ ] Featured problems display
- [ ] Stats section shows
- [ ] Navigation works

### 2. Problems List (`/problems`)
- [ ] Table shows 3 problems
- [ ] Difficulty badges colored correctly
- [ ] Click problem title → goes to detail page

### 3. Problem Detail (e.g., `/problems/is-unique`)
- [ ] Split view (description + code editor)
- [ ] Problem description shows
- [ ] Examples display
- [ ] Constraints listed
- [ ] Hints button works (reveals one at a time)
- [ ] Code editor (textarea) accepts input
- [ ] Tab switching (Description ↔ Submissions)

### 4. Leaderboard (`/leaderboard`)
- [ ] Top 10 users display
- [ ] Rankings show (🥇🥈🥉)
- [ ] Score and problems solved visible

### 5. Login Page (`/login`)
- [ ] OAuth buttons display
- [ ] Email/password form shows
- [ ] "Back to Home" link works

### 6. Responsive Design
- [ ] Test on mobile viewport (DevTools)
- [ ] Check tablet size
- [ ] Verify desktop layout

### 7. Dark Mode
- [ ] UI adapts to system theme
- [ ] All text readable in both modes

---

## DEPENDENCIES INSTALLED

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Prisma** - Database ORM
- **React** 18 - UI library
- **458 total packages** ✅

---

## USEFUL COMMANDS

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Type check
npx tsc --noEmit

# View project structure
tree -L 3 -I 'node_modules|.next'

# Check for errors
npm run build 2>&1 | tail -30
```

---

## TROUBLESHOOTING

### Port 3000 already in use?
```bash
# Find and kill process
lsof -ti:3000 | xargs kill -9
# Then restart
npm run dev
```

### Module not found errors?
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Tailwind classes not working?
```bash
# Rebuild Tailwind
npm install tailwindcss-animate
npm run dev
```

### TypeScript errors?
```bash
# Check types
npx tsc --noEmit
```

---

## DOCUMENTATION

All detailed docs are in the `docs/` folder:

1. **docs/architecture/ARCHITECTURE.md** - System design, tech stack, data flow
2. **docs/reference/AI_REFERENCE.md** - Code patterns and conventions
3. **docs/status/ROADMAP.md** - 10-week development timeline
4. **docs/guides/QUICKSTART.md** - Setup instructions
5. **docs/overview/PROJECT_SUMMARY.md** - Complete overview

---

## THEME CUSTOMIZATION

Edit `src/app/globals.css` to customize colors:

```css
--primary: 222.2 47.4% 11.2%;
--secondary: 210 40% 96.1%;
/* etc. */
```

---

## NEXT STEPS (Phase 2)

### Week 1-2: Database & Auth
1. Set up PostgreSQL or Supabase
2. Configure NextAuth.js
3. Run migrations: `npx prisma migrate dev`
4. Test user signup/login

### Week 3-4: Code Execution
1. Get Judge0 API key
2. Integrate Monaco Editor
3. Create `/api/submissions` endpoint
4. Test code execution pipeline

### Week 5-6: Features
1. User progress tracking
2. Real leaderboard
3. Submission history
4. Add more problems

### Week 7-8: Polish
1. Loading states
2. Error handling
3. Toast notifications
4. Performance optimization

### Week 9-10: Launch
1. Deploy to Vercel
2. Set up production database
3. Configure environment variables
4. User testing & feedback

---

## SUPPORT

- Check `docs/` folder for detailed documentation
- Review `docs/status/MVP_STATUS.md` for current status
- See `README.md` for project overview

---

## SUCCESS!

Your Interactive Coding Interview Platform MVP is ready to test! 🎉

**Run this now:**
```bash
cd /home/phantom/Documents/code/experiments/Goblin-Coder-Platform
npm run dev
```

**Then visit:** http://localhost:3000

Enjoy coding! 💻🚀
