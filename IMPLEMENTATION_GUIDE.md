# Implementation Guide - Quick Start

**Date:** 2025-11-19
**Purpose:** Quick reference guide for starting implementation

---

## Quick Decision Matrix

### For Website Revamp (ryansage.dev)
- **Framework:** ✅ Next.js 15 + React 19
- **Styling:** ✅ Tailwind CSS + shadcn/ui
- **Language:** ✅ TypeScript (strict mode)
- **Deployment:** ✅ Vercel

### For Projects
- **Euchre500:** React 19 + TypeScript + Vite → React Native
- **Pintrecipe:** Next.js 15 (decide: dApp vs traditional)
- **5-In-A-Row:** React 19 + Shared Engine → React Native

---

## Day 1: Getting Started

### Website Revamp - First Steps

```bash
# Create new Next.js project
npx create-next-app@latest ryansage-dev-v2 \
  --typescript \
  --tailwind \
  --app \
  --src-dir \
  --import-alias "@/*"

cd ryansage-dev-v2

# Install shadcn/ui
npx shadcn@latest init

# Install additional dependencies
npm install framer-motion zustand @tanstack/react-query

# Start development
npm run dev
```

### Project Structure
```
ryansage-dev-v2/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Home
│   │   ├── projects/
│   │   ├── visual/               # Visual work
│   │   ├── micro-tech/
│   │   └── blog/
│   ├── components/
│   │   ├── ui/                   # shadcn components
│   │   ├── layout/
│   │   └── sections/
│   ├── lib/
│   └── config/
│       └── site.config.ts
├── public/
└── package.json
```

---

## Session Prompts - Copy & Paste Ready

### Euchre500 Analysis Session

```
I need help assessing and planning a cleanup/modernization of my Euchre500 project.

Repository: https://github.com/sageguy09/Euchre500

Please:
1. Clone and analyze the codebase
2. Identify the tech stack and dependencies
3. List all bugs and issues you find
4. Create a cleanup checklist
5. Validate the game logic
6. Design a modern React 19 + TypeScript architecture
7. Create a roadmap for rewriting it
8. Plan a React Native mobile version

Tech preferences:
- React 19 with functional components only
- TypeScript strict mode
- Vite for build tool
- Zustand for state management
- Vitest for testing

Provide specific, actionable recommendations with code examples where helpful.
```

### Pintrecipe Rebuild Session

```
I need help with my Pintrecipe project that never worked properly and needs to be rebuilt.

Repository: https://github.com/sageguy09/Pintecipe

Context: This was meant to be a recipe application, possibly as a dApp (decentralized app), but it never functioned correctly.

Please:
1. Analyze the existing code to understand what was intended
2. Identify why it didn't work
3. Decide if it should be a blockchain dApp or traditional web app
4. Design the complete architecture
5. Create a step-by-step implementation plan
6. Set up an agent workflow for building it collaboratively

If dApp: Use Ethereum/Polygon, IPFS, smart contracts for recipes
If Traditional: Use Next.js 15, PostgreSQL, Cloudinary for images

Focus on creating a solid MVP first, then plan for advanced features.
```

### 5-In-A-Row Validation & Modernization Session

```
I need comprehensive analysis and modernization planning for my 5-In-A-Row game (my favorite project!).

Repository: https://github.com/sageguy09/5-In-A-Row

Please:
1. Analyze the current codebase and identify the tech stack
2. THOROUGHLY validate the game logic:
   - Win detection (horizontal, vertical, both diagonals)
   - Ensure exactly 5 in a row required
   - Test all edge cases (corners, edges, center)
   - Check draw detection and invalid move prevention
3. Create a comprehensive test suite for the game logic
4. Design a modern React 19 architecture with TypeScript
5. Plan a shared game engine package (platform-agnostic)
6. Create a React Native mobile app plan
7. Design an AI opponent using Minimax algorithm

Tech stack:
- TypeScript strict mode
- React 19 functional components only
- Vite for web, Expo for mobile
- Zustand for state
- Monorepo structure with shared game engine

This should be portfolio-quality code with excellent architecture.
```

---

## Copy-Paste Code Starters

### Site Config Template

```typescript
// src/config/site.config.ts
export const siteConfig = {
  name: "Ryan Sage",
  description: "Full-stack developer and creative technologist",
  url: "https://ryansage.dev",
  author: {
    name: "Ryan Sage",
    github: "sageguy09",
    twitter: "sageguyvg",
    linkedin: "RyanSageATL",
  },
  sections: {
    hero: { enabled: true, variant: "animated" },
    projects: { enabled: true, layout: "grid" },
    visualWork: { enabled: true, layout: "masonry" },
    microTech: { enabled: true, layout: "carousel" },
    blog: { enabled: true, postsPerPage: 6 },
  },
  theme: {
    defaultMode: "dark",
    colors: {
      primary: "#007acc",
      background: "#181818",
      text: "#d4d4d4",
    },
  },
};
```

### Project Card Component

```tsx
// src/components/projects/ProjectCard.tsx
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  href: string;
  tags: string[];
}

export function ProjectCard({ title, description, image, href, tags }: ProjectCardProps) {
  return (
    <Link href={href}>
      <Card className="hover:shadow-lg transition-shadow">
        <Image
          src={image}
          alt={title}
          width={400}
          height={300}
          className="rounded-t-lg"
        />
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
          <div className="flex gap-2 mt-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-primary/10 text-primary px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        </CardHeader>
      </Card>
    </Link>
  );
}
```

