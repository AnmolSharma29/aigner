# AIGNER Service & Warranty Website

A React 19.2 + Tailwind CSS 4.0 implementation of the AIGNER Service & Warranty
website matching the provided design screenshots.

## Tech Stack

- **React** 19.2.0
- **Tailwind CSS** 4.x (using the `@tailwindcss/vite` plugin — no `tailwind.config.js` needed).
  `package.json` requests `^4.0.0`; both `tailwindcss` and `@tailwindcss/vite` are pinned to the
  same major so they resolve together (exact `4.0.0` on both fails due to a plugin/core version
  mismatch bug — the caret keeps them aligned).
- **No router** — tab switching is done with React state (`useState` in `App.jsx`), so the URL
  never changes and nothing reloads. The content area crossfades between views.
- **Vite** 6.x (build tool)
- **React Router** 7.x (client-side routing)
- **Futura PT** (loaded via `fonts.cdnfonts.com` CDN in `index.html`)

## Setup

```bash
npm install
npm run dev       # start dev server (http://localhost:5173)
npm run build     # production build → dist/
npm run preview   # preview production build
```

## Where to place your assets

All static assets live in `public/images/`. Drop the files here with these exact names:

### Logo
- `AIG_LOGO_BLACK.svg` — top header logo

### Slideshow (home page, 3s per slide, fade transition)
- `Aigner_lifestyle_banner.jpg`
- `Aigner_product-only_banner-1.jpg`
- `Aigner_product-only_banner-2.jpg`
- `AIG_ALTO_AGP.jpg`
- `AG102_C02.jpg`

Each slide's redirect URL is set in `src/components/Slideshow.jsx` — edit the
`link` field in the `slides` array to point each image to a different destination.

### Warranty category icons (1500×1500 SVG)
- `icon-timepieces.svg`
- `icon-jewellery.svg`
- `icon-writing-instruments.svg`
- `icon-eyewear.svg`

Until these files are added, the page shows graceful placeholders — no broken layouts.

## Tabs (state-based, no URL change)

| Tab | View |
|---|---|
| _(default)_ | Home — 5-image fading slideshow |
| Warranty | 4-category grid; clicking a tile shows that category's detail in-place |
| Manuals | Manuals download list |
| Warranty Registration | Opens `https://form.jotform.com/242922420785357` in a new browser tab |

The active view is controlled by `activeTab` state in `src/App.jsx`. Views crossfade
using the `fade-in-scale` animation, keyed on `activeTab` so the transition replays
on every switch.

## Behaviour

- **Home**: 5 images cycle every 3 seconds with fade-in/fade-out. Click any slide to open its link in a new tab. Manual dot navigation below the slideshow.
- **Warranty tab**: highlights when active (darker background from screenshot). Category tiles darken on hover.
- **Manuals tab**: navigates to a dedicated manuals page.
- **Warranty Registration tab**: opens the JotForm URL in a new tab.
- **Logo**: click it to return home.

## Responsive breakpoints

Uses Tailwind's default responsive scale:

- Mobile: single-column tabs, 2×2 category grid
- `sm` (640px+): 3-column tabs
- `md` (768px+): larger type, more padding
- `lg` (1024px+): 4-column category grid (matching the screenshot)
- Content is capped at `max-w-6xl` on very large screens

## Animations

Subtle, restrained (respects `prefers-reduced-motion`):

- Slide crossfade (1s ease-in-out)
- Category tiles staggered fade-in on mount
- Hover scale on logo and category icons
- Underline expansion on the active slide indicator

## Customization pointers

- **Change slide links** → `src/components/Slideshow.jsx`, `slides` array
- **Change slide interval** → `SLIDE_INTERVAL` constant in `Slideshow.jsx`
- **Change JotForm URL** → `JOTFORM_URL` constant in `Header.jsx`
- **Colors** → `@theme` block in `src/index.css`
