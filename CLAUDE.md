# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # start dev server (Turbopack) at http://localhost:3000
npm run build    # production build
npm run lint     # eslint
```

No test suite is configured.

## Stack

- **Next.js 16.2.6** (App Router, Turbopack) — see AGENTS.md, APIs may differ from training data
- **React 19**
- **Tailwind CSS v4** — configured via `@theme inline` in `globals.css`, no `tailwind.config.js`
- **Framer Motion v12**
- **Fonts**: Inter (`--font-sans`) + Fraunces serif (`--font-serif`) via `next/font/google`

## Architecture

### Page structure

`app/page.tsx` composes the single scrolling page in order:

1. `StarField` — fixed backdrop, renders behind everything (`-z-10`)
2. `Navbar` — fixed top bar with scroll progress indicator
3. `HeroSection` — Earth from orbit (`earth-hero.jpg`)
4. `MoonOrbitSection` — Moon orbit (`moon-orbit.png`)
5. `SolarSystemSection` — solar system image (`solar-system.png`)
6. `FrameSection` — spacecraft window (`spacecraft-window.png`) + nebula animation
7. `DeepSpaceSection` — deep field nebula (`purple-nebula.png`)
8. `ClosingSection` — "Onward." ending with CSS sun + Earth limb
9. `Footer`

Unused components still in `components/`: `InscriptionSection.tsx`, `AboutSection.tsx`, `FeaturesSection.tsx`.

### Scroll animation pattern

Every section follows the same pattern:

```tsx
const ref = useRef<HTMLElement>(null);
const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
const smooth = useSpring(scrollYProgress, { stiffness: 28–60, damping: 22–26, mass: 0.6–1 });
const imageY = useTransform(smooth, [0, 1], ["0%", "-X%"]);
```

`useSpring` smooths the raw scroll progress before feeding it to `useTransform`. All image parallax uses `scale: 1.1–1.18` on the motion wrapper to prevent edge gaps — the scale buffer must exceed the max `y` travel (e.g. `y: 0%→-6%` needs `scale ≥ 1.12`).

### Image sections

Full-bleed images use `<Image fill objectFit="cover">` inside a `motion.div` with `absolute inset-0`. Every section has:
- **Top gradient** — fades from `#050510` to blend with the section above
- **Bottom gradient** — fades to `#050510` to blend with the section below
- **`hero-vignette`** — radial darkening defined in `globals.css`

### CSS conventions (`globals.css`)

Key utility classes:
- `.mono` — monospace font with `letter-spacing: 0.08em`
- `.text-gradient` — shimmer gradient on "Infinite" in HeroSection
- `.hero-vignette` — radial edge darkening applied to most sections
- `.sun-core`, `.sun-flare-ray` — CSS-only sun for ClosingSection
- `.earth-sphere` and sub-layers — CSS-only Earth for InscriptionSection (unused)
- `::selection` — overridden to `rgba(255,255,255,0.14)` to prevent browser blue highlight

Page background: `#050510`. All section fades target this exact colour.

### Design language

- No cards, no grids, no busy UI — sections are full-bleed image or CSS scene + centered text
- Typography: large italic serif (`font-serif italic font-light`) for headings; `mono` for telemetry labels
- `text-white/NN` opacity scale for hierarchy; HUD telemetry typically `text-white/28–40`
- `EASE = [0.16, 1, 0.3, 1]` used consistently for entrance animations

### Stale items to be aware of

- **Navbar** (`components/Navbar.tsx`) still lists `#inscription` and `#frame`/`#begin` only — it has not been updated to reflect the current 6-section structure.
- `gold-nebula.png` and `purple-nebula.png` were copied from the project root into `public/images/`; the originals at the project root are redundant.

### Image assets (`public/images/`)

| File | Used in |
|---|---|
| `earth-hero.jpg` | HeroSection |
| `moon-orbit.png` | MoonOrbitSection |
| `solar-system.png` | SolarSystemSection |
| `spacecraft-window.png` | FrameSection |
| `purple-nebula.png` | DeepSpaceSection |
| `gold-nebula.png` | Available, not yet used |
