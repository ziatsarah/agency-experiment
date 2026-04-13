# Agency Workflow: From Brief to Immersive Experience

> Every project moves through five gates. Nothing skips a gate. Shortcuts are how agencies produce mediocre work.

---

## Gate 0: Intake & Archaeology (Day 1)

**Owner:** Brand Strategist  
**Duration:** 1 session

### Deliverables
1. **Client Brief Summary** — structured document extracting: business goals, target audience, key differentiators, success metrics, timeline, budget tier.
2. **Competitor Landscape** — 5 competitor sites analyzed: what they do well, what they get wrong, what they own in the market.
3. **Reference Audit** — client's provided references categorized by: what they love about each, what we should steal (technique), what we should avoid (aesthetic).
4. **Anti-Reference Board** — 3 sites / aesthetics the client must never resemble. Non-negotiable.

### Process
```
Read brief → Research industry → Analyze competitors → Synthesize findings
→ Produce Creative Territory Doc → Internal review → Client approval → Gate 1
```

### Gate 0 Checklist
- [ ] Client brief read in full
- [ ] 5+ competitor sites analyzed
- [ ] Creative Territory Doc written
- [ ] Tone-of-voice axis defined
- [ ] 3 content pillars named
- [ ] Anti-references documented
- [ ] Stakeholder sign-off received

---

## Gate 1: Strategy & Architecture (Day 2–3)

**Owner:** Brand Strategist + UI/UX Lead  
**Duration:** 1–2 sessions

### Deliverables
1. **Sitemap** — all pages, their hierarchy, their role in the narrative arc.
2. **Page-by-Page Narrative** — a prose description of each page's emotional job. Not "what's on it" but "how it makes you feel."
3. **Motion Manifesto** — one paragraph describing the kinetic personality of the site. This is law.
4. **Content Matrix** — every section, its copy purpose, its visual purpose, its interaction purpose.

### The Motion Manifesto Template
> "This site moves like ___________. When you scroll, the experience feels like ___________. Transitions are ___________. The dominant emotion is ___________. The brand's physical world analog is ___________."

### Gate 1 Checklist
- [ ] Full sitemap produced
- [ ] Motion Manifesto approved
- [ ] Content Matrix complete for all pages
- [ ] Tech stack confirmed (no new dependencies without justification)
- [ ] Performance budget reviewed against scope

---

## Gate 2: Design System & Prototype (Day 3–5)

**Owner:** UI/UX Lead  
**Duration:** 2–3 sessions

### Deliverables
1. **Design Token Sheet** — all colors, spacing, typography, shadows, radii pulled from `quality_standards.md` and adapted to the client's brand.
2. **Component Library** — all recurring UI patterns: buttons, cards, navigation, form elements, section templates.
3. **Key Screen Mockups** — Hero, one interior section, one CTA section, mobile viewport of all three.
4. **Interaction Spec** — for every animated element: what triggers it, what it does, its duration and easing from the approved list in `quality_standards.md`.

### Gate 2 Checklist
- [ ] Design tokens defined in `tailwind.config.ts`
- [ ] Type scale matches `quality_standards.md` specifications
- [ ] Color usage respects gold-as-accent rule (≤ 10% screen area)
- [ ] All animations spec'd with explicit timing and easing
- [ ] Mobile designs completed at 390px
- [ ] Accessibility contrast ratios verified (WCAG AA)

---

## Gate 3: Build (Day 5–10)

**Owner:** Creative Technologist  
**Duration:** 3–5 sessions

### Build Order (never deviate)
1. `tailwind.config.ts` — Design tokens first
2. `app/globals.css` — Base styles, custom properties, font imports
3. `components/ui/` — Primitive components (Button, Text, Section, Divider)
4. `components/3d/` — All Three.js/R3F scenes in isolation
5. `app/layout.tsx` — Root layout, metadata, global providers
6. Page builds top-to-bottom, section by section
7. Animations wired last, after structure is confirmed correct

### Rules During Build
- Run `npm run dev` and verify in browser before moving to next section.
- Never commit broken code to the feature branch.
- Every 3D component must be tested in isolation before embedding in a page.
- Performance profiling at Gate 3 midpoint (≥ 50% build complete).
- No new npm packages added without checking if a native/existing solution exists first.

### File Structure Convention
```
/app
  /[page-name]
    page.tsx
/components
  /ui          ← Generic, brand-agnostic primitives
  /sections    ← Page sections (composed from ui + 3d)
  /3d          ← All Three.js/R3F components
/lib
  /hooks       ← Custom React hooks
  /utils       ← Pure utility functions
  /constants   ← Design tokens, config values
/public
  /fonts       ← Self-hosted font files
  /models      ← GLTF/GLB files (draco compressed)
  /textures    ← PBR texture maps
```

### Gate 3 Checklist
- [ ] All pages build without TypeScript errors
- [ ] No ESLint errors or warnings
- [ ] All 3D scenes lazy-loaded with `ssr: false`
- [ ] Lighthouse score ≥ 90 Performance
- [ ] 60fps confirmed in Chrome DevTools on throttled CPU
- [ ] All `useEffect` cleanups verified (no memory leaks)
- [ ] Mobile tested at 390px, 768px, 1280px, 1920px

---

## Gate 4: Polish & Delivery (Day 10–12)

**Owner:** All three roles  
**Duration:** 1–2 sessions

### Polish Pass Sequence
1. **Typography review** — every line of copy, kerning issues, orphan words, widows
2. **Motion review** — every animation played in sequence, nothing feels mechanical or abrupt
3. **Color review** — gold usage in budget, no pure blacks/whites, surfaces feel material
4. **3D review** — frame rate profile, lighting consistency, disposal verified
5. **Responsive review** — every breakpoint, every component
6. **Copy edit** — final proof of all text
7. **Performance audit** — final Lighthouse run, bundle analysis

### Delivery Package
- Production build (`npm run build`) passes without errors or warnings
- Environment variables documented in `.env.example`
- README updated with: tech stack, setup instructions, design decisions
- All `agency-system` docs updated to reflect any decisions made during the project

### Gate 4 Checklist
- [ ] Zero TypeScript errors in production build
- [ ] Zero ESLint errors
- [ ] Lighthouse ≥ 90 across all categories
- [ ] All fonts self-hosted (no Google Fonts in production)
- [ ] No `console.log` statements in production code
- [ ] Git history is clean, atomic commits with conventional messages
- [ ] README complete

---

## Emergency Protocols

### "The Brief Changed" Protocol
If the client changes direction after Gate 1: return to Gate 0. No exceptions. Partial pivots produce incoherent work.

### "We're Behind Schedule" Protocol
Never cut the polish pass (Gate 4). Cut scope instead — remove a section, simplify a 3D element. The 80% of scope done perfectly is always better than 100% of scope done poorly.

### "This Technology Isn't Working" Protocol
If a technology choice is failing at Gate 3 (e.g., performance budget can't be met with Three.js): document the failure, propose an alternative (CSS 3D, Lottie, video), get internal approval, then swap. Do not ship a broken experience.
