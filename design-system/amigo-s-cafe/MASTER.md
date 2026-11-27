# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Amigo’s Cafe
**Category:** Bakery/Cafe
**Token files:** `tokens.json` (W3C Design Tokens Community Group JSON).
**CSS variables:** `tokens.css` (`:root` custom properties).
Token files are master-level only; `--page` overrides do not emit tokens.
**Design Dials:** Variance 6/10 (Balanced / Modern) | Motion 7/10 (Standard) | Density 4/10 (Standard)

---

## Global Rules

### Color Palette — Exact Brand Colors

| Name | Hex | Required role |
|------|-----|---------------|
| Granite Gray | `#4A4A4A` | Primary background, footers, dark surfaces, body typography |
| Oak Brown | `#A67C52` | Brand accents, section headers, navigation highlights, borders |
| Slate Mist | `#D1D1D1` | Secondary backgrounds, menu cards, UI containers |
| Creamed Wheat | `#F5EADD` | Main page background; high-contrast text on dark surfaces |
| Ember Orange | `#D95F3B` | CTA buttons (“Book Now”, “Order Online”) and active highlights |

**Accessibility ink:** `#161616` is a darkened Granite used only for small labels placed directly on Ember Orange. Ember has 3.13:1 against Creamed Wheat, so dark ink is required to clear 4.5:1 for button text. All body typography remains Granite Gray; all text on dark Granite surfaces is Creamed Wheat.

**Approved contrast pairs:**

| Foreground | Background | Ratio | Usage |
|------------|------------|-------|-------|
| Granite Gray | Creamed Wheat | 7.47:1 | Body copy, labels, navigation |
| Creamed Wheat | Granite Gray | 7.47:1 | Hero/footer copy and headings |
| Granite Gray | Slate Mist | 5.80:1 | Menu cards, containers |
| Oak Brown | Creamed Wheat | 3.15:1 | Large section headings only (≥24px) |
| `#161616` | Ember Orange | 4.87:1 | CTA labels |

### Typography

- **Heading Font:** Playfair Display
- **Body Font:** Inter
- **Mono Label Font:** JetBrains Mono
- **Mood:** editorial, warm, premium, high-contrast, generous whitespace
- **Google Fonts:** [Playfair Display + Inter + JetBrains Mono](https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Playfair+Display:wght@400;500;600;700&display=swap)

### Spacing Variables

*Density: 4/10 — Standard*

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Elevation

Granite-tinted shadows only. Avoid colored glows outside the five brand colors.

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(74,74,74,0.08)` | Subtle lift |
| `--shadow-md` | `0 8px 24px rgba(74,74,74,0.16)` | Cards, buttons |
| `--shadow-lg` | `0 18px 40px rgba(74,74,74,0.22)` | Dialogs, featured cards |

---

## Component Specs

### Buttons

```css
/* Primary CTA — Ember Orange */
.btn-primary {
  background: #D95F3B;
  color: #161616;
  min-height: 44px;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  letter-spacing: 0.08em;
  transition: filter 200ms ease, transform 200ms ease;
}

.btn-primary:hover {
  filter: brightness(0.95);
}

/* Secondary / outline — Oak border, Granite label */
.btn-secondary {
  background: transparent;
  color: #4A4A4A;
  border: 2px solid #A67C52;
  min-height: 44px;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: border-color 200ms ease, color 200ms ease;
}

.btn-secondary:hover {
  border-color: #D95F3B;
  color: #D95F3B;
}
```

### Cards / Menu Containers

```css
.card {
  background: #D1D1D1;
  color: #4A4A4A;
  border: 1px solid rgba(166, 124, 82, 0.35);
  border-radius: 12px;
  padding: 24px;
  transition: box-shadow 200ms ease, transform 200ms ease;
}

.card:hover {
  box-shadow: 0 18px 40px rgba(74, 74, 74, 0.22);
}
```

### Inputs

```css
.input {
  background: #F5EADD;
  color: #4A4A4A;
  border: 1px solid rgba(166, 124, 82, 0.42);
  border-radius: 8px;
  min-height: 48px;
  padding: 11px 14px;
  font-size: 16px;
  transition: border-color 200ms ease, box-shadow 200ms ease;
}

.input:focus {
  border-color: #D95F3B;
  outline: none;
  box-shadow: 0 0 0 3px rgba(217, 95, 59, 0.18);
}
```

### Dialog

```css
.modal-overlay {
  background: rgba(74, 74, 74, 0.7);
  backdrop-filter: blur(12px);
}

.modal {
  background: #F5EADD;
  border: 1px solid rgba(166, 124, 82, 0.4);
  border-radius: 16px;
  padding: 32px;
  max-width: 72rem;
}
```

---

## Layout Rules

- Page canvas: Creamed Wheat.
- Hero, footer, and dark feature surfaces: Granite Gray with Creamed Wheat text.
- Alternating secondary sections and all menu cards: Slate Mist.
- Section headers: Playfair Display in Oak Brown on Creamed Wheat; Granite Gray on dark surfaces.
- Borders and hairlines: Oak Brown at 10–45% opacity.
- Active/hover highlights and CTAs: Ember Orange only.

---

## Style Guidelines

**Style:** Warm editorial minimalism

**Keywords:** Creamed Wheat canvas, Granite ink, Oak rules, Mist cards, Ember CTAs, generous whitespace, premium editorial typography

**Key Effects:** Large sections (48px+ gaps), subtle grain, 200–300ms interactions, scroll-reveal staggers, no emoji icons

### Page Pattern

**Pattern Name:** Scroll-Triggered Storytelling

- **Conversion Strategy:** Progressive disclosure. Hero CTA → menu preview → reservation request.
- **CTA Placement:** Persistent header CTA + hero CTA + reservation form CTA.
- **Section Order:** Hero → Signature Plates → Menu Explorer → The Vibe → Reviews → Instagram → Reservation → Footer.

---

## Motion

**Stagger List (Standard)** — Trigger: load or scroll | Duration: 300–450ms | Easing: `back.out(1.4)`

```js
gsap.from('.grid-item', { opacity: 0, scale: 0.92, y: 16, duration: 0.4, stagger: { each: 0.06, from: 'start', grid: 'auto' }, ease: 'back.out(1.4)' });
```

**Framework notes:** `grid: 'auto'` lets GSAP infer rows/columns from a CSS grid layout for a natural wave stagger; use `matchMedia('(prefers-reduced-motion: reduce)')` to skip non-essential motion and render the final state immediately.

---

## Anti-Patterns (Do NOT Use)

- ❌ Colors outside the five brand colors (except the documented CTA ink).
- ❌ Oak Brown for small body text on Slate Mist or Granite Gray.
- ❌ Ember Orange for body copy; it is reserved for CTAs and active highlights.
- ❌ Creamed Wheat text on Creamed Wheat / Slate Mist.
- ❌ Emojis as icons — use Lucide SVG icons.
- ❌ Low contrast text — maintain 4.5:1 for body and 3:1 for large text.
- ❌ Invisible focus states — Ember focus ring must remain visible.
- ❌ Horizontal scroll at 375px, 768px, 1024px, or 1440px.

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] Only the five brand colors plus `#161616` CTA ink are used
- [ ] Body text is Granite Gray on Creamed Wheat or Slate Mist
- [ ] Dark surfaces use Creamed Wheat text
- [ ] Section headers use Oak Brown on light surfaces
- [ ] CTAs and active states use Ember Orange
- [ ] No emojis used as icons (Lucide only)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150–300ms)
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive at 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] Demo forms validate locally and make no network request
