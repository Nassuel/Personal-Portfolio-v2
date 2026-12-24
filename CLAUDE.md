# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev             # Start dev server on 0.0.0.0:3000
npm run build           # Production build
npm start               # Start production server
npm test                # Run the Vitest suite once
npm run coverage        # Run the suite with V8 coverage; fails below 100%
npm run lint            # Lint with ESLint (flat config in eslint.config.mjs)
npm run prettier        # Format all files with Prettier
npm run optimize-model  # Rebuild a web-ready .glb from a Sketchfab export (see below)
```

Use npm; `package-lock.json` is the lockfile. Node.js 24.x is required. ESLint stays on 9.x until `eslint-config-next`'s React, import and jsx-a11y plugins support ESLint 10.

## Architecture

This is a **Next.js portfolio site using the Pages Router** (not App Router). All content is static: no API routes, no server-side data fetching.

### Routing & Pages

Pages live in `pages/` and map directly to routes:
- `_app.tsx`: global stack. `ThemeProvider` → font CSS variables (`<style jsx global>`) → Main Layout → Page, plus Vercel Analytics. Imports `styles/globals.css`.
- `_document.tsx`: HTML document shell
- `index.tsx`: home (name, 3D car, work, volunteering, tools, contact)
- `about.tsx`: experience, education, certifications
- `freelancing.tsx`: client work
- `personal-projects.tsx`: academic and personal work
- `personal-projects/one1-render.tsx`: the One:1 studio render, beside the live model
- `tools/index.tsx`, `tools/chord-converter.tsx`: small utilities

Never put tests or other non-page modules in `pages/`; every file there becomes a route.

### Layout System

- `components/layouts/main.tsx`: wraps every page; NavBar, Footer, and default `<Head>` metadata
- `components/layouts/article.tsx`: page wrapper; sets `<title>` when given a `title`
- `components/headings.tsx`, `components/section.tsx`, `components/timeline.tsx`: the spec-sheet vocabulary (titles, a titled section with data beside it, dated rows)

### Content

- `lib/data.ts`: experiences, education, certifications, about blurb, socials
- `lib/home/*`: home roles, timeline entries and social links
- `lib/projects/data.ts`: projects; `lib/projects/catalog.ts` groups them and decides which links are safe (`page` for a page on this site, `url` for an external one)
- `lib/home/model-spec.ts`: the car model's triangle count and paint, for the render page; the count is checked against the `.glb` by a test
- `lib/tools/data.ts`: tools listed on `/tools`
- `lib/navigation.ts`: nav bar and mobile menu entries

### Theming

Tailwind CSS v4 with shadcn/ui (base-nova style on Base UI). Tokens live in `styles/globals.css`:
- Instrument-panel look: neutral paper and ink, one amber accent (`--signal`: `#8a5200` light, `#ffb000` dark)
- Fonts (via `next/font`, set as CSS variables in `lib/fonts.ts`): IBM Plex Sans for headings and text, IBM Plex Mono only for data (the `data` utility)
- Dark/light toggling via `next-themes` with the `class` attribute; dark is the default
- shadcn components live in `components/ui/`; add more with the shadcn CLI. Base UI uses a `render` prop instead of `asChild`.

### 3D Model Viewer

The home page shows the Koenigsegg One:1 (`public/koenigsegg-one.glb`) in `components/home/car-figure.tsx`, and the studio render page shows it again:
- `components/car/`: the viewer set up for this model, and its CC BY credit. Use both wherever the car appears.
- `components/model-viewer.tsx`: React shell. Shows a poster image until the model loads; keeps the poster when WebGL is missing or loading fails.
- `lib/model-viewer/stage.ts`: `ModelStage` owns the scene, turntable orbit controls, render loop and cleanup.
- `lib/model-viewer/framing.ts`: fits the camera so the model never clips at any orbit angle.
- `lib/model-viewer/adapters.ts`: the WebGL-specific pieces (renderer, light probe, GLTF loader with meshopt).

The `.glb` is built from the original Sketchfab export, which is too large to serve:

```bash
npm run optimize-model -- original.glb public/koenigsegg-one.glb --ratio 0.12 \
  --drop-material studio_materal --paint "base_paint=#007BA7"
```

After changing the model, regenerate `public/images/home/koenigsegg-poster.png` from a real render at the rest pose so the poster and live view line up. The model is CC BY 4.0; keep the attribution in the figure caption.

### Background Video

Every page except the home page and the One:1 render page plays a silent loop of the car behind the content.
- `lib/backdrop.ts`: decides which routes have it. The footer credits the model on the same routes.
- `components/car/car-backdrop.tsx`: the video, the scrim over it and the pause button. It waits for a click when the visitor prefers reduced motion or saves data (`lib/motion.ts`).
- `--scrim-thin`, `--scrim-thick` and `--backdrop-brightness` in `styles/globals.css` set how much shows through. A test holds text to 4.5:1 contrast at the thin end.
- Encode a replacement with its highlights capped at 72% of white (`curves=all='0/0 0.5/0.5 1/0.72'` in ffmpeg); the contrast test relies on it. Keep the `.webm`, the `.mp4` and the poster in step.

### Testing

Vitest + jsdom + Testing Library. Tests live in `tests/`, mirroring the source tree. `npm run coverage` enforces 100% statements, branches, functions and lines over `components/`, `lib/` and `pages/`.
- Write tests from the spec in each function's doc comment, not from the implementation.
- `tests/setup.ts` mocks `next/font/google` and `next/head`, and stubs `matchMedia`, `ResizeObserver` and `IntersectionObserver`.
- `vitest.config.mts` turns image imports into `StaticImageData` so `next/image` works.

### Key Conventions

- **Path alias:** `@/*` maps to the repo root
- **Page transitions:** none; Next scrolls to the top on navigation
- **Links:** `components/text-link.tsx` keeps internal routes in the app and opens external sites in a new tab with `rel="noopener noreferrer"`.
- **Icons:** `react-icons` for the theme toggle and menu, `lucide-react` inside shadcn components
