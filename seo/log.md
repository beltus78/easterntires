# SEO log — easterntiresco.com

Every SEO change goes here (newest first): date, what changed, why.

## 2026-12-24 — Site check (deep)
- Build: `npm run check` (tsc) passes. Local crawl (wrangler dev, port 8111): 359/359 sitemap URLs + /quote, /contact, /thanks, /terms, /privacy → 200; one H1 each, titles/descriptions OK and unique, canonicals correct, og tags, JSON-LD parses (no Product markup), no broken internal links or images, no placeholders or prices; /thanks, /terms, /privacy noindex as intended. GA4 G-HVJVE3KJH6 + __leadEvents / __waTrack blocks in public/app.js in place.
- Live: home, robots.txt, sitemap.xml, /quote, /contact 200 in < 0.3 s; 80 random sitemap URLs pass the same checks (0 problems); TLS valid to 2027-01-22; HSTS, nosniff, X-Frame-Options present; http://apex and https://www → apex in one 301. SC-019 still open: http://www takes two 301s (http → https://www → apex) — Cloudflare dashboard redirect rule needed (Beltus).
- SC-040 (/usa pages "Crawled – currently not indexed"), next facts-only step — no URL changes, no noindex:
  - New src/geo.ts: coordinates for all 268 state/city names on the location pages from the US Census Bureau 2023 Gazetteer (place internal points; Edison, NJ from the county-subdivision file; Honolulu = Urban Honolulu CDP) and the main container terminals of 18 major US container seaports (LA/Long Beach, Oakland, Seattle, Tacoma, Houston, New Orleans, Mobile, Savannah, Charleston, Wilmington NC, Norfolk, Baltimore, Philadelphia, NY/NJ, Boston, Jacksonville, Miami, Port Everglades; each checked within ~14 mi of its city's Census point).
  - Every city page (175, not AK/HI) now shows "Nearest major container seaports: X (about N mi) and Y (about M mi), straight-line from <city> (road miles are longer)" — a different fact on each page. Every state page (49, not AK/HI) gets a "Nearest major container seaports by city" list for its cities. Distances are straight-line, rounded to 10 mi — no transit times, no road-mile or delivery promises; quoted gateways (PORTS) unchanged.
  - Sitemap lastmod 2026-12-24 for those 49 state and 175 city pages. IndexNow: the 224 changed URLs POSTed after the deploy went live → HTTP 200.
  - Still open: rail-ramp (intermodal terminal) facts per state need a verified source table; city pages are kept in the sitemap (each now carries its own distance facts) — dropping thin ones stays a judgment call for Beltus.

## 2026-12-22 — SEO articles run: Las Cruces city page becomes the "agricultural tires Las Cruces" page (page improvement)
- Source: Search Demand row 130 ("agricultural tires las cruces", USA, 39 impressions, 0 clicks, avg position 27.9, opportunity "rising" — the month's highest-impression query; landing /usa/new-mexico/las-cruces). Main keyword: agricultural tires Las Cruces. Search Console not pulled separately (sheet figures used).
- /usa/new-mexico/las-cruces: title "Agricultural & Tractor Tires in Las Cruces, NM — Wholesale" (58), H1 "Agricultural tires in Las Cruces, New Mexico", new description (159). New full-width section "Farm tires for Doña Ana County" (~630 words): Mesilla/Rincon Valley and EBID irrigation context; pecan orchards (flood-irrigated soft ground → R1/R1W vs packed harvest floors → R4), chile/onion raised beds (narrow row-crop sizes), dairies (skid steer, loader, telehandler tires, cut resistance, solid/foam-fill option), hay trailers, farm trucks and produce haulers on I-10/I-25, sizes quoted on request (implement, F-2, orchard), container-mixing checklist. 2 extra FAQs in FAQPage (5 total). Links: /tires/agricultural-tires, /equipment/tractors, /guides/tractor-tire-sizes-and-tread-types, /quote + 14 /tire/ pages. No prices, stats, transit-time or duty promises.
- Code: City type gets optional title/h1/desc/more/faq/updated (src/locations.ts, rendered in src/locpages.ts); sitemap uses city `updated` (2026-12-22 for Las Cruces only). Other 177 city pages unchanged.
- Facts checked: Elephant Butte Irrigation District canals; Mesilla Valley pecans still largely flood irrigated and machine-harvested (High Country News); valley crops chile, pecans, onions, cotton, corn, hay, vegetables, dairy (Las Cruces agriculture overview).
- Competitors for "agricultural tires las cruces": local retail/auto tire shops (Goodyear, Firestone, Big O store pages, SimpleTire/Tire Rack installer listings, utires city page) and dealer directories — none explains which farm tires fit pecan orchards, chile beds or dairies, and none sells by the pallet/container. That's the gap filled.
- Local check (port 8708): page 200, one H1, title/description/canonical correct, JSON-LD parses, all 51 internal page links 200, lastmod 2026-12-22 in sitemap; full sitemap crawl 359/359 200 with one H1.
- Next ideas: SD 126 same farm block for Fargo (Red River Valley) and Iowa/Nebraska/Kansas/Dakota pages using the new City `more`/`faq` fields; implement tire gap listings (e.g. 11L-15, 9.5L-15) and front F-2 ribs (7.50-16, 11L-16) — we list only 5 farm sizes; SD 127 Cedar Rapids semi-truck H2s.

## 2026-12-21 — Site check (deep)
- Build: `npm run check` (tsc) passes. Local crawl (wrangler dev): 359/359 sitemap URLs + /quote, /contact, /thanks, /terms, /privacy → 200; one H1 each, titles ≤ 65, descriptions 110–160, canonicals correct, og tags present, all JSON-LD parses (no Product markup), no duplicate titles/descriptions, no broken internal links or images, no placeholders, no prices; /thanks, /terms, /privacy noindex as intended. GA4 G-HVJVE3KJH6 and the __leadEvents / __waTrack blocks in public/app.js in place.
- Live: home, robots.txt, sitemap.xml, /quote, /contact 200 in < 0.5 s; 80 random sitemap URLs pass the same checks; TLS valid to 2027-01-17; HSTS, nosniff, X-Frame-Options present; https://www → apex one 301. http://www.easterntiresco.com takes two hops (http → https://www → apex) because Cloudflare "Always Use HTTPS" runs before the Worker — needs a Cloudflare redirect rule (dashboard), not a code change.
- SC-040 (/usa pages "Crawled – currently not indexed"), safe part done — internal links + facts only, no noindex, no URL changes:
  - Each /tires/<cat> page now ends with "<type> by state": chips to every state page whose focus includes that tire type (truck 51, trailer 31, OTR 23, forklift 22, farm 31, used/retread 3) and, where the list is short, city pages whose lead type it is (trailer 14, OTR 16, farm 18, forklift 1, used/retread 14). Built from src/locations.ts data.
  - Each of the 25 guides ends with "Buying for a specific state?": state pages where the guide's tire type is a top-2 local demand (general import/container guides list all states; retread guides add the 14 used/retread city pages). 31 pages now link 110 distinct /usa URLs (51 states, 59 cities) that before were linked only from /usa, sibling location pages and the footer hub link.
  - 24 coastal state pages list their main ocean cargo seaports (public geography, e.g. Texas: Houston, Corpus Christi, Freeport, Galveston, Beaumont) with "name it on the quote form if it is closer"; quoted gateways unchanged (PORTS). Inland and Great Lakes-only states unchanged.
  - Sitemap lastmod 2026-12-21 for the 6 category pages and the 24 changed state pages.
  - Still open: indexing can only be confirmed in Search Console after recrawl; the 178 city pages still share one template, so deeper per-city facts would be the next step.
- IndexNow: 30 changed URLs (6 category + 24 state pages) and the 25 guides POSTed after the deploy went live → HTTP 200 both.

## 2026-12-18 — SEO articles run: /tires/truck-tires becomes the "wholesale semi truck tires" hub (page improvement)
- Source: Search Demand row 132 ("semi tires wholesale / wholesale truck tires", USA, 40 impressions, 0 clicks, avg position 74.5, opportunity "no page" — Google matched the query to random /usa/ pages), bundled with Competitor Watch rows 81 (unclewiener.com / utires.com: size filters for semi truck tires wholesale, High) and 31 (simpletire / tires-easy: size hubs with load range/ply, High). Main keyword: wholesale semi truck tires.
- /tires/truck-tires: title "Wholesale Semi Truck Tires — 295/75R22.5, 11R22.5 & More", H1 "Wholesale semi truck tires" (new optional `h1` on Cat; breadcrumb/nav name unchanged), new description (156 chars). New body: size-first table built from TIRES (every truck, trailer, used and retread 17.5–24.5 size × steer/all-position, drive, trailer, used & retread columns, each cell links the /tire/ page; load range/ply taken from each listing's specs — nothing invented), how wholesale orders work (one-pallet minimum, mixed 20/40 ft containers, port/rail/door delivery, broker paperwork), steer vs drive vs trailer, 22.5 vs 24.5 vs 19.5 vs wide-base, load range letters → ply, retreads/used casings; 5-question FAQ in FAQPage. No prices, transit times, duty or stock claims; not-affiliated note kept. Links to 10 guides + /quote, /shipping, /how-to-order, /tires/used-retread-tires.
- Every /usa/ state and city page now links the hub with the anchor "wholesale semi truck tires" / "all wholesale semi truck tire sizes" (was "Truck tires (TBR)" / "all sizes"). Sitemap lastmod /tires/truck-tires 2026-12-18.
- Competitors for "wholesale semi truck tires (by the container)": marketplace listings (tradekey, alibaba factory pages), unclewiener.com collection with size filters, walmart.com commercial truck tire category. None gives a US buyer a size × position table with load ranges and a quote path — that's the gap filled.
- Local check (port 8708): page 200, one H1, title/description/canonical correct, FAQPage present, 66 internal links all 200, in sitemap; /usa/texas and /usa/iowa/cedar-rapids show the new anchors.
- Next ideas: SD 126/130 farm paragraphs on Fargo / Las Cruces and other farm-state pages; SD 131 + CW 80 retread title/casing-grade explainer on /tires/used-retread-tires; SD 128 reefer-tire FAQ on /equipment/trailers; CW 33 tires-per-container guide (approximate ranges only).

## 2026-12-15 — Where to Buy Retread Truck Tires in Bulk: A US Fleet Guide
- Source: Search Demand sheet row 16 (opportunity "no page"): query "where can i buy retread tires", USA, avg position 30.7, landing /tire/retread-11r22-5-drive. Main keyword: where to buy retread tires (truck, bulk). Search Console not pulled for this run (sheet data used).
- New guide /guides/where-to-buy-retread-truck-tires. Angle: WHERE/HOW to buy in bulk (not a repeat of new-vs-used-vs-retread or how-many-times-retreaded): four buying channels (local retread plant / casing exchange, commercial dealer networks, used-tire & retread wholesalers, importing by pallet/container) with a comparison table; what to check — pre-cure vs mold-cure explained generally, casing age/DOT code, number of retreads, position rules, inspection and warranty questions; import paperwork (general, use a customs broker). Links: /tires/used-retread-tires, /tire/retread-11r22-5-drive, /tire/retread-295-75r22-5-trailer, /shipping, /how-to-order, /quote + 4 related guides. Trademark/not-affiliated note kept. No prices, stats, transit, duty or stock promises.
- Regulation checked against 49 CFR 393.75 text (Cornell LII): (d) buses — no regrooved, recapped or retreaded tires on front wheels; (e) trucks/tractors — no regrooved tires with load capacity ≥ 4,920 lb on front wheels. Retreads on truck steer axles are NOT federally banned — guide says so and notes fleet/state/customer policies.
- Competitors: top results are retread dealer/network blog posts and trade-press explainers; they promote their own retread programs and skip how to compare buying channels, casing age, retread count and warranty questions for remote suppliers — our gap.
- Local check (wrangler dev): page 200, one H1, title/description/canonical correct, all 11 body links 200, listed on /guides and in sitemap.
- Next ideas: product pages for more retread sizes (retread 295/75R22.5 drive, retread 11R24.5, retread 285/75R24.5 trailer) — we only have two retread /tire/ pages; a "truck tire casings for sale / casing grades" guide; link this guide from /tires/used-retread-tires and /tire/retread-11r22-5-drive.

## 2026-12-11 — SEO articles run: solid vs pneumatic forklift guide + telehandler section on forklift hub
- Source: Search Demand sheet row "forklift tires / industrial forklift tires / telehandler tires" (USA, 18 impressions, position 59–77, landing /tires/forklift-industrial-tires, opportunity "no page"). Main keyword: solid vs pneumatic forklift tires.
- New guide /guides/solid-vs-pneumatic-forklift-tires ("Solid vs Pneumatic Forklift Tires: How to Choose & Buy in Bulk" — shortened from the sheet's wording to keep the title ≤ 65 chars). Comparison table, when to pick each, switching checklist (rim type, multi-piece rim safety, axle pairs, data plate, non-marking), size-by-size table linking every forklift size in TIRES (6.50-10, 7.00-12, 28x9-15, 300-15), bulk-ordering steps, links to the hub, /quote, /equipment/forklifts, forklift and telehandler size guides, /tire/405-70-24-telehandler. Not-affiliated note kept. No prices, stats, transit or stock claims.
- Hub /tires/forklift-industrial-tires: the one-line telehandler paragraph became a "Telehandler tires" section (table linking /tire/405-70-24-telehandler, /tire/400-70-20-telehandler, /tire/12-5-80-18-backhoe-front; fitment tips; link to the telehandler guide, Manitou/JCB pages; trademark note). Link to the new guide under the pneumatic/solid/cushion list; 2 new FAQs (telehandler sizes, solid vs pneumatic) in FAQPage. Sitemap lastmod for the hub 2026-12-11.
- Competitors for "solid vs pneumatic forklift tires": tire makers' and forklift OEMs' blogs, parts distributors and a forklift-tire retailer. They explain types but none ties the choice to specific sizes or to ordering mixed pallets — our gap to fill.
- Local check: both pages 200, one H1, title/description/canonical correct, every body link 200, guide on /guides and in the sitemap.
- Next ideas: press-on (cushion) forklift tire sizes page/guide (we have no press-on /tire/ pages — e.g. 21x7x15, 18x5x12-1/8); 5.00-8 and 250-15 forklift /tire/ pages (sizes mentioned on the hub but no product page); foam-filled vs solid telehandler tires.

## 2026-12-10 — IndexNow ping (new standing rule)
- Rule from Beltus: every Search Console sitemap/URL submission is followed by an IndexNow ping (added to AGENTS.md).
- IndexNow: all 342 sitemap URLs POSTed to api.indexnow.org (key e3a91c7d52f04b6a8d17c2f95e40b8a1, keyLocation /<key>.txt) → HTTP 200 (accepted). Sent from the browser on the api.indexnow.org origin, since the container is blocked and a cross-origin POST fails CORS.

## 2026-12-10 — Batch 4: 80 more city pages, 8 guides, meta descriptions
- 80 more city pages (178 total). Every state and DC now has at least one city page (added CT, DE, DC, ME, NH, RI, SD, VT, WV, WY). Each has its own intro and local note.
- 8 new guides: 445-50r22-5-wide-base-drive-tires, 11r22-5-load-range-g-vs-h, 235-75r17-5-trailer-tires-guide, telehandler-tire-sizes, grader-tire-sizes-14-00-24-17-5r25, regrooving-truck-tires-rules (49 CFR 393.75 / "Regroovable" marking), how-to-store-truck-and-otr-tires, how-many-times-can-truck-tires-be-retreaded.
- Meta descriptions: 19 pages were cut off with "…". Layout now fits descriptions to 110–160 chars at a sentence or clause end (fitDesc in src/html.ts); /tires and /tire/<slug> descriptions rewritten to fit. Brand descriptions no longer repeat a size twice (e.g. Continental).
- Local crawl: 342/342 sitemap URLs 200, one H1 each, no duplicate titles/descriptions, no "…" descriptions, no broken links.
- Search Console: sitemap resubmitted (full URL https://easterntiresco.com/sitemap.xml; the domain property rejects a bare "sitemap.xml"). Read right away: Success, 342 discovered pages.

## 2026-12-15 — Gap products added
- 15 new tire pages (quote only, no prices, no Product markup, Pexels images already in the repo): retread 295/75R22.5 drive, retread 11R24.5 drive, retread 285/75R24.5 drive & trailer; 445/50R22.5 and 455/55R22.5 wide-base singles; 11R24.5 drive, steer/all-position and trailer; 285/75R24.5 drive, steer/all-position and trailer; 225/70R19.5 medium-duty; 10-16.5 skid steer; 8.25-15 forklift; 380/85R34 radial R1W tractor.
- Why: owner's gap list (sizes US buyers search that we didn't list) plus Search Console Nov 15–Dec 12 — "retread tires for sale" / "retreaded tires for sale" (~20 impr.), "where can i buy retread tires", "445/50r22.5 tires", "super single tire sizes", "11r24.5 vs 285/75r24.5" (guide only, no product page), many "jcb … solid tires" skid steer queries.
- Specs checked against maker/retailer data (BKT data sheets, tires-easy/OTR USA listings): 445/50R22.5 and 455/55R22.5 load range L (20-ply) on 22.5 × 14.00; 11R24.5 / 285/75R24.5 on 24.5 × 8.25, LR G/H; 225/70R19.5 LR F/G on 19.5 × 6.75; 8.25-15 14 PR tube type, 6.50 rim; 380/85R34 = 14.9R34. No load indexes invented (380/85R34 page says to match the sidewall).
- OTR tread options: 20.5-25, 23.5-25, 26.5-25 and 29.5-25 spec rows now list L2/L3/L5 options.
- Links: category pages, /tires and the /size-guide table list them automatically; guides linked — 11R24.5 vs 285/75R24.5 (all 8 pages, updated 2026-12-15), where-to-buy-retread (3 retreads), 445/50R22.5 guide (updated) and wide-base vs dual, skid steer sizes (10-16.5), forklift sizes + forklift category table (8.25-15), tractor sizes (380/85R34). Sitemap lastmod 2026-12-15 for new pages, the 4 OTR pages, /tires, /size-guide and the 6 category pages.
- Left out (already listed): 17.5-25, 23.5-25, 26.5-25, 29.5-25, 400/70-20, 405/70-24, 12-16.5, 6.50-10, 7.00-12, 18.4-38, 255/70R22.5, 245/70R19.5. Not added: a separate solid skid steer page (covered as an option on 10-16.5 / 12-16.5).
- Local check: 15/15 new URLs 200, one H1, titles ≤ 65, descriptions 147–154, canonical OK, in sitemap and on their category page; 99 internal links on new/changed pages all 200.

## 2026-12-10 — 10 keyword guides
- New guides (published 2026-12-10): how-to-read-dot-tire-date-code, minimum-tread-depth-truck-tires (49 CFR 393.75: 4/32 steer, 2/32 others), 11r24-5-vs-285-75r24-5, 315-80r22-5-dump-truck-tires, wide-base-single-vs-dual-truck-tires, forklift-tire-sizes-explained, tractor-tire-sizes-and-tread-types, skid-steer-tire-sizes-10-16-5-vs-12-16-5, truck-tire-cost-per-mile, buying-tires-by-the-container-checklist. Why: size/comparison/how-to queries that retailers (tiremart, prioritytire, simpletire) and tire makers rank for; we had 5 guides.
- State and city pages now link to the guides that match their tire types ("Useful guides").
- No prices, duty amounts, transit times or invented statistics. Local crawl: 254/254 URLs 200, no duplicates, no broken links.

## 2026-12-10 — City pages (/usa/<state>/<city>)
- 98 city pages for freight hubs, port cities, farm, oilfield and mining centers (e.g. Houston, Laredo, Midland, Los Angeles, Ontario, Chicago, Joliet, Savannah, Memphis, Newark, Elko, Williston). Each has its own intro (who buys tires there) and local note, local routes, usual gateway, tire types in local-demand order (sets title/H1/description), size links, 4 rotated tire cards, other cities in the state, a 3-question FAQ (FAQPage + ItemList + BreadcrumbList). State pages and /usa now link to the city pages.
- Uniqueness check (5-word shingles, main content): average pairwise overlap 0.20, max 0.57 (same-state pairs sharing nav chips).
- Local crawl: 244/244 sitemap URLs 200, one H1 each, no duplicate titles/descriptions, no broken links.

## 2026-12-10 — State pages (/usa) + tire-page schema fix (SC-030)
- New hub /usa and 51 state pages /usa/<state> (50 states + Washington, DC; the site's configured market). Each state has its own hand-written intro (who buys tires there), local-conditions note (climate, terrain, rules such as California SmartWay tires, Colorado I-70 chain law, Michigan multi-axle trucks), main freight routes, usual gateways from PORTS, tire types ordered by local demand (sets title/H1/description), 4 popular-size cards, cities served, nearby-state links and a 4-question FAQ (FAQPage + ItemList + BreadcrumbList). Why: competitors rank with city/state pages (e.g. hanksugi.com "Semi Truck Tires in Houston, Texas", texastrucktire.com, Southern Tire Mart); we had no location pages at all.
- Links: footer "Tires by state", /shipping links to /usa. Sitemap +52 URLs (lastmod 2026-12-10).
- SC-030: removed Product JSON-LD from all 42 /tire/ pages (Product with no offers/review/rating is invalid; quote only, so no offers). BreadcrumbList + FAQPage stay. /tire lastmod bumped to 2026-12-10.
- Rules kept: no prices, no transit times, no duty amounts (customs answered as "use a broker"), Alaska/Hawaii "quoted case by case", trademark/not-affiliated note on every state page.
- Local crawl: 146/146 sitemap URLs 200, one H1 each, no duplicate titles/descriptions, no broken internal links. Note: 19 older pages have descriptions over 160 chars that the layout trims with "…" (pre-existing).

## 2026-12-09 — Australia address removed
- The Wollongong address added earlier today was a mistake (Beltus) and is removed from footer, /contact, /about and schema. Chonburi is the only address.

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

## 2026-12-11 — Daily site check (Claude)
- Search Console (Nov 11–Dec 8) shows buyers search in the plural ("11r22.5 drive tires", "295/75r22.5 steer tires", "20.5-25 loader tires"). /tire/ page titles now use the plural ("11R22.5 drive tires — Wholesale USA"); H1s, URLs and descriptions unchanged. 42 /tire/ pages checked locally: 200, one H1, unique titles.
- IndexNow: 42 /tire/ URLs submitted after the title change (HTTP 200).

- 2026-12-11: GA4 lead events added — successful quote/order/contact/wholesale forms send generate_lead, account sign-ups send sign_up. GA tag and consent setup unchanged.

- 2026-12-17: GA4 WhatsApp tracking — every click on a WhatsApp link (wa.me / api.whatsapp.com) or WhatsApp button now sends the event whatsapp_click (link_url, link_text, page_path). GA tag and consent setup unchanged.
