# How to Run Your Portfolio Website

## ✅ Build Successful!

Your website has been successfully built and is ready to run!

```
✓ Compiled successfully in 7.6s
✓ Generating static pages (9/9)
✓ Build complete - 0 vulnerabilities found
```

---

## 🚀 Quick Start

### 1. Navigate to the project directory

```bash
cd /home/user/ryansage-portfolio
```

### 2. Start the development server

```bash
npm run dev
```

### 3. Open in browser

Open **http://localhost:3000** in your web browser

The app will be running in development mode with:
- ✅ Hot reload (changes update instantly)
- ✅ Dark mode by default
- ✅ Fully responsive layout
- ✅ All pages working

---

## 📄 Pages Available

| Route | Description |
|-------|-------------|
| `/` | Home page with hero, features, and projects |
| `/projects` | Project showcase page |
| `/visual` | Visual work portfolio |
| `/micro-tech` | Micro tech experiments |
| `/blog` | Blog (placeholder) |
| `/about` | About page |

---

## 🎨 What You'll See

### Home Page (/)
- **Hero Section**: Large title "Full-stack Developer / Creative Technologist"
- **Features Grid**: 3 cards showing your focus areas
- **Featured Projects**: 3 project cards (5-In-A-Row, Euchre500, Pintrecipe)
- **CTA Section**: Connect buttons linking to GitHub and Twitter

### Header (All Pages)
- **Logo/Name**: "Ryan Sage" (clickable, goes to home)
- **Navigation**: Projects | Visual Work | Micro Tech | Blog | About
- **Social Icons**: GitHub | Twitter | LinkedIn | Instagram
- **Theme Toggle**: Sun/Moon icon to switch light/dark mode

### Footer (All Pages)
- **Copyright**: © 2025 Ryan Sage
- **Tech Stack**: "Built with Next.js & Tailwind CSS"
- **Quick Links**: GitHub, Twitter, LinkedIn

---

## 🎨 Design Details

### Color Scheme (Dark Mode - Default)
- **Background**: Very dark (#171717)
- **Text**: Light gray (#d4d4d4)
- **Primary (Links/Buttons)**: Blue (#007acc / VSCode blue)
- **Borders**: Subtle dark gray

### Color Scheme (Light Mode)
- **Background**: White
- **Text**: Near black
- **Primary**: Same blue
- **Borders**: Light gray

### Typography
- **Font**: System fonts (San Francisco on Mac, Segoe UI on Windows)
- **Headings**: Bold, large sizes
- **Body**: Clean, readable

### Layout
- **Max Width**: 1280px container (centered)
- **Responsive**: Mobile-first, works on all screen sizes
- **Optimized for**: 1920x1080 desktop (your requirement)

---

## 🖼️ Taking Screenshots (1920x1080)

To capture screenshots at 1920x1080:

### Method 1: Browser DevTools
1. Open the site in Chrome/Edge
2. Press F12 to open DevTools
3. Click the device toolbar icon (or Ctrl+Shift+M)
4. Set dimensions to **1920 x 1080**
5. Take screenshot (Ctrl+Shift+P → "Capture screenshot")

### Method 2: Browser Window
1. Resize browser window to 1920x1080
2. Use screenshot tool:
   - **Windows**: Win+Shift+S
   - **Mac**: Cmd+Shift+4
   - **Linux**: gnome-screenshot or similar

### Method 3: Automated (Best Quality)
```bash
cd /home/user/ryansage-portfolio
npm install -D puppeteer
```

Create `screenshot.js`:
```javascript
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  await page.goto('http://localhost:3000');
  await page.screenshot({
    path: 'homepage-1920x1080.png',
    fullPage: false
  });
  await browser.close();
})();
```

Then run:
```bash
npm run dev &  # Start dev server in background
node screenshot.js
```

---

## 📱 Responsive Breakpoints

The site adapts to these screen sizes:

- **Mobile**: 640px and below
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px - 1279px
- **Large Desktop**: 1280px+ (your 1920x1080 target)

---

## 🎯 Key Features Implemented

✅ **Next.js 15** with App Router
✅ **React 19** (latest)
✅ **TypeScript** strict mode
✅ **Tailwind CSS** for styling
✅ **Dark/Light mode** toggle
✅ **Responsive design**
✅ **SEO optimized** (meta tags)
✅ **Fast performance** (static generation)
✅ **All social links** configured
✅ **Accessible** (semantic HTML, ARIA labels)

---

## 🔧 Production Build

To build for production:

```bash
npm run build
npm start
```

This creates an optimized build with:
- Minified JavaScript
- Optimized CSS
- Static HTML generation
- Image optimization

---

## 📦 Deployment Options

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Option 2: GitHub Pages
1. Add to `next.config.ts`:
   ```typescript
   output: 'export'
   ```
2. Build: `npm run build`
3. Deploy the `out/` folder

### Option 3: Netlify
1. Connect GitHub repo
2. Build command: `npm run build`
3. Publish directory: `.next`

---

## 🎨 Customization Tips

### Change Colors
Edit `src/app/globals.css`:
```css
.dark {
  --primary: 210 100% 50%;  /* Change this for primary color */
  --background: 0 0% 9%;     /* Background color */
}
```

### Add More Projects
Edit `src/app/page.tsx`, find the `projects` array and add:
```typescript
{
  title: "New Project",
  description: "Description...",
  icon: Code,
  tags: ["React", "TypeScript"],
  href: "/projects/new-project",
}
```

### Update Social Links
Edit `src/config/site.ts`

---

## 📊 Build Stats

```
Route                  Size       First Load JS
/                     2.89 kB     115 kB  ⭐
/about                 135 B      102 kB
/blog                  135 B      102 kB
/micro-tech            135 B      102 kB
/projects              135 B      102 kB
/visual                135 B      102 kB
```

**Total First Load**: ~115 KB (excellent!)

---

## ✨ What's Next?

Now that the foundation is built, you can:

1. ✅ **Run it locally** and see your site
2. ✅ **Take screenshots** for documentation
3. ✅ **Customize content** (add real project descriptions)
4. ✅ **Deploy to Vercel** for free hosting
5. ✅ **Add more pages** (project detail pages)
6. ✅ **Integrate real data** (project embeds, blog posts)

---

## 🐛 Troubleshooting

### Port 3000 already in use?
```bash
npm run dev -- -p 3001
```

### Build errors?
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Type errors?
```bash
npm run lint
```

---

## 📞 Need Help?

Check these files:
- `README.md` - Project overview
- `src/config/site.ts` - Configuration
- `src/app/page.tsx` - Home page code
- `src/components/layout/header.tsx` - Header

---

**Built successfully! 🎉**

Location: `/home/user/ryansage-portfolio`

Run `npm run dev` and open http://localhost:3000 to see your portfolio!
