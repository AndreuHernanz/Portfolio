# Andreu Hernanz — Portfolio

Professional portfolio for Andreu Hernanz (Full Stack Developer with a Game Development
background). Built with Next.js (App Router) + TypeScript + Tailwind CSS v4.

## Design baseline

These are the standing design rules for this project. Check them before writing or
changing any UI, and follow them unless I explicitly ask otherwise.

### Theme
- **Dark theme only.** Colors come from the `@theme` tokens in `app/globals.css`
  (`bg`, `surface`, `surface-2`, `border`, `text`, `muted`, `accent`, `accent-2`).
  Use those tokens (e.g. `bg-surface`, `text-muted`, `border-border`) — do not hardcode
  hex values in components.
- **Animated accent.** The accent color is not static — `--color-accent` and
  `--color-accent-2` are derived from an animated `--accent-hue` (registered via
  `@property`) that cycles the full color wheel over a very long loop (900s). Any element
  using `accent`/`accent-2` drifts through the spectrum automatically. To recolor the
  site, change the hue math / offsets in `app/globals.css`, not individual components.
  The loop pauses under `prefers-reduced-motion`.

### Corners
- **No rounded borders on panels, cards, or containers.** Use sharp (square) corners.
- Buttons, nav items, and chips/tags are also kept square for a consistent geometric look.
- The only exception is small decorative dots (e.g. timeline markers), which may be circular.
- In practice: avoid `rounded-*` classes. If a genuinely circular element is needed, that's fine.

### Typography
- **Font: Geist** (a neutral, Helvetica-like grotesque — professional and elegant; do not
  use Outfit), loaded via `next/font/google` in `app/layout.tsx` and exposed as the
  `--font-geist` CSS variable, wired into `body` in `app/globals.css` with a Helvetica
  fallback stack. Geist Mono is available as `font-mono` for numbers/labels if needed.
- Do not add raw `<link>` tags for fonts — use `next/font` so fonts are self-hosted.

## Conventions
- All CV / profile content lives in `lib/data.ts`. Update content there, not in components.
- Pages: `app/page.tsx` (landing), `app/cv/page.tsx` (CV). Shared UI in `components/`.
- Keep the landing page minimal — the project showcase will fill it later.

## Commands
- `npm run dev` — dev server (port 4444: http://localhost:4444)
- `npm run build` — production build (run to verify changes compile)
