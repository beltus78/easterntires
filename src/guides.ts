// Tire guides — served at /guides/<slug>.
// FORMAT for new guides (SEO task): append an object to GUIDES with a unique kebab-case slug,
// title ≤ 65 chars, description 110–160 chars, published "YYYY-MM-DD", img = a file name in public/img (no extension),
// body in mini-markdown: "## " / "### " headings, "- " lists, **bold**, [text](/internal-link), simple | tables |. American English.
// Link real pages only: /tires, /tires/<cat>, /tire/<slug>, /equipment/<slug>, /brands/<slug>, /quote, /shipping, /how-to-order, /size-guide, /faq, /guides/<slug>.
// Never: prices, invented statistics, transit-time promises, legal/duty advice stated as fact for a buyer's case, promises beyond src/site.ts PROMISES.

export type Guide = { slug: string; title: string; description: string; published: string; updated?: string; img: string; body: string };

export const GUIDES: Guide[] = [
  {
    slug: "how-to-read-truck-tire-sizes",
    title: "How to Read Truck Tire Sizes: 295/75R22.5 vs 11R22.5",
    description: "What 295/75R22.5, 11R22.5 and 385/65R22.5 mean, how metric and inch truck tire sizes compare, and how to read load range and ply ratings.",
    published: "2026-12-04",
    img: "tread-stack",
    body: `
Truck tire sizes look like a code, but every number tells you something useful. Once you can read them you can order the right tire the first time — and spot when two sizes can be swapped.

## Metric sizes: 295/75R22.5
- **295** — section width in millimeters (sidewall to sidewall, inflated, unloaded).
- **75** — aspect ratio: the sidewall height is 75% of the width.
- **R** — radial construction. Almost every modern truck tire is radial.
- **22.5** — rim diameter in inches. 22.5" and 24.5" are tubeless truck rims; 17.5" and 19.5" are medium-duty.

So a 295/75R22.5 is about 295 mm wide with a sidewall about 221 mm tall, on a 22.5-inch rim.

## Inch sizes: 11R22.5
Older "inch" sizes skip the aspect ratio. **11R22.5** means roughly 11 inches wide, radial, on a 22.5-inch rim. The sidewall is taller than a 295/75R22.5 — inch sizes are usually around an 88–90 series profile.

## 295/75R22.5 vs 11R22.5 — can you swap them?
They fit the same 22.5 × 8.25 rim and are similar in width, but 11R22.5 is a little taller. Many fleets run either on the same tractor, but **don't mix them on the same axle or in a dual pair** — different diameters make the tires fight each other and wear fast. Check your truck's spec and speedometer calibration before switching a whole fleet.

| Size | Typical use | Rim |
|---|---|---|
| 295/75R22.5 | Long-haul and regional steer, drive, trailer | 22.5 × 8.25 |
| 11R22.5 | Vocational, regional, older fleets | 22.5 × 8.25 |
| 315/80R22.5 | Dump trucks, heavy mixed service | 22.5 × 9.00 |
| 385/65R22.5 | Heavy steer axles, tankers, wide-base trailer | 22.5 × 11.75 |
| 425/65R22.5 | Super single for heavy haul and cranes | 22.5 × 12.25 |
| 235/75R17.5 | Equipment and gooseneck trailers | 17.5 × 6.75 |

## Load range and ply rating
After the size you'll see a load range letter such as **G** or **H**. It describes how much the tire can carry at a given pressure — the old "ply rating" equivalent:
- **G** = 14-ply rating
- **H** = 16-ply rating
- **J** = 18-ply rating
- **L** = 20-ply rating

Wide singles like 385/65R22.5 and 425/65R22.5 are usually J or L. The exact load and pressure figures are printed on the sidewall and in the maker's data book — always match them to your axle weights.

## Load index and speed symbol
Metric truck tires also show a code like **152/148L**. The first number is the load index for single fitment, the second for duals, and the letter is the speed symbol. Bigger numbers mean more load capacity.

## Steer, drive or trailer?
The same size comes in different treads for different positions. Rib treads go on steer and trailer axles; lug treads give traction on drive axles. Read more in our guide to [steer vs drive vs trailer tires](/guides/steer-vs-drive-vs-trailer-tires).

## Ready to order?
Browse [truck tires](/tires/truck-tires) and [trailer tires](/tires/trailer-tires), add the sizes you need to your list and [request a quote](/quote). Not sure about a size? Our [tire size guide](/size-guide) lists the common truck, OTR, forklift and farm sizes in one place.
`,
  },
  {
    slug: "steer-vs-drive-vs-trailer-tires",
    title: "Steer vs Drive vs Trailer Tires: Which Goes Where?",
    description: "Why truck tires are built for steer, drive or trailer axles, how rib and lug treads differ, and when all-position tires make sense for your fleet.",
    published: "2026-12-04",
    img: "drive-tread",
    body: `
A tractor-trailer runs on 18 tires, but they aren't all doing the same job. Putting the right tread on the right axle is one of the easiest ways to cut cost per mile.

## Steer tires
Steer tires sit on the front axle and do the steering. They need:
- **Straight-line stability** and precise handling
- **Even wear** — irregular shoulder wear is the most common steer-tire problem
- **Strong casings** because a front tire failure is the most dangerous

Steer tires use a **rib tread**: continuous grooves running around the tire. Most fleets only put new tires on the steer axle — never retreads.

## Drive tires
Drive tires put engine power to the road. They need **traction** — in rain, snow and on site roads — so they use a **lug or block tread** with deep grooves across the tire.
- **Closed shoulder** drive tires last longer and run quieter on highways.
- **Open shoulder** drive tires bite better in snow and mud.
- **Mixed-service** drive tires (for dump trucks and construction) add cut and chip resistance.

Drive tires are also the most common place to use [retreads](/tires/used-retread-tires) once the original tread is worn.

## Trailer tires
Trailer tires don't steer or drive — they roll and carry. Their enemies are **scrub** (tandem axles dragging sideways in tight turns) and **curbing**. Trailer tires use a shallow rib tread with tough shoulders and low rolling resistance. Because they're free-rolling, trailer axles are where retreads and good used tires give the best value.

## All-position tires
An all-position tire is a rib tire approved for steer, trailer and light drive use. It's handy for:
- Straight trucks and buses where every axle is similar
- Fleets that want fewer tire types in stock
- Tag and pusher axles

## Quick guide
| Axle | Tread | New or retread? | Common sizes |
|---|---|---|---|
| Steer | Rib | New | 295/75R22.5, 11R22.5, 385/65R22.5 |
| Drive | Lug / block | New or retread | 295/75R22.5, 11R22.5, 315/80R22.5 |
| Trailer | Rib, scrub-resistant | New, retread or used | 295/75R22.5, 11R22.5, 235/75R17.5 |

## What to send us for a quote
Tell us the size, the axle position, the load range and how many tires. Mixing steer, drive and trailer tires in one container is no problem. Start with [295/75R22.5 drive](/tire/295-75r22-5-drive), [295/75R22.5 steer](/tire/295-75r22-5-steer-all-position) or [295/75R22.5 trailer](/tire/295-75r22-5-trailer) tires, then [request your quote](/quote).
`,
  },
  {
    slug: "loader-tire-sizes-and-tread-ratings",
    title: "Loader Tire Sizes & Tread Ratings: 17.5-25 to 29.5-25",
    description: "A plain-English guide to wheel loader tire sizes (17.5-25, 20.5-25, 23.5-25) and OTR tread codes L2, L3, L5, E3 and G2 — so you order the right one.",
    published: "2026-12-04",
    img: "wheel-loader",
    body: `
Wheel loader tires are expensive and slow to replace, so it pays to get the size and tread right. Here's how OTR (off-the-road) tire sizes and tread codes work.

## Reading OTR sizes
OTR sizes like **20.5-25** follow the same pattern:
- **20.5** — section width in inches
- **-** (dash) — bias construction. An **R** instead (20.5R25) means radial.
- **25** — rim diameter in inches

Radial OTR tires usually last longer and ride better on long hauls; bias tires are tougher in the sidewall and cheaper to buy. Many machines run either.

## Common loader sizes
| Size | Typical machines |
|---|---|
| 17.5-25 | Compact and mid-size loaders, graders, port loaders |
| 20.5-25 | Mid-size loaders, wheel dozers, articulated trucks |
| 23.5-25 | Large loaders, articulated dump trucks |
| 26.5-25 | Quarry loaders, log stackers |
| 29.5-25 | Large loaders, articulated haulers |

Always check the size molded on your current tire — two machines in the same class can use different sizes.

## Tread codes
The tread code tells you what the tire is built for. The letter is the machine type, the number the tread depth and style.
- **L2** — loader, traction tread. For soft ground, snow and sand.
- **L3** — loader, rock tread. The all-round choice for construction, quarries and yards.
- **L4** — loader, deep rock tread. More rubber for rough rock work.
- **L5** — loader, extra-deep rock tread. For quarries, scrap yards and demolition, where cuts kill tires.
- **E3 / E4** — earthmover (haul trucks), rock and deep rock.
- **G2 / G3** — grader traction and rock.

Combined codes like **L3/E3** mean the tire suits both loaders and haul use.

## Ply rating
Bias OTR tires show a ply rating such as **16 PR** or **20 PR**. Higher ply ratings carry more load and resist impacts better but run stiffer. Match the ply rating to your machine's operating weight and bucket load.

## When to replace
Replace loader tires before the tread wears into the casing, and whenever you see cuts that reach the cords. Replace in pairs on the same axle so the diameters match.

## Get a quote
See [OTR & construction tires](/tires/otr-tires), find your machine under [Caterpillar](/equipment/caterpillar), [Komatsu](/equipment/komatsu) or [Volvo](/equipment/volvo), or tell us the size and tread code on the [quote form](/quote).
`,
  },
  {
    slug: "buying-truck-tires-from-thailand",
    title: "Buying Truck Tires From Thailand: A Guide for US Buyers",
    description: "How importing truck and OTR tires from Thailand works for US fleets and dealers: pallets vs containers, DOT markings, paperwork, customs brokers and payment.",
    published: "2026-12-04",
    img: "ship-bangkok",
    body: `
Thailand is one of the world's leading natural-rubber producers and home to a large tire industry. For US fleets, dealers and distributors that can mean good tires at a better landed cost — if you know how the process works.

## Pallets or containers?
- **Pallets** suit a first order or a top-up. A pallet holds ${"about 20–40 truck tires"} depending on size, or a few large OTR tires.
- **20 ft containers** suit a dealer or mid-size fleet mixing a handful of sizes.
- **40 ft and 40 ft high-cube containers** give the lowest cost per tire. You can mix sizes, positions and new/used tires in one container — we confirm the exact count with your quote.

## DOT markings
Tires sold for use on US highways must carry a **DOT code** showing they meet US federal safety standards. Check that every on-road truck, trailer and light-truck tire you import has one. Off-highway tires (OTR, forklift, farm) follow their own markings. Our quotes name the exact model and markings so your broker and your customers know what's arriving.

## Paperwork
For each shipment you'll receive:
- Commercial invoice
- Packing list (sizes, quantities, weights)
- Bill of lading (ocean) or air waybill
- Certificate of origin when requested

## Customs, duties and brokers
Duties and fees depend on the tire type, the country of origin rules that apply on the day and your delivery terms — and US trade rules on tires change from time to time. **Use a licensed US customs broker** and ask them to confirm the current duty for each tire type before you order. Your quote from us states exactly what is and isn't included, whether that's delivery to a US port, to a rail ramp or to your door.

## Port or door?
Most buyers choose delivery to the nearest major port — Los Angeles/Long Beach, Houston, Savannah, New York/New Jersey and others — or an inland rail ramp, then truck it home. Others prefer door delivery. See [shipping to the USA](/shipping) for the options.

## Paying safely
- Only pay against a written quote and invoice.
- Only use payment details sent from our company email address.
- Never send card numbers or passwords by email.

We accept bank wire / ACH, Zelle, Chime, Apple Pay and Cash App. See [how to order & pay](/how-to-order).

## Next step
Build your list from the [tire catalog](/tires) and send it on the [quote page](/quote). We reply within one business day with prices, the container plan and freight to your port or yard.
`,
  },
  {
    slug: "new-vs-used-vs-retread-truck-tires",
    title: "New vs Used vs Retread Truck Tires: Which Should You Buy?",
    description: "Compare new, used and retreaded truck tires by cost, safety and best axle position, with a checklist for buying used and retread tires by the pallet.",
    published: "2026-12-04",
    img: "used-tire-yard",
    body: `
Tires are one of a fleet's biggest running costs. New, retread and used tires all have a place — the trick is putting each one where it gives the best value.

## New tires
**Best for:** steer axles, long-haul drive axles and any truck that runs at highway speed all day.
- Full tread depth and a fresh casing
- The longest life per tire
- The casing can later be retreaded, which adds value

## Retread tires
A retread is a new tread bonded to an inspected, sound casing. **Best for:** drive and trailer axles in regional, vocational and long-haul use.
- Lower cost per tire than new
- Fleets commonly retread drive and trailer tires
- Not used on steer axles by most fleets

## Used tires
Used tires are removed from service with tread left on them, then sorted and graded. **Best for:** trailers, yard trucks, local delivery and tire resellers.
- The lowest purchase price
- Quality depends on the grading — always agree on a minimum tread depth

## Checklist for buying used and retread loads
- Agree a **tread depth range** (for example 12/32" and up)
- Ask how tires are **inspected** for cuts, repairs and sidewall damage
- Ask about **age** — check the DOT date code
- Get **photos** of the actual tires before you pay
- Keep sizes and positions **sorted** so your shop can use them straight away

## Where each tire makes sense
| Position | New | Retread | Used |
|---|---|---|---|
| Steer | Yes | Not recommended | Not recommended |
| Drive | Yes | Yes | Local use |
| Trailer | Yes | Yes | Yes |
| Yard / local | Optional | Yes | Yes |

## Shop by condition
See [new truck tires](/tires/truck-tires), [trailer tires](/tires/trailer-tires) and [used & retread tires](/tires/used-retread-tires) — then [request a quote](/quote) for a pallet or a mixed container.
`,
  },
];
export const GUIDE_BY = new Map(GUIDES.map((g) => [g.slug, g]));
