# Kopi Senja — Coffee Shop Website Template

A complete, lively coffee shop website — not just a landing page. Built with plain HTML, CSS, and JavaScript. No framework, no build step. Open `index.html` or deploy to any static host.

**Live demo:** https://elskyx.github.io/kedai-kopi/

## Features

- **Home** — hero, live open/closed status from opening hours, promo countdown, sticky signature menu, testimonials, and tiered package pricing.
- **Full menu** — 18 sample items with category filters, live search, and a detail modal (temperature, sugar level, quantity).
- **Cart** — slide-in drawer, quantity editing, automatic totals, `localStorage` persistence, and checkout that composes a formatted WhatsApp order.
- **Table reservations** — name/date/time/guests/area form sent as a WhatsApp message, with weekly hours and today highlighted.
- **Gallery lookbook** — staggered cafe atmosphere grid.
- **About + FAQ** — cafe story, stats, smooth single-open FAQ accordion, WhatsApp chat path.
- **Mobile-first** — app-style bottom navigation, sticky CTA, responsive 320–1440px, respects `prefers-reduced-motion`.
- **Design** — editorial typography (Newsreader + Archivo), cream/black palette with one burnt-orange accent, giant footer wordmark.

## Customize

1. **Cafe name** — find-and-replace `Kopi Senja` in `index.html` (logo, headings, footer wordmark, `<title>`).
2. **WhatsApp number** — replace the `WA` constant at the top of `app.js` (`6280000000000`) with the cafe number in international format without `+`, and update the `wa.me/6280000000000` links in `index.html`.
3. **Menu** — edit the `MENU` array in `app.js`: name, category (`kopi` / `nonkopi` / `makanan` / `paket`), price, photo, description.
4. **Address & hours** — address lives in the hero, reservation page, and footer of `index.html`; hours are the `HOURS` array in `app.js` (Mon–Sun), and open/closed status follows automatically.
5. **Photos** — replace files in `assets/` with your own cafe photos and update filenames in `index.html` and `app.js`.
6. **Colors** — change the CSS variables in `:root` in `style.css` (`--paper`, `--ink`, `--accent`, `--dark`).

Deploy by uploading the repo contents to GitHub Pages, Netlify, Vercel, or any static host. No build process.

## File structure

```
index.html   — all pages (home, menu, gallery, reservations, about) + footer
style.css    — all styling and animation
app.js       — menu data, cart, reservations, open status, countdown, FAQ
assets/      — menu/gallery photos and fonts
README.md    — this file
```

## Notes

- All names, menu items, prices, testimonials, WhatsApp number, and address in this demo are **sample data**. Replace them before real use, and check photo licences before commercial use.
- Built by [Zennn Dev](https://github.com/elskyx). Contact: Telegram [@elskyyyx](https://t.me/elskyyyx) · Instagram [@zennndev.id](https://instagram.com/zennndev.id)

## Forking & Use Permission

Forking, copying, redistributing, or reusing this project requires prior written permission from Rizky Dwi Putra Piliang (elskyx / Zennn Dev). Contact: Telegram @elskyyyx or Instagram @zennndev.id.

