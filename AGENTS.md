# Notes for AI agents — easterntiresco.com
- Site for **Eastern Tires Co., Ltd.** (Thailand, reg. no. 0205563036012, registered Dec 4, 2020, capital THB 100,000,000), 115/31 Moo 9, Nong Kham Subdistrict, Sriracha District, Chonburi Province, Thailand · sales@easterntiresco.com. WhatsApp +66 80 209 7336 (given by Beltus 2026-12-09); phone is still a placeholder in `src/site.ts` (hidden until filled). Never invent company details, reviews, certifications or stock figures.
- Plain Cloudflare Worker (TypeScript, server-rendered HTML, no framework), D1 `easterntires`, static files in `public/`. English only (en-US), no language prefix.
- Routing, forms, emails, sitemap: `src/index.ts` · pages: `src/pages.ts` · layout + tire card + logo: `src/html.ts` · FAQ, terms, privacy + mini markdown: `src/content.ts` · business details and promises: `src/site.ts`.
- Catalog: `src/catalog.ts` — `CATS` (/tires/<slug>), `TIRES` (/tire/<slug>), `BRANDS` (/brands/<slug>), `MACHINES` (/equipment/<slug>). Slugs are permanent URLs — never rename; add a redirect if one must change.
- Business rules (owner's decisions): **US buyers only** (all 50 states + DC). **Quote only — never show or write prices**, except for the five exact models in `src/shop.ts` (see Online shop). Positioned as a Thai exporter shipping to the USA (company details shown openly). Minimum order one pallet; pallets and 20/40 ft containers, mixed loads OK; delivery to US port, rail ramp or door. New + used + retread tires. Payments: bank wire/ACH, Zelle, Chime, Apple Pay, Cash App — details only sent with a confirmed quote. Never promise transit times, duty amounts or stock levels.
- Brands and machine makers: independent supplier — keep the "trademarks of their owners / not affiliated" notes; no brand logos; text only.
- Images: `public/img/*.webp` are Pexels photos (free licence). Avoid photos showing a machine maker's logo on another maker's page.
- Scroll animations: `public/motion.js` + the motion block at the end of `public/styles.css` (data-story/data-chap/data-fly/data-split/data-stagger/data-reveal/data-count).
- Run `npm run check` before committing. Bump `?v=` on styles.css/app.js in `src/html.ts` after changing them.

## Online shop (Beltus, 2026-12-30)
- `src/shop.ts`: five exact models with fixed prices, for Google Merchant Center. Prices follow the 35% rule: 35% below the lowest US retail price found. Sources in `seo/shop-prices.md`.
- OFF by default: `/shop`, `/shop/<slug>`, `/returns`, `/merchant-feed.xml` and `/api/checkout` are 404 until `SHOP_SETTINGS` in `wrangler.jsonc` is complete with `"live": true` and the secrets `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` are set. Never guess a setting; each one is a promise to buyers and must come from the owner.
- `images` needs a photo of each exact tire that we have the right to use. `inStock` lists only part numbers the owner can ship now.
- Stripe webhook: `/api/stripe-webhook`, event `checkout.session.completed`. Paid orders are stored in D1 `shop_orders` and emailed.

## SEO (automated tasks run on this repo)
- Deploys from `main` (Cloudflare Workers Builds: push = deploy).
- Guides: `src/guides.ts` (format notes at top). Served at `/guides/<slug>`. Append to `GUIDES` with `published: "YYYY-MM-DD"`, unique slug, title ≤ 65 chars, description 110–160 chars, `img` = an existing file in public/img.
- Real internal URLs: `/`, `/tires`, `/tires/<cat>` (truck-tires, trailer-tires, otr-tires, forklift-industrial-tires, agricultural-tires, used-retread-tires), `/tire/<slug>`, `/brands`, `/brands/<slug>`, `/equipment`, `/equipment/<slug>`, `/quote`, `/how-to-order`, `/shipping`, `/size-guide`, `/faq`, `/about`, `/contact`, `/guides`, `/guides/<slug>`, `/usa`, `/usa/<state>`, `/usa/<state>/<city>` (state + city pages: data in `src/locations.ts`, render in `src/locpages.ts`; each state has its own hand-written intro/local note — keep them unique, no copy-paste doorway pages).
- Sitemap `/sitemap.xml` is built in `src/index.ts`; static pages use `CONTENT_UPDATED` — bump it only when those pages really change. Guides use their own dates. /thanks, /terms, /privacy are noindex on purpose.
- Schema: Organization (site-wide), WebSite, ItemList on listings, no Product markup on quote pages; only `/shop/<slug>` has it (removed from /tire pages 2026-12-10, SC-030: Product without offers is invalid and we never show prices), FAQPage on /faq, /shipping, tire and /usa pages, Article on guides, BreadcrumbList.
- **Rule (Beltus, 2026-12-10): whenever a sitemap or URL is submitted in Search Console, ping IndexNow too** (POST https://api.indexnow.org/indexnow with host, key, keyLocation and urlList; the cloud container can't reach api.indexnow.org, so send it from the browser). Log both in `seo/log.md`.
- Log every SEO change in `seo/log.md`. IndexNow key: `e3a91c7d52f04b6a8d17c2f95e40b8a1` (file in `public/`).
- Market: US fleets, tire dealers, distributors, contractors, farms, equipment dealers (American English). Topics: truck tire sizes and comparisons (295/75R22.5 vs 11R22.5, 315/80R22.5, 385/65R22.5…), steer/drive/trailer selection, tread depth and retreads, OTR sizes and tread codes by machine (CAT, Komatsu, Volvo, JCB, BOMAG, Manitou), forklift and tractor tire sizes, buying tires by the container, importing from Thailand (paperwork, DOT markings, customs brokers — general only), fleet cost per mile.
- Never: prices, invented statistics, transit-time or duty promises, claims of brand authorization, changing payment methods, contact or company details, or URLs.

## Local
`npm install && npx wrangler d1 migrations apply easterntires --local && npx wrangler dev --port 8787 --ip 127.0.0.1` · `npm run check`
