# 墨 — Batmagnai Munkhnasan · Developer Portfolio (Next.js)

Converted from a single-file HTML portfolio to **Next.js 16** (App Router, TypeScript, React 19).

## Running it

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Build for production:

```bash
npm run build
npm start
```

## Project structure

```
.
├── app/
│   ├── globals.css        # All styles from the original <style> block
│   ├── layout.tsx         # Root layout + next/font loading
│   └── page.tsx           # Composes all sections
├── components/
│   ├── Splash.tsx         # Ink-drop splash loader
│   ├── SvgDefs.tsx        # Reusable SVG filters (rough, inkbleed, etc.)
│   ├── Nav.tsx            # Top navigation w/ smooth scroll
│   ├── Hero.tsx           # Hero section
│   ├── Works.tsx          # Works list + fixed-position hover preview
│   ├── About.tsx          # Philosophy section
│   ├── Arsenal.tsx        # Skills grid
│   ├── Journal.tsx        # Writings section
│   ├── Contact.tsx        # Contact section
│   ├── Footer.tsx         # Footer
│   ├── InkCursor.tsx      # Custom lerped cursor
│   ├── TweaksPanel.tsx    # Live seal/paper/ink/cursor controls
│   ├── ScrollReveal.tsx   # IntersectionObserver for .reveal elements
│   └── Parallax.tsx       # rAF-driven [data-parallax] scroll effects
├── lib/
│   └── data.ts            # Works, skills, journal entries, preview SVGs
├── next.config.js
├── package.json
└── tsconfig.json
```

## What changed from the original

- **Fonts** — loaded via `next/font/google` (`Cormorant_Garamond`, `Noto_Serif_JP`, `JetBrains_Mono`) instead of `<link>` tags. This self-hosts them for better performance and removes a network round-trip.
- **Email** — The original Cloudflare email-obfuscation script was stripped. `Contact.tsx` now uses a plain `mailto:` link. Update the address in `components/Contact.tsx` to your own.
- **Tweaks panel activation** — The original `__activate_edit_mode` / `__deactivate_edit_mode` `postMessage` protocol was specific to the original host. In this port, press **Shift + T** to toggle the panel. State lives in React, and CSS variables are written to `document.documentElement` exactly as before.
- **Sumi-e art** — The pine and mountains remain as dashed `art-placeholder` boxes. Drop your own SVGs or images into `components/Hero.tsx` (replacing the `.pine` / `.mountains` divs) when you're ready.

## Data

All list data — works, skills, journal entries, and the six hover-preview SVGs — lives in `lib/data.ts`. Edit there to update content.

## Scripts

- `npm run dev` — start the dev server with fast refresh
- `npm run build` — production build
- `npm start` — serve the production build
- `npm run lint` — Next.js lint
