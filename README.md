# TinyNest — Baby Products E-Commerce

A complete, realistic, static baby-products store (site #64 in the
professional-websites series). Original fictional brand, USD pricing,
soft cream / peach / sage / dusty-blue design with serif display headings,
rounded cards, stage bubbles and a dark/light theme toggle. Fully
phone-responsive.

## Pages
- `index.html` — hero, shop-by-stage bubbles (Expecting → Big Kid 3y+),
  category tiles, bestsellers carousel, registry and Diaper Club promos,
  safety strip, parent reviews, guides teaser, newsletter with validation.
- `shop.html` — 30 products across 7 categories (Diapering, Feeding,
  Clothing, Sleep, Gear & Travel, Bath & Care, Play) with search, stage /
  category / price / rating / on-sale filters, sorting, wishlist hearts,
  compare up to 3, quick add-to-cart.
- `product.html?id=` — gallery with thumbnails, stage/age + weight guidance
  and safety badges above the buy button, size/colour variants, quantity,
  subscribe-and-save 15%, registry/wishlist actions, delivery estimate,
  specs, stage-filterable parent reviews, related products.
- `registry.html` — registry builder with due-date countdown, stage
  checklist (must-have / nice-to-have), product picker, wanted/received
  quantities, shareable code, guest view that marks gifts purchased,
  completion progress.
- `subscriptions.html` — Diaper & Essentials Club: size, 2/4/6-week
  frequency, quantity, weight-based size-up advice, 15% price calculator,
  pause / skip / resume / cancel.
- `guides.html` — tick-off newborn checklist with saved progress,
  safe-sleep and feeding guides, clothing/diaper size charts and an
  interactive weight-to-size finder.
- `checkout.html` — cart review, promo codes (WELCOME10, NEST15 over $75,
  FREESHIP), gift wrap + message, delivery date, full address/payment
  validation with card formatting and Luhn check, tax/shipping summary,
  order confirmation with order number and NestPoints.
- `login.html` / `signup.html` / `forgot.html` — localStorage accounts;
  passwords stored only as a per-user salted hash, never plain text and
  never sent anywhere. Signup captures due/birth date for stage
  recommendations. Forgot-password uses an on-page reset code.
- `dashboard.html` — profile, child stage + size recommendations, orders
  with reorder, registry summary, subscriptions, wishlist, NestPoints
  balance/tiers, saved addresses.
- `about.html`, `contact.html` (validated form, store locations),
  `faq.html` (accordion).

## Systems
Cart drawer on every page; cart, wishlist, compare, registry,
subscriptions, orders, account/session, checklist, addresses, points and
theme all persist in localStorage and survive reload. Toast notifications
and inline form errors throughout. Every link and button is functional.

## Images
24 real photographs from Pexels (free licence), downloaded into `images/`
and served locally — see `images/SOURCES.md`.

## Run
Open `index.html` in a browser, or serve the folder with any static host
(GitHub Pages compatible: plain HTML/CSS/JS, no build step).
