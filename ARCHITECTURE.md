# Architecture — Portfolio Astro 1

## 1. Overview

A single-page **static portfolio website** built with **Astro 7**, styled with **Tailwind CSS v4**, and powered by **Sanity CMS** as a headless content backend. The Sanity Studio is embedded at `/admin` for live content editing. The site is deployed to **Cloudflare Pages**.

## 2. Tech Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | Astro | ^7.4.13 |
| CSS | Tailwind CSS (via Vite plugin) | ^4.3.5 |
| CMS | Sanity (headless) | ^6.25.0 |
| Sanity–Astro bridge | @sanity/astro | ^4.1.1 |
| Image URLs | @sanity/image-url | ^2.2.0 |
| Icons | @phosphor-icons/web | ^2.1.2 |
| Smooth scrolling | lenis | ^1.3.29 |
| Preloader animations | motion | ^14.14.0 |
| JS runtime (Studio) | React 19 | ^19.3.1 |
| `@astrojs/react` | Astro React integration | ^7.1.9 |
| Styling (Studio) | styled-components | ^6.7.0 |
| Node requirement | Node.js | >=22.23.4 |

## 3. Project Structure

```
portofolio-astro-1/
├── astro.config.mjs           # Astro config (Sanity, Tailwind, React)
├── sanity.config.ts           # Sanity Studio standalone config
├── tsconfig.json              # Extends astro/tsconfigs/strict
├── package.json
├── .env                       # SANITY_PROJECT_ID / SANITY_DATASET
├── public/                    # Static assets (favicon, robots.txt)
├── studio/schemas/            # Sanity content schemas (8 types)
│   ├── index.ts
│   ├── profile.ts
│   ├── overview.ts
│   ├── project.ts
│   ├── experience.ts
│   ├── education.ts
│   ├── certification.ts
│   ├── tool.ts
│   └── contact.ts
├── src/
│   ├── layouts/
│   │   └── Layout.astro       # Root HTML shell, fonts, theme init
│   ├── pages/
│   │   └── index.astro        # Single page — all sections stacked
│   ├── components/
│   │   ├── ProfileCard.astro
│   │   ├── OverviewCard.astro
│   │   ├── ProjectsCard.astro
│   │   ├── ExperienceCard.astro
│   │   ├── EducationCard.astro
│   │   ├── CertificationsCard.astro
│   │   ├── ToolsCard.astro
│   │   ├── ContactCard.astro
│   │   ├── FloatingNav.astro
│   │   └── Preloader.astro
│   ├── styles/
│   │   └── global.css         # Tailwind v4 import, theme variables
│   └── assets/                # Decorative SVGs (background.svg, astro.svg)
└── dist/                      # Build output
```

## 4. Routing

| Route     | File                      | Description                |
|-----------|---------------------------|----------------------------|
| `/`       | `src/pages/index.astro`   | Full portfolio (single page) |
| `/admin`  | Embedded Sanity Studio     | CMS admin panel            |

In-page navigation uses hash anchors (`#overview`, `#projects`, `#experience`, `#tools`, `#contact`).

## 5. Component Tree

```
Layout.astro
└── index.astro
    ├── ProfileCard.astro        # Avatar, name, title, status, CV download
    ├── OverviewCard.astro       # Bio paragraphs
    ├── ProjectsCard.astro       # Stacked single-column project list
    ├── ExperienceCard.astro     # Work timeline with company logos
    ├── EducationCard.astro      # Education history
    ├── CertificationsCard.astro # Certification links
    ├── ToolsCard.astro          # 2-column tool grid
    ├── ContactCard.astro        # Contact links
    └── FloatingNav.astro        # Fixed bottom nav + theme toggle
```

All components are **`.astro` files** — no client framework is used for the portfolio UI. React 19 is bundled only for the embedded Sanity Studio.

## 6. Data Flow

### Build-time CMS Fetching (every card component)

```
Sanity CMS
    │ GROQ query (*[_type == "..."]) via sanityClient.fetch()
    ▼
Component frontmatter (--- block)
    │ Parse & transform
    ▼
Fallback data (hardcoded) ←── try/catch on fetch failure
    │
    ▼
Template (HTML + Tailwind)
```

All 8 card components follow this exact pattern:

1. Import `sanityClient` from `"sanity:client"` (provided by `@sanity/astro`)
2. Fetch with GROQ: `*[_type == "<schema>"] | order(order asc)`
3. On failure → fallback to hardcoded placeholder data
4. Render the result

