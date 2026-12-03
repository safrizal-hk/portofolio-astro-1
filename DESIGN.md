# Design System — Portfolio Astro 1

This document defines the visual language, typography hierarchy, spacing rhythm, color tokens, and component standards used across `src/` so every card and section feels cohesive, scannable, and accessible.

---

## 1. Typography (`Plus Jakarta Sans`)

Loaded non-blocking from Google Fonts (`wght@400;500;600;700`) with system sans fallbacks defined in `src/styles/global.css`.

### Type Scale & Hierarchy

| Role | Tailwind Classes | Size / Weight / Line-Height | Usage |
| :--- | :--- | :--- | :--- |
| **Hero Display (`h1`)** | `text-2xl font-bold leading-tight` | `24px` / `700` / `1.25` | Candidate name in `ProfileCard` |
| **Section Heading (`h2`)** | `text-sm font-semibold uppercase tracking-wider` | `14px` / `600` / `1.4` | All section headers (`Overview`, `Projects`, `Experience`, `Education`, `Certification`, `Tools`, `Contact`) |
| **Featured Card Title (`h3`)** | `text-base font-semibold leading-snug` | `16px` / `600` / `1.375` | Primary showcase & timeline titles (`Projects`, `Experience`, `Education`) |
| **Compact Item Title (`h3` / value)** | `text-sm font-semibold leading-snug` | `14px` / `600` / `1.375` | Compact link/grid rows (`Certification`, `Tools`, `Contact` value) |
| **Body Copy (`p`)** | `text-sm leading-relaxed` | `14px` / `400` / `1.625` | `Overview` bio, `Experience` & `Education` descriptions, `Profile` headline |
| **Metadata & Labels** | `text-xs leading-normal` | `12px` / `400–500` / `1.5` | Project category, tool role, company/school name, dates, location, availability status, `Contact` label, footer |
| **Micro Tooltip** | `text-[11px] font-semibold` | `11px` / `600` / `1.3` | `FloatingNav` hover labels only (never use `< 12px` in page content) |

### Typography Rules
1. **Minimum content font size is `12px` (`text-xs`).** Never use `text-[10px]` inside content cards.
2. **Heading hierarchy must stay monotonic:** `h1` (`24px`) > featured `h3` (`16px`) > body / compact `h3` (`14px`) >= metadata (`12px`).
3. **Long text safety:** Add `min-w-0` on flex children and `break-words` or `truncate` where titles/values may exceed narrow mobile widths.

---

## 2. Color System & Contrast

Themes are driven by CSS custom properties in `src/styles/global.css` (`:root` for Light Mode, `html.dark` for Dark Mode) toggled via `.dark` on `<html>`.

| Token | Light Mode (`:root`) | Dark Mode (`html.dark`) | Tailwind Utility | Role |
| :--- | :--- | :--- | :--- | :--- |
| `--theme-bg` | `#f3f4f6` | `#0a0a0a` | `bg-theme-bg` / `text-theme-bg` | Page canvas |
| `--theme-card` | `#ffffff` | `#121212` | `bg-theme-card` | Outer section card surface |
| `--theme-hover` | `#f1f5f9` | `#1a1a1a` | `bg-theme-hover` / `hover:bg-theme-hover` | Interactive hover & dark inner card surface |
| `--theme-border` | `#e2e8f0` | `#262626` | `border-theme-border` | Card borders, dividers |
| `--theme-title` | `#111827` | `#ffffff` | `text-theme-title` / `bg-theme-title` | Primary headings & high-emphasis buttons |
| `--theme-text` | `#374151` | `#d1d5db` | `text-theme-text` | Body copy |
| `--theme-text-muted` | `#575757` | `#9ca3af` | `text-theme-text-muted` | Metadata, subtitles, labels (meets WCAG AA `>= 4.5:1`) |

