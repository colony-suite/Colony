# Colony

> Every tool, one home.

Colony is a family of open-source developer tools, each its own project, named after the beaver:
Cache, Kit, Pond, Lodge and more. This repository is Colony's home site. It introduces the tools,
shows the build order, will offer the installer once it exists, and links to the shared Colony
account login.

**Status:** pre-release. Cache is being built first. The site's install and docs sections are
marked "Coming soon".

## Repository layout

| Path | What it holds |
|---|---|
| [`colony-fe/`](colony-fe/) | The website: Angular 22, no backend yet. See [`colony-fe/README.md`](colony-fe/README.md) |
| [`design/`](design/) | Design sources: website, login/signup and logos. The source of truth for layout, copy, colour and type |
| `.github/workflows/` | Claude Code GitHub workflows |

## Quick start

```bash
cd colony-fe
npm install
npm start        # http://localhost:4200
npm run build    # production build
npm test         # unit tests
```

## Designs

Live canvases (also listed in [`design/README.md`](design/README.md)):

- [Colony website](https://claude.ai/artifact/PTcX6P3aUk1eY6QbNPtPTf): landing, Tools and Docs
- [Colony login and signup](https://claude.ai/artifact/HJxHaqEma127tuySfmJ8Qq): Pond scene

Brand: lodge-lines logo (`design/logos/`), Slate & Clay palette, Fraunces for headings and Inter
for body text.

## Contributing

Issue, branch, PR and commit naming, plus the folder structure, are in
[`DEVELOPMENT.md`](DEVELOPMENT.md). Guidance for Claude Code is in [`CLAUDE.md`](CLAUDE.md).

## License

Open source. MIT is planned; a `LICENSE` file has not been added yet.
