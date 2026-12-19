# Colony website (`colony-fe`)

Home site for Colony, a family of open-source developer tools. Angular 22, no backend yet.
Designs live in `../design/` and are the source of truth for layout, copy and colour.

## Run

```bash
npm install
npm start          # dev server at http://localhost:4200
npm run build      # production build into dist/colony
npm test           # unit tests (Vitest); one file: npx ng test --include src/app/app.spec.ts
```

## Pages

| Route | What |
|---|---|
| `/` | Landing: hero, tool map, build order, install, CTA |
| `/tools`, `/docs` | "Coming soon" |
| `/login`, `/signup` | Pond scene; no backend, so the forms do nothing yet |

## Code layout

```
src/app/
  core/         config, tool data, theme service, password rules
  components/   shared UI, one folder each: icon, logo-mark, site-nav, site-footer
  pages/        routed screens, one folder each: landing, coming-soon, auth
```

## Config

- GitHub and install links: `src/app/core/site.config.ts` (placeholders).
- Tool list and statuses: `src/app/core/tools.ts`.
- Theme: light/dark via CSS variables in `src/styles.css`, class on `<html>`, choice saved in `localStorage` (`colony-theme`).
- Logos: `public/logos/` (copied from `../design/logos/`).
