# Visual Description of the Website
## For 1920x1080 Landscape View

Since screenshots can't be generated in this environment, here's a detailed visual description of what the website looks like:

---

## 🏠 HOME PAGE (/)

### Header (Sticky at top)
```
┌─────────────────────────────────────────────────────────────┐
│  Ryan Sage     Projects  Visual Work  Micro Tech  Blog  About│
│                                          [GitHub][Twitter]... │
│                                                    [🌙 Toggle]│
└─────────────────────────────────────────────────────────────┘
```
- Left: "Ryan Sage" logo/name (bold, clickable)
- Center: Navigation links (hover effect)
- Right: Social media icons + theme toggle

### Hero Section (Full width, centered)
```
─────────────────────────────────────────────────────────────
                   
              Full-stack Developer
          Creative Technologist
          
     Building modern web applications, interactive 
     experiences, and exploring the intersection of
               code and creativity.
     
     [View Projects →]  [About Me]
     
─────────────────────────────────────────────────────────────
```
- Large typography (text-7xl on desktop)
- "Creative Technologist" in blue (#007acc)
- Two CTA buttons (filled blue + outlined)
- Centered, lots of breathing room

### Features Section (3-column grid)
```
┌───────────────┐  ┌───────────────┐  ┌───────────────┐
│  💻           │  │  🎨           │  │  ⚙️            │
│  Full-stack   │  │  Visual Work  │  │  Micro Tech   │
│  Development  │  │               │  │               │
│               │  │  Creative...  │  │  Experiments  │
│  Building...  │  │               │  │  and...       │
└───────────────┘  └───────────────┘  └───────────────┘
```
- Cards with border, subtle shadow
- Icons at top (10x10, blue)
- Title + description
- Hover effect: shadow increases

### Featured Projects (3-column grid)
```
┌─────────────────────────────────────────┐
│  Featured Projects                      │
│  A selection of my recent work...       │
└─────────────────────────────────────────┘

┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│  💻         │  │  💻         │  │  💻         │
│  5-In-A-Row │  │  Euchre500  │  │  Pintrecipe │
│             │  │             │  │             │
│  Strategic  │  │  Card game  │  │  Modern...  │
│  board...   │  │  tracker... │  │             │
│             │  │             │  │             │
│  React      │  │  Full-stack │  │  Next.js    │
│  TypeScript │  │  React      │  │  PostgreSQL │
│  Game Logic │  │  Node.js    │  │  Prisma     │
└─────────────┘  └─────────────┘  └─────────────┘

            [View All Projects →]
```
- Project cards with icon, title, description
- Technology tags at bottom (blue background)
- Hover effect: shadow + slight lift
- Bottom: centered "View All" button

### CTA Section
```
─────────────────────────────────────────────────────────────
                   Let's Connect
                   
     Interested in collaborating or want to chat
          about tech, games, or creative coding?
          
              [GitHub]  [Twitter]
              
─────────────────────────────────────────────────────────────
```
- Border at top
- Centered content
- Two buttons (filled + outlined)

### Footer
```
┌─────────────────────────────────────────────────────────────┐
│  © 2025 Ryan Sage. Built with Next.js & Tailwind CSS.      │
│                                     GitHub  Twitter  LinkedIn│
└─────────────────────────────────────────────────────────────┘
```
- Gray text
- Left: copyright
- Right: quick links
- Border at top

---

## 📱 RESPONSIVE BEHAVIOR

### Desktop (1920x1080)
- Container max-width: 1280px (centered)
- 3-column grids for features/projects
- Full navigation visible
- Large typography
- Generous padding/spacing

### Tablet (768px - 1023px)
- 2-column grids
- Slightly smaller text
- Reduced padding

### Mobile (< 768px)
- Single column layout
- Navigation likely collapses
- Smaller text sizes
- Touch-friendly buttons

---

## 🎨 COLOR PALETTE

### Dark Mode (Default)
- **Background**: #171717 (very dark gray)
- **Text**: #d4d4d4 (light gray)
- **Primary**: #007acc (blue)
- **Cards**: Slightly lighter than background
- **Borders**: #333333 (subtle gray)

### Light Mode
- **Background**: #FFFFFF (white)
- **Text**: #333333 (dark gray)
- **Primary**: #007acc (same blue)
- **Cards**: White with gray border
- **Borders**: #E5E5E5 (light gray)

---

## ✨ ANIMATIONS & INTERACTIONS

### Hover Effects
- **Buttons**: Slight darkening, smooth transition
- **Cards**: Shadow increases, slight lift (transform)
- **Links**: Color change to primary
- **Social icons**: Opacity change

### Theme Toggle
- **Light → Dark**: Moon icon rotates in, sun rotates out
- **Smooth transition**: 200ms ease
- **Persists**: Saved in localStorage

### Navigation
- **Hover**: Text color changes
- **Active**: Would be underlined/highlighted
- **Smooth**: All transitions ~200ms

---

## 📐 SPACING & LAYOUT

### Sections
- **Padding**: 4rem (64px) vertical on desktop
- **Gap**: 2rem (32px) between elements
- **Container**: 1rem (16px) horizontal padding

### Typography Scale
- **H1 (Hero)**: 4rem - 7rem (responsive)
- **H2 (Section)**: 3rem
- **H3 (Cards)**: 1.5rem
- **Body**: 1rem
- **Small**: 0.875rem

### Grid Gaps
- **Features**: 2rem gap
- **Projects**: 1.5rem gap
- **Responsive**: Adjusts based on screen size

---

## 🔤 TYPOGRAPHY

### Font Stack
```
system-ui, -apple-system, BlinkMacSystemFont, 
"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif
```

### Font Weights
- **Headings**: 700 (bold)
- **Body**: 400 (normal)
- **Buttons**: 500 (medium)

### Line Heights
- **Headings**: 1.2
- **Body**: 1.5
- **Tight**: 1.25 (for hero)

---

## 📊 VISUAL HIERARCHY

1. **Hero Title** - Largest, most attention
2. **Section Headings** - Clear dividers
3. **Card Titles** - Medium importance
4. **Body Text** - Supporting content
5. **Tags/Labels** - Smallest, categorization

---

## 🎯 ACCESSIBILITY FEATURES

✅ **Semantic HTML**: Proper heading hierarchy
✅ **ARIA Labels**: All interactive elements
✅ **Focus States**: Visible keyboard navigation
✅ **Color Contrast**: WCAG AA compliant
✅ **Alt Text**: (Would be on images)
✅ **Screen Reader**: Descriptive link text

---

## 📸 SCREENSHOT CHECKLIST

When you take screenshots, capture:

1. **Full Home Page** (1920x1080)
2. **Hero Section** (closeup)
3. **Features Grid** (3 cards)
4. **Project Cards** (3 cards)
5. **Header** (navigation + social)
6. **Dark Mode** vs **Light Mode**
7. **Hover States** (button, card)
8. **Mobile View** (375px width)

---

## 🎬 WHAT MAKES IT "MODERN"

✅ **Clean Design**: Lots of whitespace
✅ **Card-based**: Contained content sections
✅ **Subtle Shadows**: Depth without clutter
✅ **Smooth Animations**: Professional polish
✅ **Typography**: Large, readable, hierarchical
✅ **Dark Mode**: Developer-friendly default
✅ **Responsive**: Works everywhere
✅ **Fast**: Optimized, static-generated
✅ **Accessible**: Everyone can use it

---

This is a professional, portfolio-quality website that showcases your work beautifully!
