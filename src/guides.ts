// Tire guides — served at /guides/<slug>.
// FORMAT for new guides (SEO task): append an object to GUIDES with a unique kebab-case slug,
// title ≤ 65 chars, description 110–160 chars, published "YYYY-MM-DD", img = a file name in public/img (no extension),
// body in mini-markdown: "## " / "### " headings, "- " lists, **bold**, [text](/internal-link), simple | tables |. American English.
// Link real pages only: /tires, /tires/<cat>, /tire/<slug>, /equipment/<slug>, /brands/<slug>, /quote, /shipping, /how-to-order, /size-guide, /faq, /guides/<slug>.
// Never: prices, invented statistics, transit-time promises, legal/duty advice stated as fact for a buyer's case, promises beyond src/site.ts PROMISES.

export type Guide = { slug: string; title: string; description: string; seoTitle?: string; seoDesc?: string; published: string; updated?: string; img: string; body: string };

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
  {
    slug: "how-to-read-dot-tire-date-code",
    title: "How to Read a DOT Tire Date Code on Truck Tires",
    description: "Find the DOT code on a truck, trailer or OTR tire, read the week and year it was made, and know what the plant and size codes tell you before you buy.",
    published: "2026-12-10",
    img: "truck-wheel",
    body: `
Every new tire sold for US highway use carries a **DOT code** (the Tire Identification Number, or TIN) molded into the sidewall. It tells you who made the tire, where, and — most usefully for a buyer — **when**.

## Where to find it
Look on the lower sidewall for the letters **DOT** followed by a string of letters and numbers. The full code is molded on at least one sidewall; on dual wheels it is often on the inside face, so check both sides or look from under the truck.

## What each part means
A typical code reads like this: **DOT 4B 3K ABCD 2326**
- **DOT** — the tire is certified by the maker as meeting US Federal Motor Vehicle Safety Standards.
- **4B** — the plant code: which factory made the tire.
- **3K** — the tire size code used by the maker.
- **ABCD** — an optional code the maker uses for type or brand details.
- **2326** — the date code: the **23rd week of 2026**.

Since 2000 the date code has four digits: the first two are the week, the last two the year. A three-digit date code means the tire was made in the 1990s and should not be in service.

## How old is too old?
There is no single federal age limit for truck tires. Tire makers and fleets set their own policies, and many fleets look harder at casings that are several years old before retreading them. What matters most is condition: cracking in the sidewall or tread base, bulges, repairs and how the tire was stored. When you buy:
- Ask for the **date range** of the tires in your quote.
- For used and retread tires, ask for **photos of the DOT code** on sample tires.
- Store spares indoors, out of sunlight and away from electric motors (ozone).

## DOT codes on retreads, OTR and forklift tires
Retreads carry the original casing's DOT code plus a retreader's code. OTR, forklift and farm tires built only for off-highway use don't need the DOT highway marking — they follow the markings for off-highway tires instead. See [are your truck tires DOT approved?](/faq).

## Ready to order?
Your quote names the brand, model and markings of every tire. Browse [truck tires](/tires/truck-tires) or [used & retread tires](/tires/used-retread-tires), then [request a quote](/quote).
`,
  },
  {
    slug: "minimum-tread-depth-truck-tires",
    title: "Minimum Tread Depth for Truck Tires: 4/32 Steer, 2/32 Drive",
    description: "The FMCSA tread-depth limits for steer, drive and trailer tires, how to measure tread depth correctly, and when to pull a tire for retreading.",
    published: "2026-12-10",
    img: "drive-tread",
    body: `
Federal rules set the minimum tread depth for commercial truck tires, and roadside inspectors check it. Here is what the rule says and how fleets use it.

## The federal rule (49 CFR 393.75)
- **Steer tires** — any tire on the front wheels of a truck, truck tractor or bus needs at least **4/32 inch** of tread measured at any point on a major tread groove.
- **All other tires** — drive and trailer positions need at least **2/32 inch**.
- **Buses** may not run regrooved, recapped or retreaded tires on the front wheels.
- Tires may not have fabric exposed through the tread or sidewall, bulges, or cuts that expose the ply or belt material.

State rules and inspection practice build on these federal limits. Always check the current text of 49 CFR 393.75 and your state's rules.

## How to measure
- Use a **tread depth gauge**, not a coin.
- Measure in a **major groove**, not on a tread-wear indicator bar.
- Check several points around the tire and across the width — irregular wear can put one spot under the limit while the rest is fine.

## Pull point vs legal limit
Most fleets don't run to the legal limit. They pull tires earlier for two reasons:
- **Retreading:** a casing pulled with some tread left is easier to inspect and more likely to pass for retreading.
- **Traction:** drive tires lose wet and winter grip well before 2/32 inch.

Set your own pull points by position and write them into your tire policy.

## Buying used or retread tires? Agree a depth
When you buy [used truck tires](/tires/used-retread-tires), agree a minimum tread depth in your quote — for example 12/32 inch and up for drive tires — and ask for photos. Read more in [new vs used vs retread truck tires](/guides/new-vs-used-vs-retread-truck-tires).

## Related guides
- [Steer vs drive vs trailer tires](/guides/steer-vs-drive-vs-trailer-tires)
- [How to read truck tire sizes](/guides/how-to-read-truck-tire-sizes)
`,
  },
  {
    slug: "11r24-5-vs-285-75r24-5",
    title: "11R24.5 vs 285/75R24.5: Differences and When to Swap",
    description: "How 11R24.5 and 285/75R24.5 truck tires compare in height, rim fit and use, why fleets choose 24.5-inch tires, and the rules for mixing them on a truck.",
    seoTitle: "11R24.5 vs 285/75R24.5: Size, Height & Can You Mix Them?",
    seoDesc: "11R24.5 vs 285/75R24.5 compared: same 24.5 x 8.25 rim, but the 11R24.5 is slightly taller. Why not to mix them on one axle, and how to get a quote.",
    published: "2026-12-10",
    updated: "2026-12-15",
    img: "semi-front",
    body: `
24.5-inch truck tires are the taller cousins of the common 22.5-inch sizes. The two you'll see most are **11R24.5** and **285/75R24.5**.

## Same rim, different profile
Both fit a **24.5 × 8.25** wheel. The difference is the sidewall:
- **11R24.5** is a conventional "inch" size with a tall sidewall.
- **285/75R24.5** is a low-profile metric size: 285 mm wide with a sidewall 75% of that width.

The 11R24.5 is slightly taller overall. The difference is small, but it's enough that you **should not mix the two in a dual pair or on the same axle** — the taller tire carries more of the load and both wear badly.

## Why run 24.5 instead of 22.5?
- **Ground clearance** — taller tires lift the chassis, useful for some vocational and older tractor specs.
- **Spec match** — some trucks and trailers were built for 24.5 wheels and their fenders, gearing and speedometers are set for that height.
- **Load** — many 24.5 sizes are offered in load range G and H, like the 22.5 sizes.

Fleets buying new equipment mostly spec 22.5 wheels; 24.5 sizes remain common on existing fleets, some trailers and in certain regions.

## 11R24.5 vs 11R22.5 and 285/75R24.5 vs 295/75R22.5
The 24.5 sizes are about two inches taller than their 22.5 counterparts. Changing rim diameter means changing wheels — not something to do one tire at a time. See [how to read truck tire sizes](/guides/how-to-read-truck-tire-sizes) for the 22.5 sizes.

## Ordering 24.5 tires
Both sizes have their own pages, by position:
- **11R24.5:** [drive](/tire/11r24-5-drive) · [steer / all-position](/tire/11r24-5-steer-all-position) · [trailer](/tire/11r24-5-trailer) · [retread drive](/tire/retread-11r24-5-drive)
- **285/75R24.5:** [drive](/tire/285-75r24-5-drive) · [steer / all-position](/tire/285-75r24-5-steer-all-position) · [trailer](/tire/285-75r24-5-trailer) · [retread drive & trailer](/tire/retread-285-75r24-5-drive-trailer)

Type the size, position and load range on the [quote form](/quote), or mix them with [22.5-inch truck tires](/tires/truck-tires) in the same container.
`,
  },
  {
    slug: "315-80r22-5-dump-truck-tires",
    title: "315/80R22.5 Dump Truck Tires: Sizes, Load Range, Treads",
    description: "Why 315/80R22.5 is a go-to size for dump trucks, mixers and heavy vocational trucks, which load ranges and treads to ask for, and what fits next to it.",
    published: "2026-12-10",
    img: "dump-tipping",
    body: `
Dump trucks, mixers and other vocational trucks carry heavy loads on short, rough runs. **315/80R22.5** is one of the sizes built for that job.

## What the size means
- **315** mm wide, **80** series sidewall (tall for a metric size), radial, **22.5**-inch rim.
- Usually fitted on a **22.5 × 9.00** wheel.
- Commonly offered in **load range L (20-ply rating)**, giving a high load capacity for steer and drive axles on heavy trucks.

Always match the load index and pressure on the sidewall to your axle weights.

## Where it's used
- **Dump and tipper trucks** on construction and quarry work
- **Concrete mixers** and **refuse trucks**
- **Heavy steer axles** on vocational trucks
- **Mixed on/off-road** work where 11R22.5 is too light

## Which tread?
- **Steer / all-position:** a rib or block-rib tread that resists cuts and chips on site roads.
- **Drive:** a deep, open lug that cleans out mud and gravel.
- **Mixed service:** compounds built for cut and chip resistance rather than highway fuel economy.

See the [315/80R22.5 mixed-service tire](/tire/315-80r22-5-mixed-service) in our catalog.

## Sizes it's compared with
| Size | Typical use |
|---|---|
| 315/80R22.5 | Heavy vocational steer and drive |
| 11R22.5 | Lighter vocational and highway |
| 12R22.5 | Older heavy vocational spec |
| 385/65R22.5 | Wide-base steer and trailer |

Don't mix sizes on one axle or dual pair. For machine-specific sizes see [dump trucks](/equipment/dump-trucks) and the [tire size guide](/size-guide).

## Order
[Request a quote](/quote) for 315/80R22.5 by the pallet or mixed with [OTR tires](/tires/otr-tires) for your loaders in one container.
`,
  },
  {
    slug: "wide-base-single-vs-dual-truck-tires",
    title: "Wide-Base Single vs Dual Truck Tires: Pros and Cons",
    description: "How wide-base singles like 445/50R22.5 compare with dual 11R22.5 or 295/75R22.5 tires on weight, fuel, wear and downtime, plus what to check before switching.",
    published: "2026-12-10",
    img: "truck-axle",
    body: `
A wide-base single replaces two dual tires with one wide tire on a wider wheel. Many fleets now run them on drive and trailer axles; others stay with duals. Here's how to decide.

## The common sizes
- **[445/50R22.5](/tire/445-50r22-5-wide-base)** and **[455/55R22.5](/tire/455-55r22-5-wide-base)** — wide-base singles that replace duals such as 275/80R22.5, 295/75R22.5 or 11R22.5.
- **385/65R22.5** and **425/65R22.5** — wide singles used mostly on steer axles, tankers, heavy trailers and cranes. See [385/65R22.5](/tire/385-65r22-5-wide-base) and [425/65R22.5 super single](/tire/425-65r22-5-super-single).

## Why fleets switch to singles
- **Weight:** one tire and one wide wheel weigh less than two tires and two wheels, so you can carry more payload.
- **Rolling resistance:** fewer sidewalls flexing means less energy lost; many wide-base models are SmartWay-verified.
- **Fewer tires to check:** half the tires on the axle to inspect and inflate.

## Why some fleets stay with duals
- **Limp-home:** with duals, a flat on one tire usually lets you reach a shop. With a single, a flat means a road call.
- **Availability:** dual sizes are stocked everywhere; a wide-base replacement may take longer to find on the road.
- **Wheels and hubs:** you need the right wide wheels and correct offset.
- **Weight rules:** some states limit load per inch of tire width. Check your state's rules before you switch.

## Can you mix them?
Don't mix singles and duals on the same axle, and keep the same size across an axle group.

## Getting a quote
Tell us whether you run singles or duals, the size and the position on the [quote form](/quote). Compare sizes in [how to read truck tire sizes](/guides/how-to-read-truck-tire-sizes) and see [steer vs drive vs trailer tires](/guides/steer-vs-drive-vs-trailer-tires).
`,
  },
  {
    slug: "forklift-tire-sizes-explained",
    title: "Forklift Tire Sizes Explained: 6.50-10, 28x9-15, Press-On",
    description: "How to read pneumatic, solid pneumatic and press-on forklift tire sizes, the three-number cushion code, and how to find the right size for your truck.",
    published: "2026-12-10",
    img: "forklift-warehouse",
    body: `
Forklift tire sizes come in three formats. Once you know which one your truck uses, finding the right replacement is simple.

## 1. Pneumatic and solid pneumatic: 6.50-10
Two numbers: **section width – rim diameter**, in inches.
- **6.50-10** — 6.5 inches wide on a 10-inch rim.
- **7.00-12** — 7 inches wide on a 12-inch rim.
- **[8.25-15](/tire/8-25-15-forklift)**, **[300-15](/tire/300-15-forklift)** — larger trucks and container handlers.

Solid pneumatic tires (solid rubber, no air) are made in the **same sizes** to fit the same rims, so you can switch from air to solid without changing wheels. See [6.50-10](/tire/6-50-10-forklift) and [7.00-12](/tire/7-00-12-forklift).

## 2. Overall diameter format: 28x9-15
Three numbers: **overall diameter x width – rim**.
- **28x9-15** — 28 inches tall, 9 inches wide, 15-inch rim. It is the same tire as **8.15-15**.
- **18x7-8**, **21x8-9**, **23x9-10** — other common sizes.

See the [28x9-15 forklift tire](/tire/28x9-15-forklift).

## 3. Press-on (cushion) tires: 21x7x15
Three numbers separated by x: **outside diameter x width x inside (band) diameter**.
- **21x7x15** — 21 inches tall, 7 inches wide, pressed onto a 15-inch band.
Press-on tires need a hydraulic press to fit and are used on smooth indoor floors. They are **not interchangeable** with pneumatic sizes.

## How to find your size
- Read the size molded on the sidewall of your current tire.
- Check the truck's data plate or manual.
- Note whether your truck needs **non-marking** tires (gray or white compound) for indoor floors.
- Replace both tires on an axle together.

## Order forklift tires by the pallet
Forklift tires are small, so a pallet holds many. Mix sizes and add truck or OTR tires in the same container. See [forklift & industrial tires](/tires/forklift-industrial-tires) or [request a quote](/quote).
`,
  },
  {
    slug: "tractor-tire-sizes-and-tread-types",
    title: "Tractor Tire Sizes Explained: 18.4-38, R1, R1W, R2, R4",
    description: "How to read bias and radial tractor tire sizes like 18.4-38 and 480/80R46, what R1, R1W, R2, R3 and R4 tread codes mean, and how to pick the right farm tire.",
    published: "2026-12-10",
    img: "tractor-field",
    body: `
Farm tires use their own size codes and tread ratings. Here is how to read them.

## Bias sizes: 18.4-38
- **18.4** — section width in inches.
- **38** — rim diameter in inches.
- The dash means **bias** construction.

Common rear sizes include [18.4-38](/tire/18-4-38-tractor), [18.4-34](/tire/18-4-34-tractor), [14.9-28](/tire/14-9-28-tractor) and [11.2-24](/tire/11-2-24-tractor).

## Radial sizes: 18.4R38 and 480/80R46
- **18.4R38** — the same nominal size in radial construction.
- **480/80R46** — metric radial: 480 mm wide, 80 series sidewall, 46-inch rim.
- **[380/85R34](/tire/380-85r34-tractor)** — the metric radial version of 14.9R34, used on utility tractor rears and MFWD fronts.
- **IF / VF** markings on some radials mean the tire can carry its load at lower pressure, which reduces soil compaction.

## Tread codes
| Code | Tread | Use |
|---|---|---|
| R1 | Regular agricultural lug | Most row-crop and general farm work |
| R1W | About 20% deeper lug | Wet soils, longer wear |
| R2 | Very deep lug | Rice and sugarcane fields |
| R3 | Turf | Lawns, golf, sod |
| R4 | Industrial | Backhoes, loaders, mixed farm and road |
| F1 / F2 | Rib front | 2WD tractor front steering |

## Choosing between them
- **Row crops and tillage:** R1 or R1W.
- **Very wet fields:** R1W, or R2 for rice and cane.
- **Loader work and roads:** R4 resists wear on hard surfaces.
- **Mixing tires on 4WD tractors:** keep the front/rear rolling-circumference ratio the tractor maker specifies, or the driveline can bind.

## Order farm tires before the season
Planting and harvest windows are short. Order early, by the pallet or mixed container. See [tractor & farm tires](/tires/agricultural-tires), [tires for tractors](/equipment/tractors), or [request a quote](/quote).
`,
  },
  {
    slug: "skid-steer-tire-sizes-10-16-5-vs-12-16-5",
    title: "Skid Steer Tire Sizes: 10-16.5 vs 12-16.5 and More",
    description: "How 10-16.5, 12-16.5 and 14-17.5 skid steer tires differ, which ply rating and tread to choose, and how to match tires to your machine and rim.",
    published: "2026-12-10",
    img: "loader-close",
    body: `
Skid steers turn by skidding, so they wear tires faster than almost any other machine. Picking the right size and tread makes a big difference.

## The common sizes
- **10-16.5** — about 10 inches wide on a 16.5-inch rim. Common on smaller and mid-size machines. See the [10-16.5 skid steer tire](/tire/10-16-5-skid-steer).
- **12-16.5** — about 12 inches wide on a 16.5-inch rim. Common on mid-size and large machines. See the [12-16.5 skid steer tire](/tire/12-16-5-skid-steer).
- **14-17.5** and **15-19.5** — larger machines and heavy work.

10-16.5 and 12-16.5 share the 16.5-inch rim diameter but **not the rim width**. Check the rim width stamped on your wheel before changing size.

## Ply rating
Skid steer tires come in 8, 10, 12 and 14-ply ratings. Higher ply ratings carry more load and resist punctures better, but ride stiffer.

## Tread choices
- **R4 industrial / lug** — the all-round choice for dirt, gravel and pavement.
- **Deep lug (heavy duty)** — mud and soft ground; wears faster on pavement.
- **Non-directional block** — even wear when you spin both ways all day.
- **Solid / flat-proof** — demolition, scrap and sites with rebar and nails.

## Make them last
- Keep pressures equal on all four tires.
- Avoid spinning on concrete when you can.
- Rotate front to back if wear is uneven.
- Replace all four together when you can.

## Order
Skid steer tires mix well with [loader](/tire/17-5-25-loader) and [backhoe](/tire/19-5l-24-backhoe) tires in one pallet or container. See [OTR & construction tires](/tires/otr-tires) or [request a quote](/quote).
`,
  },
  {
    slug: "truck-tire-cost-per-mile",
    title: "Truck Tire Cost Per Mile: How to Calculate and Lower It",
    description: "A simple formula to work out tire cost per mile for your fleet, the numbers to track, and the practical ways fleets lower it with retreads and better pressure.",
    published: "2026-12-10",
    img: "semi-highway",
    body: `
The purchase price is only part of a tire's cost. Cost per mile tells you what a tire really costs your fleet.

## The basic formula
**Cost per mile = (tire cost + retread costs + service costs − casing value) ÷ total miles**

- **Tire cost:** what you paid for the new tire, delivered.
- **Retread costs:** each retread you put on the casing.
- **Service costs:** mounting, repairs, road calls.
- **Casing value:** what the casing is worth at the end (credit from a retreader or resale).
- **Total miles:** all miles across the original tread and every retread.

Track it **by position** (steer, drive, trailer) — they wear very differently.

## What to record
- Tire brand, model, size and DOT code
- Mount date, odometer and position
- Tread depth at each inspection
- Removal reason (worn out, damage, irregular wear, flat)
- Retread history

## Ways fleets lower cost per mile
- **Right tread for the position.** Rib treads on steer and trailer, lug treads on drive. See [steer vs drive vs trailer tires](/guides/steer-vs-drive-vs-trailer-tires).
- **Correct pressure.** Under-inflation is a leading cause of irregular wear and casing damage.
- **Alignment.** Steer and drive misalignment shows up as shoulder wear.
- **Retread good casings.** Pull drive and trailer tires before the casing is damaged. See [new vs used vs retread](/guides/new-vs-used-vs-retread-truck-tires).
- **Buy by the container.** Larger orders lower the delivered cost per tire.

## Get a delivered quote
Send your sizes and quantities on the [quote form](/quote) — the quote shows the delivered cost to your [state](/usa), so you can plug it straight into the formula.
`,
  },
  {
    slug: "buying-tires-by-the-container-checklist",
    title: "Buying Tires by the Container: A Checklist for US Buyers",
    description: "What to decide before ordering a 20 ft or 40 ft container of truck, OTR or farm tires: sizes, mix, delivery point, paperwork, payment and receiving.",
    published: "2026-12-10",
    img: "container-truck",
    body: `
A container order lowers the delivered cost per tire, but it takes more planning than buying a few tires from a local shop. Use this checklist.

## 1. Build your size list
- List every **size, position and load range** you need.
- Note **new, used or retread** for each line.
- For used tires, agree a **minimum tread depth**.
- Check sizes against your trucks and machines with the [tire size guide](/size-guide).

## 2. Choose the container
- **One or several pallets** — test a supplier or fill a small gap (the minimum is one pallet).
- **20 ft** — dealers and fleets mixing a few sizes.
- **40 ft / 40 ft high-cube** — the lowest cost per tire for large orders.

The tire count depends on the sizes and how they are loaded. Your quote states the exact count.

## 3. Pick the delivery point
- **Port or rail ramp** — you or your trucker collect the container. See the gateways for [your state](/usa).
- **Door delivery** — we include trucking to your yard. Make sure the site can take a container truck, and plan how you'll unload (forklift, dock or by hand).

## 4. Customs and paperwork
- Most buyers use a **licensed US customs broker**.
- We provide the **commercial invoice, packing list and bill of lading**; a certificate of origin on request.
- Ask your broker about duties for each tire type **before** you order. Read [buying truck tires from Thailand](/guides/buying-truck-tires-from-thailand).

## 5. Payment
Payment details come only with your confirmed quote, from our company email. Read [how to order and pay](/how-to-order).

## 6. Receiving
- Count tires against the packing list.
- Check sizes, DOT codes and condition.
- Report any problem promptly with photos.

## Start your list
Add sizes from the [catalog](/tires) to your quote list and [request a quote](/quote).
`,
  },
  {
    slug: "445-50r22-5-wide-base-drive-tires",
    title: "445/50R22.5 Wide-Base Tires: What Fleets Should Know",
    description: "What the 445/50R22.5 wide-base size means, which dual sizes it replaces, the wheels it needs, and the checks to make before moving drive or trailer axles to singles.",
    published: "2026-12-10",
    updated: "2026-12-15",
    img: "truck-axle",
    body: `
**445/50R22.5** is the most common wide-base single for North American drive and trailer axles. It replaces a dual pair with one wide tire.

## Reading the size
- **445** mm section width — about 17.5 inches
- **50** series: a short sidewall, half the width
- **R** radial, on a **22.5**-inch wheel, usually **22.5 × 14.00**

It is usually offered in **load range L**. Match the load index on the sidewall to your axle weights.

## What it replaces
A 445/50R22.5 is sized to replace duals such as **275/80R22.5**, **295/75R22.5** or **11R22.5** on the same axle. The overall diameter is close to those sizes so gearing and ride height stay similar — but check the spec for your truck.

## Before you switch
- **Wheels and offset:** you need wide-base wheels with the right offset so the track width stays legal and the tire clears suspension parts.
- **Hub and bearing ratings:** confirm with your axle supplier.
- **State weight rules:** some states cap the load per inch of tire width. Check yours.
- **Road service:** carry a plan for flats — with a single there is no partner tire to limp home on.
- **Whole axle groups:** don't mix singles and duals on one axle group.

## Drive vs trailer models
Drive models have a deep lug or block tread for traction; trailer models use a shallower rib tread for low rolling resistance. Many are SmartWay-verified — ask if you need that for California.

Read the full comparison in [wide-base single vs dual tires](/guides/wide-base-single-vs-dual-truck-tires).

## Order
See the [445/50R22.5 wide-base tire](/tire/445-50r22-5-wide-base) page, or the taller [455/55R22.5](/tire/455-55r22-5-wide-base). Type the size and position on the [quote form](/quote) or mix it with [truck tires](/tires/truck-tires) and [trailer tires](/tires/trailer-tires) in one container.
`,
  },
  {
    slug: "11r22-5-load-range-g-vs-h",
    title: "11R22.5 Load Range G vs H: Which One Do You Need?",
    description: "The difference between 11R22.5 load range G (14-ply) and H (16-ply) truck tires, what 144/142 and 146/143 mean, and how to pick the right one for your axle.",
    published: "2026-12-10",
    img: "tread-stack",
    body: `
11R22.5 comes in two common load ranges: **G** and **H**. They fit the same wheel and look the same, but they don't carry the same load.

## The basics
| Load range | Ply rating | Typical load index |
|---|---|---|
| G | 14-ply rating | 144/142 |
| H | 16-ply rating | 146/143 |

The **first load index** number is for a single tire, the **second** for each tire in a dual pair. A higher number means more load at the maker's maximum pressure. Always read the exact figures on the sidewall — they vary by model.

## When G is enough
- Most **line-haul tractors** at normal gross weights
- **Trailer** axles on dry vans and reefers
- Fleets chasing low weight and low rolling resistance

## When to choose H
- **Heavy steer axles** on vocational trucks and some heavy-spec tractors
- **Dump, mixer and refuse** trucks
- **Heavy-haul** and **tanker** work
- Any axle where the G load index won't cover the axle weight at the pressure you run

## Don't mix on one axle
Keep the same load range, size and construction across an axle and inside a dual pair. Mixing ranges makes one tire carry more than its share.

## Related
- [How to read truck tire sizes](/guides/how-to-read-truck-tire-sizes) — ply ratings G, H, J and L explained
- [11R22.5 drive tire](/tire/11r22-5-drive) and [11R22.5 all-position](/tire/11r22-5-all-position)

Tell us the load range you need on the [quote form](/quote) — we quote G and H.
`,
  },
  {
    slug: "235-75r17-5-trailer-tires-guide",
    title: "235/75R17.5 Trailer Tires: Load Range H vs J and Uses",
    description: "Where 235/75R17.5 tires are used on equipment, gooseneck, car-hauler and low-boy trailers, how load ranges H and J compare, and what to check before you order.",
    published: "2026-12-10",
    img: "trailer",
    body: `
**235/75R17.5** is the go-to size for trailers that sit low: equipment and gooseneck trailers, car haulers, low-pro deck-overs and some light-duty trucks.

## Reading the size
- **235** mm wide, **75** series sidewall, radial, **17.5**-inch wheel (usually 17.5 × 6.75)
- Smaller diameter than 22.5 sizes, which keeps the deck low

## Load ranges
- **H — 16-ply rating:** the common choice for gooseneck and equipment trailers.
- **J — 18-ply rating:** for heavier axle loads and trailers that run near their limits.

Check the load index on the sidewall against your trailer's axle rating (on the VIN plate). If the trailer came with H, J is an upgrade, not a requirement — unless you've added weight.

## All-position vs trailer tread
Many 235/75R17.5 tires are **all-position** rib treads that also work on the steer and drive axles of light trucks. Trailer-only models focus on scrub resistance for tandem and triple axles.

## Wear tips for equipment trailers
- Tight turns with tandem or triple axles scrub tires — swing wide when you can.
- Check pressures cold; low pressure plus heavy machines is the usual cause of blowouts.
- Replace tires in axle sets.

## Order
See the [235/75R17.5 trailer tire](/tire/235-75r17-5-trailer), browse [trailer tires](/tires/trailer-tires) or [request a quote](/quote). Mix with [215/75R17.5](/tire/215-75r17-5) and [245/70R19.5](/tire/245-70r19-5) on one pallet.
`,
  },
  {
    slug: "telehandler-tire-sizes",
    title: "Telehandler Tire Sizes: 405/70-24, 400/70-20 and More",
    description: "Common telehandler tire sizes, how to read them, industrial (R4) vs foam-filled vs solid options, and how to choose tires for site, farm and yard work.",
    published: "2026-12-10",
    img: "forklift-yard",
    body: `
Telehandlers carry heavy loads high and far forward, so tires matter for stability as well as traction.

## Common sizes
| Size | Typical machines |
|---|---|
| 405/70-24 | Mid and large telehandlers |
| 400/70-20 | Compact and mid telehandlers |
| 12.5/80-18 | Compact telehandlers, backhoe fronts |
| 13.00-24 | Older and heavy telehandlers |
| 15.5/80-24 | Rough-terrain forklifts |

See [405/70-24](/tire/405-70-24-telehandler) and [400/70-20](/tire/400-70-20-telehandler).

## Reading the size
**405/70-24** = 405 mm wide, 70 series sidewall, 24-inch rim, bias construction (the dash). Radial versions show an R, e.g. 405/70R24.

## Tread and fill options
- **Industrial (R4 / MPT):** the all-round tread for mixed sites, gravel and pavement.
- **Traction (R1-style lug):** soft ground and farm yards.
- **Foam-filled:** a standard tire filled with foam so it can't go flat. Heavier and stiffer.
- **Solid:** the toughest option for scrap, demolition and sites with debris.

## Stability first
Telehandler load charts assume the tire size, ply rating and pressure the maker specifies. Always match those — changing size or fill can change the machine's rated capacity. Check the manual or the data plate.

## Order
Telehandler tires mix well with [forklift](/tires/forklift-industrial-tires) and [OTR](/tires/otr-tires) tires in one container. See [Manitou](/equipment/manitou) and [JCB](/equipment/jcb) fitments or [request a quote](/quote).
`,
  },
  {
    slug: "grader-tire-sizes-14-00-24-17-5r25",
    title: "Grader Tire Sizes: 14.00-24 vs 17.5R25, G2 vs L2 Treads",
    description: "Motor grader tire sizes from 13.00-24 and 14.00-24 to 17.5R25, what G1, G2 and G3 tread codes mean, and how to choose between bias and radial grader tires.",
    published: "2026-12-10",
    img: "loader-gravel",
    body: `
Motor graders run six tires that steer, drive and hold a precise blade angle. The right size and tread keeps the cut true.

## Common grader sizes
- **13.00-24** — smaller graders
- **14.00-24** — the classic grader size on many mid-size machines. See [14.00-24 G2](/tire/14-00-24-grader).
- **17.5-25 / 17.5R25** — larger graders and many newer machines
- **1400R24** — the radial version of 14.00-24

Never mix bias and radial tires on a grader, and keep all six tires matched in size and wear.

## Tread codes
| Code | Tread | Use |
|---|---|---|
| G1 | Rib | Hard surfaces, steering only |
| G2 | Traction | The standard grader tread for most work |
| G3 | Rock | Quarries and sharp rock |
| L2 | Loader traction | Sometimes used on graders in soft ground |

## Bias vs radial
- **Bias (14.00-24 G2):** tough sidewalls, lower purchase cost, good for rough sites.
- **Radial (1400R24, 17.5R25):** smoother ride, better blade control at speed, longer wear on long road-maintenance runs.

## Check before ordering
- Size and ply rating on the current tire
- Bias or radial
- Rim width and number of tires
- Work type: road maintenance, haul roads, snow, quarry

## Order
See [OTR & construction tires](/tires/otr-tires), the [loader tire guide](/guides/loader-tire-sizes-and-tread-ratings) and tires for [Caterpillar](/equipment/caterpillar) and [Komatsu](/equipment/komatsu) machines, or [request a quote](/quote).
`,
  },
  {
    slug: "regrooving-truck-tires-rules",
    title: "Regrooving Truck Tires: When It's Allowed and When It Isn't",
    description: "Which truck tires can be regrooved, the federal limits on regrooved tires for steer axles and buses, and how regrooving fits with retreading in a fleet tire program.",
    published: "2026-12-10",
    img: "drive-tread",
    body: `
Regrooving cuts new grooves into a worn tread to add miles before retreading. It's legal on some tires and positions, and not on others.

## Only "Regroovable" tires
A tire may be regrooved only if the maker designed it for that — it is marked **"Regroovable"** on the sidewall, and has enough rubber under the original tread. Regrooving a tire that isn't built for it can cut into the belts.

## Federal limits on where they run
Under the FMCSA rule on tires (49 CFR 393.75):
- **Buses** may not have regrooved, recapped or retreaded tires on the front wheels.
- **Trucks and truck tractors** may not run regrooved tires with a load-carrying capacity of 4,920 lb or more on the front wheels.

In practice, regrooved tires go on **drive and trailer** positions. Check the current federal text and your state's rules.

## When regrooving makes sense
- Drive or trailer tires with a healthy casing and even wear
- Fleets that want extra miles before the first retread
- Regional work where traction needs are modest

## When it doesn't
- Steer tires on trucks and tractors (see the rule above)
- Tires with cuts, irregular wear or casing damage
- Tires you plan to retread soon — regrooving uses up rubber the retreader may want

## Related
- [Minimum tread depth for truck tires](/guides/minimum-tread-depth-truck-tires)
- [New vs used vs retread truck tires](/guides/new-vs-used-vs-retread-truck-tires)
- [Truck tire cost per mile](/guides/truck-tire-cost-per-mile)
`,
  },
  {
    slug: "how-to-store-truck-and-otr-tires",
    title: "How to Store Truck, OTR and Forklift Tires in Your Yard",
    description: "How dealers and fleets should store truck, OTR and forklift tires after a container arrives: stacking, sunlight, heat, ozone, rotation of stock and safety.",
    published: "2026-12-10",
    img: "warehouse-tires",
    body: `
A container of tires is a big investment. Good storage keeps every tire in sellable, safe condition until it's mounted.

## The basics
- **Cool, dry and dark.** Sunlight and heat age rubber. Indoors is best; outdoors, cover tires with an opaque tarp that lets air move.
- **Away from ozone.** Electric motors, welders, battery chargers and generators make ozone, which cracks rubber. Keep tires away from them.
- **Away from chemicals.** Fuel, oil, solvents and grease damage rubber.
- **Off the ground.** Use pallets or racks so tires don't sit in water.

## Stacking
- **Truck tires:** store upright in racks, or stack flat on pallets to a safe height. Rotate upright tires occasionally so they don't flat-spot.
- **OTR tires:** large OTR tires are usually stored upright and chocked so they can't roll. Never let anyone climb a stack.
- **Forklift tires:** stack flat on pallets, sizes kept apart.

## Stock rotation
- Sell or mount **oldest DOT dates first** (first in, first out). Read [how to read a DOT date code](/guides/how-to-read-dot-tire-date-code).
- Label racks by size and position so your shop can pick fast.

## Receiving a container
- Count against the packing list.
- Check sizes, DOT codes and condition as you unload.
- Photograph any damage and report it promptly.

See the [container buying checklist](/guides/buying-tires-by-the-container-checklist) and [request a quote](/quote) for your next load.
`,
  },
  {
    slug: "how-many-times-can-truck-tires-be-retreaded",
    title: "How Many Times Can a Truck Tire Be Retreaded?",
    description: "What decides how many retreads a truck tire casing can take, how casings are inspected, which positions retreads suit, and how to protect casings for more lives.",
    published: "2026-12-10",
    img: "used-tire-yard",
    body: `
There's no fixed number. A casing can be retreaded as long as it passes inspection — and how you run the tire decides that.

## What decides it
- **Casing quality:** premium casings are built to be retreaded and often take more than one retread.
- **How the tire was run:** under-inflation, overloading and running too long are the main casing killers.
- **Damage:** cuts, impacts, nail holes near the belts and repairs that don't meet standards can disqualify a casing.
- **Age:** retreaders look at the DOT date and the casing's condition together.

## How casings are inspected
Retreaders check every casing before they put new tread on it — visual checks inside and out, and often non-destructive testing to find hidden separations. Casings that fail are scrapped, not retreaded.

## Where retreads run
- **Drive** and **trailer** positions on trucks and tractors are where most retreads go.
- Buses may not run retreads on the front wheels, and most fleets keep new tires on steer axles.

## Protect your casings
- Keep pressures right — check them cold, every week.
- Pull tires **before** they reach the legal tread limit. See [minimum tread depth](/guides/minimum-tread-depth-truck-tires).
- Fix alignment problems that cause irregular wear.
- Track every casing's history: see [truck tire cost per mile](/guides/truck-tire-cost-per-mile).

## Buy retreads and casings
We supply [retread 11R22.5 drives](/tire/retread-11r22-5-drive), [retread 295/75R22.5 trailer tires](/tire/retread-295-75r22-5-trailer) and graded used casings. See [used & retread tires](/tires/used-retread-tires) or [request a quote](/quote).
`,
  },
  {
    slug: "solid-vs-pneumatic-forklift-tires",
    title: "Solid vs Pneumatic Forklift Tires: How to Choose & Buy in Bulk",
    description: "Solid vs pneumatic forklift tires compared: puncture risk, ride, floors, rims and upkeep, plus how to pick a type for each size and order mixed pallets.",
    published: "2026-12-11",
    img: "forklift-yard",
    body: `
Most outdoor and mixed-use forklifts in the US run on pneumatic-size tires: 6.50-10, 7.00-12, 28x9-15, 300-15 and similar. For every one of those sizes you have a real choice — **air-filled pneumatic** or **solid pneumatic** rubber on the same rim. Picking the right type for each truck saves downtime and keeps a mixed fleet simple to restock. This guide walks through the trade-offs and then shows how to order both types in one shipment.

## The two tire types in one minute
- **Air pneumatic** — a tube-type or tubeless tire filled with air, with a deep industrial lug tread. It flexes over bumps, so it rides softly and grips well on gravel, dirt and broken pavement.
- **Solid pneumatic** — a tire made of solid rubber, usually in layers (a hard base that sits on the rim, a cushioning middle and a wear-resistant tread). It is built in the **same sizes** as air tires and mounts on the same type of rim, but it cannot go flat.

Both are different from **press-on (cushion)** tires such as 21x7x15. Press-ons are pressed onto a smooth steel band and are used on cushion-tire forklifts that work on smooth indoor floors. They do not swap with pneumatic sizes — if your truck has press-on tires, you are choosing between press-on compounds, not between solid and air. Our [forklift tire size guide](/guides/forklift-tire-sizes-explained) shows how to tell the formats apart.

## Side-by-side comparison

| Factor | Air pneumatic | Solid pneumatic |
|---|---|---|
| Punctures and blowouts | Can puncture on nails, glass, scrap or rebar | Puncture-proof — no air to lose |
| Ride and operator comfort | Softer, absorbs bumps | Firmer; more vibration on rough ground |
| Rough or unpaved surfaces | Best choice for gravel, dirt and potholes | Works, but rides harder |
| Smooth concrete and docks | Fine | Very good — stable, low roll |
| Daily upkeep | Pressure checks needed; low pressure hurts stability and wear | No pressure checks |
| Weight | Lighter | Heavier per tire (matters for freight and handling) |
| Stability with high loads | Good at correct pressure | Very stable — little sidewall flex |
| Downtime risk | A flat stops the truck | Mainly scheduled replacement at wear line |

## When air pneumatic makes sense
- **Long runs on rough ground** — lumber yards, building-supply yards, farms and construction sites where the truck crosses gravel, ruts and potholes all day.
- **Operator comfort matters most** — long shifts on uneven surfaces, where a softer ride reduces shock to the operator and the truck.
- **Light-to-moderate debris** — sites that keep scrap and nails under control, so flats are rare.
- **Speed and distance** — trucks that travel longer distances between buildings tend to suit the flexing sidewall of an air tire.

If you stay with air tires, plan for regular pressure checks and keep spare inner tubes or tires on hand. A forklift running on a soft tire leans more and wears the tread unevenly.

## When solid pneumatic makes sense
- **Debris on the floor or yard** — recycling, scrap, pallet repair, glass, metal fabrication and demolition sites where punctures are a weekly problem.
- **Downtime is expensive** — dock and cross-dock work, where one flat can hold up a trailer.
- **Mostly smooth surfaces with occasional outdoor runs** — warehouses with a paved yard.
- **No time for pressure checks** — fleets that want one less daily inspection item.

Solid tires ride harder, so they are less pleasant on long, rough runs. Many fleets split the difference: solids on the trucks that work near debris, air tires on the trucks that work rough yards.

## Things to check before switching from air to solid
- **Same size, same rim type** — solid pneumatic tires are made to fit the same rims, but rim width and design still matter. Read the rim marking or tell us the rim on your quote request so we match the tire to it.
- **Rim safety** — many forklift wheels are split or multi-piece rims. Have them demounted and mounted only by a trained tire technician with the right tools, and never inflate an air tire on a multi-piece rim outside a safety cage.
- **Axle pairs** — replace both tires on an axle together and never mix solid and air tires on the same axle; the different deflection makes the truck lean and pull.
- **Truck specs** — check the truck's data plate and manual, and ask your forklift dealer if you are unsure whether a tire-type change affects the truck's rated capacity or stability.
- **Non-marking floors** — food, pharmaceutical and retail floors may need non-marking (gray or white) compounds. They are available in both air and solid versions.

## Choosing by size
These are the forklift sizes we list. Every one can be quoted as air pneumatic or solid pneumatic.

| Size | Typical truck | Common choice |
|---|---|---|
| [6.50-10](/tire/6-50-10-forklift) | 2–3 ton (4,000–6,000 lb) forklifts, tow tractors | Solid for warehouses and docks; air for yards |
| [7.00-12](/tire/7-00-12-forklift) | 2.5–3.5 ton forklifts | Both — often split by site within one fleet |
| [28x9-15 (8.15-15)](/tire/28x9-15-forklift) | 3–5 ton yard forklifts | Air for lumber and brick yards; solid where scrap is common |
| [300-15](/tire/300-15-forklift) | 7–10 ton forklifts, container handlers | Solid where debris and heavy loads are the norm, e.g. steel mills and ports |

Drive and steer axles are often different sizes — for example 6.50-10 on the drive axle and 5.00-8 on the steer axle. List both on your request. For the full table of sizes by truck capacity, see [forklift & industrial tires](/tires/forklift-industrial-tires).

## Ordering forklift tires in bulk
Forklift tires are small, so a single pallet holds many — and you can mix types and sizes on the same pallet. That makes it easy to restock a whole fleet in one order.

- **Count your trucks by size and type** — e.g. twelve trucks on 6.50-10 solid, six on 28x9-15 air.
- **Decide on spares** — fleets that switch to solids often keep fewer spares; air-tire fleets usually keep a few tires and tubes per size on the shelf.
- **Note special needs** — non-marking compound, tube-type or tubeless, and the rim type.
- **Add other tires if you need them** — telehandler, truck or OTR tires can share the shipment. Telehandler sizes such as [405/70-24](/tire/405-70-24-telehandler) are covered in our [telehandler tire guide](/guides/telehandler-tire-sizes).

We quote by email: the brand and model for each line, the type (air or solid) and freight to your US port, rail ramp or door. Brand availability changes by size, so each quote names exactly what you will receive. Brand names are trademarks of their owners; Eastern Tires is an independent supplier, not affiliated with any tire or forklift maker.

## Get a quote
Send your sizes, tire type and quantities on the [quote form](/quote). Not sure which type fits a truck? Tell us what the truck does and where it works, and we will suggest air or solid for each size. Browse all [forklift and industrial tires](/tires/forklift-industrial-tires) or see tires for [forklifts](/equipment/forklifts).
`,
  },
  {
    slug: "where-to-buy-retread-truck-tires",
    title: "Where to Buy Retread Truck Tires in Bulk: A US Fleet Guide",
    description: "Where US fleets and dealers buy retread truck tires in bulk — local retreaders, dealer networks, wholesalers and imports — and what to check before you order.",
    published: "2026-12-15",
    img: "warehouse-tires",
    body: `
If you run more than a handful of trucks, buying retreads one or two at a time from whoever has them in stock gets expensive and inconsistent. Buying in bulk means fewer suppliers, matched treads across your fleet and a simpler shop. This guide covers **where to buy retread tires** in volume in the US, how the main options compare, and the questions that separate a good retread load from a bad one.

## Four places fleets buy retreads

### 1. A local or regional retread plant
Many retreaders sell direct to fleets. The usual model is **casing exchange**: you send in your own worn casings and get them back retreaded, or you buy "stock" retreads built on casings the plant already holds.
- **Good for:** fleets that want their own casings back and a tread program run by one shop.
- **Watch for:** capacity at busy times, and whether the plant can supply the tread designs you want in every size you run.

### 2. A commercial tire dealer network
National and regional commercial tire dealers sell retreads through their branches, often with mounting, road service and casing management bundled in.
- **Good for:** fleets that want service and tires from one source across several locations.
- **Watch for:** pricing that depends on a service contract, and tread brands tied to the dealer's own network.

### 3. Used-tire and retread wholesalers
Wholesalers buy retreads and graded casings in volume and resell them by the pallet or truckload to dealers, resellers and fleets.
- **Good for:** resellers and fleets that buy on cost and already have their own shop to mount and balance.
- **Watch for:** mixed quality inside one load. Insist on sorting by size, position and tread depth, and get photos.

### 4. Importing retreads by the pallet or container
You can also buy retreads and casings from an overseas exporter and bring them in by pallet or ocean container, often mixed with new and used tires in the same load.
- **Good for:** dealers and larger fleets that order in container volumes and want one shipment covering several tire types.
- **Watch for:** longer planning, customs paperwork and the need for a customs broker. More on that below.

## How the options compare

| Option | Minimum order | Your own casings? | Who mounts | Planning needed |
|---|---|---|---|---|
| Local retread plant | Small batches | Usually yes | Plant or your shop | Low |
| Dealer network | A few tires | Often yes | Dealer | Low |
| Wholesaler | Pallet or truckload | No | Your shop | Medium |
| Import (pallet/container) | One pallet and up | No | Your shop | Higher |

Many fleets combine them: casing exchange with a local plant for their best casings, and pallet or container loads of retreads and used tires for trailers and lower-mileage trucks.

## What to check before you buy

### The retread process
There are two main ways to put new tread on a casing:
- **Pre-cure** — the tread rubber is molded and cured first, then bonded to the buffed casing with a thin layer of cushion gum and cured again in a chamber. Tread designs are made in strips, so a plant can offer many patterns.
- **Mold-cure** (sometimes called hot cap) — uncured rubber is applied to the buffed casing and the tread pattern is formed in a heated mold, much like a new tire.

Both are widely used for truck tires. Ask which process the supplier uses for each size and tread, and keep the same tread design on an axle.

### Casing age and DOT code
Every casing carries its original **DOT code**, with the week and year it was built in the last four digits. Retreaders also add their own retread identification. Ask for the age range in the load and check it on arrival. Our guide to [reading DOT date codes](/guides/how-to-read-dot-tire-date-code) shows where to look.

### Number of retreads
Ask whether casings are first-, second- or later-life retreads, and how that is recorded. There is no fixed limit — it depends on inspection — but you should know what you are buying. See [how many times a truck tire can be retreaded](/guides/how-many-times-can-truck-tires-be-retreaded).

### Position: drive, trailer — and steer
Most bulk retread buying is for **drive** and **trailer** axles: lug treads on drives, rib treads on trailers. On steer axles the federal rule is specific. Under 49 CFR 393.75:
- **Buses** may not run regrooved, recapped or retreaded tires on the **front wheels**.
- **Trucks and truck tractors** may not run **regrooved** tires with a load-carrying capacity of 4,920 lb or more on the front wheels.

The federal rule does not ban retreads on truck steer axles, but most fleets keep new tires there by policy, and some states, customers or insurers have their own requirements. Check the current regulation text and your own policy before buying steer retreads. Our [regrooving guide](/guides/regrooving-truck-tires-rules) covers the regroove side.

### Inspection and warranty questions
- How is each casing inspected before retreading, and what fails it?
- Are nail-hole and section repairs allowed, and how many per casing?
- What does the warranty cover (workmanship, tread separation), for how long, and how is a claim handled — especially if the supplier is far away?
- Will you get photos of the actual tires, sorted by size and position, before payment?

Get the answers in writing, on the quote.

## Importing retreads: the paperwork
If you import, you will deal with US customs. A shipment normally comes with a **commercial invoice, packing list and bill of lading**, and a certificate of origin when requested. Duties and rules depend on the tire type, its origin and the rules in force when it lands, so **use a licensed US customs broker** and ask them to confirm the requirements for each line before you order. Tires for highway use must carry DOT markings. Read [buying truck tires from Thailand](/guides/buying-truck-tires-from-thailand) for the general steps.

## Buying retreads from Eastern Tires
We export new, used and retread tires from Thailand to US buyers only. The minimum order is one pallet, and you can mix [retread 11R22.5 drive tires](/tire/retread-11r22-5-drive), [retread 295/75R22.5 drive tires](/tire/retread-295-75r22-5-drive), [retread 295/75R22.5 trailer tires](/tire/retread-295-75r22-5-trailer), 24.5-inch retreads ([11R24.5 drive](/tire/retread-11r24-5-drive), [285/75R24.5 drive & trailer](/tire/retread-285-75r24-5-drive-trailer)), graded used tires and new tires on pallets or in a 20 or 40 ft container. We deliver to a US port, rail ramp or your door — see [shipping](/shipping). Each quote states sizes, tread, condition and what is included; it does not promise stock until the quote is confirmed.

Brand names are trademarks of their owners; Eastern Tires is an independent supplier, not affiliated with any tire maker or retreader.

## Get a quote
Browse [used & retread tires](/tires/used-retread-tires), read [how to order](/how-to-order), then send your sizes, positions and quantities on the [quote form](/quote).
`,
  },
];
export const GUIDE_BY = new Map(GUIDES.map((g) => [g.slug, g]));
