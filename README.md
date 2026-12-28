<a id="readme-top"></a>

<div align="center">

<h1>B S Siddhartha — Portfolio</h1>

<p><b>A Vite + React portfolio site presenting applied AI, computer vision, macOS and full-stack work.</b><br/>
Built for recruiters and collaborators: 23 projects, coursework, 15 skill domains and 6 role profiles in one searchable page.</p>

<p>
  <a href="https://siddhu-123.github.io/portfolio/"><b>Live site</b></a> ·
  <a href="#features">Features</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#how-it-works">How it works</a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-20232A?logo=react&amp;logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&amp;logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&amp;logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/GitHub_Pages-22272E?logo=githubpages&amp;logoColor=white" alt="GitHub Pages" />
  <img src="https://img.shields.io/badge/status-active-brightgreen" alt="Status: active" />
  <img src="https://img.shields.io/badge/license-MIT-brightgreen" alt="License: MIT" />
</p>

</div>

<p align="center"><img src="docs/screenshots/portfolio-2026-12.jpg" alt="Portfolio site landing page" width="900" /></p>

## Highlights

- **Data-driven single page.** Project tiles and the opening status columns are derived from `src/data/projects.js`; category counts are computed at render time rather than hard-coded.
- **Keyboard-friendly browsing.** Search spans titles, tech, summaries and statuses, `/` focuses the search box, and the detail dialog supports arrow keys, Escape and a focus trap.
- **Local walkthroughs.** Detail dialogs include related projects and local video walkthroughs served from `public/media/`.
- **First-paint-safe theming.** The day/night theme is persisted in `localStorage` and bootstrapped by an inline script to avoid a flash on first paint.
- **Deployment reviewed.** Findings and fixes for the Pages workflow are recorded in `SECURITY-AUDIT.md`.

## Features

- Project tiles generated from `src/data/projects.js`, with derived category counts and status labels.
- Search across titles, tech, summaries and statuses; press `/` to focus the search box.
- Detail dialog with keyboard navigation (arrow keys, Escape, focus trap), related projects and local video walkthroughs.
- Coursework, skills, experience and focus-profile sections rendered from `src/data/dossier.js`.
- Opening screen sorts the projects by status (Live, Completed, In progress, Prototype); each column filters the project list.
- Day/night theme persisted in `localStorage`, with an inline script to avoid a flash on first paint.
- Design system: four colours, one typeface and a 4-column grid, in `src/shared/`.
- One header button to the separate photography site (`photosUrl` in `src/data/photos.js`).

## How it works

```mermaid
flowchart LR
  A["projects.js and dossier.js"] --> B["App.jsx and theme state"]
  B --> C["Opening screen by status"]
  B --> D["Project tiles and filters"]
  D --> E["Search and detail dialog"]
  E --> F["Local video walkthroughs"]
  B --> G["Coursework, skills and experience sections"]
  H["localStorage theme key"] --> B
  I["GitHub Pages workflow"] --> J["Published dist directory"]
```

`App.jsx` lays out the page sections and holds the selected status and open project; `src/shared/SiteHeader.jsx` owns the theme. `ProjectsSection` renders tiles from `src/data/projects.js`, derives category counts and drives the searchable detail dialog. `src/data/dossier.js` supplies coursework, the 15 skill domains, experience and the 6 focus profiles. The theme key is read before first paint by an inline script in `index.html`. Pushing to `main` builds with Vite and publishes `dist/` through GitHub Pages.

## Progress

| Area / Feature | Status | Notes |
|---|---|---|
| Project catalogue and category filters | ✅ Done | 23 entries in `src/data/projects.js`; counts derived at render time |
| Search and detail dialog | ✅ Done | Includes prev/next navigation and related projects |
| Coursework, skills, experience and focus sections | ✅ Done | Data lives in `src/data/dossier.js` |
| Theme toggle and first-paint handling | ✅ Done | `theme` key in `localStorage`, falls back to system preference |
| GitHub Pages deployment | ✅ Done | Push to `main` runs `.github/workflows/pages.yml` |
| Security review of deployment workflow | ✅ Done | Findings and fixes recorded in `SECURITY-AUDIT.md` |
| Enable Dependabot for GitHub Actions updates | ⏳ Planned | Suggested as a manual follow-up in `SECURITY-AUDIT.md` |

## Quick start

Prerequisites: Node.js 24 (as used by the Pages workflow) and pnpm 11 (`packageManager` is `pnpm@11.7.0`).

1. Install dependencies: `pnpm install`
2. Start the dev server: `pnpm dev`
3. Open http://localhost:5173/portfolio/ — the Vite `base` is `/portfolio/`.
4. Build for production: `pnpm build` (output goes to `dist/`).
5. Preview the build locally: `pnpm preview`.

<details>
<summary><b>Project structure</b></summary>

```text
portfolio/
├── index.html            # App shell, fonts and theme bootstrap
├── vite.config.js        # React plugin and /portfolio/ base path
├── src/
│   ├── App.jsx           # Page section layout, status filter and open project
│   ├── main.jsx          # React root entry point
│   ├── components/       # Hero, projects, skills and other sections
│   ├── data/             # Project and dossier content
│   └── shared/           # Design system, header and footer
├── public/media/         # Local posters and walkthrough videos
├── public/photos/        # Built photo site, generated from the separate sid_photos project
└── .github/workflows/    # GitHub Pages build and deploy job
```

</details>

## Configuration

- `base: '/portfolio/'` in `vite.config.js` makes assets resolve under `https://<user>.github.io/portfolio/`. If the repository is renamed, update this value and `homepage` in `package.json`.
- Pushing to `main` builds with Vite and publishes `dist/` through GitHub Pages. Pages must be set to Source: GitHub Actions.
- `src/data/projects.js` holds the 23 projects with categories, status, metrics, resume bullets and public links; category lists and counts are derived from it.
- `public/photos/` is the photography site, served at `/portfolio/photos/`. It is generated: run `pnpm build:portfolio` in `sid_photos`, never edit it by hand. In dev it opens at `/portfolio/photos/index.html`.
- `src/data/dossier.js` holds coursework, the 15 skill domains, experience and the 6 focus profiles.
- Private `file://` evidence paths from the LaTeX dossier are deliberately omitted; only public URLs are kept (live app, GitHub, Chrome Store, Behance).
- Status labels are written to keep claims accurate: patent-style draft (not granted), SA Water research-only and no clinical deployment claims.
- `_quarantine/` holds pre-rebuild strays (`.pth` files, training JSON, WhatsApp jpeg, old `wiggle`/`lethimcook` experiments) and is git-ignored.

## Tech stack

| Layer | Technology |
|---|---|
| UI | React 19 and React DOM 19 with Vite 8 and `@vitejs/plugin-react` |
| Styling | Plain CSS: `src/shared/system.css` and `src/index.css` |
| Fonts | Archivo (variable) from Google Fonts |
| Language and tooling | Plain JavaScript (ES modules); pnpm for package management |

## License

MIT. Site code is covered by [LICENSE](LICENSE); project descriptions and media describe the author's own work.

<p align="right"><a href="#readme-top">Back to top ↑</a></p>
