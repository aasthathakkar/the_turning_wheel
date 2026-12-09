<div align="center">

<a href="docs/readme/launch/the-turning-wheel-launch.mp4"><img src="docs/readme/launch/preview.webp" alt="Launch film: the gold TW mark turns into a wooden cart wheel and uncovers THE TURNING WHEEL; Priced below Amazon; three product cards with the marketplace price struck through; a cart sent as one WhatsApp message" width="100%" /></a>

<sub>▶ <a href="docs/readme/launch/the-turning-wheel-launch.mp4"><b>Watch the 25-second launch film with sound</b></a></sub>

# The Turning Wheel

**Premium imported crockery and kitchenware, priced below Amazon and Nestasia.**<br />
A one-page catalog where customers browse, fill a cart, and send the whole order to the seller on WhatsApp.

[**Visit the live site →**](https://the-turning-wheel.vercel.app)

[![Stack](https://img.shields.io/badge/stack-HTML%20%C2%B7%20CSS%20%C2%B7%20vanilla%20JS-c9a24b?style=flat-square&labelColor=0e1b2c)](#tech-stack)
[![Build step](https://img.shields.io/badge/build%20step-none-c9a24b?style=flat-square&labelColor=0e1b2c)](#run-it-locally)
[![Hosted on Vercel](https://img.shields.io/badge/hosted%20on-Vercel-c9a24b?style=flat-square&labelColor=0e1b2c&logo=vercel&logoColor=white)](#deployment)
[![Checkout](https://img.shields.io/badge/checkout-WhatsApp-c9a24b?style=flat-square&labelColor=0e1b2c&logo=whatsapp&logoColor=white)](#cart-and-whatsapp-checkout)
[![Catalog](https://img.shields.io/badge/catalog-17%20products-c9a24b?style=flat-square&labelColor=0e1b2c)](#catalog-at-a-glance)

</div>

---

## Contents

- [About](#about)
- [See it in action](#see-it-in-action)
- [Catalog at a glance](#catalog-at-a-glance)
- [Features](#features)
- [Screenshots](#screenshots)
- [How it works](#how-it-works)
- [Project structure](#project-structure)
- [Tech stack](#tech-stack)
- [Run it locally](#run-it-locally)
- [Managing the catalog](#managing-the-catalog)
- [Deployment](#deployment)
- [Accessibility and browser support](#accessibility-and-browser-support)
- [Team](#team)
- [License](#license)

## About

**The Turning Wheel** is a small business that sells hand-picked, imported crockery and kitchenware: printed bowl sets, novelty mugs, mandala serveware, statement trays and a silicone baby range. This repository is its storefront.

The site is a single static page. It lists the 2026 catalog of **17 products in 5 categories**, shows every item's price next to its Amazon or Nestasia listing so the saving is obvious, and turns the customer's cart into a ready-to-send WhatsApp message. The seller then confirms stock, price and delivery in the chat. There is no backend, no database, no payment gateway and no build step: a handful of hand-written HTML, CSS and JavaScript files, a folder of photos, and Vercel to serve them. The opening and the hero are rendered in 3D with [three.js](https://threejs.org), loaded from a CDN.

**Design goals**

| Goal | How the site meets it |
|---|---|
| Zero infrastructure | Plain HTML, CSS and JavaScript files served as they are. Nothing to install, build or keep running. |
| A first screen people remember | A 3D gold TW mark that flips into a wooden cart wheel as you scroll, then rolls away to reveal the name in 3D gold. |
| Transparent pricing | Every card shows the marketplace price struck through, our price, and the saving (`n% less`) calculated from the two. The site's average saving is calculated from the same data. |
| Ordering without friction | Customers never type product names, quantities or totals. The cart writes the WhatsApp message for them. |
| Easy to maintain | Products live in one array. Photos are discovered automatically from numbered files, so adding a picture needs no code change. |
| Built for phones | Swipeable photo carousels, a slide-in cart, a full-screen menu and one tap to WhatsApp. |

<img src="docs/readme/screenshots/desktop-why.jpg" alt="Check the price yourself: the three biggest savings in the range, each with its marketplace price struck through, and the 34% average saving" width="100%" />

## See it in action

The opening, recorded from the live page at 30 frames a second: the mark turns in on black and settles into the hero; scrolling flips it into a wooden cart wheel, which rolls out to uncover the name; then the page continues to the catalog.

<p align="center">
  <img src="docs/readme/demo.webp" alt="Demo: the gold TW mark fades up on black and turns, settles into the hero, flips into a wooden cart wheel while scrolling, rolls out to the right uncovering THE TURNING WHEEL in 3D gold, then the page scrolls to the catalog" width="100%" />
</p>

## Catalog at a glance

Every figure below is calculated from the `PRODUCTS` array in [`app.js`](app.js), the same data the site renders.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/charts/catalog-kpis-dark.svg" />
  <img src="docs/readme/charts/catalog-kpis-light.svg" alt="17 products, 5 categories, 33% average saving per product, 59% biggest saving (#113), our prices from ₹189 to ₹999" width="100%" />
</picture>

Buying one of every item costs **₹7,964** here, against **₹12,674** at the listed marketplace prices: **₹4,710 (37%) less**.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/charts/price-comparison-dark.svg" />
  <img src="docs/readme/charts/price-comparison-light.svg" alt="Dot plot of our price against the Amazon or Nestasia listing price for all 17 products, grouped by category. Savings range from 10% (#106) to 59% (#113)." width="100%" />
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/charts/category-mix-dark.svg" />
  <img src="docs/readme/charts/category-mix-light.svg" alt="Products per category: Serveware 7, Baby Range 3, Bowls and Sets 3, Mugs 2, Statement Pieces 2. Average saving: Serveware 28%, Baby Range 32%, Bowls and Sets 33%, Mugs 33%, Statement Pieces 51%." width="100%" />
</picture>

<details>
<summary><b>Full catalog table</b> (17 products)</summary>
<br />

| # | Product | Category | Compared with | Listing price | Our price | Saving |
|---:|---|---|---|---:|---:|---:|
| 101 | Ceramic Bohemia-inspired Japanese Colourful Printed Bowls \| Set of 4 (Gift Boxed) | Bowls & Sets | Amazon | ₹799 | ₹479 | 40% |
| 102 | Ceramic Bohemia-inspired Japanese Colourful Printed Bowls \| Set of 4 (Premium Gift Pack) | Bowls & Sets | Amazon | ₹789 | ₹479 | 39% |
| 103 | Printed Ceramic Bowl Set with Lids \| Multipurpose Food Storage & Serving Bowls \| Microwave & Dishwasher Safe (Set of 3, Multisize) | Bowls & Sets | Amazon | ₹489 | ₹389 | 20% |
| 104 | Cute 3D Panda Coffee Mug with Lid and Glass Straw — Ceramic Kawaii Panda Cup with Handle | Mugs Collection | Amazon | ₹599 | ₹399 | 33% |
| 105 | 3D Astronaut Ceramic Mug with Lid and Spoon \| Planet Coffee Mug (400ml, Blue) | Mugs Collection | Amazon | ₹599 | ₹399 | 33% |
| 106 | Ceramic Casserole Dish with Lid \| Oven Safe, Heat Resistant Cookware | Serveware | Amazon | ₹500 | ₹450 | 10% |
| 107 | Mandala Ceramic Snack Plates (Blue & Yellow) \| Square Dessert Plates with Handle (8.6 Inch) | Serveware | Nestasia | ₹490 | ₹399 (1 piece) / ₹699 (2 piece) | 19%¹ |
| 108 | Ceramic Serving Platter with Handles \| Blue Mandala Print (10.8 Inch) | Serveware | Amazon | ₹645 | ₹449 | 30% |
| 109 | Serving Platter with Built-in Dip \| Snack Sushi Appetizer Tray for Momos & Nachos (Pack of 2) | Serveware | Amazon | ₹620 | ₹449 | 28% |
| 110 | Mandala Melange Ceramic Serving Platter \| Square Shape | Serveware | Nestasia | ₹790 | ₹499 | 37% |
| 111 | Nitori Shell Serving Plate with Built-in Dip Holder \| Snack Sushi Appetizer Tray | Serveware | Amazon | ₹620 | ₹449 | 28% |
| 112 | Ceramic Snack Bowl with Handle \| White & Blue \| Microwave & Dishwasher Safe | Serveware | Amazon | ₹699 | ₹399 | 43% |
| 113 | Oval Metal Tray with Wooden Handle \| Gold (13 x 8 Inch) | Statement Pieces | Nestasia | ₹1,590 | ₹649 | 59% |
| 114 | Ceramic Serving Platter \| 4 Small Leaf-Shaped Plates with 1 Wooden Tray (Blue & White) | Statement Pieces | Amazon | ₹1,750 | ₹999 | 43% |
| 115 | Crab Silicone Suction Plate with Spoon and Fork Set \| BPA-Free \| 6+ Months | Baby Range | Amazon | ₹649 | ₹339 | 48% |
| 116 | 7-in-1 Silicone Baby Feeding Set \| BPA-Free, Microwave Safe \| Suction Plate, Bowl, Spoon, Fork, Cup & Bib | Baby Range | Amazon | ₹825 | ₹549 | 33% |
| 117 | Silicone Baby Bib with Food Catcher \| Adjustable Neck, BPA-Free (6 Months–5 Years) | Baby Range | Amazon | ₹221 | ₹189 | 14% |

¹ #107 has two price options. Its saving, like the `n% less` tag on the site, is calculated from the single-piece price.

Listing prices are the Amazon and Nestasia prices recorded in the catalog data. Marketplace prices change over time.

</details>

## Features

### Opening and hero

- **Intro.** On a black screen the TW mark fades up in brushed 3D gold, turns 180° and glides onto the hero's own mark while the black fades, so the two hand over without a jump. It plays once per browser tab and has a *Skip intro* button (<kbd>Esc</kbd> also skips).
- **The mark becomes a wheel.** The hero stays pinned while you scroll: the mark flips over, its letters lift away, a wooden hub and twelve spokes grow out, the rim pieces fade in and the gold ring turns into an iron tyre. The finished cart wheel rolls out to the right along a thin gold line.
- **The name, uncovered.** *The Turning Wheel* is set in Cormorant as real 3D lettering with chamfered edges and a brushed, slightly worn gold finish. It is hidden at first and uncovered left to right behind the rolling wheel.
- **Grounded objects.** The mark and the wheel cast a soft shadow on an invisible table, so they read as solid objects on the navy background.
- **Price proof.** *Check the price yourself* lists the three biggest savings in the range, straight from `PRODUCTS`, and the average saving across every priced piece.

### Browsing the catalog

- **Category filters.** All, Bowls and sets, Mugs, Serveware, Statement pieces and Baby range. The Bowls, Mugs, Serveware, Statement and Baby links in the navigation apply the same filter and scroll down to the catalog.
- **Product cards.** A `#101`-style number badge, a photo carousel, the category, a short product name, the marketplace price struck through, our price and the saving.
- **Photo carousels.** Swipe on touch screens, drag with a mouse, or use the arrows and dots. CSS scroll-snap keeps each photo centred, a `1 / 6` counter shows the position, and a "Swipe →" hint disappears after the first interaction.
- **Product details modal.** Clicking a card opens a larger carousel with the short name, the full listing title, the prices, Add to cart, and an **Ask about this piece on WhatsApp** button that opens a chat about that one product.
- **Full-screen photo viewer.** The magnifier button on any photo opens the uncropped image: scroll or pinch to zoom up to 5×, drag to pan, double-click or double-tap to toggle zoom, and swipe, click the arrows or press <kbd>←</kbd> <kbd>→</kbd> to move between photos. <kbd>Esc</kbd> closes it.

### Cart and WhatsApp checkout

- **Add to cart becomes a quantity stepper.** After the first tap, the button slides into a `− n +` control. The product's card, its modal and the cart drawer always show the same quantity.
- **Cart badge and toast.** The cart icon in the navigation shows the number of items, and a short toast confirms each Add to cart tap.
- **Slide-in cart drawer.** Line items with per-line totals, quantity controls, Remove, and an estimated total. An item with option-based pricing (such as #107) is listed with its price note, and the total is marked `+`.
- **Customer details.** Name and phone are required and the address is optional. They are remembered on the customer's device for next time.
- **One-tap order.** *Place order on WhatsApp* checks the cart and details, then opens `wa.me` with the whole order written out.
- **Nothing leaves the device until the customer sends it.** The cart and details are kept in `localStorage` (`ttw_cart_v1` and `ttw_customer_v1`), so they survive a reload. No server receives them.

<img src="docs/readme/screenshots/desktop-cards-in-cart.jpg" alt="Product cards: the panda mug shows a quantity stepper set to 2 while the astronaut mug still shows Add to cart" width="100%" />

This is the exact message the site generates for a cart holding two panda mugs, one mandala snack plate and the gold tray:

```text
Hi, I'd like to order from The Turning Wheel.

Order:
#104 Panda mug with lid and glass straw x2 = ₹798
#107 Blue and yellow mandala snack plates x1 (₹399 (1 piece) / ₹699 (2 piece))
#113 Gold oval tray with wooden handle x1 = ₹649

Estimated total: ₹1,447 plus the items with their own pricing above

Name: Customer Name
Phone: 98XXXXXXXX
Delivery Address: Flat 4B, Example Street, City
```

### Look and feel

- **Navy, gold and ivory.** Manrope for the interface, Cormorant for the name, JetBrains Mono for small figures (see [Change the look](#change-the-look)). No gradient buttons, glows or all-caps labels.
- **Quiet motion.** Headings rise in word by word, thin gold lines draw themselves across the dark sections, and a small ring marks each click. Every transition uses one easing curve.
- **Floating navigation.** A compact bar that floats off the top edge. On phones it opens a full-height menu whose links arrive one after another.
- **Responsive layout.** The product grid fills as many columns of at least 340 px as fit and becomes a single column on phones. Below 960 px the links move into the full-height menu, and the hero name stacks as THE / TURNING / WHEEL.

### Low maintenance

- **One array of products.** Prices, names and categories are edited in `PRODUCTS`. The `n% less` tags, the price-proof list, the product count and the average saving are all calculated from it.
- **Photos are discovered, not configured.** Drop `1.jpg`, `2.jpg`, … into `images/<product number>/` and the carousel picks up the count, up to 20 per product.
- **Helpful placeholders.** Until a product has photos, its carousel shows striped placeholder slides in the category's colours, labelled *"Product 104, photo 1 · Drag your product photo here"*.

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/readme/screenshots/desktop-hero.jpg" alt="Hero: the gold 3D TW mark standing on its shadow above the headline and the Browse the catalog button" /></td>
    <td width="50%"><img src="docs/readme/screenshots/desktop-wheel.jpg" alt="Hero mid-scroll: the mark has become a wooden cart wheel with an iron tyre" /></td>
  </tr>
  <tr>
    <td align="center"><b>Hero</b>: the gold mark on first load</td>
    <td align="center"><b>Scrolling</b>: the mark becomes a cart wheel</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/readme/screenshots/desktop-name.jpg" alt="Hero after the wheel has rolled out: THE TURNING WHEEL in 3D gold lettering" /></td>
    <td width="50%"><img src="docs/readme/screenshots/desktop-catalog.jpg" alt="Product catalog with category filters and the first row of product cards" /></td>
  </tr>
  <tr>
    <td align="center"><b>The name</b>: uncovered as the wheel rolls away</td>
    <td align="center"><b>Catalog</b>: filters, short names and struck-through prices</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/readme/screenshots/desktop-modal.jpg" alt="Product details modal for the gold oval tray: ₹649 against ₹1,590 on Nestasia, 59% less" /></td>
    <td width="50%"><img src="docs/readme/screenshots/desktop-lightbox.jpg" alt="Full-screen photo viewer showing the gold tray, photo 1 of 5" /></td>
  </tr>
  <tr>
    <td align="center"><b>Product details</b>: large carousel, Add to cart and Ask on WhatsApp</td>
    <td align="center"><b>Photo viewer</b>: zoom, pan and swipe through photos</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/readme/screenshots/desktop-cart.jpg" alt="Cart drawer with three products, the customer details form and a ₹1,447 + estimated total" /></td>
    <td width="50%"><img src="docs/readme/screenshots/desktop-order.jpg" alt="How ordering works: three steps and WhatsApp contact cards" /></td>
  </tr>
  <tr>
    <td align="center"><b>Cart drawer</b>: quantities, details and one-tap WhatsApp order</td>
    <td align="center"><b>How ordering works</b>: three steps and WhatsApp contacts</td>
  </tr>
</table>

**On a phone**

<table>
  <tr>
    <td width="25%"><img src="docs/readme/screenshots/mobile-hero.jpg" alt="Mobile hero with the gold mark" /></td>
    <td width="25%"><img src="docs/readme/screenshots/mobile-card.jpg" alt="Mobile product card" /></td>
    <td width="25%"><img src="docs/readme/screenshots/mobile-menu.jpg" alt="Mobile full-height menu" /></td>
    <td width="25%"><img src="docs/readme/screenshots/mobile-cart.jpg" alt="Mobile cart drawer" /></td>
  </tr>
  <tr>
    <td align="center">Home</td>
    <td align="center">Product card</td>
    <td align="center">Menu</td>
    <td align="center">Cart</td>
  </tr>
</table>

## How it works

### Architecture

There is no server-side code. Vercel serves the files as they are, and everything else happens in the customer's browser: `app.js` renders the catalog from its own data, `localStorage` holds the cart, and the order is handed to WhatsApp as a pre-filled message.

```mermaid
flowchart LR
    subgraph vercel["Vercel · static files, no build step"]
        html["index.html<br/>markup for every section"]
        css["styles.css + landing.css<br/>tokens, catalog, page sections"]
        js["app.js<br/>PRODUCTS data + catalog and cart"]
        scene["intro.js · hero-scene.js<br/>logo-shapes.js · effects.js"]
        img[("images/101 … 117<br/>product photos")]
    end
    subgraph browser["Customer's browser"]
        ui["One-page catalog<br/>filters · carousels · modal · cart"]
        ls[("localStorage<br/>cart + customer details")]
    end
    fonts["Google Fonts<br/>Manrope · Cormorant · JetBrains Mono"]
    cdn["jsDelivr<br/>three.js + Cormorant TTF for the 3D name"]
    wa["WhatsApp chat<br/>pre-filled order"]
    seller(["Seller confirms<br/>price and delivery"])

    html --> ui
    css --> ui
    js --> ui
    scene --> ui
    img --> ui
    fonts -.-> ui
    cdn -.-> scene
    ui <--> ls
    ui -- "Place order" --> wa
    wa --> seller

    classDef brand fill:#0e1b2c,stroke:#c9a24b,color:#f7f3ea
    classDef gold fill:#c9a24b,stroke:#a07e30,color:#0e1b2c
    class js,scene,ui brand
    class wa gold
```

Vercel Web Analytics is loaded from `/_vercel/insights/script.js` in the page `<head>` and records page views.

### What happens when the page loads

```mermaid
sequenceDiagram
    autonumber
    participant B as Browser
    participant A as app.js
    participant F as Vercel (static files)
    participant L as localStorage
    B->>F: GET index.html, styles.css, landing.css, app.js, effects.js, l2.png
    B->>F: GET hero-scene.js, intro.js, logo-shapes.js (three.js from jsDelivr)
    B->>A: DOMContentLoaded
    A->>B: Show "Loading catalog…"
    par All 17 products at once
        loop i = 1, 2, 3 … until a photo is missing (max 20)
            A->>F: new Image() → images/{no}/{i}.jpg
            F-->>A: loads → keep counting · 404 → stop
        end
    end
    A->>B: Render 17 product cards with the detected photo counts
    A->>B: Wire carousels, filters, modal, nav, stats, price proof, scroll reveal
    A->>L: Read ttw_cart_v1 and ttw_customer_v1
    A->>B: Refresh cart badge, totals and Add-to-Cart buttons
```

Photo detection runs for all products in parallel, but within a product it checks `1.jpg`, `2.jpg`, … one at a time, and each check downloads the photo. The catalog appears once the slowest product has finished, so [smaller photo files](#add-photos) make the first load noticeably faster.

### From cart to WhatsApp order

```mermaid
sequenceDiagram
    actor C as Customer
    participant S as Website
    participant L as localStorage
    participant W as WhatsApp
    actor T as The Turning Wheel
    C->>S: Browse and filter the catalog, open product details
    C->>S: Add to cart, then adjust quantities with − / +
    S->>L: Save cart as { productNo: qty }
    C->>S: Open the cart, enter name, phone and (optional) address
    C->>S: Tap "Place order on WhatsApp"
    alt Cart empty, or name / phone missing
        S-->>C: Toast asks for what is missing
    else Everything filled in
        S->>L: Remember the customer's details
        S->>W: Open wa.me with the pre-filled order message
        C->>T: Send the message
        T-->>C: Confirm availability, price and delivery
    end
```

### The Add to cart control

```mermaid
stateDiagram-v2
    state "Add to cart button" as Add
    state "Quantity stepper  − n +" as Step
    [*] --> Add: product not in cart
    Add --> Step: Add to cart (qty 1)
    Step --> Step: plus, or minus while qty > 1
    Step --> Add: minus at qty 1, or Remove in the drawer
    note right of Step
        Cards, the open modal and the cart drawer
        all read the same cart object, so every
        control for a product updates together.
    end note
```

### Code map

`app.js` is organised into small `init*` functions that each own one part of the page:

| Area | Functions and constants | What they do |
|---|---|---|
| Data | `PRODUCTS`, `CATEGORY_COLORS` | Catalog entries, and the placeholder colours for each category |
| Rendering | `renderProductCard`, `renderModal`, `initProductsGrid`, `inr` | Build card and modal HTML with the struck-through marketplace price and `n% less` tag; `inr` formats every price as ₹1,590 |
| Photos | `probeImageExists`, `detectPhotoCount`, `detectAllPhotoCounts`, `MAX_PHOTOS_PER_PRODUCT` | Count each product's numbered photos before the grid renders |
| Carousels | `initCarousels(scope)` | Arrows, dots, touch swipe, mouse drag and scroll-snap sync. Binds each track once, and the modal passes only its own scope |
| Filters and navigation | `initFilters`, `initCategoryNavLinks`, `initNav`, `initSmoothScroll` | Category filtering, nav links that filter, the sticky nav and mobile menu, smooth anchor scrolling |
| Modal and photo viewer | `initModal`, `initLightbox` | Product details; full-screen zoom, pan and swipe viewer |
| Page figures | `initStats`, `renderPriceProof`, `initScrollReveal` | Product count and average and biggest saving, the three biggest savings list, fade-up reveals |
| Cart and checkout | `loadCart`, `saveCart`, `addToCart`, `updateCartQty`, `removeFromCart`, `computeCartTotal`, `renderCartItems`, `refreshCartUI`, `syncCartControls`, `buildWhatsappOrderMessage`, `showToast`, `initCart` | Cart state and persistence, the drawer, validation, and the WhatsApp message |

The 3D scenes and page effects live in their own files:

| File | What it does |
|---|---|
| `logo-shapes.js` | The TW mark traced from `l2.png` as three.js shapes, and the brushed-gold texture both scenes share |
| `intro.js` | The once-per-tab opening: the mark on black, the 180° turn, and the glide onto the hero mark (`window.twHeroMark` says where it sits) |
| `hero-scene.js` | The pinned hero: mark → cart wheel → roll out, the soft shadow, and the 3D gold name built from Cormorant and uncovered by a clipping plane |
| `effects.js` | Word-by-word headings (`data-words`), self-drawing lines and corner marks (`data-frame`), and the click ring |

And `index.html` is one page made of these blocks:

| Block | Element | Purpose |
|---|---|---|
| Intro | `#intro` | The opening overlay and its Skip intro button |
| Navigation | `nav#nav` | Logo, category links, FAQ, cart button with badge, mobile menu toggle |
| Hero | `section#hero` | Pinned stage with the 3D canvas, the name (page text kept for screen readers), headline, Browse the catalog and the live figures |
| Price proof | `section#why` | Check the price yourself: three biggest savings and three plain facts |
| Catalog | `section#catalog` | Filter buttons and `#productsGrid`, which `app.js` fills |
| How ordering works | `section#order` | Three steps, Open your cart and WhatsApp contact cards |
| FAQ | `section#faq` | Common questions, in plain question and answer form |
| Final call to action | `section.final-cta` | Browse the catalog again |
| Footer | `footer.footer` | Brand, links and copyright |
| Overlays | `#productModal`, `#cartOverlay`, `#lightboxOverlay`, `#cartToast` | Product details, cart drawer, photo viewer, toast messages |

## Project structure

```text
the_turning_wheel/
├── index.html            # the whole page: intro, nav, hero, price proof, catalog, ordering, FAQ, footer, overlays
├── styles.css            # base tokens in :root, catalog, cards, modal, cart and photo viewer
├── landing.css           # type styles, spacing scale, nav, hero, page sections and effects
├── app.js                # product data, catalog and cart behaviour (no dependencies, no build)
├── intro.js              # the 3D opening (three.js module)
├── hero-scene.js         # the 3D hero: mark → wheel → name (three.js module)
├── logo-shapes.js        # the TW mark as 3D shapes, shared by intro and hero
├── effects.js            # word-by-word headings, drawn lines, click ring
├── l2.png                # logo (740 × 740, transparent)
├── images/
│   ├── 101/              # photos for product #101: 1.jpg, 2.jpg, 3.jpg …
│   ├── 102/
│   └── …                 # one folder per product, up to 117/
├── PHOTO-MANIFEST.md     # where each product's photos go
├── package.json          # @vercel/analytics, added during the Vercel Analytics setup
├── package-lock.json
├── node_modules/         # committed copy of @vercel/analytics (the page loads Vercel's hosted script instead)
├── docs/readme/          # banner, screenshots, charts and the demo film used in this README
└── README.md
```

## Tech stack

| Layer | Choice |
|---|---|
| Markup | Semantic HTML5 in a single `index.html` |
| Styling | Hand-written CSS with custom properties, Grid and Flexbox, `position: sticky`, `aspect-ratio`, `backdrop-filter`, scroll-snap |
| Behaviour | Vanilla JavaScript: `async`/`await`, `IntersectionObserver`, `ResizeObserver`, Pointer Events, `localStorage` |
| 3D | [three.js](https://threejs.org) r160 as ES modules through an import map: extruded shapes, soft shadows, bloom in the intro, a clipping plane for the name reveal |
| Fonts | [Manrope](https://fonts.google.com/specimen/Manrope), [Cormorant](https://fonts.google.com/specimen/Cormorant) and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) from Google Fonts; icons from [Phosphor](https://phosphoricons.com) |
| Ordering | WhatsApp click-to-chat links (`https://wa.me/<number>?text=…`) |
| Hosting and analytics | [Vercel](https://vercel.com) static hosting with Vercel Web Analytics |

No framework, bundler or package install is needed to run the site. three.js, the fonts and the icons load from public CDNs.

## Run it locally

```bash
git clone https://github.com/aasthathakkar/the_turning_wheel.git
cd the_turning_wheel

# any static file server works, for example:
python3 -m http.server 8000
# or
npx serve .
```

Then open <http://localhost:8000>.

- Opening `index.html` straight from disk also works. A local server is closer to how Vercel serves the site.
- The analytics script at `/_vercel/insights/script.js` only exists on Vercel, so a 404 for it during local testing is expected and harmless.
- To start with an empty cart, clear the `ttw_cart_v1` and `ttw_customer_v1` keys from the browser's local storage.
- The intro plays once per browser tab. Open a new tab (or clear the `tw-intro` key in session storage) to see it again.

## Managing the catalog

### Add or edit a product

Products live in the `PRODUCTS` array at the top of [`app.js`](app.js):

```js
{
  no: 113,                       // product number: shown as #113, and the photo folder name
  section: "Statement Pieces",   // category label shown on the card and in the modal
  category: "statement",         // filter key: bowls | mugs | serveware | statement | baby
  title: "Oval Metal Tray with Wooden Handle | Gold (13 x 8 Inch)",   // full listing title, shown small in the modal
  name: "Gold oval tray with wooden handle",                        // short name on cards, cart and WhatsApp messages
  platform: "Nestasia",          // marketplace the price is compared with
  listPrice: 1590,               // marketplace price in ₹
  ourPrice: 649,                 // our price in ₹ (the n% less tag is calculated from these two)
  imageCount: 3,                 // placeholder slides to show until real photos exist
},
```

For a product sold in more than one option, replace `ourPrice` with a price note and a single-piece price, as #107 does:

```js
ourPriceNote: "₹399 (1 piece) / ₹699 (2 piece)",   // shown as the price
ourPriceSingle: 399,                               // used for the n% less tag
```

Products priced this way are left out of the cart's numeric total. The drawer marks the total with `+`, and the WhatsApp message lists the item with its price note.

> [!NOTE]
> The product count, the average and biggest saving and the price-proof list are calculated from `PRODUCTS` when the page loads, so they stay correct when prices change. The final call to action's "17 pieces" is filled in the same way.

### Add photos

1. Create a folder named after the product number, for example `images/118/`.
2. Add photos named `1.jpg`, `2.jpg`, `3.jpg` … with no gaps. `1.jpg` is the cover photo on the card.
3. Push. No code change is needed, because the carousel counts the photos itself (up to 20 per product).

```mermaid
flowchart LR
    start(["Product #no"]) --> probe{"images/no/i.jpg<br/>loads?"}
    probe -- "yes · count = i, try i + 1 (up to 20)" --> probe
    probe -- "no · 404" --> found{"count > 0?"}
    found -- yes --> real["Carousel uses<br/>count real photos"]
    found -- no --> ph["Keep imageCount from PRODUCTS<br/>and show placeholder slides"]
```

> [!IMPORTANT]
> The site looks for exactly `N.jpg` with a lowercase extension, and Vercel's file names are case-sensitive. A file named `7.Jpg` or `9.png` is not found there, and counting stops at the gap, so every photo after it is skipped too. Mac and Windows file systems ignore case, so this kind of mismatch can look fine locally.

> [!TIP]
> Keep photos around 1200 px on the long side and under about 500 KB each, as [PHOTO-MANIFEST.md](PHOTO-MANIFEST.md) recommends. The catalog appears only after every product's photos have been checked, and each check downloads the full file.

### Add a category

1. Use the new key as the `category` of its products, for example `"glassware"`.
2. Add a filter button to `#categoryFilters` in `index.html`:
   ```html
   <button class="filter-btn" type="button" data-filter="glassware">Glassware</button>
   ```
3. Optionally add a navigation link. `initCategoryNavLinks()` makes it filter the catalog and scroll to it:
   ```html
   <li><a href="#glassware" data-section="glassware">Glassware</a></li>
   ```
4. Add placeholder colours for the key to `CATEGORY_COLORS` in `app.js`. This step is required, because the card renderer reads these colours and the catalog fails to render without them.

### Change the WhatsApp numbers

Numbers are written in international format without `+` or spaces (for example `91XXXXXXXXXX`) and appear in three places:

| Where | What it controls |
|---|---|
| `ORDER_WHATSAPP_NUMBER` in `app.js` | The number that receives cart orders |
| The *Ask about this piece on WhatsApp* link inside `renderModal()` in `app.js` | The number for single-item questions, written into the link directly |
| The three `.wa-card` links in the `#order` section of `index.html` | The contact cards under "How ordering works" |

### Change the look

Colours live as custom properties in the `:root` block of [`styles.css`](styles.css); the type styles, spacing scale and easing for the page sections are at the top of [`landing.css`](landing.css).

| Group | Values |
|---|---|
| Colour | `--navy` `#0e1b2c` · `--navy-deep` `#0a1420` · `--gold` `#c9a24b` · `--gold-light` `#e8cf8a` · `--ivory` `#f7f3ea` |
| Type | Manrope for the interface, Cormorant for the name, JetBrains Mono for small figures. Named styles such as `.heading-2`, `.title-1`, `.body-6` and `.meta` sit on the Tailwind type scale |
| Spacing | `--s-50` 4 px · `--s-75` 8 · `--s-100` 12 · `--s-200` 16 · `--s-300` 24 · `--s-400` 32 · `--s-500` 40 · `--s-600` 48 · `--s-700` 64 · `--s-800` 80 · `--s-900` 96 |
| Motion | One curve, `--curve` `cubic-bezier(0.22, 1, 0.36, 1)`; 160 ms for hover and press, 300 to 500 ms for entrances |
| 3D gold | The mark's and the name's materials are in `hero-scene.js` (and the mark's in `intro.js`): base colour, metalness, roughness and the brushed and worn textures |

## Deployment

The live site at **[the-turning-wheel.vercel.app](https://the-turning-wheel.vercel.app)** is served by Vercel straight from this repository.

- **No build.** Vercel publishes the files in the repository root as they are.
- **Automatic deploys.** The repository is connected to Vercel through its GitHub integration, which publishes a new deployment when changes reach `main`.
- **Analytics.** The two Vercel Web Analytics tags in `<head>` record page views once Analytics is enabled for the project in the Vercel dashboard.

The site runs on any static host, such as Netlify, Cloudflare Pages or GitHub Pages. Outside Vercel, remove the two analytics tags from `index.html`, because `/_vercel/insights/script.js` will not exist.

## Accessibility and browser support

- **Keyboard.** <kbd>Esc</kbd> skips the intro and closes the menu, the product modal, the cart and the photo viewer, and <kbd>←</kbd> <kbd>→</kbd> step through photos in the viewer. A *Skip to content* link appears on the first <kbd>Tab</kbd>.
- **Screen readers.** The cart, menu, carousel, quantity, zoom and viewer buttons carry `aria-label`s, the cart drawer is a labelled `role="dialog"`, and every product photo has descriptive `alt` text.
- **Reduced motion.** With `prefers-reduced-motion: reduce`, the intro is skipped, the hero is not pinned and shows the mark still, the name is shown from the start instead of being uncovered, and other animations are cut to almost nothing.
- **Screen readers.** The 3D canvases are hidden from assistive technology; the brand name and headline stay in the page as real text.
- **Touch.** On devices without hover, cards give press feedback instead of hover states, and carousel arrows stay visible. The click ring is mouse-only.
- **Browsers.** Current versions of Chrome, Edge, Firefox and Safari on desktop and mobile. The site relies on `IntersectionObserver`, CSS `aspect-ratio`, `backdrop-filter` and Pointer Events. The intro and hero need WebGL; without it, or if three.js cannot load, the intro is skipped and the hero shows the logo image and the name as page text.

## Team

The Turning Wheel was designed and built by:

<table>
  <tr>
    <td align="center" width="200">
      <a href="https://github.com/aasthathakkar">
        <img src="https://github.com/aasthathakkar.png?size=200" width="96" alt="Aastha Thakkar" /><br />
        <b>Aastha Thakkar</b>
      </a><br />
      <sub>Co-creator</sub>
    </td>
    <td align="center" width="200">
      <a href="https://github.com/aryanthakkar221-droid">
        <img src="https://github.com/aryanthakkar221-droid.png?size=200" width="96" alt="Aryan Thakkar" /><br />
        <b>Aryan Thakkar</b>
      </a><br />
      <sub>Co-creator</sub>
    </td>
  </tr>
</table>

## License

This repository has no open-source license. The code, product photos, logo and brand are © 2026 The Turning Wheel. All rights reserved.

The launch film's music is "Happy Beats / Business Moves Vol. 12" by Sascha Ende ([ende.app](https://ende.app/en)), licensed under [CC BY 4.0](https://ende.app/en/standard-license).

<div align="center">
<br />
<img src="l2.png" alt="" width="40" /><br />
<sub><i>Crafting Change, One Piece at a Time</i></sub>
</div>
