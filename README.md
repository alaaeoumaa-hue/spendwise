# SpendWise 💸

A lightweight expense tracker with a **live donut chart** drawn on HTML Canvas — no charting library. Pure vanilla JS.

![Vanilla JS](https://img.shields.io/badge/built%20with-vanilla%20JS-2dd4bf) ![Canvas](https://img.shields.io/badge/charts-HTML%20Canvas-6c7bff)

## Features

- ➕ Add expenses with description, amount, and category
- 🍩 Real-time donut chart by category, rendered from scratch on `<canvas>`
- 🏷️ Six color-coded categories with a live legend & percentages
- 💰 Running total
- 🗑️ Delete any entry
- 💾 Persists to `localStorage`
- 📱 Responsive layout

## Run it

```bash
git clone https://github.com/<your-username>/spendwise.git
cd spendwise
open index.html
```

No dependencies, no build — just open the file.

## How the chart works

The donut is drawn manually with the Canvas 2D API: each category becomes an arc sized by its share of the total, then a center circle is punched out to create the donut hole. See `drawChart()` in [`app.js`](app.js).

## Deploy to GitHub Pages

Push to GitHub → **Settings → Pages** → deploy from `main` / root. Live at `https://<your-username>.github.io/spendwise/`.

## License

MIT
