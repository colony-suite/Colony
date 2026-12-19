# Development

How we work in this repository. The conventions below are the ones already used in issues #2 to
#10 and PRs #1, #7 and #9, so follow them rather than inventing new ones.

## Setup

Needs Node 20 or newer (developed on Node 26) and npm.

```bash
cd colony-fe
npm install
npm start                                     # dev server, http://localhost:4200
npm run build                                 # production build into dist/colony; must pass
npm test                                      # unit tests (Vitest, via ng test)
npx ng test --include src/app/app.spec.ts     # one spec file
```

## Workflow

1. Open an issue.
2. Branch from `develop`.
3. Commit, push, open a PR into `develop`.
4. After review, merge. `main` is the stable branch and `develop` is merged into it for releases.

The first two PRs (#1, #7) went straight to `main`, because `develop` did not exist yet. From
PR #9 on, everything targets `develop`.

## Naming

### Issues

- Title: `COLONY-ISSUE: <Description>`, in sentence case, with no number. GitHub assigns the number.
  - `COLONY-ISSUE: Design the colony website`
  - `COLONY-ISSUE: Initial project setup (frontend)`
- Label: `colony`.
- Body: one short line is enough, for example `Using Angular 22`.

### Branches

- Format: `colony-issue-<number>-<short-kebab-description>`, all lowercase.
  - `colony-issue-8-fe-project-setup`
  - `colony-issue-10-upload-basic-project-files`
- The number is the issue the branch resolves. One issue, one branch.
- Branches created by tools keep their generated names, for example
  `add-claude-github-actions-<id>` and `claude/project-thread-<id>`. Do not copy those for
  hand-made branches.

### Pull requests

- Title: `COLONY-ISSUE-<number>: <Description>`, for example
  `COLONY-ISSUE-8: Initial fronted project setup`. The number matches the branch.
- Base: `develop`.
- Assign the PR to its author.
- Body: a short summary of what changed, as in PR #9 (`Used angular 22.`). Add `Closes #<number>`
  if you want the issue closed on merge.

### Commits

Short, plain summary of the change, for example `initial fe project setup`. Keep unrelated changes
in separate commits.

## Folder structure

```
.
├── .github/workflows/        Claude Code workflows
├── design/                   design sources (source of truth)
│   ├── website/              landing, Tools, Docs (+ tablet/phone previews)
│   ├── login-signup/         Pond scene log in / sign up
│   └── logos/                lodge-lines logo SVGs
├── colony-fe/                the website (Angular 22)
│   ├── public/               static files copied as-is
│   │   └── logos/            logo SVGs used by the app
│   └── src/
│       ├── index.html        fonts and the early theme script
│       ├── styles.css        Slate & Clay tokens (CSS variables), base styles
│       └── app/
│           ├── core/         services, config and data (theme, site config, tools)
│           ├── components/   shared UI, one folder per component
│           ├── pages/        routed screens, one folder per page
│           └── app.*.ts      root component, config and routes
├── CLAUDE.md                 guidance for Claude Code
├── DEVELOPMENT.md            this file
└── README.md                 project overview
```

Rules of thumb:

- One folder per component or page, holding its `.ts`, `.html` and `.css` together.
- Folder and file names are lowercase kebab-case (`site-nav/site-nav.ts`).
- Components are standalone. Pages are lazy-loaded from `app.routes.ts`.
- Anything shared by more than one page goes in `components/` or `core/`, not in a page folder.

## Code conventions

- The designs in `design/` win over taste: match their layout, copy, colour, type and animation.
- Colours and fonts come from the CSS variables in `colony-fe/src/styles.css`. Do not hard-code
  hex values in components unless the design does (for example fixed terminal colours).
- Dark mode is a `dark` class on `<html>`. In component CSS write `:host-context(.dark) .x`, never
  `.dark .x`, because Angular's style scoping stops the latter from matching.
- Honour `prefers-reduced-motion` for every animation.
- Breakpoints: 1024, 860 and 640 px. Check pages at 1440, 834 and 390 px wide.
- Placeholders such as the GitHub and installer URLs live in `core/site.config.ts`.
- Run `npm run build` and `npm test` before opening a PR.
