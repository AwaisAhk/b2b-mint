# B2BMint — From Identity to Digital Experience

Case-study site and Behance assets for the B2BMint brand identity, logo, brand guide and website UI/UX, designed in Figma by Muhammad Awais. Live website: https://b2bmint.com/

## View it
- **Quickest:** open `open-me/index.html` in Chrome (double-click). Keep the `open-me` folder together.
- **Developer mode:** `npm install` then `npm run dev` (http://localhost:5173).
- **Rebuild:** `npm run build` (for hosting, output in `dist/`) or `npm run build:offline` (refreshes `open-me/`).

## Deploy to GitHub Pages
1. Push this folder to a repository's `main` branch.
2. GitHub → Settings → Pages → Source: **GitHub Actions**.
3. `.github/workflows/deploy.yml` builds and publishes on each push. `base: './'` makes it work at any repository path.

## Stack and motion
React, Vite, Framer Motion, Lenis. Fonts are bundled. Intro loader, split-text reveals, scroll-scrubbed text, counters, parallax, clip-path image reveals, tilt cards, magnetic buttons, marquees, pinned homepage scroll-through, pinned horizontal galleries, hover-scrolling page previews, custom cursor. `prefers-reduced-motion` is respected; phones get swipe galleries.

## Behance
Cover: `behance/cover/`. Boards: `behance/presentation-graphics/` (upload 01 → 09). Add text modules for your role, Figma, and a credit that a developer implemented the site. Link https://b2bmint.com/.

## Accuracy notes
Logo, #44CA89, #D4FC4C, black and white come from the supplied files. Monochrome logos are recolours. No mobile screenshots or motion files were supplied, so there is no Responsive or Motion chapter yet.
