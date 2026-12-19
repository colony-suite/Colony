# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Read first

- [`README.md`](README.md): what Colony is, repository layout, links to the designs.
- [`DEVELOPMENT.md`](DEVELOPMENT.md): setup, workflow, **naming rules for issues, branches, PRs and
  commits**, and the folder structure. Follow it for every branch and PR you create.
- [`colony-fe/README.md`](colony-fe/README.md): the Angular app.
- [`design/README.md`](design/README.md): the design sources. They are the source of truth for
  layout, copy, colour, type and animation.

## Commands

Run from `colony-fe/`:

```bash
npm start                                     # dev server, :4200
npm run build                                 # production build, must pass
npm test                                      # Vitest via ng test
npx ng test --include src/app/app.spec.ts     # single spec file
```

## Architecture

- Angular 22, standalone components, no backend yet. Deployed as a static bundle (VPS now, Lodge later).
- `src/app/` is split into `core/` (services, config, data), `components/<name>/` (shared UI) and
  `pages/<name>/` (routed screens, lazy-loaded from `app.routes.ts`). One folder per component, with
  its `.ts`, `.html` and `.css` together. Pages are added per issue, so `pages/` may not exist yet.
- Theme: a `light` or `dark` class on `<html>`, set by `ThemeService` and by the inline script in
  `index.html` (keep the two in step). The choice is saved in `localStorage` under `colony-theme`.
  Tokens are CSS variables in `src/styles.css`.
- In component CSS never write `.dark .x`: Angular's scoping stops it matching. Use `:host-context(.dark) .x`.
- Placeholders (GitHub, installer URL) belong in `src/app/core/site.config.ts`. Login and signup forms
  are inert until the shared Colony account exists, and this site only links to it.

## Brand

- Logo: lodge-lines mark. SVGs are in `design/logos/` and `colony-fe/public/logos/`.
- Slate & Clay: slate `#33404A`, clay `#C77D5B`, water `#9DB0BA`, off-white `#F7F4F0`, dark
  background `#1C2329`, dark clay `#D38C6A`, dark water `#6B7F8A`.
- Fonts: Fraunces for headings, Inter for body, JetBrains Mono in the terminal.

## Conventions that are easy to get wrong

- Branches are `colony-issue-<number>-<kebab-description>`, PR titles are
  `COLONY-ISSUE-<number>: <Description>`, and PRs target `develop`. Details are in `DEVELOPMENT.md`.
- Product is pre-release: install and docs sections stay marked "Coming soon" until they are real.
- License is planned as MIT, but there is no `LICENSE` file yet.
