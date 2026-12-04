# SEO log — easterntiresco.com

Every SEO change goes here (newest first): date, what changed, why.

## 2026-12-04 — Launch setup
- Site built on a plain Cloudflare Worker: home (4-chapter scroll-story hero), /tires + 6 category pages, 42 tire pages (/tire/<slug>), 18 brand pages, 11 machine pages (/equipment/<slug>), /quote, /how-to-order, /shipping, /size-guide, /faq, /about, /contact, /guides + 5 guides.
- Schema: Organization (site-wide, Chonburi address, reg. no.), WebSite, ItemList, Product (no offers — quote only) + FAQPage on tire pages, FAQPage on /faq and /shipping, Article on guides, BreadcrumbList everywhere.
- /sitemap.xml (94 URLs), robots.txt (blocks /api/, /thanks), canonical on every indexable page; /terms, /privacy, /thanks are noindex on purpose.
- Local crawl: 94/94 URLs 200, titles ≤ 65, descriptions 110–160, one H1 each, no broken internal links.
- IndexNow key e3a91c7d52f04b6a8d17c2f95e40b8a1 (public/e3a91c7d52f04b6a8d17c2f95e40b8a1.txt).
