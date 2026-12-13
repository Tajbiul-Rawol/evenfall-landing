# CLAUDE.md

Rules for working on this repo. Evenfall is a **fictional** product: this is a portfolio demo of an e-commerce launch page (Next.js App Router, React 19, TypeScript, Tailwind CSS v4, deployed on Vercel). Read `README.md` for the feature list and the decisions behind it.

## Workflow

- **One branch per feature.** Never commit to `main`. Name branches `feature/<short-name>` and branch from the newest feature branch unless told otherwise (earlier branches are merged in order through pull requests).
- **Commit messages** are short, imperative and list what was added, matching the history: `Add checkout page, order summary and cart persistence`.
- Commit or push only when asked.
- **Before saying work is done, run everything CI runs** and fix every error and warning:
  `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`. Requires Node 22+; run `npm ci` first if `node_modules` is missing.
- Update `README.md` (feature list, decisions, project structure) when a change adds or changes a feature.

## Code

- **Logic goes in `src/lib/`** as plain TypeScript with no React and no browser APIs, imported with explicit `.ts` extensions, and gets unit tests in `tests/` (`node:test` + `node:assert/strict`). Components stay thin.
- **Money is always whole cents** (integers). Use the helpers in `src/lib/pricing.ts` (`priceCents`, `formatAud`, …); never do price maths with dollars or floats in components. Currency is AUD, prices include GST.
- **Cart state** goes through `cartStore` (`src/components/shop/cartStore.ts`) and `useShop()`. Change the cart only through `cartReducer` actions. Anything read from storage must be validated (`parseCart`).
- **Native HTML first**: `<dialog>` for modals, `<details>` for disclosure, real radio inputs (visually hidden) for option cards, `<form noValidate>` with our own validation messages.
- Server components by default; add `"use client"` only where state or events are needed.
- Use the `@/` import alias. No new dependencies without asking.
- No image files: product art is SVG (`ProductArt`, `Crescent`).
- Comments explain *why*, in plain sentences, like the existing ones.

## Theme

Dark night-sky look. Reuse the tokens in `src/app/globals.css` and existing patterns rather than inventing new ones:

- Colours: `night-950/900/800` backgrounds, `moon` (warm gold) and `glow`/`violet-200…300` accents, `zinc-100…500` text, `rose-300` for errors. Borders are `border-white/10`, surfaces `bg-white/[0.03]`.
- Type: `font-display` (Instrument Serif) for headings, Geist for everything else. Section headings follow `SectionHeading`: small uppercase violet eyebrow, large serif title with an `<em>` gradient accent (`from-violet-200 to-amber-100`).
- Shapes: cards `rounded-[2rem]`, option cards `rounded-2xl` (`optionCard` + `RadioDot` from `Offer.tsx`), buttons `rounded-full`; primary button is white with `text-night-950`, secondary is `border-white/15`.
- Layout: content in `mx-auto max-w-6xl px-6`, sticky blurred header, `Starfield` for background stars.
- Motion only behind `prefers-reduced-motion: no-preference` / `motion-safe:`. Never animate opacity of text (contrast checks).

## Accessibility

Every change must work with a keyboard and a screen reader: visible focus styles, labelled controls, `aria-invalid` + `aria-describedby` on fields with errors, focus moved to the first invalid field or to new content (e.g. the order confirmation), live regions for status messages. Check phone and desktop widths.

## Honesty

- Keep the demo disclaimers ("Evenfall is not a real brand…") on every page.
- Never add a real payment step or ask for card details; checkout ends in a clearly labelled demo confirmation and sends nothing anywhere.
- Reviews are sample content: don't put ratings in structured data, and don't present anything as a health claim.
- Copy is plain Australian English (colour, organise), short sentences, no hype.
