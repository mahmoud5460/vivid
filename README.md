# vivid

A static site for **vivid**, a small Alexandria workshop that 3D-prints lampshades, table lamps and desk pieces. Arabic first, full English version, orders by WhatsApp only.

This is a **working demo**: the structure, design and code are final enough to deploy, but the products, prices, photos and policy text are placeholders. See [Demo vs real](#demo-vs-real).

## Viewing it

- Open `index.html` in a browser (everything works from the file system, fonts included), or
- serve the folder: `python3 -m http.server 8000` and open `http://localhost:8000/`.

It also works from a GitHub Pages project subpath, because every link and asset path is relative.

## What's in here

```
index.html                 home: hero, why printed, product grid, room band, WhatsApp CTA
shop.html                  all 20 designs with category filters
product-<slug>.html        one page per design (20 of them)
about.html                 the workshop, how a piece is made, materials and sizes
returns.html               returns and exchange policy
faq.html                   eight questions
contact.html               WhatsApp + workshop details
404.html                   not-found page
favicon.svg                logo mark
robots.txt
CREDITS.md                 every photo, with its source URL and licence
assets/css/style.css       all styling (design tokens at the top)
assets/js/site.js          config, language switch, filters, WhatsApp links
assets/js/                 no other scripts
assets/fonts/              self-hosted woff2 (Instrument Serif, Instrument Sans, IBM Plex Sans Arabic, Amiri)
assets/img/                hero, room photos, og image, icon, products/
```

No framework, no build step, no npm. Plain HTML, CSS and JavaScript.

## The WhatsApp number

There is **one** place to set it: the top of `assets/js/site.js`.

```js
const WHATSAPP_NUMBER = "";
```

- Format: digits only, with country code, no `+` and no spaces, e.g. `201012345678`.
- While it is empty, every order button still renders normally but takes the visitor to `contact.html#whatsapp`, which says the number is coming shortly. No broken `wa.me` links, and no placeholder digits anywhere a customer can see.
- When it is filled in, the header button, the drawer button, the hero button, the closing CTA and every product page button start opening WhatsApp with a prefilled message naming the design and its price.

## Languages

Arabic is the default and the document is `dir="rtl"`. The `ع / EN` switch in the header flips language and direction, remembers the choice in `localStorage`, and updates the page title and description too. `?lang=en` (or `?lang=ar`) forces a language for a single link.

Every visible string carries both languages as `data-ar` / `data-en` attributes, so editing copy means editing the attribute pair, not a translation file.

## Editing content

- **Prices, sizes, descriptions, product names:** edit the matching `product-<slug>.html` and the card for it in `shop.html` / `index.html`.
- **Adding a design:** copy a `product-*.html` file, change the text and the image, then add a matching card block to `shop.html` (and `index.html` if it should be featured).
- **Colours and type:** the tokens are at the top of `assets/css/style.css` (`--bg`, `--card`, `--accent`, `--text`, …).

## Demo vs real

Placeholder, to be replaced before launch:

| What | Status |
| --- | --- |
| The 20 products | Invented for the demo. Names, one-line descriptions, sizes and materials are plausible, not real. |
| Prices | Made up, in the range the old site sells at (roughly 800–3,400 EGP). |
| Photos | Free Pexels photos, downloaded into `assets/img/`. They show lamps in real rooms, but they are not Mahmoud's pieces. Every source URL is in `CREDITS.md`. |
| WhatsApp number | Empty on purpose, set by the owner later. |
| Shipping cost and delivery time | Not stated anywhere as a number; the site says they are agreed in the conversation. |
| Returns policy | Written as a normal 14-day policy, but it is a draft that needs the owner's decision (and ideally a legal read). |
| Workshop address and reply hours | "Alexandria" and Sat–Thu 11am–8pm are placeholders. |
| FAQ answers | Written to be sensible (5–7 days production, E14 warm LED not included, half up front). Confirm each before launch. |

Real and reusable: the brand name and palette, the layout and type system, the Arabic/English copy for the site itself (not the product data), the ordering flow, the page structure.

## Deploying to GitHub Pages

1. Put these files at the **root** of the repository (not in a subfolder).
2. Settings → Pages → deploy from branch, root folder.
3. After the first deploy, update two things to the real address:
   - `og:image` and add `og:url` in the `<head>` of every page (they are relative now, and some link previews want absolute URLs);
   - the commented `Sitemap:` line in `robots.txt`.
4. Replace the demo photos and set `WHATSAPP_NUMBER`.

## Licences

Photos: Pexels License (see `CREDITS.md`). Fonts: SIL Open Font License, self-hosted from Google Fonts.
