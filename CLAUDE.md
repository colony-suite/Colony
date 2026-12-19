# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Run from `colony-fe/` (the Angular app; `design/` at the repo root holds the design sources and is the source of truth):

```bash
npm start                                        # dev server, :4200
npm run build                                    # production build, must pass
npm test                                         # Vitest via ng test
npx ng test --include src/app/app.spec.ts        # single spec file
```

## Architecture

- Layout of `src/app/`: `core/` (config, tool data, theme service, password rules), `components/<name>/` (shared UI: icon, logo-mark, site-nav, site-footer), `pages/<name>/` (routed screens). One folder per component, with its `.ts`, `.html` and `.css` together.
- Standalone components, lazy routes in `src/app/app.routes.ts`. `/tools` and `/docs` share one `ComingSoon` component fed by route data. `/login` and `/signup` share `Auth` (`data.mode`).
- Theme: class `light`/`dark` on `<html>`, set by `ThemeService` and an inline script in `index.html` (keep the two in step). Tokens are CSS variables in `src/styles.css`.
- In component CSS, never write `.dark .x`: Angular's scoping stops it matching. Use `:host-context(.dark) .x`.
- Placeholders (GitHub, installer URL) live in `src/app/core/site.config.ts`. There is no backend; the auth forms are inert.

## What this is

Colony is the home site for a family of open-source developer tools, each its own project. The tagline is "Every tool, one home."

- The site introduces the tools (Cache, Kit, Pond, Lodge and more) and shows the build order. Cache is being built first.
- It will offer the installer once that exists, and links to the shared Colony account login.
- Install and docs sections are marked "Coming soon" until they're real.
- Pages: Landing, Tools, Docs, and Login/Signup via the shared Colony account. The account itself lives outside this repo, so this site only links to it.
- License: MIT (my pick, since the brief left it open). There is no `LICENSE` file yet.

## Stack

Angular 22. Deploy to a VPS now and to Lodge later, so the build stays a static bundle.

## Brand

- Logo: the "lodge-lines" mark. SVGs go in `public/logos/`.
- Palette, Slate & Clay:

  | Token | Hex |
  |---|---|
  | slate | `#33404A` |
  | clay | `#C77D5B` |
  | mist | `#9DB0BA` |
  | paper | `#F7F4F0` |
  | dark | `#1C2329` |

  The names are mine, so rename them to whatever the designs call them. Dark mode uses `#1C2329`.
- Fonts: Fraunces for display and Inter for body text.

## Planned layout

- `src/`: site source
- `public/logos/`: logo SVGs
- `docs/`: documentation content
- `README.md`: should link to the designs (currently empty)
