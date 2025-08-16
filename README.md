# E‑Commerce Dashboard (Angular)

A responsive, accessible **E‑Commerce Dashboard** built with **Angular 18 (standalone)**.  
Features modern UI, stats, recent orders table (sortable), and a sales chart (Chart.js). Designed with **responsive layout**, **cross‑browser compatibility**, and **light/dark theme**.

## Tech
- Angular 18 (standalone components)
- SCSS
- Chart.js for line chart
- GitHub Actions for **GitHub Pages** deploy

## Quick Start
```bash
npm install
npm start # ng serve --open
```
Build:
```bash
npm run build
```
The production build is output to `dist/ecommerce-dashboard`.

## Deploy to GitHub Pages (CI)
1. Push to a GitHub repo.
2. In your repo: **Settings → Pages → Source: GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/deploy.yml` will build & publish the site.

> The build script passes `--base-href ./` to support GitHub Pages.

## Customize
- Update KPIs in `src/app/app.component.html` (Stat Cards).
- Edit table data in `orders-table.component.ts`.
- Modify chart data in `sales-chart.component.ts`.
- Adjust colors in `src/styles.scss`.
- Add sections or routes as needed.

## Accessibility
- Semantic markup, keyboard-friendly controls, and good color contrast.
- Skip‑to‑content link in navbar.

## License
MIT