### Image Handling

- Uses `@sanity/image-url` (`createImageUrlBuilder`) combined with `astro:assets` (`getImage`) and `image.domains: ['cdn.sanity.io']` to download and bundle optimized same-origin WebP images (`/_astro/*.webp`) at build time (avoiding third-party `cdn.sanity.io` cookies and extra DNS/TLS handshakes)
- CV file URLs are constructed manually from the Sanity asset reference

### Theme State

- Stored in `localStorage` key `"theme"` (default: `"dark"`)
- Initialized in an inline `<script is:inline>` in `Layout.astro` to prevent FOUC
- Toggled via FloatingNav's client-side `<script>` block

## 7. Content Schema (Sanity)

| Schema          | Type        | Key Fields                                                   |
|-----------------|-------------|--------------------------------------------------------------|
| `profile`       | Singleton   | name, avatar (image), title, location, isAvailable, cvFile, preloaderText |
| `overview`      | Singleton   | paragraphs[] (text)                                          |
| `project`       | Document    | title, category, image, link, order                          |
| `experience`    | Document    | company, role, description, duration, location, logoImage (image), logoText, logoBg, logoColor, order |
| `education`     | Document    | institution, degree, description, duration, location, order  |
| `certification` | Document    | title, date, link                                            |
| `tool`          | Document    | name, role, iconClass, colorClass, order                     |
| `contact`       | Document    | label, value, href, order                                    |

## 8. Styling Strategy

| Concern         | Approach                                                   |
|-----------------|------------------------------------------------------------|
| Framework       | Tailwind CSS v4 (`@tailwindcss/vite` plugin, no config)    |
| Dark mode       | Custom `.dark` class on `<html>`, CSS custom properties    |
| Theme variables | 7 CSS properties in `:root` / `html.dark` (bg, card, text) |
| Typography      | Plus Jakarta Sans (Google Fonts)                           |
| Icons           | Phosphor Icons (regular + fill variants)                   |

### Responsive Breakpoints

| Breakpoint | Container Width | Layout Changes                      |
|------------|-----------------|-------------------------------------|
| Mobile     | `max-w-lg`      | Single column                       |
| `md:`      | `max-w-3xl`     | Wider container                     |
| `sm:`      | —               | Projects card image: `aspect-21/9`  |

### Card Design

All cards share a consistent visual identity:

- `bg-theme-card rounded-4xl p-6 border border-theme-border`
- `transition-all duration-300` on all interactive elements
- `hover:bg-theme-hover` for interactive items

## 9. Key Architectural Decisions

1. **No Astro Content Collections** — All content comes from Sanity CMS via GROQ queries at build time.
2. **Graceful fallbacks** — Every component has hardcoded fallback data so the site builds without Sanity.
3. **Single-page design** — The entire portfolio is one page; no dynamic routes, no pagination.
4. **Minimal client JS (theme toggle, Lenis & Motion preloader)** — No React/Vue/Svelte in the portfolio UI; only dark mode toggle (~10 lines of vanilla JS), Lenis smooth scrolling (`Layout.astro`), and Motion-powered first-visit preloader (`Preloader.astro`, respecting `prefers-reduced-motion`).
5. **Embedded CMS** — Sanity Studio is compiled into the build at `/admin`.
6. **Tailwind v4 + custom properties** — The dark mode system uses CSS custom properties rather than Tailwind's built-in `class` strategy, giving full control over all color tokens.
7. **Build-time image transformation** — Sanity images are transformed via `@sanity/image-url` during the build, not on the client.
8. **Consistent component pattern** — All 8 card components share identical fetch → transform → fallback → render structure.

## 10. Build & Deploy

- **Build**: `npm run build` → outputs to `dist/`
- **Dev**: `npm run dev` → local server on port 4321
- **Preview**: `npm run preview`
- **Hosting**: Cloudflare Pages (`safrizal-portofolio.pages.dev`)
- **Env variables**: `PUBLIC_SANITY_PROJECT_ID`, `PUBLIC_SANITY_DATASET` (with inline fallbacks in config files)
- **Content updates**: Sanity supports webhook-triggered rebuilds via build hooks (Vercel, Netlify, Cloudflare).

## 11. Performance

A Lighthouse audit (v13.2.0, June 2026) was performed against the production site. Results are captured in `lighthouse1.html`.
