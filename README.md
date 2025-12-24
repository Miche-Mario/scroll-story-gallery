# Scroll Story Gallery - Vanilla Demo

Vanilla HTML/CSS/JS demo using `@launchwithmario/scroll-story-gallery-kit`.

## Features

- Scroll-driven gallery with 3D transitions
- Parallax effects on images and text
- Dynamic progress bar with shimmer effect
- Counter synchronization with scroll progress
- Premium animations: particles, custom cursor, glitch effects

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run dev server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

## Important Notes

- The package `@launchwithmario/scroll-story-gallery-kit` is included locally in `packages/scroll-story-gallery-kit/dist/`
- No npm dependency needed - only `gsap` is installed from npm
- For Vercel deployment, make sure `packages/scroll-story-gallery-kit/dist/` is committed to Git

## Structure

```
scroll-story-gallery-vanilla/
├── packages/
│   └── scroll-story-gallery-kit/
│       └── dist/              ← Local package (must be in Git)
├── public/
│   └── img_*.jpg              ← Gallery images
├── index.html                 ← Main HTML
├── script.js                  ← GSAP animations
├── styles.css                 ← Styles
└── vite.config.js             ← Vite config with alias
```

## Deployment

### Vercel

1. Check that `packages/scroll-story-gallery-kit/dist/` is in the repository
2. Verify `package.json` doesn't have `@launchwithmario/scroll-story-gallery-kit` in dependencies
3. Push to GitHub and deploy on Vercel

See `GIT_SETUP.md` for detailed Git configuration.

