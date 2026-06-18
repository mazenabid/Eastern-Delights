# Eastern Delights

The storefront for our family bakery — a menu of Eastern sweets and pastries that customers can browse and order from over WhatsApp.

Built from scratch with vanilla JavaScript and Vite, no front-end framework.

**Live:** _add your Netlify URL here_

## Features

- **Dynamic menu** rendered from a single data file and grouped into collapsible categories (expand / shrink all)
- **Bilingual** English / Arabic with right-to-left text handling
- **Add-to-basket** quantity steppers on each item, with an order summary and total before sending
- **WhatsApp ordering** — *Complete Order* opens a panel for pickup date, time and notes, then sends a clean prefilled message. No backend, no third-party checkout
- **Per-item photos** with an automatic category fallback when an image is missing
- **Responsive** layout and **accessible** markup — semantic HTML, ARIA landmarks, native `<dialog>`

## Built with

- Vanilla JavaScript (ES modules) — DOM rendering, event delegation, no framework
- HTML5 & CSS3 — CSS Grid, Flexbox, custom responsive design
- [Vite](https://vitejs.dev/) — multi-page build tooling
- Deployed on [Netlify](https://www.netlify.com/)

## Project structure

```
home.html / index.html / contact.html / item.html   pages: home, menu, contact, item detail
data.js          the full menu — items, prices, Arabic names
index.js         menu rendering, basket, and the WhatsApp order panel
menu-media.js    per-item image paths with category fallbacks
index.css        all styles
public/menu/     item photos, served at /menu/<slug>.jpg
images/          source photos
link-images.mjs  syncs images/ -> public/menu/
```

## Run locally

```bash
npm install
npm run dev
```

## Build & deploy

```bash
npm run build      # outputs static files to dist/
```

Deployed on Netlify via `netlify.toml` — build command `npm run build`, publish directory `dist/`.

## Updating the menu

- Edit `data.js` to add or change items and prices.
- Drop a photo into `images/` named after the item, then run `node link-images.mjs` to publish it.
