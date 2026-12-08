# Mira's Closet — Tech Stack

Recommended stack, aligned with the decisions in `project-scope.md`.

## Core

| Layer | Choice | Why |
|---|---|---|
| Language | **TypeScript** | Types for product/cart/order data catch mistakes early; cheap insurance. |
| Build | **Vite** | Fast dev server, static output, easy Netlify/Vercel deploy. |
| Framework | **React 18** | Pin 18 for Chakra v2 compatibility (avoid React 19 peer issues). |
| Routing | **React Router v6** (data-router API) | Dedicated `/product/:id` + content pages; compatible with the SSG tool. |
| UI | **Chakra UI v2 + CSS Modules** | Project decision; Chakra gives accessible components + built-in color mode (localStorage). |
| Prerender/SSG | **vite-react-ssg** | Build-time prerender of product URLs via `getStaticPaths` → rich WhatsApp/social link previews. |
| Icons | **react-icons** | Lightweight, tree-shaken icon set. |

## State, forms, data

- **Cart state:** React `Context` + `useReducer` with a `useLocalStorage` hook — no extra library needed. (Zustand only if you prefer less boilerplate.)
- **Customer-details form:** `react-hook-form` (+ `zod` if you want schema validation). For 3 fields, native validation is also acceptable.
- **Product data:** typed JSON (`Product[]`) imported into the app. Optionally validate it at build time with `zod`.
- **Currency:** native `Intl.NumberFormat('en-GH', { style: 'currency', currency: 'GHS' })` — no library.
- **WhatsApp:** build a `https://wa.me/<number>?text=<encoded>` link — no library.

## Tooling & quality

- **Testing:** Vitest + React Testing Library (unit/components); Playwright optional for checkout E2E.
- **Lint/format:** ESLint + Prettier.
- **Package manager:** npm (or pnpm if you like speed).
- **Deploy:** Vercel or Netlify (static hosting; prerendered HTML + assets).

## Notes / watch-outs

- **Chakra v2 is legacy** — chosen for this project and works fine with Vite, but it is the one "outdated" piece. v3 would require `next-themes` for color mode; v2 keeps the simpler `useColorMode` + localStorage flow described in the scope.
- **vite-react-ssg** must own the build (`vite-react-ssg build`, not plain `vite build`) and generate a static path per product ID from the JSON.
- Everything is **static** — no server, no database, no secrets. Keep the WhatsApp number and social URLs in one `config.ts`.