### Game Engine Type Template (5-In-A-Row)

```typescript
// game-engine/src/types.ts
export type Player = 'X' | 'O' | null;
export type Board = Player[][];
export type Position = { row: number; col: number };
export type WinLine = Position[];
export type Direction = 'horizontal' | 'vertical' | 'diagonal-down' | 'diagonal-up';

export interface GameState {
  board: Board;
  currentPlayer: 'X' | 'O';
  winner: Player;
  winningLine: WinLine | null;
  moveHistory: Position[];
  isGameOver: boolean;
}

export interface GameConfig {
  boardSize: number;
  winLength: number;
  players: {
    player1: 'X' | 'O';
    player2: 'X' | 'O';
  };
}
```

---

## Recommended Order of Implementation

### Week 1-2: Website Foundation
1. Set up Next.js project
2. Install Tailwind + shadcn/ui
3. Create layout components (Header, Footer)
4. Build home page skeleton
5. Set up dark/light mode

### Week 3-4: Website Core Pages
1. Projects listing page
2. Visual work showcase
3. Micro tech section
4. About page
5. Blog setup (MDX)

### Week 5-6: Project Analysis
1. Clone all project repos locally
2. Run Euchre500 analysis session
3. Run Pintrecipe analysis session
4. Run 5-In-A-Row analysis session
5. Review all analysis reports

### Week 7-8: Start Project Refactors
1. Choose one project to start (recommend 5-In-A-Row)
2. Set up new project structure
3. Begin modernization
4. Parallel: Continue website development

---

## File Organization Best Practices

### Component Structure
```tsx
// Good: Organized, typed, reusable
export interface ButtonProps {
  variant: 'primary' | 'secondary';
  size: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  children: React.ReactNode;
}

export function Button({ variant, size, onClick, children }: ButtonProps) {
  return (
    <button
      className={cn(
        "rounded font-medium transition-colors",
        variants[variant],
        sizes[size]
      )}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
```

### Hooks Pattern
```tsx
// Custom hook for game state
export function useGameState() {
  const [board, setBoard] = useState<Board>(createEmptyBoard());
  const [currentPlayer, setCurrentPlayer] = useState<Player>('X');

  const makeMove = useCallback((position: Position) => {
    // Move logic
  }, [board, currentPlayer]);

  return { board, currentPlayer, makeMove };
}
```

---

## Testing Checklist

### Unit Tests
- [ ] Test all utility functions
- [ ] Test game logic (win detection, state management)
- [ ] Test custom hooks
- [ ] Test pure components

### Integration Tests
- [ ] Test user flows
- [ ] Test component interactions
- [ ] Test API calls

### E2E Tests
- [ ] Test critical paths
- [ ] Test authentication flow
- [ ] Test game playing flow

---

## Deployment Checklist

### Pre-Deploy
- [ ] Run `npm run build` successfully
- [ ] Fix all TypeScript errors
- [ ] Fix all ESLint warnings
- [ ] Run test suite (all passing)
- [ ] Check bundle size
- [ ] Test on mobile devices
- [ ] Accessibility audit
- [ ] Performance audit (Lighthouse)

### Deploy
- [ ] Connect GitHub to Vercel
- [ ] Configure environment variables
- [ ] Set up custom domain
- [ ] Enable analytics (optional)
- [ ] Test production build

### Post-Deploy
- [ ] Verify all pages work
- [ ] Check all links
- [ ] Test contact form
- [ ] Verify SEO meta tags
- [ ] Submit sitemap to Google

---

## Common Commands Reference

```bash
# Development
npm run dev                 # Start dev server
npm run build              # Build for production
npm run lint               # Run ESLint
npm run type-check         # TypeScript check

# Testing
npm run test               # Run tests
npm run test:watch         # Watch mode
npm run test:coverage      # Coverage report

# Deployment
git push origin main       # Push to GitHub (auto-deploy on Vercel)
vercel --prod             # Manual deploy to Vercel

# Package management
npm install <package>      # Add dependency
npm install -D <package>   # Add dev dependency
npm update                 # Update all packages
npm outdated              # Check for updates
```

---

## Resources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

### Tools
- [Vercel](https://vercel.com) - Deployment
- [GitHub](https://github.com) - Code hosting
- [Figma](https://figma.com) - Design (optional)
- [Excalidraw](https://excalidraw.com) - Diagrams

---

## Troubleshooting

### Common Issues

**Issue:** TypeScript errors after install
```bash
npm run type-check
# Fix errors or add // @ts-ignore if needed
```

**Issue:** Tailwind classes not working
```bash
# Check tailwind.config.ts has correct content paths
# Restart dev server
```

**Issue:** Build fails
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run build
```

---

## Next Steps After Reading This Guide

1. ✅ Review WEBSITE_REVAMP_PLAN.md for full website details
2. ✅ Review PROJECT_REFACTOR_PLANS.md for project specifics
3. 🚀 Choose: Start website OR start project refactor?
4. 🚀 Copy appropriate session prompt and start new Claude session
5. 🚀 Begin implementation!

---

**Remember:** You can spin up multiple sessions in parallel:
- Session 1: Website development
- Session 2: Euchre500 analysis
- Session 3: 5-In-A-Row validation
- Session 4: Pintrecipe rebuild

Each session works independently, then you integrate the results!

---

*Good luck with the revamp! Feel free to use these prompts to spin up new agent sessions for specific tasks.*
