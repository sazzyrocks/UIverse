# UIverse

> An interactive editorial UI component studio of copy-ready React primitives, architectural page templates, compositor-safe motion presets, design tokens, type pairings, vector marks, and UI engineering guides.

[![React](https://img.shields.io/badge/React-19-1f1b18?style=flat-square&logo=react&logoColor=fcfbf8)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-c2410c?style=flat-square&logo=typescript&logoColor=ffffff)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-514942?style=flat-square&logo=vite&logoColor=fcfbf8)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-0f5c52?style=flat-square&logo=tailwindcss&logoColor=ffffff)](https://tailwindcss.com/)
[![Motion](https://img.shields.io/badge/Motion-12-8a530f?style=flat-square)](https://motion.dev/)

---

## Why UIverse?

Starting every frontend project from a blank screen wastes time on spacing, contrast, focus states, and animation curves. **UIverse** brings those building blocks together in one tactile, interactive studio so you can:

- **Preview before copying** — interact with live states, press feedback, tabs, drawers, and motion curves right in the browser.
- **Stay visually consistent** — export a single CSS custom property map instead of scattering ad-hoc hex codes across components.
- **Ship accessible defaults** — every primitive favors `>= 4.5:1` ink contrast, `2px` visible keyboard focus outlines, `40px+` mobile touch targets, and `prefers-reduced-motion` support.
- **Keep animations smooth** — motion presets animate compositor-friendly properties (`transform` and `opacity`) only.

---

## What's Inside

| Section | Route | What you get |
| :--- | :--- | :--- |
| **Studio Canvas** | `/` | Warm clay architectural hero, live specimen card, interactive SVG system anatomy map, craft principles, and a skippable live multi-agent build sequence. |
| **Components** | `/components` | **12** interactive React & Tailwind v4 primitives across actions, inputs, navigation, feedback, data, and overlays with copyable source code. |
| **Templates** | `/templates` | **6** structural page blueprints (editorial studio, docs handbook, changelog, pricing ledger, directory index, release notes) with responsive notes and starter JSX. |
| **Motion Lab** | `/motion` | **6** playable animation presets covering springs, easing curves, staggers, press states, morphs, and reduced-motion fallbacks. |
| **Design Tokens** | `/tokens` | **35** tokens (18 color, 8 spacing, 5 radius, 4 hairline shadow) with contrast notes and one-click CSS export via `buildTokensCssExport()`. |
| **Typography** | `/typography` | **5** curated display, prose, and monospace pairings mapped onto a **7-step** modular scale with a live editable type tester. |
| **Vector Marks** | `/icons` | **16** minimalist geometric SVG icons tuned to `1.5px` stroke weight with live size, ink tint controls, and SVG markup copy. |
| **Field Guides** | `/guides` | **6** concise engineering notes on contrast, GPU-safe motion, accessible drawers, layout hierarchy, and mobile ergonomics. |
| **Submit** | `/submit` | Client-side validated contribution form demo that generates a local preview receipt (no backend required). |

---

## Design System Palette

UIverse uses a **warm stone linen, espresso ink & terracotta** light editorial system — soft cotton surfaces, hairline `1px` rules, and subtle espresso-tinted elevation.

| Role | Token | Hex |
| :--- | :--- | :--- |
| Canvas | `--bg-canvas` | `#f4f1ec` |
| Surface | `--bg-surface` | `#fcfbf8` |
| Subtle surface | `--bg-subtle` | `#eae5dc` |
| Hairline border | `--border-hairline` | `#ddd7cc` |
| Primary ink | `--ink-primary` | `#1f1b18` |
| Secondary ink | `--ink-secondary` | `#514942` |
| Muted ink | `--ink-muted` | `#6b6058` |
| Accent (Terracotta) | `--accent` | `#c2410c` |
| Accent hover | `--accent-hover` | `#9a3412` |
| Accent soft | `--accent-soft` | `#faeae2` |

**Typography:** `Instrument Serif` (display) · `Geist` (UI & body) · `Geist Mono` (tokens, metrics & code)

---

## Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/sazzyrocks/UIverse.git
cd UIverse

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with HMR. |
| `npm run build` | Type-checks with `tsc -b` and builds the production bundle to `dist/`. |
| `npm run preview` | Serves the built `dist/` bundle locally for verification. |

---

## Project Structure

```text
UIverse/
├── index.html                        # Entry HTML, theme color, SVG favicon & Google Fonts
├── src/
│   ├── App.tsx                       # Router, lazy-loaded routes & MotionConfig
│   ├── main.tsx                      # React root mount
│   ├── components/
│   │   ├── build/                    # Live build animation, HUD, cursors & sequence
│   │   ├── layout/                   # Header, Footer, PageBanner, CopyButton & Toast
│   │   └── previews/                 # Interactive component & template preview renderers
│   ├── data/
│   │   └── uiverseData.ts            # Single source of truth for studio datasets & token export
│   ├── lib/
│   │   └── utils.ts                  # Class name helper (clsx + tailwind-merge)
│   ├── pages/                        # Home, Components, Templates, Motion, Tokens, Typography, Icons, Guides, Submit
│   └── styles/
│       ├── base.css                  # Tailwind v4 theme variables & base styles
│       └── tokens.css                # Editorial CSS custom properties & surface utilities
├── tsconfig.json
└── vite.config.ts
```

---

## Engineering Highlights

- **Lazy-loaded routes** keep the initial bundle lightweight while providing crisp fallback skeletons.
- **Reduced motion respected globally** via `<MotionConfig reducedMotion="user">` and animation fallbacks inside the Motion Lab and live build sequence.
- **Zero hamburger menu on mobile** — a visible `4×2` pill navigation grid keeps every studio route one tap away with `40px+` touch targets.
- **Single-source data model** — counts on the Home page, Bento grid, and interactive SVG anatomy map are computed directly from `src/data/uiverseData.ts`.

---

## Notes

- The `/submit` route is a **frontend-only demo** — submitting validates fields and generates a local preview receipt without sending data to a server.
- Edit source files inside `src/` and `index.html`; `dist/` is generated build output and is excluded via `.gitignore`.

---

## Author

Built by **[Sajal Porey](https://github.com/sazzyrocks)** · Repo: [sazzyrocks/UIverse](https://github.com/sazzyrocks/UIverse)
