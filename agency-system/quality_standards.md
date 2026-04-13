# Quality Standards: What "Luxury" Means Here

> Luxury is not decoration. It is the removal of everything that should not be there.

---

## 1. Motion Standards

### The 60fps Law
Every animated element must maintain 60 frames per second on a 2021-era mid-range device (e.g., iPhone 13, mid-range Android). This is not a target; it is a floor.

- Use `transform` and `opacity` exclusively for animation. Never animate `width`, `height`, `top`, `left`, `margin`, or `padding`.
- Three.js scenes must call `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))` — never render at 3x on retina displays.
- All scroll-driven animations use Framer Motion `useScroll` + `useTransform`. No `scroll` event listeners.

### Easing Philosophy
The site should feel like it breathes, not like it computes.

| Use Case | Easing |
|---|---|
| Elements entering the viewport | `cubic-bezier(0.16, 1, 0.3, 1)` — expo out, fast in, slow settle |
| Page transitions | `cubic-bezier(0.76, 0, 0.24, 1)` — smooth, cinematic |
| Hover states | `cubic-bezier(0.34, 1.56, 0.64, 1)` — slight spring/overshoot |
| Exits / unmounts | `cubic-bezier(0.55, 0, 1, 0.45)` — fast out |
| 3D rotations | Lerp at factor 0.05–0.08 per frame for inertia |

### Duration Guidelines
- Micro-interactions (hover, focus): 150–200ms
- Component transitions (reveal, slide): 600–900ms
- Page-level transitions: 1000–1400ms
- 3D camera moves: 1500–2500ms, lerped

---

## 2. Typography Standards

### Brutalist Scale
Typography must be architectural. It must own space.

- **Display / Hero:** `clamp(4rem, 14vw, 12rem)` — the headline must be impossible to ignore.
- **Section headers:** `clamp(2rem, 6vw, 5rem)`
- **Body:** `clamp(1rem, 1.5vw, 1.125rem)`, line-height: 1.65
- **Mono / Labels:** `0.75rem`, tracking: `0.35em`, uppercase always

### Rules
- Headings are **always** set in a condensed or ultra-wide weight to create tension.
- Body copy uses a humanist or transitional serif for warmth. Never a geometric sans for body.
- Numbers in statistics or data are displayed in tabular-nums, set large, and treated as graphic objects.
- No text-decoration underlines in navigation. Use reveal lines with `scaleX` transforms instead.

---

## 3. Spacing: Cinematic Proportions

The spacing system is based on the **Golden Ratio (1.618)** and the concept of "breathing room."

**Base unit:** `1rem = 16px`

| Token | Value | Use |
|---|---|---|
| `space-xs` | `0.5rem` | Icon gap, tight inline |
| `space-sm` | `1rem` | Component internal padding |
| `space-md` | `2rem` | Between related elements |
| `space-lg` | `4rem` | Section internal padding |
| `space-xl` | `8rem` | Between major sections |
| `space-2xl` | `16rem` | Hero breathing room, cinematic voids |

Cinematic spacing means: **when in doubt, double it**. Empty space is not waste — it is where the brand lives.

---

## 4. Color System

### Palette: The Agency Standard

| Name | Hex | Usage |
|---|---|---|
| **Deep Onyx** | `#0D0D0D` | Primary background, dominant surface |
| **Ghost White** | `#F5F5F7` | Primary text on dark, reverse surfaces |
| **Brushed Gold** | `#C9A96E` | Accent, CTAs, decorative rules, highlights |
| **Onyx Muted** | `#1A1A1A` | Elevated surface (cards, drawers) |
| **Ghost Dim** | `#9B9B9B` | Secondary text, captions, metadata |

### Rules
- Backgrounds are always Onyx variants. Ghost White is for typography, not surfaces.
- Gold is a signature, not wallpaper. Maximum 10% of any given screen's area.
- No pure `#000000` black or `#FFFFFF` white — ever. They feel digital, not material.
- Opacity for ghost tones: `text-ghost/60` for secondary, `text-ghost/30` for tertiary.

---

## 5. 3D & Immersive Standards

- Every 3D scene must have a defined **purpose**: it either communicates brand value or enhances spatial understanding of a product. Never 3D for 3D's sake.
- Geometry must feel **material** — use `MeshStandardMaterial` or `MeshPhysicalMaterial` with PBR properties. Flat colors in 3D are a failure.
- Lighting setup minimum: one ambient (`0.3` intensity), one directional key light, one rim/fill light in the brand color.
- All `BufferGeometry` and `Material` objects must be disposed in the `useEffect` cleanup.
- GLTF models: always compress with `draco`. Max file size 2MB per model.
- LOD (Level of Detail): implement for any scene with more than 10,000 polygons visible at once.

---

## 6. Performance Budget

| Metric | Target |
|---|---|
| Lighthouse Performance | ≥ 90 |
| LCP (Largest Contentful Paint) | < 2.5s |
| FID / INP | < 100ms |
| CLS (Cumulative Layout Shift) | < 0.05 |
| Total JS Bundle (gzipped) | < 200KB initial |
| 3D Scene Assets | < 5MB total |
| WebGL Frame Time | < 16ms (60fps) |

---

## 7. Code Quality

- TypeScript strict mode. Zero `any`.
- Component files: one component per file, named identically to the file.
- All `useEffect` hooks have explicit dependency arrays.
- No magic numbers — all values are named constants or design tokens.
- `console.log` is forbidden in production builds (`no-console` ESLint rule enforced).
- Every component over 100 lines is a candidate for decomposition.
