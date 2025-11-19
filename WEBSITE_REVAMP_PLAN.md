# RyanSage.dev - Complete Website Revamp Plan

**Date:** 2025-11-19
**Current Site:** ryansage.dev (Gatsby-based static site)
**Status:** Planning Phase

---

## Executive Summary

This document outlines a comprehensive plan to revamp ryansage.dev from scratch using modern frameworks and standards, while incorporating visual work, TouchOSC/Resolume projects, and creating a scalable, configurable component architecture.

---

## Current State Analysis

### Existing Website (ryansage.dev)
- **Framework:** Gatsby (React-based static site generator)
- **Build Status:** Production build files only (no source code in this repo)
- **Tech Stack:**
  - Gatsby v3.6.3
  - Workbox (PWA/Service Worker)
  - Bulma CSS Framework
  - Custom Droid Sans Mono for Powerline font
- **Pages:**
  - Home (index)
  - Projects (Blackjack, Euchre500, 5-In-A-Row, Slack integration)
  - Blog
  - Stack/Tech
- **Social Links:**
  - GitHub: github.com/sageguy09
  - Twitter/X: twitter.com/sageguyvg (main)
  - X Visual Work: twitter.com/sage_visual
  - LinkedIn: linkedin.com/in/RyanSageATL
  - Medium: medium.com/@ryansage09
  - Instagram: instagram.com/sageguy_

### Existing Projects to Integrate
1. **Euchre500** - Card game tracking app (General Assembly Project 2)
2. **5-In-A-Row** - Game application (favorite project)
3. **Pintecipe** - Recipe/dapp project (needs cleanup and foundational setup)
4. **Blackjack** - Card game (General Assembly Project 1)
5. **TouchOSC-Resolume-Color-Pick** - Visual/audio controller collection (micro tech)

---

## Modern Framework Options & Analysis

### Option 1: Next.js 15 + React 19 (RECOMMENDED)
**Pros:**
- Industry standard for modern React applications
- Server-side rendering (SSR) + Static Site Generation (SSG)
- Built-in API routes for backend functionality
- Excellent performance with automatic optimization
- App Router with React Server Components
- TypeScript support out of the box
- Vercel deployment (free tier) or GitHub Pages
- Great for showcasing interactive projects

**Cons:**
- Slightly more complex than pure static sites
- May be overkill for simple portfolio

**Best For:** Full-featured portfolio with interactive demos

### Option 2: Astro 4.x + React Islands
**Pros:**
- Best performance (ships zero JS by default)
- "Islands Architecture" - interactive components only where needed
- Multi-framework support (React, Vue, Svelte in same project)
- Perfect for content-heavy sites
- MDX support for blog
- Excellent SEO
- Easy deployment to GitHub Pages, Netlify, Vercel

**Cons:**
- Newer ecosystem (less mature than Next.js)
- May need to learn new patterns

**Best For:** Lightning-fast portfolio with optional interactivity

### Option 3: Vite + React 19 + React Router
**Pros:**
- Blazing fast development experience
- Lightweight and flexible
- Full control over architecture
- Smaller bundle sizes
- Great TypeScript support
- Simple deployment

**Cons:**
- More manual configuration needed
- No built-in SSR/SSG
- Need to set up routing manually

**Best For:** Custom-built, highly optimized SPA

### Framework Recommendation Matrix

| Feature | Next.js | Astro | Vite+React |
|---------|---------|-------|------------|
| Performance | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| SEO | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| Developer Experience | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Learning Curve | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Ecosystem | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ |
| Project Demos | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |

**FINAL RECOMMENDATION: Next.js 15** for full-featured showcase with ability to embed live project demos

---

## Styling Framework Options

### Option 1: Tailwind CSS + shadcn/ui (RECOMMENDED)
**Pros:**
- Modern utility-first approach
- shadcn/ui provides beautiful, customizable components
- Highly configurable and themeable
- Excellent developer experience
- Small production bundles (purges unused styles)
- Works perfectly with React

**Tech Stack:**
```
- Tailwind CSS 4.x
- shadcn/ui components
- Radix UI primitives
- Class Variance Authority (cva) for component variants
```

### Option 2: Chakra UI
**Pros:**
- Component library with great defaults
- Built-in dark mode
- Accessibility-first
- TypeScript support

**Cons:**
- Less customization flexibility
- Larger bundle size

### Option 3: Styled Components + CSS-in-JS
**Pros:**
- Full CSS power in JavaScript
- Dynamic styling
- Component-scoped styles

**Cons:**
- Runtime overhead
- Can impact performance

### Option 4: CSS Modules + Vanilla CSS
**Pros:**
- No dependencies
- Full control
- Best performance

**Cons:**
- More manual work
- Less modern DX

**STYLING RECOMMENDATION: Tailwind CSS + shadcn/ui** for maximum flexibility and modern component architecture

---

## Component & Module Architecture Plan

