# MacOS 9 Themed Portfolio

![CI](https://github.com/Mohammad-Ali-Soomro/MacOS-9-themed-Portfolio/actions/workflows/ci.yml/badge.svg)

A retro-styled personal portfolio mimicking the classic Mac OS 9 look & feel, built with React, Vite, Tailwind CSS 4, and subtle motion effects via Framer Motion.

> Retro window chrome, pixel-era aesthetics, and smooth modern performance.

## Features
- Mac OS 9 inspired UI styling (window frames, title bars, buttons)
- Responsive layout
- React + Vite fast dev server
- Tailwind CSS utility styling (v4)
- Framer Motion animations
- Iconography via lucide-react & react-icons

## Screenshots
> Add screenshots or GIFs in `docs/` and reference them here.
- Placeholder: Classic window layout
- Placeholder: About dialog

```
/docs/
  screenshot-home.png
  screenshot-windows.png
```

## Tech Stack
| Layer        | Tech |
|--------------|------|
| UI Framework | React 18 |
| Build Tool   | Vite 5 |
| Styling      | Tailwind CSS 4, custom CSS (`src/macos9.css`) |
| Animation    | Framer Motion |
| Icons        | lucide-react, react-icons |

## Getting Started
### Prerequisites
- Node.js >= 18
- pnpm (recommended) or npm/yarn

### Install
```powershell
pnpm install
```

### Development
Start the dev server (hot reload):
```powershell
pnpm dev
```
Open the printed local URL (default: http://localhost:5173).

### Build
Create a production build:
```powershell
pnpm build
```
Build output goes to `dist/` (ignored by git).

### Preview Production Build
```powershell
pnpm preview
```

## Project Structure (trimmed)
```
root
├─ index.html
├─ app.jsx
├─ main.jsx
├─ MacOS9Portfolio.jsx
├─ src/
│  ├─ macos9.css        # Core retro styling
│  └─ tailwind.css      # Tailwind entry
├─ tailwind.config.js
├─ postcss.config.js
└─ vite.config.js
```

## Styling Notes
- Tailwind utilities are available globally via `src/tailwind.css`.
- Legacy look enhancements live in `src/macos9.css` (window borders, shadows, system colors).
- Consider extracting reusable window components for maintainability.

## Scripts
| Script      | Description |
|-------------|-------------|
| `pnpm dev`  | Start dev server |
| `pnpm build`| Production build |
| `pnpm preview` | Preview built assets |

## Deployment
Typical static hosting options:
- GitHub Pages (upload `dist/` after `pnpm build`)
- Netlify / Vercel (auto-detect Vite) — set build command `pnpm build` and output directory `dist`.

## Potential Improvements
- Add draggable / resizable window components
- Theme switch (Classic / Platinum variations)
- Accessibility audit (focus outlines, ARIA roles)
- Dark mode (even if not era-authentic)
- Reduce bundle size via dynamic imports if needed

## Contributing
Open a PR or issue with enhancement ideas. Keep the retro aesthetic consistent.

## License
Released under the [MIT License](LICENSE).

## Acknowledgements
Inspired by classic Macintosh UI design guidelines.

---
Feel free to request additions (screenshots, component docs, CI workflow).
