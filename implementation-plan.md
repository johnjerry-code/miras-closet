# Mira's Closet — Implementation Plan

Stack reference: `tech-stack.md` · Scope reference: `project-scope.md`

Tasks are ordered and grouped into phases. Phases 0–3 are sequential; later phases have light parallelisation where noted. Each phase ends with **exit criteria** that must be met before moving on.

---

## Phase 0 — Project Setup & Tooling
Goal: working, linted, tested scaffold.

- [x] Initialise Vite + React + TypeScript project.
- [x] Install core deps: `@chakra-ui/react@2`, `@emotion/react`, `@emotion/styled`, `framer-motion`, `react-router-dom`, `react-icons`.
- [x] Install supporting deps: `react-hook-form`, `zod`, `vite-react-ssg`.
- [x] Configure ESLint + Prettier and add `lint`/`format` scripts.
- [x] Set up Vitest + React Testing Library and a sample passing test.
- [x] Create folder structure: `src/{components,pages,features,data,lib,config,theme,hooks}`.
- [x] Wrap the app in `ChakraProvider` and add `ColorModeScript`.
- [x] Remove Vite boilerplate.

**Exit criteria:** `npm run dev`, `npm run lint`, and `npm run test` all succeed.

---

## Phase 1 — Brand & Theming
Goal: elegant/luxury visual foundation with working light/dark mode.

- [ ] Define brand palette (light + dark variants), typography, radii and spacing tokens.
- [ ] Create a custom Chakra theme extending tokens and semantic colours for both modes.
- [ ] Produce logo asset (SVG) and favicon.
- [ ] Build `ThemeToggle` component using `useColorMode` (persists to localStorage).
- [ ] Verify brand colours are legible and consistent in both themes (AA contrast).

**Exit criteria:** Toggle switches themes instantly and persists across reload; no hard-coded phase-1 colours remain.

---

## Phase 2 — Data Layer & Config
Goal: typed, validated product data and central configuration.

- [ ] Define `Product` type: `id, name, category, description, price, salePrice?, images[], sizes[], colors[], featured, dateAdded`.
- [ ] Create `products.json` with 8–12 realistic sample products (multiple images, sizes, colors, some on sale).
- [ ] Define categories list (dresses, bags, heels, jewelry).
- [ ] Create `config.ts` with site meta, WhatsApp placeholder number (`233XXXXXXXXX`) and social URL placeholders.
- [ ] Build data helpers: `getAllProducts`, `getByCategory`, `getById`, `search`, `sort` (price asc/desc, newest).
- [ ] Add optional `zod` schema + build-time validation of the JSON.
- [ ] Unit-test the data helpers.

**Exit criteria:** Helpers return correct results for filter/search/sort and all tests pass.

---

## Phase 3 — App Shell, Routing & Layout
Goal: navigable, responsive skeleton for every route.

- [ ] Configure routes with `vite-react-ssg` + React Router (home, catalogue, `/product/:id`, content pages, 404).
- [ ] Build `RootLayout`: header, main, footer with outlet.
- [ ] Build responsive navbar with links and theme toggle.
- [ ] Build category navigation: desktop sidebar + mobile drawer (keyboard accessible).
- [ ] Build footer: WhatsApp contact + social icon placeholders.
- [ ] Create placeholder pages for all routes and a 404.
- [ ] Add skip-to-content link.

**Exit criteria:** Every route renders; nav and drawer work on desktop and mobile; no console errors.

---

## Phase 4 — Homepage
Goal: complete, data-driven landing page.

- [ ] Build carousel: autoplay, prev/next controls, indicators, category CTA buttons, keyboard support, reduced-motion respect.
- [ ] Build featured categories section.
- [ ] Build featured products section (from data flags).
- [ ] Build newly added products section (sorted by `dateAdded`).
- [ ] Build promotional banner sections.
- [ ] Wire all sections to data helpers and product cards.
- [ ] Responsive pass for mobile/tablet.

**Exit criteria:** Home renders real data, carousel is usable via mouse and keyboard, layout holds at all breakpoints.

---

## Phase 5 — Catalogue
Goal: browsable, searchable catalogue.

- [ ] Build catalogue layout with desktop sidebar and mobile drawer filter.
- [ ] Implement category filter (synced to URL query string).
- [ ] Implement debounced search by name.
- [ ] Implement sort control (price low→high, high→low, newest).
- [ ] Build product grid + `ProductCard` (lazy-loaded image, name, price, sale strikethrough, sale badge).
- [ ] Add empty / no-results states.
- [ ] Defer pagination (documented as future work).

**Exit criteria:** Filter + search + sort combine correctly; URL reflects state; grid is responsive.

---

## Phase 6 — Product Detail & Quick View
Goal: full product experience plus fast preview.

- [ ] Build `/product/:id` page with per-product prerender paths (`getStaticPaths` from JSON).
- [ ] Build multi-image gallery with thumbnails.
- [ ] Add size and color selectors + quantity input.
- [ ] Implement add-to-cart action (variant-aware).
- [ ] Build quick-view modal from `ProductCard` (core details + add-to-cart).
- [ ] Handle invalid/unknown product IDs.
- [ ] Add share button and per-product meta (title, OG image).

