# Rewear: Mobile UI

Rewear is a mobile app concept that promotes **sustainable fashion** by encouraging people to **buy, sell and exchange pre-loved clothing**. Users can explore second-hand fashion, upload clothes they no longer wear and find affordable outfits, all through a simple, friendly interface.

This repository contains the UI design as a **clickable HTML/CSS prototype** of six core screens.

**Live demo:** `https://<your-username>.github.io/rewear-mobile-ui/` *(after enabling GitHub Pages, see below)*

![Rewear screens](docs/screens-overview.png)

---

## Screens

| # | Screen | What it does |
|---|--------|--------------|
| 01 | **Welcome** (`screens/welcome.html`) | Introduces the idea (buy, sell, swap) with a clear "Get started" call to action. |
| 02 | **Home / Explore** (`screens/home.html`) | Search, category chips, a "Swap, don't shop" banner and a grid of items listed nearby. |
| 03 | **Item detail** (`screens/item.html`) | Photos, price, size and condition tags, a seller card, a sustainability note, and *Offer a swap* / *Buy now* actions. |
| 04 | **List an item** (`screens/sell.html`) | Add photos, title, category, size and condition, then choose **Sell / Swap / Both**. The price field hides for swap-only listings. |
| 05 | **Swap request** (`screens/swap.html`) | "You give / You get" comparison, pick an item from your closet, choose a hand-over method and message the owner. |
| 06 | **Profile & impact** (`screens/profile.html`) | Listed / sold / swapped counts, tabs for listings, swaps and saved items, and pending swap status. |

All buttons and the bottom navigation link the screens together, so you can tap through the whole flow.

## User flow

```
Welcome → Home ─┬─> Item detail ─┬─> Buy now ──────> Profile
                │                └─> Offer a swap ─> Swap request ─> Profile
                ├─> Sell (List an item) ──────────────────────────> Profile
                └─> Bottom nav: Home · Sell · Swaps · Profile
```

## Design system

| Token | Value | Use |
|-------|-------|-----|
| Background | `#F5F4EE` | Warm off-white app background |
| Ink | `#16201A` | Text, primary buttons |
| Forest green | `#2E6B4A` | Brand colour, active states, banners |
| Lime | `#D7F171` | Highlight accents on green |
| Muted text | `#5B6B60` | Secondary text |
| Border | `#D5D9CF` | Inputs, chips |

- **Typography:** Space Grotesk (headings), Inter (body). Both are from Google Fonts.
- **Shape:** 12–24 px rounded corners, soft cards, pill chips.
- **Accessibility:** touch targets of at least 44 px, real `<button>`/`<a>`/`<input>` elements, `aria-label`s on icon-only buttons, and text contrast of 4.5:1 or higher.
- **Illustrations:** clothing artwork is hand-built inline SVG, so the app needs no external images.

## Design decisions

- **Swapping is a first-class action**, not an afterthought. It has its own tab, a banner on Home and a button on every item, because exchanging clothes keeps them in use without anyone spending money.
- **Listing takes one screen.** Fewer steps mean more clothes get listed instead of thrown away.
- **Impact on the profile** turns sustainability into a visible, motivating number.
- **Local first:** distance is shown on every seller so hand-overs can happen in person, without shipping.

## Project structure

```
rewear-mobile-ui/
├── index.html          # Showcase page with all six screens
├── screens/            # One HTML file per screen
│   ├── welcome.html
│   ├── home.html
│   ├── item.html
│   ├── sell.html
│   ├── swap.html
│   └── profile.html
├── docs/               # Screenshots used in this README
├── assets/
│   ├── app.css         # Phone frame and responsive shell
│   └── app.js          # Chips, tabs and the Sell/Swap/Both toggle
└── README.md
```

## Run it locally

No build step and no dependencies. Download the repo and open `index.html` in any browser.

## Publish with GitHub Pages

1. Go to the repository's **Settings → Pages**.
2. Under *Build and deployment*, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
3. After about a minute the site is live at `https://<your-username>.github.io/rewear-mobile-ui/`.

## Author

**Nausheen Kainath**, a project for Scalaria.