### Semantic Status & Action Affordances
- **Availability Indicator (`ProfileCard`):** `text-emerald-700 dark:text-green-400` with dot `bg-emerald-600 dark:bg-green-500` (ensures `>= 4.5:1` contrast on both `#ffffff` and `#121212`).
- **Circular Arrow Pill (`Projects`, `Certifications`, `Contact`):** `w-8 h-8 rounded-full bg-gray-200 dark:bg-[#262626] group-hover:bg-gray-300 dark:group-hover:bg-white` with `w-3.5 h-3.5` `arrow-right` icon.

---

## 3. Spacing, Padding & Border Radius

| Layer | Classes | Value | Notes |
| :--- | :--- | :--- | :--- |
| **Page Container** | `max-w-lg md:max-w-3xl mx-auto p-4 pb-28 flex flex-col gap-4` | `16px` padding & gap, `112px` bottom clearance | Leaves breathing room above `FloatingNav` |
| **Outer Section Card** | `rounded-4xl p-6 border border-theme-border` | `32px` radius, `24px` padding | Consistent across all 8 sections |
| **Section Header Margin** | `mb-4` | `16px` | Space between `h2` and section content |
| **Inner Stack Gap** | `gap-3` (rows) / `gap-4` (media & grid) | `12px` / `16px` | `16px` for `Projects` & `Tools`; `12px` for `Experience`, `Education`, `Certifications`, `Contact` |
| **Rich Item Card** | `rounded-3xl p-5` | `24px` radius, `20px` padding | `Experience`, `Education`, `Certifications` |
| **Media Item Card** | `rounded-3xl p-3` (text row `px-2 pb-1`, `gap-3`) | `24px` radius, `12px` frame + `8px` text inset (`20px` alignment) | `Projects` (`aspect-4/3 sm:aspect-21/9` thumbnail with `rounded-2xl mb-3`) |
| **Compact Item Card** | `rounded-3xl p-4` | `24px` radius, `16px` padding | `Tools` (`grid-cols-1 sm:grid-cols-2`), `Contact` |
| **Avatar & Logos** | `w-24 h-24 rounded-2xl` / `w-10 h-10 rounded-xl` | `96×96px` / `40×40px` | `Profile` avatar / `Experience` company logo & `Tools` icon box |

---

## 4. Layout & Responsive Grid Rules

- **Single-Column Portfolio Flow:** All major section cards stack vertically (`flex flex-col gap-4`) inside `max-w-lg` (mobile) and `md:max-w-3xl` (desktop).
- **Projects:** Stacked vertically (`flex flex-col gap-4`) so multiple projects align cleanly top-to-bottom at full width.
- **Tools:** `grid grid-cols-1 sm:grid-cols-2 gap-4` (1 column on narrow mobile viewports, 2 columns from `640px` upward).
- **Anchor Offset:** Every section card with an `id` uses `scroll-mt-6 lg:scroll-mt-12` so `FloatingNav` and Lenis anchor scrolling land cleanly.

---

## 5. Iconography & Motion

- **Icons (`src/components/Icon.astro`):** Inline SVGs (`stroke-width: 1.75`, `2` for `arrow-right`) sized explicitly (`w-3.5 h-3.5` for metadata/arrows, `w-4 h-4` for buttons, `w-4.5 h-4.5` for `FloatingNav`, `w-6 h-6` for `Tools`). When a base display utility (`hidden`, `block`, etc.) is passed, `Icon.astro` omits `inline-block` to avoid Tailwind v4 cascade conflicts.
- **Preloader (`Preloader.astro`):** `motion` spring character stagger (`type: 'spring'`, `stiffness: 320`, `damping: 24`), once per session via `sessionStorage` (`preloader_seen`), respecting `prefers-reduced-motion: reduce`.
- **Smooth Scrolling (`Layout.astro`):** Lenis (`lerp: 0.1`, `smoothWheel: true`, `syncTouch: false`, `anchors: true`), disabled when `prefers-reduced-motion: reduce` is active.
