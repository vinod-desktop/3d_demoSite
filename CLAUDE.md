# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start Vite dev server at http://localhost:5173
npm run build     # tsc -b && vite build (TypeScript check + production bundle)
npm run preview   # Preview production build locally
npx tsc --noEmit  # Type-check only, no output (use to verify before shipping)
```

There are no tests and no linter configured. TypeScript strictness is the only static gate.

## What This Is

A premium interactive brand experience demo for a fictional footwear brand called **JOURNEY**. It is an AI capability demo — not a real product. All assets are AI-generated; copyright is not a concern.

## Stack

- **React 18 + Vite + TypeScript** — standard scaffold
- **Tailwind CSS** — utility styling; design tokens live in `tailwind.config.js` (colors: `brand.gold`, `brand.blue`, `brand.dark`, etc.; fonts: `font-display` = Bebas Neue, `font-body` = Inter loaded via Google Fonts CDN in `index.html`)
- **GSAP + ScrollTrigger** — all animation. Registered once in `App.tsx`. Use `gsap.context(() => {...}, ref)` for scoped cleanup via `ctx.revert()`
- **Lenis** — smooth scroll, wired in `App.tsx` via `lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker.add(ticker)`
- **React Three Fiber + @react-three/drei + @react-three/postprocessing + Three.js** — installed but **not used in any active section**. `HeroCanvas.tsx`, `HeroScene.tsx`, `CrystalModel.tsx`, `Particles.tsx` exist in `src/components/Hero/` as dormant files for potential future use

## Architecture

`App.tsx` is the single layout shell — it owns the Lenis + ScrollTrigger setup and renders sections in order. Sections are flat sibling components, not nested routes.

**Current page order:**
```
Navbar (fixed, z-50, transparent — scroll-revealed via ScrollTrigger)
Hero
SectionAnatomy
SectionFeatures
SectionCollection
Footer
```

### Hero (`src/components/Hero/index.tsx`)

The most complex component. Three independent animation systems run simultaneously:

1. **Mouse tracker** (`useEffect`) — normalises cursor to `[-1, 1]` and stores in a `useRef`
2. **GSAP ticker** (`useEffect`) — runs every frame via `gsap.ticker.add()`. Lerps toward mouse position (factor `0.055`) and writes `translateY(float) perspective() rotateX() rotateY()` directly to `tiltRef.current.style.transform`. Float is a `Math.sin(Date.now() / 2800)` sine wave
3. **ScrollTrigger animations** (`useLayoutEffect`) — text group and navbar reveal on scroll (0–30% of hero wrapper), shoe shrinks + translates to corner (28–68%). Cleanup: `st.forEach(t => t.kill())`

The hero outer wrapper is `260dvh` tall; the inner `<section>` is `sticky top-0 h-dvh` — this is what creates the scroll runway. The shoe video (`/hero-product.mp4`) uses `mix-blend-mode: screen` to eliminate its dark background.

DOM layers inside hero: `shoeRef` (scroll: scale + translate) → `tiltRef` (ticker: float + 3D rotation) → `<video>`.

### SectionCollection (`src/components/SectionCollection.tsx`)

Same mouse-tilt system as Hero, but drives **all four shoe images at once** by querying `.shoe-tilt-el` elements in the ticker. Each tilt element has a `data-phase` attribute (`"0"`–`"3"`) to offset their float sine waves so shoes don't bob in sync.

DOM layers per shoe: `.shoe-${id}-img` div (GSAP parallax `y: -70`) → `.shoe-tilt-el` div (ticker: float + tilt) → `<img>`.

### Animation conventions across all sections

- **Scroll-driven hero transitions**: `scrub: 1.2–1.5` on `gsap.to()` via ScrollTrigger
- **Content section reveals**: `toggleActions: 'play none none none'` — animate once on enter, no scrub
- **Clip-reveal text**: parent `overflow-hidden`, child animates `yPercent: 110 → 0`
- **Line draw-on**: `scaleX: 0 → 1` with `transformOrigin: 'left center'` (or `'right center'` for lines extending leftward)
- **GSAP context scope**: always pass the section's `ref` as second arg — `gsap.context(() => {...}, sectionRef)` — so `ctx.revert()` cleans up correctly on unmount

### Design tokens (use these, don't hardcode)

| Token | Value | Usage |
|---|---|---|
| `#06060A` | Near-black | Page background |
| `#C9A96E` | Gold | Primary accent, CTAs, section labels |
| `#4A8FC9` | Blue | Secondary accent |
| `#F2EDE4` | Warm white | Body text, headings |
| `#6A6460` | Muted | Secondary text |
| `clamp(52px, 9vw, 118px)` | Display size | Section headings |

Section headings follow a two-line pattern: first line in `#F2EDE4`, second in `#1E1E2A` (near-invisible dark), e.g. "ENGINEERED / FOR MOTION".

### Public assets

```
/hero-product.mp4             — AI-generated shoe orbit video (hero)
/shoe-form-removebg-preview.png   — Grey/silver shoe, transparent BG
/shoe-drift-removebg-preview.png  — Pink/lavender shoe, transparent BG
/shoe-strike-removebg-preview.png — Black/red running shoe, transparent BG
/shoe-apex-removebg-preview.png   — Black/red sport shoe, transparent BG
```

Original (non-removebg) versions of the four shoe PNGs also exist in `/public` but are unused.

`data/` contains reference images used during design — not served to the browser.
