/**
 * Typography.tsx
 *
 * Typed React components implementing the agency typography system.
 * Source spec: Yacht Cleaning Brand Typography Guide (agency-system/client-guides/).
 *
 * Usage:
 *   <H1>FLY IN LUXURY</H1>
 *   <H2>Premium Exterior Detailing</H2>
 *   <H3>Service Overview</H3>
 *   <Body>Our multi-stage process includes…</Body>
 *   <Caption>Pricing based on vessel condition and linear foot.</Caption>
 *
 * Every component accepts:
 *   - `as`        — override the rendered HTML element (e.g. as="span")
 *   - `className` — append Tailwind classes for sizing, color, etc.
 *   - All standard HTML element attributes
 *
 * Note: We use createElement instead of JSX for the polymorphic render
 *       to avoid TypeScript's strict inference on unknown ElementTypes.
 */

import { createElement, HTMLAttributes, ReactNode } from "react";

// ── Shared prop shape ────────────────────────────────────────────────────────

type TypographyProps = {
  as?: string;
  children: ReactNode;
  className?: string;
} & HTMLAttributes<HTMLElement>;

// ── Utility ──────────────────────────────────────────────────────────────────

function merge(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

// ── H1 ───────────────────────────────────────────────────────────────────────
// Archivo Expanded Black 900 · ALL CAPS · -0.02em · lh 1.1
// Use for: hero sections, main page titles, primary statements.
// Default size: text-display-xl — override with className as needed.

export function H1({
  as = "h1",
  children,
  className,
  ...props
}: TypographyProps) {
  return createElement(
    as,
    { className: merge("type-h1 text-display-xl", className), ...props },
    children
  );
}

// ── H2 ───────────────────────────────────────────────────────────────────────
// Archivo Expanded Bold 700 · Title Case · -0.01em · lh 1.2
// Use for: section headers, service tier titles, sub-sections.
// Default size: text-display-lg.

export function H2({
  as = "h2",
  children,
  className,
  ...props
}: TypographyProps) {
  return createElement(
    as,
    { className: merge("type-h2 text-display-lg", className), ...props },
    children
  );
}

// ── H3 ───────────────────────────────────────────────────────────────────────
// Archivo Expanded SemiBold 600 · small-caps · +0.10em · lh 1.3
// Use for: technical labels, UI elements, table headers, CTAs.
// Default size: text-display-sm.

export function H3({
  as = "h3",
  children,
  className,
  ...props
}: TypographyProps) {
  return createElement(
    as,
    { className: merge("type-h3 text-display-sm", className), ...props },
    children
  );
}

// ── Body ─────────────────────────────────────────────────────────────────────
// Inter Regular 400 · Sentence case · 0em · lh 1.5
// Use for: descriptive paragraphs, service details, standard prose.

export function Body({
  as = "p",
  children,
  className,
  ...props
}: TypographyProps) {
  return createElement(
    as,
    { className: merge("type-body text-base", className), ...props },
    children
  );
}

// ── Caption ──────────────────────────────────────────────────────────────────
// Inter Light 300 · Sentence case · +0.05em · lh 1.4
// Use for: footers, price tables, technical specs, disclaimers.

export function Caption({
  as = "p",
  children,
  className,
  ...props
}: TypographyProps) {
  return createElement(
    as,
    { className: merge("type-caption text-sm", className), ...props },
    children
  );
}

// ── Convenience re-export ────────────────────────────────────────────────────

export const Typography = { H1, H2, H3, Body, Caption };
export default Typography;
