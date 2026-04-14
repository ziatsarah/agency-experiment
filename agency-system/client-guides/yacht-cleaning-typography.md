# Client Typography Guide — Yacht Cleaning Brand
**Source:** Client-provided brand specification  
**Status:** Implemented — encoded into agency design system  
**Implementation files:**
- `app/globals.css` — CSS utility classes (`.type-h1` through `.type-caption`)
- `components/ui/Typography.tsx` — React component layer
- `app/layout.tsx` — Font loading (Archivo + Inter via next/font)

---

## Typefaces

| Role | Typeface | Variant |
|---|---|---|
| Display / Headings | **Archivo Expanded** | Variable font, wdth: 125 (Expanded), wght: 600/700/900 |
| Body / Data | **Inter** | Static, wght: 300 (Light) + 400 (Regular) |

---

## H1 — Main Headline

**Class:** `.type-h1` **Component:** `<H1>`  
**Use cases:** Hero sections, main page titles, primary statements (e.g., "FLY IN LUXURY," "THE SOVEREIGN RESTORAL")

| Attribute | Spec |
|---|---|
| Font | Archivo Expanded |
| Weight | Black (900) |
| Case | ALL CAPS |
| Letter Spacing | -0.02em |
| Line Height | 1.1 |
| Stretch | expanded (125%) |

---

## H2 — Secondary Headline

**Class:** `.type-h2` **Component:** `<H2>`  
**Use cases:** Section headers, service tier titles (e.g., "Premium Exterior Detailing," "Operations & Gear")

| Attribute | Spec |
|---|---|
| Font | Archivo Expanded |
| Weight | Bold (700) |
| Case | Title Case |
| Letter Spacing | -0.01em |
| Line Height | 1.2 |
| Stretch | expanded (125%) |

---

## H3 — Accent Headline (Small Caps)

**Class:** `.type-h3` **Component:** `<H3>`  
**Use cases:** Technical labels, UI elements, small subheadings, table headers (e.g., "PRICE PER LINEAR FOOT," "BOOK NOW," "SERVICE OVERVIEW")

| Attribute | Spec |
|---|---|
| Font | Archivo Expanded |
| Weight | SemiBold (600) |
| Case | small-caps (CSS: `font-variant-caps: all-small-caps`) |
| Letter Spacing | +0.10em |
| Line Height | 1.3 |
| Stretch | expanded (125%) |

---

## Body Text

**Class:** `.type-body` **Component:** `<Body>`  
**Use cases:** Descriptive paragraphs, service details, standard prose (e.g., "Our Premium Exterior Detailing service includes a multi-stage compounding process…")

| Attribute | Spec |
|---|---|
| Font | Inter |
| Weight | Regular (400) |
| Case | Sentence case |
| Letter Spacing | 0em |
| Line Height | 1.5 |

---

## Caption / Technical Data

**Class:** `.type-caption` **Component:** `<Caption>`  
**Use cases:** Footers, price tables, technical specs, disclaimers (e.g., "Pricing is based on vessel condition and linear foot.", "PH-neutral, biodegradable soaps used.")

| Attribute | Spec |
|---|---|
| Font | Inter |
| Weight | Light (300) |
| Case | Sentence case |
| Letter Spacing | +0.05em |
| Line Height | 1.4 |

---

## Hierarchy Use Cases

### Main Page Title
```tsx
<H1 className="text-display-2xl text-ghost">FLY IN LUXURY</H1>
```

### Service Section
```tsx
<H2 className="text-display-lg text-ghost">Premium Exterior Detailing</H2>
<H3 className="text-display-sm text-gold">Service Overview</H3>
<Body className="text-ghost-dim max-w-prose">
  Our multi-stage compounding process, high-quality ceramic coating…
</Body>
```

### Pricing Table
```tsx
<H2 className="text-display-md text-ghost">Pricing</H2>
<H3 className="text-display-sm text-gold">Vessel Length</H3>  {/* table header */}
<H3 className="text-display-sm text-gold">Price</H3>           {/* table header */}
<Caption className="text-ghost-dim">
  Pricing is based on vessel condition and linear foot.
</Caption>
```

### CTA / Contact
```tsx
<H1 className="text-display-xl text-ghost">Get In Touch</H1>
<button>
  <H3 as="span" className="text-label text-onyx">Get a Quote</H3>
</button>
```

---

## Notes for Developers

- **`font-stretch: expanded`** maps to Archivo's `wdth: 125` axis. Ensure the font is loaded with the `axes: ['wdth']` option in `next/font/google`.
- **`font-variant-caps: all-small-caps`** on `.type-h3` produces true small caps from the font's OpenType tables. If the browser falls back, the `text-transform: uppercase` fallback ensures visual consistency.
- The fluid type scale (`.text-display-*` classes) is **separate** from the semantic type classes (`.type-h1`, etc.) — combine them. Semantic = style rules; scale = size.
- Never apply `.type-body` to headings, or `.type-h1` to body text. The semantic class is the law.