**Exit criteria:** Both page and modal add the correct variant to cart; unknown IDs show a friendly not-found; product URLs prerender.

---

## Phase 7 — Cart
Goal: reliable, persistent, correctly-totalled cart.

- [ ] Create cart context + `useReducer` (add, remove, increment, decrement, clear).
- [ ] Persist cart to localStorage and hydrate on load.
- [ ] Build cart drawer/page with line items showing product, size, color, qty, line subtotal.
- [ ] Calculate order total in GH₵ (`Intl.NumberFormat`).
- [ ] Add quantity controls and remove actions.
- [ ] Reconcile stale items against current `products.json` (removed/repriced) on load.
- [ ] Build empty-cart state.
- [ ] Unit-test reducer and total calculations.

**Exit criteria:** Cart survives reload; totals are correct with sale prices; stale items handled without errors.

---

## Phase 8 — Checkout & WhatsApp Integration
Goal: collect details and hand off a complete order to WhatsApp.

- [ ] Build customer form (name, phone, delivery location) with validation (`react-hook-form` + `zod`).
- [ ] Build order-summary formatter: customer details + items (name, size, color, qty, price) + total.
- [ ] Build WhatsApp URL builder (`wa.me/<number>?text=<encoded>`) from `config.ts`.
- [ ] Implement Place Order flow: validate → open WhatsApp → start 3-minute cart-clear timer.
- [ ] Add WhatsApp Web/desktop fallback.
- [ ] Show post-order confirmation toast.
- [ ] Unit-test the message builder (encoding, totals, formatting).

**Exit criteria:** A valid order opens WhatsApp pre-filled with all details; cart clears after 3 minutes; invalid form blocks submission.

---

## Phase 9 — Content Pages
Goal: trust and policy pages.

- [ ] Build About page.
- [ ] Build Contact page (WhatsApp only).
- [ ] Build Shipping & Returns page.
- [ ] Build Privacy Policy page.
- [ ] Build Terms of Service page.
- [ ] Link all pages from footer/nav.

**Exit criteria:** All content pages render, are linked, and are readable in both themes.

---

## Phase 10 — SEO, Prerender & Performance
Goal: shareable product links and fast loading.

- [ ] Add per-route `<title>`, description and OG/Twitter meta.
- [ ] Configure `vite-react-ssg build` and confirm static HTML per product route.
- [ ] Verify rich link previews (title + image) for a product URL.
- [ ] Add lazy loading + responsive sizing for images; compress/optimise assets.
- [ ] Run Lighthouse; meet reasonable thresholds for performance, accessibility and SEO.

**Exit criteria:** Product URLs show rich previews; Lighthouse has no major regressions.

---

## Phase 11 — Accessibility & Responsive Polish
Goal: WCAG AA best-effort across devices.

- [ ] Keyboard navigation for carousel, drawer, modal and cart.
- [ ] Focus trap + restore for modal/drawer; `Esc` to close.
- [ ] ARIA roles/labels for carousel, drawer and live regions (toasts).
- [ ] Alt text on all product and promotional images.
- [ ] Contrast audit in light and dark modes.
- [ ] Test breakpoints: mobile, tablet, desktop.
- [ ] Verify evergreen browsers.

**Exit criteria:** Full flow usable by keyboard only; contrast passes; no layout breakage across breakpoints.

---

## Phase 12 — Testing & QA
Goal: confidence before launch.

- [ ] Complete unit tests (data helpers, cart reducer, message builder).
- [ ] Component tests (product card, theme toggle, cart line).
- [ ] Optional Playwright E2E: browse → add to cart → order to WhatsApp.
- [ ] Manual QA checklist across devices and both themes.
- [ ] Fix all bugs found.

**Exit criteria:** Test suite green; manual QA checklist signed off.

---

## Phase 13 — Deployment & Handoff
Goal: live site and documentation.

- [ ] Choose host (Vercel or Netlify) and add build config.
- [ ] Set real values in `config.ts`: WhatsApp number, social URLs, site meta.
- [ ] Deploy preview, verify, then promote to production.
- [ ] Configure custom domain (if purchased).
- [ ] Write README: run/build/deploy commands and how to edit `products.json`.
- [ ] Handoff notes for the vendor (updating products, updating WhatsApp number).

**Exit criteria:** Production build is live, order flow works end-to-end, and handoff docs are complete.

---

## Milestones

- **M1 — Foundation (Phases 0–3):** scaffolded, themed, routed app shell.
- **M2 — Shopping (Phases 4–7):** homepage, catalogue, product pages, working cart.
- **M3 — Ordering & Launch (Phases 8–13):** WhatsApp checkout, content, polish, deploy.

## Dependencies & Notes
- Phases 0–3 are strictly sequential.
- Phase 4–6 depend on Phase 2 data; Phases 4 and 5 can run in parallel.
- Phase 7 can start once Phase 2 (types) is done; UI connects in Phase 6.
- Phase 8 depends on Phase 7.
- Phases 10–12 run after feature work; Phase 13 last.
- Known placeholders to replace before launch: WhatsApp number, social URLs, final product data/photos, hosting/domain.
