# Cafe Template (`House Cafe & Kitchen` — Philippine Cafe Edition)

A clean, lightweight, multi-page HTML, CSS, and vanilla JavaScript template built for **Philippine specialty cafes, coffee shops, bakeries, and neighborhood restaurants** (localized out of the box for **Cagayan de Oro, Philippines** with `₱` PHP pricing and `Asia/Manila` PHT live hours). No build step or framework required—ready to customize and deploy directly to GitHub Pages.

## Pages Included
- **`index.html`** — Home hero, 3 Cafe & Kitchen pillars, live PHT open/closed badge, and a House Favorites row.
- **`menu.html`** — Filterable Philippine cafe menu (Spanish Latte, Sea Salt Cream Latte, Ube Cream Latte, Davao Tablea Tsokolate, Calamansi Espresso Tonic, Ensaymada, Ube Cheese Pandesal, and All-Day Silog bowls) with drink customizer modal and persistent Order Bag.
- **`origins.html`** — Philippine coffee & cacao origins explorer (*Bukidnon Highland*, *Mt. Apo*, *Sagada Highland*, and *Davao Heirloom Tablea*) with animated tasting meters and SVG sensory chart.
- **`craft.html`** — Brew guide (*Highland Pour-Over* vs. *Mindanao Espresso*) with ratios, steps, and an interactive guided brew timer.
- **`visit.html`** — Cagayan de Oro location, live `Asia/Manila` (PHT) open/closed hours, table reservation request form, and newsletter signup.

## How to Customize for Your Cafe or Restaurant
1. **Update Brand, Hours & Story**: Edit [`data/cafe.json`](./data/cafe.json) to change your cafe name, tagline, location, timezone, hours, roasts/origins, and brew guide.
2. **Update Your Menu**: Edit [`data/menu.json`](./data/menu.json) to replace categories, dishes, drinks, prices, customization options, and thumbnail images.
3. **Swap Colors & Fonts**: Adjust the `:root` CSS variables at the top of [`styles.css`](./styles.css) (`--bg-canvas`, `--matcha-accent`, `--font-display`, `--font-sans`).
4. **Replace Visuals**: Drop your own photography or illustrations into `assets/menu/` (one 4:3 picture per item) and `assets/scenes/` (hero, home cards, brew guide, interior), then update the paths in `data/cafe.json` and `data/menu.json`.
5. **Pick House Favorites**: List the item ids you want on the home page under `favorites` in `data/cafe.json`.

## Local Preview & Deployment
- **Run locally**: Serve the folder with any static server (for example `npx serve .` or `python -m http.server 8000`).
- **Deploy free on GitHub Pages**: Go to **Settings → Pages → Deploy from a branch**, pick `main` and `/ (root)`, and save.
