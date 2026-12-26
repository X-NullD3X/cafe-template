# Cafe Template (`Linden Cafe & Kitchen`)

A clean, lightweight, multi-page HTML, CSS, and vanilla JavaScript template built for cafes, coffee shops, bakeries, tea houses, and neighborhood restaurants. No build step or framework required—ready to edit and deploy directly to GitHub Pages.

## Pages Included
- **`index.html`** — Home hero, 3 craft/kitchen pillars, live open/closed counter badge, and quick directory.
- **`menu.html`** — Filterable menu (categories + dietary tags + URL query filtering like `?category=coffee` or `?origin=house-blend`), drink customizer modal, and persistent Order Bag drawer.
- **`origins.html`** — Interactive roasts & tea origins explorer with animated tasting meters and SVG sensory chart.
- **`craft.html`** — Brew guide (*Pour-Over* vs. *Espresso*) with ratios, steps, and an interactive guided brew timer.
- **`visit.html`** — Location, live timezone-aware open/closed hours, table reservation request form, and newsletter signup.

## How to Customize for Your Cafe or Restaurant
1. **Update Brand, Hours & Story**: Edit [`data/cafe.json`](./data/cafe.json) to change your cafe name, tagline, location, timezone, hours, roasts/origins, and brew guide.
2. **Update Your Menu**: Edit [`data/menu.json`](./data/menu.json) to replace categories, dishes, drinks, prices, customization options, and thumbnail images.
3. **Swap Colors & Fonts**: Adjust the `:root` CSS variables at the top of [`styles.css`](./styles.css) (`--bg-canvas`, `--matcha-accent`, `--font-display`, `--font-sans`).
4. **Replace Visuals**: Drop your own photography or illustrations into `assets/` and `assets/thumbs/` and update the paths in `data/cafe.json` and `data/menu.json`.

## Local Preview & Deployment
- **Run locally**: Serve the folder with any static server (for example `npx serve .` or `python -m http.server 8000`).
- **Deploy free on GitHub Pages**: Go to **Settings → Pages → Deploy from a branch**, pick `main` and `/ (root)`, and save.
