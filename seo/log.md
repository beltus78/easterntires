# SEO log — easterntiresco.com

Every SEO change goes here (newest first): date, what changed, why.

## 2026-12-09 — Australia office address
- Added Beltus's second office, 109 Auburn Street, Wollongong NSW 2500, Australia, to the footer, /contact, /about and Organization schema (location). The Chonburi registered address and reg. no. are unchanged.

## 2026-12-09 — WhatsApp number
- WhatsApp +66 80 209 7336 (from Beltus) now shown site-wide (first Workers build failed with no code error — local dry-run OK — redeployed): footer link, floating WhatsApp button, /contact, /quote sidebar (wa.me click-to-chat). Organization schema gets a sales ContactPoint with it. Phone number still a placeholder (hidden).

## 2026-12-09 — Brand pages, forklift page, size guide
- 18 brand pages de-duplicated: each brand now has its own focus (truck/trailer/OTR/farm/forklift) that sets a unique title, H1, description, the sizes shown, "where it fits" category copy, machine links, similar-brand links and a 3-question FAQ (FAQPage schema). Trademark / not-affiliated notes kept. Why: the 18 pages were near-identical templates (same sizes, same copy).
- /tires/forklift-industrial-tires expanded: pneumatic vs solid vs press-on, typical sizes by truck capacity, how to find your size, telehandler sizes, 4-question FAQ (FAQPage schema).
- /size-guide expanded: metric vs conventional truck sizes, load range/ply, positions, OTR tread codes, forklift/telehandler and tractor tread codes, 5-question FAQ (FAQPage schema).
- Sitemap: per-page lastmod (PAGE_UPDATED in src/index.ts) — 2026-12-09 for the 20 changed pages only.
- Local crawl: 94/94 URLs 200, one H1 each, no duplicate titles or descriptions, new descriptions 110–160.

## 2026-12-04 — Live + indexing
- easterntiresco.com and www connected to the Worker (www → apex 301). Nameservers moved from name.com to Cloudflare (betty/rayden); name.com parking A records removed. "Always Use HTTPS" turned on (http → https).
- Search Console: sc-domain:easterntiresco.com verified by DNS TXT on beltusngwese@gmail.com (keep the TXT record); /sitemap.xml submitted (first fetch "Couldn't fetch" — normal for a new property); homepage indexing requested (priority crawl queue).
- IndexNow: all 94 sitemap URLs submitted (HTTP 202). IndexNow: full sitemap submitted 2026-12-04.
- Live crawl: 94/94 sitemap URLs 200.
- Email Sending onboarded for easterntiresco.com (quote emails send from quotes@).

## 2026-12-04 — Launch setup
- Site built on a plain Cloudflare Worker: home (4-chapter scroll-story hero), /tires + 6 category pages, 42 tire pages (/tire/<slug>), 18 brand pages, 11 machine pages (/equipment/<slug>), /quote, /how-to-order, /shipping, /size-guide, /faq, /about, /contact, /guides + 5 guides.
- Schema: Organization (site-wide, Chonburi address, reg. no.), WebSite, ItemList, Product (no offers — quote only) + FAQPage on tire pages, FAQPage on /faq and /shipping, Article on guides, BreadcrumbList everywhere.
- /sitemap.xml (94 URLs), robots.txt (blocks /api/, /thanks), canonical on every indexable page; /terms, /privacy, /thanks are noindex on purpose.
- Local crawl: 94/94 URLs 200, titles ≤ 65, descriptions 110–160, one H1 each, no broken internal links.
- IndexNow key e3a91c7d52f04b6a8d17c2f95e40b8a1 (public/e3a91c7d52f04b6a8d17c2f95e40b8a1.txt).