### Design System Structure

```
src/
├── components/           # Reusable UI components
│   ├── ui/              # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── navigation.tsx
│   │   └── ...
│   ├── layout/          # Layout components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Sidebar.tsx
│   │   └── PageLayout.tsx
│   ├── sections/        # Page sections
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── VisualWork.tsx
│   │   ├── MicroTech.tsx
│   │   └── Contact.tsx
│   └── projects/        # Project-specific components
│       ├── ProjectCard.tsx
│       ├── ProjectEmbed.tsx
│       └── ProjectFilter.tsx
├── app/                 # Next.js app directory
│   ├── page.tsx         # Home page
│   ├── projects/        # Projects showcase
│   ├── visual/          # Visual work showcase
│   ├── micro-tech/      # Micro tech projects
│   ├── blog/            # Blog posts
│   └── about/           # About page
├── lib/                 # Utility functions
│   ├── utils.ts
│   ├── projects-data.ts
│   └── config.ts
├── config/              # Configuration files
│   ├── site.config.ts   # Site-wide configuration
│   ├── projects.config.ts
│   └── theme.config.ts
└── styles/
    └── globals.css
```

### Configurability Features

1. **Theme Configuration**
   - Light/Dark mode toggle
   - Custom color schemes
   - Typography presets
   - Configurable via `theme.config.ts`

2. **Component Variants**
   - Multiple card layouts (grid, list, masonry)
   - Project display modes (carousel, grid, featured)
   - Configurable animation speeds
   - Responsive breakpoint controls

3. **Content Management**
   - MDX for blog posts and project descriptions
   - JSON-based project metadata
   - Easy addition of new sections
   - Configurable navigation structure

4. **Module System**
   ```typescript
   // Example: config/site.config.ts
   export const siteConfig = {
     name: "Ryan Sage",
     url: "https://ryansage.dev",
     sections: {
       hero: { enabled: true, variant: "animated" },
       projects: { enabled: true, layout: "grid" },
       visualWork: { enabled: true, layout: "masonry" },
       microTech: { enabled: true, layout: "carousel" },
       blog: { enabled: true, postsPerPage: 6 },
       about: { enabled: true, showTimeline: true }
     },
     socials: {
       github: "sageguy09",
       twitter: "sageguyvg",
       twitterVisual: "sage_visual",
       linkedin: "RyanSageATL",
       instagram: "sageguy_"
     }
   };
   ```

---

## New Website Structure Plan

### Page Architecture

#### 1. **Home Page**
- Hero section with introduction
- Featured projects
- Quick links to social media
- Tech stack showcase
- Call-to-action for contact

#### 2. **Projects Showcase**
Subsections:
- **Web Games**
  - Euchre500 (embedded demo)
  - 5-In-A-Row (embedded demo)
  - Blackjack (embedded demo)
- **Experimental**
  - Pintecipe (dapp showcase)
- **Filters:** Tech stack, type, date

#### 3. **Visual Work** (NEW)
Showcase for:
- TouchOSC controllers
- Resolume color picker
- Visual/audio performance work
- Embedded clips from X (twitter.com/sage_visual and twitter.com/sageguyvg)
- Link to Instagram highlights (@sageguy_)
- All visual work posted on X.com
- Layout: Masonry grid or carousel with embedded media

#### 4. **Micro Tech** (NEW)
- Small projects and experiments
- Code snippets
- Technical blog posts
- GitHub gists integration

#### 5. **Blog**
- Technical articles
- Project retrospectives
- MDX-powered with code highlighting
- Tag/category system

#### 6. **About**
- Bio
- Timeline/journey
- Skills & technologies
- Contact form

---

## Technical Implementation Plan

### Phase 1: Foundation (Week 1-2)
- [ ] Initialize Next.js 15 project with TypeScript
- [ ] Set up Tailwind CSS + shadcn/ui
- [ ] Configure ESLint, Prettier, Husky
- [ ] Create base layout components (Header, Footer, PageLayout)
- [ ] Set up dark/light theme system
- [ ] Configure site-wide settings

### Phase 2: Core Pages (Week 2-3)
- [ ] Build home page with hero section
- [ ] Create projects listing page
- [ ] Implement project card components
- [ ] Add filtering and search functionality
- [ ] Build about page
- [ ] Create contact form

### Phase 3: Visual Work & Micro Tech (Week 3-4)
- [ ] Design visual work showcase layout
- [ ] Integrate TouchOSC/Resolume content
- [ ] Create micro tech section
- [ ] Add media galleries (images, videos)
- [ ] Implement interactive demos

### Phase 4: Blog System (Week 4-5)
- [ ] Set up MDX integration
- [ ] Create blog post layout
- [ ] Add syntax highlighting for code
- [ ] Implement tag/category system
- [ ] Add RSS feed

