# AGENTS.md

## Project Overview
React + Vite portfolio site for personal brand "k11lly". Static SPA deployed on Vercel.

## Key Facts
- **Framework**: React 19 + Vite 8 (vanilla, no TypeScript)
- **Dependencies**: `@splinetool/react-spline`, `@splinetool/runtime`, `framer-motion`, `lucide-react`, `react-icons`
- **Single entry**: `src/main.jsx` → `src/App.jsx`
- **Deploy**: `npm run build` outputs to `dist/`, ready for Vercel
- **Theme**: dark/light/system via `useTheme` hook + CSS variables + `data-theme` on `<html>`

## Commands
- `npm run dev` — dev server with HMR
- `npm run build` — production build to `dist/`
- `npm run preview` — preview production build locally

## Architecture
```
src/
├── hooks/
│   └── useTheme.js          # Theme state (system/light/dark), persists to localStorage
├── components/
│   ├── ui/
│   │   ├── SplineScene.jsx  # Lazy-loaded Spline 3D renderer
│   │   ├── Spotlight.jsx    # Framer-motion spotlight that follows mouse
│   │   └── Card.jsx         # Card layout primitives
│   ├── NeonEye.jsx          # Neon outline eye (top center), mouse tracking via refs
│   ├── ProfileCard.jsx      # Main hero: profile photo + bio + socials (left), Spline robot (right)
│   ├── SocialTooltip.jsx    # Social icons with fill-on-hover + tooltip
│   ├── ToggleTheme.jsx      # Theme switcher (system/light/dark) with framer-motion
│   ├── Particles.jsx        # Dot-matrix background from gothic chapel SVG
│   ├── Scene.jsx            # Viewport wrapper
│   └── Taskbar.jsx          # Fixed bottom bar with copyright
├── App.jsx                  # Root layout: fog layers, NeonEye fixed, ToggleTheme fixed
├── App.css                  # CSS variables for both themes, global keyframes
├── index.css                # CSS reset + body (theme-aware via var())
└── main.jsx                 # ReactDOM entry
```

## Spline 3D Integration
- `SplineScene` uses React.lazy + Suspense to defer loading the heavy Spline runtime (~2MB)
- Spline scene URL: `https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode`
- Spotlight effect uses framer-motion `useSpring` + `useTransform` for smooth mouse-follow
- All UI components use CSS variables + inline styles (no Tailwind/shadcn)

## Design System
- **Background**: CSS var `--bg` (dark: `#0a0a0a`, light: `#f2f2f2`)
- **Accent**: CSS var `--accent` — white in dark mode, black in light mode (monochrome)
- **Glows/hover**: opacity variants of accent (`--accent-08` through `--accent-70`)
- **Easing**: `cubic-bezier(0.16, 1, 0.3, 1)` for all transitions
- **Reduced motion**: respected via `window.matchMedia('prefers-reduced-motion: reduce')`

## Theme System
- `useTheme.js` hook manages theme state, localStorage persistence (key: `k11lly-theme`)
- `'system'` mode follows `prefers-color-scheme` media query
- Anti-flash script in `index.html` applies theme before React hydrates
- CSS variables switch via `[data-theme="dark"]` / `[data-theme="light"]` selectors

## Visual Layers (z-index)
- Canvas particles (-2) → Fog layers (-1) → Vignette + gradients (0) → Scene (1) → NeonEye/ToggleTheme (20) → Taskbar (10)
