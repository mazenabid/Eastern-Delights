# Eastern Delights
## Desktop View
<div align=center>
<img width="600" height="310" alt="getsitecontrol__convert-video-to-gif__free-2 copy 9" src="https://github.com/user-attachments/assets/4041bc34-bf5e-455b-9f19-07b9e0861bcf" />
</div>

## Mobile View
<div align=center>
<img width="600" height="854" alt="getsitecontrol__convert-video-to-gif__free-2 copy 8" src="https://github.com/user-attachments/assets/bb245a56-4dff-4a2d-bab0-0c2e3e4068f8" />
</div>


The storefront for our family bakery — a menu of Eastern sweets and pastries that customers can browse and order from over WhatsApp.

Built from scratch with vanilla JavaScript and Vite, no front-end framework.

**Live:** _https://eastern-delight.netlify.app/_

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