### Phase 5: Project Embeddings (Week 5-6)
- [ ] Refactor Euchre500 for embedding
- [ ] Refactor 5-In-A-Row for embedding
- [ ] Create iframe wrappers for demos
- [ ] Add loading states and error handling

### Phase 6: Polish & Deploy (Week 6-7)
- [ ] Performance optimization
- [ ] SEO meta tags and Open Graph
- [ ] Accessibility audit
- [ ] Mobile responsiveness check
- [ ] Deploy to Vercel/GitHub Pages
- [ ] Set up custom domain

---

## Content Migration Strategy

### From Current Site
1. Export all blog content
2. Extract project descriptions and metadata
3. Download all images and assets
4. Preserve social media links
5. Maintain URL structure (set up redirects if needed)

### New Content to Add
1. Visual work portfolio (TouchOSC/Resolume)
2. Micro tech projects and experiments
3. Enhanced project descriptions
4. Interactive project demos
5. Updated bio and timeline

---

## Performance Goals

- **Lighthouse Score:** 95+ in all categories
- **First Contentful Paint:** < 1.5s
- **Time to Interactive:** < 3.0s
- **Bundle Size:** < 200KB (initial JS)
- **Image Optimization:** WebP/AVIF with lazy loading
- **Core Web Vitals:** All green

---

## Accessibility Requirements

- WCAG 2.1 Level AA compliance
- Keyboard navigation support
- Screen reader compatibility
- Color contrast ratios > 4.5:1
- Focus indicators on all interactive elements
- Alt text for all images
- Semantic HTML throughout

---

## Deployment Strategy

### Primary Option: Vercel (Recommended)
- Automatic deployments from GitHub
- Preview deployments for PRs
- Edge network (fast globally)
- Built-in analytics
- Free for personal projects

### Alternative: GitHub Pages
- Free hosting
- Custom domain support
- Requires static export
- Manual deployment workflow

### CI/CD Pipeline
```yaml
# .github/workflows/deploy.yml
- Lint and type check
- Run tests
- Build production bundle
- Deploy to Vercel/GitHub Pages
```

---

## Design Considerations

### Color Scheme Options

**Option A: Dark Developer Theme (Current Style)**
- Background: #181818 (dark)
- Text: #d4d4d4 (light gray)
- Accent: #007acc (VS Code blue)
- Success: #23d160

**Option B: Modern Minimalist**
- Background: #ffffff / #0f0f0f
- Text: #171717 / #e5e5e5
- Accent: #0066ff / #0ea5e9
- Neutral: #737373

**Option C: Vibrant Creative**
- Background: #ffffff / #09090b
- Text: #09090b / #fafafa
- Primary: #7c3aed (purple)
- Secondary: #f59e0b (amber)

**RECOMMENDATION:** Keep Option A (dark developer theme) as default, add Options B/C as theme alternatives

### Typography
- Headings: Inter or Geist Sans
- Body: Inter or System UI
- Code: JetBrains Mono or Fira Code
- Monospace: Droid Sans Mono for Powerline (current custom font)

### Layout Patterns
- Max content width: 1280px
- Grid system: 12-column
- Spacing scale: 4px base (Tailwind default)
- Responsive breakpoints: sm(640) md(768) lg(1024) xl(1280) 2xl(1536)

---

## Additional Features to Consider

### Interactive Elements
- [ ] Animated page transitions
- [ ] Scroll-triggered animations (Framer Motion)
- [ ] Interactive code playgrounds
- [ ] 3D graphics (Three.js/React Three Fiber)
- [ ] Terminal-style command interface

### Integrations
- [ ] GitHub activity widget
- [ ] Medium blog RSS feed
- [ ] Twitter timeline embed
- [ ] Email newsletter signup
- [ ] Analytics (Vercel Analytics or Plausible)

### PWA Features
- [ ] Offline support
- [ ] Install prompt
- [ ] Web app manifest
- [ ] Service worker caching

---

## Success Metrics

### Technical
- 100% TypeScript coverage
- 90%+ test coverage
- Zero accessibility violations
- < 2s page load time

### Business
- Increase GitHub profile views
- Drive traffic to project demos
- Showcase professional work
- Establish technical blog presence

---

## Next Steps

1. **Review and approve this plan**
2. **Choose framework** (Next.js recommended)
3. **Choose styling approach** (Tailwind + shadcn/ui recommended)
4. **Set up project repository**
5. **Begin Phase 1 implementation**

---

## Questions Answered

1. **Instagram handle** ✅ sageguy_
2. **Specific visual work** ✅ Link to clips on X/Twitter and Instagram highlight folders
3. **Priority order** for project embeddings - TBD
4. **Blog content** - migrate old posts or start fresh? - TBD
5. **Custom domain** - keep ryansage.dev? - TBD (likely yes)
6. **Analytics preference** - Vercel, Google, Plausible, or none? - TBD

---

## Session Prompts for Parallel Work

(See separate section below for detailed prompts)

