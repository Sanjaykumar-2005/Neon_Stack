# Neon Stack

A neon-themed, motion-driven landing page built with Next.js, Tailwind, and Framer Motion. Mouse-tracked 3D tilts, a wireframe globe rendered in pure SVG, scroll-driven choreography, a custom cursor, and a cursor spotlight.

![Neon Stack preview](public/preview.png)

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- [React 19](https://react.dev)
- [TypeScript 5](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Framer Motion 12](https://www.framer.com/motion/)

## Features

- **Custom neon cursor** with spring lag, hover scaling, click feedback ([cursor.tsx](src/components/cursor.tsx))
- **Top scroll progress bar** with spring smoothing ([scroll-progress.tsx](src/components/scroll-progress.tsx))
- **Mouse-parallax hero** — title tilts in 3D, neon orbs drift with cursor ([hero.tsx](src/components/hero.tsx))
- **Scroll-triggered counters** ([stats.tsx](src/components/stats.tsx))
- **3D tilt feature cards** with layered `translateZ` depth ([features.tsx](src/components/features.tsx))
- **Infinite marquee** with edge fades ([marquee.tsx](src/components/marquee.tsx))
- **Wireframe globe** in pure SVG, longitude lines animated via `useTime` ([globe.tsx](src/components/globe.tsx))
- **Cursor spotlight reveal** with `useMotionTemplate` ([spotlight.tsx](src/components/spotlight.tsx))
- **Scroll-driven 3D rotating panel stack** ([showcase.tsx](src/components/showcase.tsx))
- **Magnetic buttons** that pull toward the cursor ([magnetic.tsx](src/components/magnetic.tsx))
- **Pulsing CTA button** with conic-gradient halo ([cta.tsx](src/components/cta.tsx))

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | Purpose                          |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the dev server (Turbopack) |
| `npm run build` | Production build                 |
| `npm run start` | Serve the production build       |
| `npm run lint`  | Run ESLint                       |

## Project layout

```
src/
├── app/
│   ├── globals.css     ← neon palette, custom utilities (neon-text, neon-border, scene, grid-bg)
│   ├── layout.tsx      ← mounts Cursor + ScrollProgress globally
│   └── page.tsx        ← assembles all sections
└── components/
    ├── nav.tsx
    ├── hero.tsx
    ├── stats.tsx
    ├── features.tsx
    ├── marquee.tsx
    ├── globe.tsx
    ├── spotlight.tsx
    ├── showcase.tsx
    ├── cta.tsx
    ├── footer.tsx
    ├── cursor.tsx
    ├── scroll-progress.tsx
    └── magnetic.tsx
```

## Adding the preview image

Save a screenshot of the running site to `public/preview.png` so the banner above renders.
