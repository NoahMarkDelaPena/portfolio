# Portfolio — Noah Mark Dela Peña

Personal site. Single page, hairline aesthetic: white paper, thin grey strokes,
isometric line figures drawn in SVG instead of stock illustration.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19 |
| Styles | Tailwind CSS 4 (CSS-first config, no `tailwind.config.ts`) |
| Type | Geist Sans / Geist Mono / Instrument Serif |

## Run it

Uses **pnpm** (pinned via `packageManager` in `package.json` — `corepack enable`
picks it up automatically).

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build
pnpm lint
```

## Where things are

```
app/globals.css      design tokens (--ink, --rule, --hl-*) + hairline figure classes
app/layout.tsx       fonts, metadata
app/page.tsx         the whole page
components/figures.tsx  2:1 isometric engine + the five figures
content.ts           all copy, projects and design files
```

### Editing content

Everything the site says lives in `content.ts` — bio, projects, design files,
capabilities. No CMS, no markdown pipeline. Change the array, the page follows.

### The figures

`components/figures.tsx` holds a ~60-line isometric engine: a `project()`
function (2:1 dimetric, `+x` right-down, `+y` left-down, `+z` up), a `Box`,
a dashed `Riser` and a `Dot`. Figures are composed from model-space
coordinates, so moving a plate is changing one number, not redrawing a path.

Stroke weight and colour come from CSS (`.hl .sil`, `.nf`, `.hi`, `.lo`,
`.dash` in `globals.css`) and follow the theme, so the figures invert cleanly
in dark mode.

To add a figure: compose `Box`/`Riser`/`Dot` inside a `Frame`, then set the
`box` viewBox to the projected bounds of your geometry.

## Theme

Light by default, dark via `prefers-color-scheme`. `data-theme="light"` or
`"dark"` on `<html>` pins it if a toggle is ever added.
