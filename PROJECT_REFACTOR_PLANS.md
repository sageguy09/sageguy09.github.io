# Project Refactoring Plans - Euchre500, Pintrecipe, 5-In-A-Row

**Date:** 2025-11-19
**Owner:** Ryan Sage (@sageguy09)
**Purpose:** Comprehensive cleanup, validation, and modernization roadmap for existing projects

---

## Table of Contents
1. [Euchre500 - Card Game Tracker](#euchre500)
2. [Pintrecipe - Recipe dApp](#pintrecipe)
3. [5-In-A-Row - Game Logic](#5-in-a-row)
4. [Cross-Project Standards](#cross-project-standards)
5. [Session Prompts for Agents](#session-prompts)

---

## Euchre500

### Current State
- **Repository:** github.com/sageguy09/Euchre500
- **Type:** Web application (General Assembly SEI Project 2)
- **Original Deploy:** Heroku (https://murmuring-garden-47277.herokuapp.com/sitemain/)
- **Tech Stack:** (To be assessed from repo)

### Assessment Checklist
- [ ] Clone repository and analyze codebase structure
- [ ] Identify framework and dependencies
- [ ] Check for outdated dependencies (security vulnerabilities)
- [ ] Review game logic implementation
- [ ] Assess database schema and data models
- [ ] Test current functionality (if deployed)
- [ ] Document API endpoints (if any)
- [ ] Review UI/UX design
- [ ] Check for bugs and issues

### Cleanup Tasks
1. **Code Quality**
   - [ ] Remove dead/commented code
   - [ ] Consistent code formatting (Prettier)
   - [ ] Add ESLint configuration
   - [ ] Fix linting errors and warnings
   - [ ] Standardize naming conventions
   - [ ] Add proper error handling
   - [ ] Remove console.logs in production code

2. **Dependencies**
   - [ ] Update to latest stable versions
   - [ ] Remove unused dependencies
   - [ ] Audit for security vulnerabilities (`npm audit fix`)
   - [ ] Replace deprecated packages

3. **Architecture**
   - [ ] Separate concerns (MVC pattern)
   - [ ] Extract reusable components
   - [ ] Create utility functions
   - [ ] Improve file/folder structure

4. **Documentation**
   - [ ] Add comprehensive README
   - [ ] Document game rules and scoring
   - [ ] API documentation (if applicable)
   - [ ] Code comments for complex logic
   - [ ] Setup instructions

### Modernization Roadmap

#### Phase 1: Migration to Modern React
**Goal:** Rewrite in React 19 with TypeScript

**Tech Stack:**
- React 19
- TypeScript 5.x
- Vite (build tool)
- TanStack Query (data fetching)
- Zustand or Context API (state management)
- React Router v6 (routing)

**Tasks:**
- [ ] Set up new Vite + React + TS project
- [ ] Define TypeScript interfaces for game state
- [ ] Rebuild UI components with modern React patterns
- [ ] Implement hooks-based state management
- [ ] Add proper TypeScript typing throughout
- [ ] Optimize rendering with React.memo, useMemo, useCallback
- [ ] Add loading states and error boundaries

#### Phase 2: Backend Modernization
**Options:**

**Option A: Node.js + Express + PostgreSQL**
- [ ] Set up Express server with TypeScript
- [ ] Design PostgreSQL schema for game data
- [ ] Create RESTful API endpoints
- [ ] Add authentication (JWT)
- [ ] Implement WebSocket for real-time gameplay

**Option B: Serverless (Recommended)**
- [ ] Use Next.js API routes
- [ ] Supabase for database and auth
- [ ] Realtime subscriptions for multiplayer
- [ ] Edge functions for game logic

**Option C: Firebase**
- [ ] Firestore for data storage
- [ ] Firebase Auth
- [ ] Cloud Functions for server logic
- [ ] Realtime database for live games

#### Phase 3: Features & Polish
- [ ] Add user accounts and profiles
- [ ] Game history and statistics
- [ ] Multiplayer support (real-time)
- [ ] AI opponent (optional)
- [ ] Leaderboards
- [ ] Tutorial mode
- [ ] Mobile-responsive design
- [ ] Dark mode

#### Phase 4: React Native Mobile App
**Goal:** Native iOS and Android apps

**Tech Stack:**
- React Native (latest)
- Expo (for easier development)
- React Navigation
- Shared logic with web app

**Tasks:**
- [ ] Initialize Expo project
- [ ] Extract game logic into shared library
- [ ] Build mobile UI components
- [ ] Adapt touch interactions for mobile
- [ ] Test on iOS and Android
- [ ] Add push notifications
- [ ] Submit to App Store and Google Play

### Testing Strategy
- Unit tests: Vitest or Jest
- Integration tests: React Testing Library
- E2E tests: Playwright or Cypress
- Game logic tests: Comprehensive test suites for scoring rules

### Deployment Plan
- **Web App:** Vercel or Netlify
- **Backend:** Vercel serverless functions or Supabase
- **Mobile:** Expo EAS Build → App Store + Google Play

---

## Pintrecipe

### Current State
- **Repository:** github.com/sageguy09/Pintecipe
- **Status:** Never worked properly - needs foundational cleanup
- **Type:** Recipe dApp (decentralized application)
- **Original Intent:** (To be assessed)

### Initial Assessment Required
Since this project "never worked," we need to:
1. **Understand Original Vision**
   - [ ] Review existing code/documentation
   - [ ] Identify intended features
   - [ ] Determine blockchain integration (if any)
   - [ ] Assess feasibility of original concept

2. **Identify Issues**
   - [ ] What was supposed to work but didn't?
   - [ ] Technical blockers
   - [ ] Architectural problems
   - [ ] Missing dependencies or services

### Cleanup Strategy

#### Step 1: Foundation
- [ ] Clone and analyze repository
- [ ] Document current state (what exists)
- [ ] Create issues list in GitHub
- [ ] Decide: Fix or rebuild from scratch?

#### Step 2: Core Functionality (If Rebuilding)
**Assumption:** Recipe management dApp

**Minimal Viable Product (MVP):**
- Recipe CRUD operations
- User accounts
- Search and filtering
- Categories and tags

**dApp Features (If blockchain-based):**
- NFT recipe ownership?
- Decentralized storage (IPFS)?
- Smart contracts for recipe licensing?
- Web3 wallet integration?

### Modernization Roadmap

#### If Blockchain/dApp:
**Tech Stack:**
- React 19 + TypeScript
- Ethers.js or Viem (Ethereum interaction)
- RainbowKit or ConnectKit (wallet connection)
- Hardhat or Foundry (smart contract development)
- IPFS (decentralized storage)
- The Graph (indexing blockchain data)

**Smart Contract (Solidity):**
```solidity
// RecipeNFT.sol
contract RecipeNFT {
  // NFT for recipe ownership
  // Metadata stored on IPFS
  // Royalties for recipe creators
}
```

#### If Traditional Web App:
**Tech Stack:**
- Next.js 15 + React 19
- TypeScript
- Prisma + PostgreSQL
- Clerk or NextAuth (authentication)
- Cloudinary (image storage)
- Algolia (search)

### Agent Setup for Pintrecipe

**Recommended Approach:**
1. **Discovery Agent** - Assess current state
2. **Architecture Agent** - Design new system
3. **Implementation Agent** - Build MVP
4. **Testing Agent** - Quality assurance

**Prompt Template:**
```
You are working on Pintrecipe, a recipe application that previously did not function properly.
Your tasks:
1. Analyze the existing codebase at [repo URL]
2. Identify what was intended vs. what exists
3. Propose a modern architecture to achieve the original vision
4. Create a step-by-step implementation plan
5. Identify dependencies and services needed
6. [If dApp] Design smart contract architecture
7. [If traditional] Design database schema

Tech preferences:
- Modern React (hooks, functional components)
- TypeScript for type safety
- [dApp] Ethereum/Polygon blockchain
- [Traditional] Serverless architecture
```

### Deployment
- **Frontend:** Vercel
- **Backend:** Serverless functions
- **Smart Contracts:** (If dApp) Ethereum mainnet or Polygon
- **Storage:** IPFS (recipes) + Cloudinary (images)

---

## 5-In-A-Row

### Current State
- **Repository:** github.com/sageguy09/5-In-A-Row
- **Type:** Game application (Gomoku/Connect 5)
- **Status:** Your favorite project!
- **Current Framework:** (To be assessed)

### Assessment Phase

#### Code Review Checklist
- [ ] Clone repository and analyze structure
- [ ] Identify framework and build system
- [ ] Review game logic implementation
- [ ] Test game functionality
- [ ] Check win condition algorithm
- [ ] Validate board state management
- [ ] Test edge cases (draws, full board, invalid moves)
- [ ] Review UI rendering performance
- [ ] Check for bugs in gameplay

#### Logic Validation Tasks
1. **Win Detection Algorithm**
   - [ ] Verify horizontal win detection
   - [ ] Verify vertical win detection
   - [ ] Verify diagonal win detection (both directions)
   - [ ] Ensure exactly 5 in a row (not 6+)
   - [ ] Test at all board positions (edges, corners, center)

2. **Game State Management**
   - [ ] Valid move checking
   - [ ] Turn switching logic
   - [ ] Board reset functionality
   - [ ] Undo move feature (if exists)
   - [ ] Game over detection

3. **Edge Cases**
   - [ ] Full board (draw condition)
   - [ ] Rapid clicking (double move prevention)
   - [ ] Invalid moves (occupied cells)
   - [ ] Board size variations

### Cleanup Tasks

1. **Code Quality**
   - [ ] Remove any debug code
   - [ ] Consistent naming conventions
   - [ ] Extract magic numbers to constants
   - [ ] DRY principle - eliminate repetition
   - [ ] Add comprehensive comments for game logic

2. **Architecture**
   - [ ] Separate game logic from UI
   - [ ] Create game engine class/module
   - [ ] Modular component structure
   - [ ] State management (React Context or Zustand)

3. **Performance**
   - [ ] Optimize re-renders
   - [ ] Memoize expensive calculations
   - [ ] Efficient win detection algorithm
   - [ ] Virtual DOM optimization

### Modernization Roadmap

#### Phase 1: Modern React Rewrite
**Goal:** Clean, maintainable React 19 codebase

**Tech Stack:**
- React 19 (functional components only)
- TypeScript 5.x
- Vite
- Zustand (state management)
- Framer Motion (animations)
- React Testing Library + Vitest

**Architecture:**
```
src/
├── components/
│   ├── Board.tsx          # Game board UI
│   ├── Cell.tsx           # Individual cell
│   ├── GameInfo.tsx       # Score, turn indicator
│   ├── Controls.tsx       # New game, settings
│   └── WinnerModal.tsx    # Victory screen
├── engine/
│   ├── GameEngine.ts      # Core game logic
│   ├── WinDetector.ts     # Win condition checking
│   ├── AIPlayer.ts        # AI opponent (optional)
│   └── types.ts           # TypeScript types
├── hooks/
│   ├── useGameState.ts    # Game state management
│   └── useAI.ts           # AI logic hook
├── store/
│   └── gameStore.ts       # Zustand store
└── utils/
    ├── constants.ts       # Board size, win length
    └── helpers.ts         # Utility functions
```

**TypeScript Types:**
```typescript
type Player = 'X' | 'O' | null;
type Board = Player[][];
type Position = { row: number; col: number };
type WinLine = Position[];

interface GameState {
  board: Board;
  currentPlayer: Player;
  winner: Player;
  winningLine: WinLine | null;
  moveHistory: Position[];
  isGameOver: boolean;
}
```

#### Phase 2: Enhanced Features
- [ ] AI opponent (Minimax algorithm with alpha-beta pruning)
- [ ] Difficulty levels (Easy, Medium, Hard)
- [ ] Online multiplayer (WebSocket)
- [ ] Game history and replay
- [ ] Custom board sizes (15x15, 19x19)
- [ ] Timer/clock for competitive play
- [ ] Elo rating system
- [ ] Tournament mode

#### Phase 3: Visual Enhancements
- [ ] Smooth animations (piece placement)
- [ ] Particle effects for wins
- [ ] Themes (classic, modern, neon)
- [ ] Sound effects
- [ ] Confetti on victory
- [ ] Board customization (colors, styles)

#### Phase 4: React Native Mobile App
**Goal:** iOS and Android game

**Tech Stack:**
- React Native + TypeScript
- Shared game logic with web version
- React Navigation
- Gesture Handler (touch interactions)
- Async Storage (save games)

**Mobile-Specific Features:**
- [ ] Touch gestures for piece placement
- [ ] Haptic feedback
- [ ] Local multiplayer (pass-and-play)
- [ ] Game Center / Google Play Games integration
- [ ] Achievements and leaderboards
- [ ] Daily challenges
- [ ] Offline play

**Implementation Strategy:**
1. **Shared Logic Package**
   - Create `@5-in-a-row/game-engine` npm package
   - Core game logic (platform-agnostic)
   - TypeScript-only, no UI dependencies
   - Published to npm or private registry

2. **Platform-Specific UI**
   - Web: React components
   - Mobile: React Native components
   - Both import from shared game engine

3. **Monorepo Structure (Recommended)**
   ```
   5-in-a-row/
   ├── packages/
   │   ├── game-engine/      # Shared logic
   │   ├── web/              # React web app
   │   └── mobile/           # React Native app
   ├── package.json          # Root config
   └── turbo.json            # Turborepo config
   ```

### Testing Strategy

#### Unit Tests
- Game engine logic (100% coverage goal)
- Win detection algorithm
- Board state management
- AI move calculation

#### Integration Tests
- Component interactions
- Game flow (start → play → win → reset)
- Multiplayer synchronization

#### Visual Regression Tests
- Board rendering
- Animation consistency

#### Performance Tests
- Large board sizes (19x19)
- AI calculation time
- Rendering performance (60fps target)

### Validation Script
Create automated tests to verify game logic:

```typescript
// validate-game-logic.test.ts
describe('5-In-A-Row Game Logic', () => {
  describe('Win Detection', () => {
    it('detects horizontal wins', () => {
      // Test cases
    });

    it('detects vertical wins', () => {
      // Test cases
    });

    it('detects diagonal wins (top-left to bottom-right)', () => {
      // Test cases
    });

    it('detects diagonal wins (top-right to bottom-left)', () => {
      // Test cases
    });

    it('requires exactly 5 in a row', () => {
      // Verify 4 doesn't win, 6 doesn't cause issues
    });

    it('works at all board positions', () => {
      // Edges, corners, center
    });
  });

  describe('Game State', () => {
    it('prevents invalid moves', () => {});
    it('switches turns correctly', () => {});
    it('detects draw conditions', () => {});
  });
});
```

### Deployment
- **Web App:** Vercel or Netlify
- **Mobile Apps:** Expo EAS → App Store + Google Play
- **Backend (if multiplayer):** Supabase or Firebase
- **Realtime:** WebSocket server or Supabase Realtime

---

## Cross-Project Standards

### Code Quality Standards (All Projects)
1. **TypeScript**
   - Strict mode enabled
   - No `any` types (except justified cases)
   - Full type coverage

2. **Linting & Formatting**
   - ESLint with React and TypeScript plugins
   - Prettier for code formatting
   - Husky pre-commit hooks

3. **Testing**
   - Minimum 80% code coverage
   - Critical paths: 100% coverage
   - E2E tests for main user flows

4. **Documentation**
   - README with setup instructions
   - Code comments for complex logic
   - API documentation (if applicable)
   - Contributing guidelines

5. **Git Practices**
   - Conventional commits
   - Feature branches
   - Pull request templates
   - Semantic versioning

### Modern React Patterns (All Projects)
- Functional components only (no class components)
- Custom hooks for logic reuse
- Context API or Zustand for state management
- Suspense for lazy loading
- Error boundaries for error handling
- React.memo for optimization
- Server components where applicable (Next.js)

### Accessibility Standards (All Projects)
- WCAG 2.1 Level AA compliance
- Keyboard navigation
- Screen reader support
- ARIA labels where needed
- Focus management
- Color contrast compliance

---

## Session Prompts for Agents

### Euchre500 Session Prompt

```
TASK: Assess, clean up, and create a modernization roadmap for the Euchre500 project.

REPOSITORY: https://github.com/sageguy09/Euchre500

OBJECTIVES:
1. Clone the repository and perform a comprehensive code analysis
2. Identify the current tech stack, framework, and dependencies
3. Document all bugs, issues, and areas for improvement
4. Create a prioritized cleanup checklist
5. Validate the game logic and scoring system
6. Design a modern React 19 + TypeScript architecture
7. Create a detailed roadmap for rewriting in modern React
8. Plan for React Native mobile app version
9. Provide code examples and starter templates

DELIVERABLES:
- Current state assessment report
- Dependency audit results
- Cleanup task list with priorities
- Modern architecture design document
- Migration roadmap with phases
- React Native implementation plan
- Recommended tech stack with justifications

TECH PREFERENCES:
- React 19 with hooks (no class components)
- TypeScript (strict mode)
- Vite for build tool
- TanStack Query for data fetching
- Zustand for state management
- Vitest for testing
- Next.js if SSR is needed

STYLE:
- Provide specific, actionable recommendations
- Include code snippets where helpful
- Prioritize maintainability and performance
- Focus on modern best practices

ADDITIONAL CONTEXT:
- This was a General Assembly bootcamp project
- Originally deployed on Heroku
- May have outdated dependencies and patterns
- Goal is production-ready, portfolio-worthy project
```

### Pintrecipe Session Prompt

```
TASK: Assess the broken Pintrecipe project, determine what went wrong, and create a plan for building it properly (either as a dApp or traditional web app).

REPOSITORY: https://github.com/sageguy09/Pintecipe

CONTEXT: This project never worked properly and needs foundational cleanup and potentially a complete rebuild. It was intended to be a recipe application, possibly as a decentralized app (dApp).

OBJECTIVES:
1. Clone and analyze the existing codebase
2. Identify what was intended vs. what exists
3. Document why it didn't work
4. Determine if it should be a blockchain dApp or traditional app
5. Propose a modern architecture to achieve the vision
6. Create a step-by-step implementation plan
7. Design database schema (or smart contract architecture)
8. Plan for agent-based development workflow

DELIVERABLES:
- Current state analysis (what exists, what's broken)
- Root cause analysis (why it failed)
- Architecture decision: dApp vs. traditional web app
- Complete system design document
- Step-by-step implementation roadmap
- Agent workflow for building the project
- Database/blockchain schema design
- Tech stack recommendations

DECISION POINTS:
If dApp:
- Ethereum or Polygon blockchain
- IPFS for storage
- Smart contract design for recipes
- NFT integration for recipe ownership
- Wallet integration (RainbowKit)

If Traditional App:
- Next.js 15 for full-stack
- PostgreSQL + Prisma
- Image storage (Cloudinary)
- Search (Algolia)
- Authentication (Clerk)

STYLE:
- Be thorough in analysis
- Provide clear reasoning for architectural decisions
- Include setup instructions
- Design for scalability
- Focus on MVP first

AGENT SETUP:
Create a workflow where multiple AI agents can collaborate:
- Discovery agent: Analyze current state
- Architecture agent: Design system
- Implementation agent: Build features
- Testing agent: QA and validation
- Documentation agent: Write docs

Provide specific prompts for each agent role.
```

### 5-In-A-Row Session Prompt

```
TASK: Analyze, validate, and create a modernization roadmap for the 5-In-A-Row game project.

REPOSITORY: https://github.com/sageguy09/5-In-A-Row

CONTEXT: This is the favorite project and needs:
1. Code cleanup
2. Game logic validation
3. Modern React rewrite roadmap
4. React Native mobile version plan

OBJECTIVES:
1. Clone and analyze the current codebase
2. Thoroughly validate game logic:
   - Win detection (horizontal, vertical, diagonal)
   - Edge case handling
   - State management
   - Invalid move prevention
3. Create comprehensive test suite for game logic
4. Design clean, modern React 19 architecture
5. Plan React Native mobile app implementation
6. Create shared game engine package
7. Provide roadmap for AI opponent implementation

DELIVERABLES:
- Code quality assessment report
- Game logic validation results (with test cases)
- Bug report (if any found)
- Modern React architecture design
- Shared game engine design (platform-agnostic)
- React Native implementation plan
- AI opponent design (Minimax algorithm)
- Complete testing strategy
- Feature roadmap (multiplayer, tournaments, etc.)

VALIDATION REQUIREMENTS:
Create automated tests to verify:
- Win detection works correctly in ALL directions
- Exactly 5 in a row required (not 4, not 6+)
- Edge cases: corners, edges, center
- Draw detection (full board)
- Invalid move prevention
- Turn management
- Game reset functionality

MODERNIZATION PLAN:
1. Extract game logic into pure TypeScript (no UI dependencies)
2. Create shared package: `@5-in-a-row/game-engine`
3. Build React web UI using the shared engine
4. Build React Native mobile UI using the same engine
5. Add AI opponent with difficulty levels
6. Implement online multiplayer

TECH STACK:
- TypeScript 5.x (strict mode)
- React 19 (functional components only)
- Vite (web) / Expo (mobile)
- Zustand for state management
- Vitest + React Testing Library
- Framer Motion for animations
- Monorepo structure (Turborepo)

MOBILE-SPECIFIC FEATURES:
- Touch gesture controls
- Haptic feedback
- Offline play with save state
- Local multiplayer (pass-and-play)
- App Store / Google Play integration
- Daily challenges
- Achievement system

STYLE:
- Provide detailed validation test cases
- Include TypeScript types and interfaces
- Show architectural diagrams (ASCII or description)
- Give specific, actionable tasks
- Prioritize code quality and maintainability

DELIVERABLE FORMAT:
Create separate documents for:
1. Current state assessment
2. Validation test results
3. Modern architecture design
4. React Native plan
5. AI implementation guide
6. Deployment strategy
```

---

## Agent Collaboration Workflow

For complex projects, use multiple specialized agents:

### Agent Roles

1. **Discovery Agent** (Haiku)
   - Fast analysis of current state
   - Identify tech stack
   - List dependencies
   - Find obvious issues

2. **Architecture Agent** (Sonnet)
   - Design system architecture
   - Choose tech stack
   - Plan database/state management
   - Create technical specifications

3. **Implementation Agent** (Sonnet)
   - Write code
   - Implement features
   - Follow architectural decisions
   - Create components and modules

4. **Testing Agent** (Sonnet)
   - Write test suites
   - Validate logic
   - Find edge cases
   - Performance testing

5. **Documentation Agent** (Haiku)
   - Write README files
   - API documentation
   - Code comments
   - User guides

### Handoff Strategy

Each agent produces output that feeds into the next:
```
Discovery → Analysis Report → Architecture Agent
Architecture → Design Doc → Implementation Agent
Implementation → Code → Testing Agent
Testing → Test Results → Implementation Agent (fixes)
All → Documentation Agent → Final Docs
```

---

## Timeline Estimates

### Euchre500
- Assessment & Cleanup: 1 week
- Modern React Rewrite: 2-3 weeks
- Backend Setup: 1-2 weeks
- Testing & Polish: 1 week
- React Native: 2-3 weeks
- **Total: 7-10 weeks**

### Pintrecipe
- Discovery & Decision: 1 week
- Architecture & Design: 1 week
- MVP Implementation: 3-4 weeks
- Testing: 1 week
- Deployment: 1 week
- **Total: 7-8 weeks**

### 5-In-A-Row
- Assessment & Validation: 1 week
- Modern React Rewrite: 2 weeks
- Shared Engine Package: 1 week
- React Native App: 2-3 weeks
- AI Opponent: 1-2 weeks
- Multiplayer (optional): 2-3 weeks
- **Total: 7-10 weeks (core), +2-3 weeks (multiplayer)**

---

## Priority Order Recommendation

Based on portfolio impact and complexity:

1. **5-In-A-Row** (Favorite project, good showcase)
   - Clean architecture
   - Shows algorithm skills
   - Engaging demo

2. **Euchre500** (Most complete, good for portfolio)
   - Complex game logic
   - Full-stack application
   - Real-world use case

3. **Pintrecipe** (Needs most work, but innovative)
   - Unique concept (if dApp)
   - Shows innovation
   - May take longest

---

## Next Actions

1. **Review these plans** and prioritize
2. **Choose which project** to start with
3. **Spin up agent sessions** using the provided prompts
4. **Clone repositories** for analysis
5. **Begin assessment phase** for chosen project

---

## Questions for Clarification

### Euchre500
- What features were most important in the original?
- Multiplayer or single-player focus?
- Target deployment platform?

### Pintrecipe
- Was this intended as a blockchain dApp?
- What specific features should it have?
- Recipe sharing, monetization, or just personal collection?

### 5-In-A-Row
- Current issues or bugs you've noticed?
- Must-have features for the rewrite?
- Preference for AI difficulty levels?

---

*This document will be updated as projects are assessed and new information is discovered.*
