# B S Siddhartha — Portfolio

> A Vite + React portfolio site presenting applied AI, computer vision, macOS and full-stack work, built for recruiters and collaborators.

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB) ![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-22272E?logo=githubpages&logoColor=white) ![MIT](https://img.shields.io/badge/license-MIT-brightgreen) ![Status](https://img.shields.io/badge/status-active-brightgreen)

[Live site](https://siddhu-123.github.io/portfolio/)

## At a glance

| | |
|---|---|
| **What** | Single-page portfolio with 25 projects, coursework, 15 skill domains and 6 role profiles |
| **Stack** | React 19, Vite 8, Tailwind CSS 4, lucide-react icons |
| **Status** | Active — published on GitHub Pages |
| **Run it** | `pnpm install && pnpm dev`, then open http://localhost:5173/portfolio/ |

## Features

- Project cards generated from `src/data/projects.js`, with derived category counts and status labels.
- Search across titles, tech, summaries and statuses; press `/` to focus the search box.
- Detail dialog with keyboard navigation (arrow keys, Escape, focus trap), related projects and local video walkthroughs.
- Coursework, skills, experience and focus-profile sections rendered from `src/data/dossier.js`.
- Hero statistics computed from the data: total projects, completed, in progress/prototype and live/published.
- Day/night theme persisted in `localStorage`, with an inline script to avoid a flash on first paint.
- Pixo-inspired styling: hard shadows, stroked wordmark and responsive cards.

## Progress

| Area / Feature | Status | Notes |
|---|---|---|
| Project catalogue and category filters | ✅ Done | 25 entries in `src/data/projects.js`; counts derived at render time |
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

## Project structure

```text
portfolio/
├── index.html            # App shell, fonts and theme bootstrap
├── vite.config.js        # React plugin and /portfolio/ base path
├── tailwind.config.js    # Theme colours and font families
├── src/
│   ├── App.jsx           # Theme state and page section layout
│   ├── main.jsx          # React root entry point
│   ├── components/       # Hero, projects, skills and other sections
│   └── data/             # Project and dossier content
├── public/media/         # Local posters and walkthrough videos
└── .github/workflows/    # GitHub Pages build and deploy job
```

## Configuration

- `base: '/portfolio/'` in `vite.config.js` makes assets resolve under `https://<user>.github.io/portfolio/`. If the repository is renamed, update this value and `homepage` in `package.json`.
- Pushing to `main` builds with Vite and publishes `dist/` through GitHub Pages. Pages must be set to Source: GitHub Actions.
- `src/data/projects.js` holds the 25 projects with categories, status, metrics, resume bullets and public links; category lists and counts are derived from it.
- `src/data/dossier.js` holds coursework, the 15 skill domains, experience and the 6 focus profiles.
- Private `file://` evidence paths from the LaTeX dossier are deliberately omitted; only public URLs are kept (live app, GitHub, Chrome Store, Behance).
- Status labels are written to keep claims accurate: patent-style draft (not granted), SA Water research-only, SMARTGUARD concept and no clinical deployment claims.
- `_quarantine/` holds pre-rebuild strays (`.pth` files, training JSON, WhatsApp jpeg, old `wiggle`/`lethimcook` experiments) and is git-ignored.

## Tech stack

- React 19 and React DOM 19 with Vite 8 and `@vitejs/plugin-react`.
- Tailwind CSS 4 with PostCSS and a custom colour/font theme.
- lucide-react for icons; Google Fonts (Nunito, ZCOOL QingKe HuangYou, JetBrains Mono).
- Plain JavaScript (ES modules); pnpm for package management.

## License

MIT. Site code is covered by [LICENSE](LICENSE); project descriptions and media describe the author's own work.
