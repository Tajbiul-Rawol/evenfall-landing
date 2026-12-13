# Evenfall: product launch page (portfolio demo)

A launch page for **Evenfall Night Recovery**, a fictional evening drink mix. I built it to show how I approach campaign landing pages for e-commerce brands: a polished, responsive design, real shop behaviour, and the checks a team would expect before anything goes live.

**Live demo:** https://evenfall-landing.vercel.app

> Evenfall is not a real brand. Nothing on the page is for sale, the reviews are sample content, and nothing here is health advice.

![The Evenfall launch page on desktop and phone](docs/preview.jpg)

## What's on the page

- **Hero** with SVG product art, a glowing orbit, floating stats and a launch countdown
- **Offer picker**: subscribe (20% off) or buy once, 1, 2 or 3 jars, with live price, savings and price per serving
- **Cart drawer** with a free-shipping progress bar, plus a buy bar on phones that appears when no other Add to cart button is on screen
- **Checkout page** (`/checkout`) with contact and delivery details, standard or express shipping, an order summary with GST, inline form validation and an order confirmation. There is no payment step: nothing is charged and no card details are asked for
- **Evening ritual** steps, **ingredient cards** and a dose-by-dose **comparison table**
- **Reviews** with an average, a rating breakdown and topic filters (swipeable on phones)
- **FAQ**, closing call to action and footer
- **SEO**: title, description, canonical URL, social share tags, a generated share image, product structured data, sitemap and robots.txt

## Built with

Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Vercel · GitHub Actions

## Decisions worth knowing

- **No image files.** The product jar is drawn in SVG, so it stays sharp at any size and loads instantly.
- **Self-hosted fonts.** Geist and Instrument Serif load through `next/font`, so there are no requests to outside font services.
- **Native HTML first.** The cart is a `<dialog>`, which traps focus, closes with Esc and makes the page behind it inert. The FAQ uses `<details>`, so it works without JavaScript.
- **Scroll animations in CSS.** Sections fade in with `animation-timeline: view()`. They are switched off for people who prefer reduced motion, and browsers without support simply show the content.
- **Prices in whole cents.** All pricing lives in `src/lib/pricing.ts` and is covered by unit tests, so totals never pick up floating-point rounding errors.
- **Cart kept per tab.** The cart is saved to `sessionStorage` and read with `useSyncExternalStore`, so it survives the move to checkout and a refresh without a hydration mismatch. Saved data is validated before use, so an edited value can't change a price.
- **Honest structured data.** The product markup includes the price but not ratings, because the reviews are sample content.

## How it was built

Each feature was built on its own branch and merged through a pull request. Vercel built a preview deployment for every pull request, which I tested before merging, and GitHub Actions ran lint, type checks, unit tests and a production build on each one.

## How I used AI

I used Claude as a coding assistant to help draft components and page copy. I reviewed every change before merging it, ran the automated checks, and tested each preview deployment by hand at phone and desktop sizes, including with a keyboard.

## Project structure

    src/app/                  layout, page, checkout route, share image, sitemap and robots
    src/components/           page sections
    src/components/shop/      offer picker, cart drawer, cart store and phone buy bar
    src/components/checkout/  checkout form, order summary and confirmation
    src/lib/                  pricing, cart, checkout and review logic (plain TypeScript)
    tests/                unit tests for src/lib

## Run it locally

Requires Node.js 22 or newer.

    npm install
    npm run dev        # http://localhost:3000
    npm test           # unit tests
    npm run lint
    npm run typecheck
    npm run build

## Next steps

- Load prices and run the cart through the Shopify Storefront API, using Shopify's mock.shop sample stores
- Track e-commerce events (view item, add to cart, begin checkout) with an on-page debug panel
- Manage the page content in Directus
- Add the Figma design file
- Add Playwright end-to-end tests
