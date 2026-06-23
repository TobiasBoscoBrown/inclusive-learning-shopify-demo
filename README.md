# Inclura — Accessible storefront demo

A polished, conversion-focused, **genuinely accessible** storefront for a fictional inclusive
digital-training brand, **Inclura**. Built as a portfolio sample of a multi-template Shopify-style
store, translated from a design into production-quality React.

> **About this demo.** This mirrors the **section + template structure of a real Shopify theme**
> (home / collection / product / cart, each composed from reusable sections). The actual client
> deliverable would be built **natively in [Instant](https://instant.so) on Shopify**, translated
> **pixel-for-pixel from the client's Figma**, fully responsive on **desktop and mobile**. This
> repo demonstrates the engineering quality, component structure, conversion focus, and — given the
> client's inclusion focus — the **accessibility depth** that would carry into that build.

## The brand

**Inclura** sells digital training for inclusive workplaces: practical, certified courses on
accessibility, inclusive leadership, neurodiversity, anti-bias, and inclusive communication. The
identity is warm, confident, and human — a calm cream-and-clay palette with a Fraunces / Inter type
pairing, generous spacing, and a premium-but-approachable DTC feel. Courses are the "products."

## Templates (mirrors a multi-template Shopify build)

Delivered with React Router so each route is an independent store "template":

1. **Home / storefront** — hero + value prop and primary CTA, trust bar, key stats, featured
   programmes, a "why us" benefits section, a testimonial, an FAQ accordion, and a newsletter
   capture.
2. **Collection** — a filterable, sortable grid of course "products" (filter by topic and level,
   sort by popularity / rating / price). Filters are URL-synced and shareable.
3. **Product (course) detail** — hero, price (with compare-at), what's included, an instructor
   block, a curriculum accordion, learner reviews, related products, and a **sticky add-to-cart**.
4. **Cart drawer** — a slide-over with add / remove / quantity controls, live subtotal, and a mock
   checkout. (Plus an **About / accessibility statement** template and a **404** template.)

Every filter, accordion, quantity control, cart action, and nav link is wired and working. All
product/course data is realistic and typed — no placeholder text — in `src/data/`.

## Accessibility (the differentiator)

Accessibility is the product here, so the storefront is held to the standard it sells:

- **Semantic landmarks** — `header` / `nav` / `main` / `footer`, a **skip-to-content** link, and a
  logical, single-`h1`-per-page heading order.
- **Full keyboard operability** with a **high-contrast visible focus ring** on every interactive
  element (and `:focus-visible` so mouse users aren't penalised).
- **Focus trap + Escape to close** in the cart drawer, focus returned to the trigger on close, and
  background scroll locked while open.
- **`aria-live` cart announcements** — adding / removing items is announced to screen readers via a
  polite live region.
- **WCAG 2.2 AA colour contrast** across the whole palette (body text ≥ 7:1, accents verified for
  button and large-text use).
- **Alt text** on every meaningful image (course covers carry descriptive `role="img"` labels),
  `aria-label`s on all icon-only buttons, and `aria-pressed` on filter toggles.
- **Forms** (newsletter + contact) with real `<label>`s, `aria-invalid`, `aria-describedby` error
  wiring, inline validation, and `role="alert"` messages.
- **`prefers-reduced-motion`** respected globally in CSS and gated in every Framer Motion animation.
- Accordions use proper `aria-expanded` / `aria-controls`, and decorative SVG is `aria-hidden`.

## Tech

- **Vite + React + TypeScript** (strict)
- **Tailwind CSS v3.4.17** + PostCSS + Autoprefixer
- **React Router**, **Framer Motion** (reduced-motion gated), **lucide-react**
- Vite `base: '/'`. Zero-config, **Vercel-ready** (SPA rewrites in `vercel.json`).

## Run locally

```bash
npm install
npm run build   # type-checks then builds — passes clean
npm run dev     # local dev server
```

## Project structure

```
src/
  components/   Header, Footer, CartDrawer, CourseCard, Accordion, forms, art, ...
  context/      CartContext (reducer-based cart + live-region state)
  data/         typed course catalogue (no lorem)
  hooks/        useFocusTrap, useReducedMotion
  pages/        Home, Collection, Course detail, About, 404
  router.tsx    route → template mapping
```
