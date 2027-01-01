// /usa hub and /usa/<state> pages. Data in src/locations.ts. Quote only: no prices, no transit times, no duty amounts.
import { CAT_BY, TIRES, img } from "./catalog";
import { md } from "./content";
import { card, crumbLd, crumbs, esc, type Page } from "./html";
import { CITIES, REGIONS, SEAPORTS, STATES, STATE_BY, type CatSlug, type City, type State } from "./locations";
import { ctaBand, faqHtml, faqLd, listLd, quoteData, quoteHref } from "./pages";
import { PORTS, PROMISES, SITE } from "./site";
import { nearestRailHubs, nearestSeaports } from "./geo";

const LABEL: Record<CatSlug, string> = {
  "truck-tires": "Truck", "trailer-tires": "Trailer", "otr-tires": "OTR", "forklift-industrial-tires": "Forklift",
  "agricultural-tires": "Tractor", "used-retread-tires": "Used Truck",
};

/** One line per tire type, written for the state (links go to real catalog pages). */
const CAT_LINE: Record<CatSlug, (s: State) => string> = {
  "truck-tires": (s) => `Steer, drive and all-position sizes for ${s.name} fleets on ${s.roads}: [295/75R22.5](/tire/295-75r22-5-drive), [11R22.5](/tire/11r22-5-drive), [315/80R22.5](/tire/315-80r22-5-mixed-service) for dump and mixed service, and wide-base [385/65R22.5](/tire/385-65r22-5-wide-base).`,
  "trailer-tires": (s) => `Free-rolling trailer tires for vans, reefers, flatbeds and tankers based in ${s.name}: [295/75R22.5 trailer](/tire/295-75r22-5-trailer), [11R22.5 trailer](/tire/11r22-5-trailer) and [235/75R17.5](/tire/235-75r17-5-trailer) for equipment and gooseneck trailers.`,
  "otr-tires": (s) => `Loader, grader, dump-truck and compactor tires for ${s.name} job sites, quarries and mines: [17.5-25](/tire/17-5-25-loader), [20.5-25](/tire/20-5-25-loader), [23.5-25](/tire/23-5-25-loader), [14.00-24 grader](/tire/14-00-24-grader) and [skid steer 12-16.5](/tire/12-16-5-skid-steer). Tell us the tread rating (L3, L5, E3, G2…).`,
  "forklift-industrial-tires": (s) => `Pneumatic and solid forklift tires for ${s.name} warehouses, plants and yards: [6.50-10](/tire/6-50-10-forklift), [7.00-12](/tire/7-00-12-forklift), [28x9-15](/tire/28x9-15-forklift), plus telehandler sizes such as [405/70-24](/tire/405-70-24-telehandler).`,
  "agricultural-tires": (s) => `R1 tractor and implement tires for ${s.name} farms, co-ops and ag dealers: [18.4-38](/tire/18-4-38-tractor), [18.4-34](/tire/18-4-34-tractor), [14.9-28](/tire/14-9-28-tractor) and [11.2-24](/tire/11-2-24-tractor).`,
  "used-retread-tires": (s) => `Graded used casings and retreads for ${s.name} trailers and vocational trucks: [used 295/75R22.5 drives](/tire/used-295-75r22-5-drive), [retread 11R22.5 drives](/tire/retread-11r22-5-drive) and [used OTR loader tires](/tire/used-otr-tires). You get photos before you pay.`,
};

const low = (l: string) => (l === "OTR" ? l : l.toLowerCase());
const area = (s: State) => (s.code === "DC" ? "the District" : "the state");
/** Rotates the card selection so pages with the same focus don't show identical cards. */
const rot = <T,>(arr: T[], seed: string, n: number) => { if (!arr.length) return arr; let h = 0; for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0; const k = h % arr.length; return [...arr.slice(k), ...arr.slice(0, k)].slice(0, n); };
const short = (p: string) => p.replace(/ \(rail ramp\)/, " rail ramp");
const list = (a: string[]) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} or ${a.at(-1)}`);
/** SC-040: nearest container seaports by straight-line distance (Census Gazetteer points, src/geo.ts). Not for Alaska/Hawaii (quoted case by case). */
const dist = (mi: number, place: string) => (mi < 15 ? `in the ${place} area` : `about ${(Math.round(mi / 10) * 10).toLocaleString("en-US")} mi`);
const seaLine = (st: string, name: string) => {
  if (st === "AK" || st === "HI") return "";
  const n = nearestSeaports(`${st}|${name}`, 2); if (!n.length) return "";
  return n.map((x) => `${x.port} (${dist(x.mi, name)})`).join(" and ");
};

/** SC-040 (2026-12-28): nearest major intermodal rail hubs, same rules as seaLine (straight-line, no AK/HI). */
const railLine = (st: string, name: string) => {
  if (st === "AK" || st === "HI") return "";
  const n = nearestRailHubs(`${st}|${name}`, 2); if (!n.length) return "";
  return n.map((x) => `${x.hub} (${dist(x.mi, name)})`).join(" and ");
};

export const statePath = (s: State) => `/usa/${s.slug}`;
const STATE_OF = new Map(STATES.map((s) => [s.code, s]));
export const cityPath = (c: City) => `${statePath(STATE_OF.get(c.st)!)}/${c.slug}`;
const cityFor = (s: State, name: string) => CITIES.find((c) => c.st === s.code && c.name === name);
const cityChip = (s: State, name: string) => { const c = cityFor(s, name); return c ? `<a href="${cityPath(c)}">${esc(name)}</a>` : `<span>${esc(name)}</span>`; };

/** Guides most useful for each tire type (internal links from location pages). */
const GUIDE_FOR: Record<CatSlug, [string, string]> = {
  "truck-tires": ["/guides/how-to-read-truck-tire-sizes", "How to read truck tire sizes"],
  "trailer-tires": ["/guides/steer-vs-drive-vs-trailer-tires", "Steer vs drive vs trailer tires"],
  "otr-tires": ["/guides/loader-tire-sizes-and-tread-ratings", "Loader tire sizes and tread ratings"],
  "forklift-industrial-tires": ["/guides/forklift-tire-sizes-explained", "Forklift tire sizes explained"],
  "agricultural-tires": ["/guides/tractor-tire-sizes-and-tread-types", "Tractor tire sizes and tread types"],
  "used-retread-tires": ["/guides/new-vs-used-vs-retread-truck-tires", "New vs used vs retread truck tires"],
};
const guideLinks = (focus: CatSlug[]) => `<h2 class="h3" style="margin-top:34px">Useful guides</h2><ul>${[...focus.map((f) => GUIDE_FOR[f]), ["/guides/buying-tires-by-the-container-checklist", "Buying tires by the container"] as [string, string]].map(([h, t]) => `<li><a href="${h}">${esc(t)}</a></li>`).join("")}</ul>`;

/** Which tire type each guide is about (null = general buying/importing guide → every state). Used for state links on guides. */
const GUIDE_CAT: Record<string, CatSlug | null> = {
  "how-to-read-truck-tire-sizes": "truck-tires", "steer-vs-drive-vs-trailer-tires": "trailer-tires", "minimum-tread-depth-truck-tires": "truck-tires",
  "11r24-5-vs-285-75r24-5": "truck-tires", "315-80r22-5-dump-truck-tires": "otr-tires", "wide-base-single-vs-dual-truck-tires": "truck-tires",
  "truck-tire-cost-per-mile": "truck-tires", "445-50r22-5-wide-base-drive-tires": "truck-tires", "11r22-5-load-range-g-vs-h": "truck-tires",
  "how-to-read-dot-tire-date-code": "truck-tires", "regrooving-truck-tires-rules": "truck-tires", "235-75r17-5-trailer-tires-guide": "trailer-tires",
  "loader-tire-sizes-and-tread-ratings": "otr-tires", "skid-steer-tire-sizes-10-16-5-vs-12-16-5": "otr-tires", "grader-tire-sizes-14-00-24-17-5r25": "otr-tires",
  "how-to-store-truck-and-otr-tires": "otr-tires", "forklift-tire-sizes-explained": "forklift-industrial-tires", "solid-vs-pneumatic-forklift-tires": "forklift-industrial-tires",
  "telehandler-tire-sizes": "forklift-industrial-tires", "tractor-tire-sizes-and-tread-types": "agricultural-tires",
  "new-vs-used-vs-retread-truck-tires": "used-retread-tires", "how-many-times-can-truck-tires-be-retreaded": "used-retread-tires", "where-to-buy-retread-truck-tires": "used-retread-tires",
  "buying-truck-tires-from-thailand": null, "buying-tires-by-the-container-checklist": null,
};
const PHRASE: Record<CatSlug, string> = {
  "truck-tires": "semi truck tires", "trailer-tires": "trailer tires", "otr-tires": "OTR and construction tires",
  "forklift-industrial-tires": "forklift and industrial tires", "agricultural-tires": "tractor and farm tires", "used-retread-tires": "used and retread truck tires",
};
const chips = (a: string[]) => `<div class="mchips">${a.join("")}</div>`;
const stChip = (s: State) => `<a href="${statePath(s)}">${esc(s.name)}</a>`;
const ctChip = (c: City) => `<a href="${cityPath(c)}">${esc(c.name)}, ${c.st}</a>`;

/** /tires/<cat>: the state pages (and, for smaller lists, city pages) where this tire type is a main local demand. Built from locations.ts data. */
export function catLocLinks(cat: CatSlug): string {
  const sts = STATES.filter((s) => s.focus.includes(cat));
  const cts = CITIES.filter((c) => (cat === "used-retread-tires" ? c.focus.includes(cat) : c.focus[0] === cat));
  if (!sts.length) return "";
  const name = PHRASE[cat];
  return `<h2>${esc(name[0]!.toUpperCase() + name.slice(1))} by state</h2><p>These are the states where ${esc(name)} are among the main tire types buyers order. Each state page lists our usual gateways, the main freight routes and local conditions that change the tire choice — or see <a href="/usa">all states</a>.</p>`
    + chips(sts.map(stChip)) + (cts.length && cts.length <= 40 ? `<h3>Cities and freight hubs</h3>${chips(cts.map(ctChip))}` : "");
}

/** /guides/<slug>: links to the state pages where the guide's tire type matters most. */
export function guideLocLinks(slug: string): string {
  if (!(slug in GUIDE_CAT)) return "";
  const cat = GUIDE_CAT[slug]!;
  let sts = cat ? STATES.filter((s) => s.focus.slice(0, 2).includes(cat)) : STATES;
  if (cat && sts.length < 5) sts = STATES.filter((s) => s.focus.includes(cat));
  const cts = cat === "used-retread-tires" ? CITIES.filter((c) => c.focus.includes(cat)) : [];
  const what = cat ? `where ${PHRASE[cat]} are a main local demand` : "for every state we deliver to";
  return `<h2>Buying for a specific state?</h2><p>Our state pages list the usual gateways, main freight routes and local conditions — here are the ones ${esc(what)}, or see <a href="/usa">all states</a>.</p>${chips(sts.map(stChip))}${cts.length ? chips(cts.map(ctChip)) : ""}`;
}

/** Short size lists for city pages (different wording from state pages). */
const SIZES: Record<CatSlug, string> = {
  "truck-tires": "[295/75R22.5](/tire/295-75r22-5-drive) · [11R22.5](/tire/11r22-5-drive) · [315/80R22.5](/tire/315-80r22-5-mixed-service) · [385/65R22.5](/tire/385-65r22-5-wide-base) · [245/70R19.5](/tire/245-70r19-5)",
  "trailer-tires": "[295/75R22.5 trailer](/tire/295-75r22-5-trailer) · [11R22.5 trailer](/tire/11r22-5-trailer) · [275/70R22.5](/tire/275-70r22-5-trailer) · [235/75R17.5](/tire/235-75r17-5-trailer)",
  "otr-tires": "[17.5-25](/tire/17-5-25-loader) · [20.5-25](/tire/20-5-25-loader) · [23.5-25](/tire/23-5-25-loader) · [14.00-24 grader](/tire/14-00-24-grader) · [19.5L-24 backhoe](/tire/19-5l-24-backhoe) · [12-16.5 skid steer](/tire/12-16-5-skid-steer)",
  "forklift-industrial-tires": "[6.50-10](/tire/6-50-10-forklift) · [7.00-12](/tire/7-00-12-forklift) · [28x9-15](/tire/28x9-15-forklift) · [300-15](/tire/300-15-forklift) · [405/70-24 telehandler](/tire/405-70-24-telehandler)",
  "agricultural-tires": "[18.4-38](/tire/18-4-38-tractor) · [18.4-34](/tire/18-4-34-tractor) · [14.9-28](/tire/14-9-28-tractor) · [11.2-24](/tire/11-2-24-tractor)",
  "used-retread-tires": "[used 295/75R22.5](/tire/used-295-75r22-5-drive) · [used 11R22.5](/tire/used-11r22-5-mixed) · [retread 11R22.5](/tire/retread-11r22-5-drive) · [retread 295/75R22.5 trailer](/tire/retread-295-75r22-5-trailer) · [used OTR](/tire/used-otr-tires)",
};

export function cityPage(stateSlug: string, slug: string): Page | null {
  const s = STATE_BY.get(stateSlug); if (!s) return null;
  const c = CITIES.find((x) => x.st === s.code && x.slug === slug); if (!c) return null;
  const [a, b, d] = c.focus;
  const where = `${c.name}, ${s.code}`;
  const gws = (c.gw ?? s.gw).map(short);
  const title = c.title ?? `Wholesale ${LABEL[a!]} Tires in ${where}`;
  const full = `${LABEL[a!]}, ${low(LABEL[b!])} and ${low(LABEL[d ?? "trailer-tires"])} tires for ${where} fleets, dealers and contractors, shipped from Thailand to ${gws[0]} or your yard. Quote only.`;
  const desc = c.desc ?? (full.length > 160 ? full.replace(" fleets, dealers and contractors", " buyers") : full);
  const pick = rot(TIRES.filter((t) => t.cat === a), c.st + c.slug, 4);
  const others = CITIES.filter((x) => x.st === c.st && x.slug !== c.slug);
  const qa: [string, string][] = [
    [`Do you deliver tires to ${c.name}?`, `Yes. We quote door delivery to your yard in ${where}, or delivery to ${list(gws)} if you prefer to collect. ${s.code === "AK" || s.code === "HI" ? "Deliveries here are quoted case by case." : ""}`.trim()],
    [`Can I mix tire sizes in one ${c.name} order?`, `Yes. One pallet (${PROMISES.palletTires}) is the minimum, and you can mix ${low(LABEL[a!])}, ${low(LABEL[b!])} and other tires on a pallet or in a 20 ft or 40 ft container.`],
    [`How fast do you answer a quote request from ${c.name}?`, `We reply within ${PROMISES.replyHours} with prices, brand and model options and freight to ${c.name}. Delivery dates depend on vessel and trucking schedules, so we confirm them in the quote rather than promise them here.`],
    ...(c.faq ?? []),
  ];
  return {
    path: cityPath(c), title, description: desc, image: SITE.url + img(s.img), scriptData: { tires: quoteData() }, cta: { href: quoteHref({ state: s.code, city: c.name }) },
    jsonLd: [listLd(`Tires for ${where}`, pick), faqLd(qa), crumbLd([["/usa", "Tires by state"], [statePath(s), s.name], [cityPath(c), c.name]])],
    body: `<section class="page-h hero-img" style="--bg:url(${img(s.img)})"><div class="wrap">${crumbs([["/usa", "Tires by state"], [statePath(s), s.name], [cityPath(c), c.name]])}<p class="kicker">${esc(c.name)} · ${esc(s.name)}</p><h1 class="h1">${c.h1 ? esc(c.h1) : `${esc(LABEL[a!])} &amp; ${esc(low(LABEL[b!]))} tires in ${esc(c.name)}, ${esc(s.name)}`}</h1><p class="lead">${esc(c.intro)}</p></div></section>
<section class="sec tight"><div class="wrap split top">
<div class="prose" data-reveal>${md(`## Tires for ${c.name} work
${c.focus.map((k) => `### ${CAT_BY.get(k)!.name}
${SIZES[k]} · [${k === "truck-tires" ? "all wholesale semi truck tire sizes" : "all sizes"}](/tires/${k})`).join("\n\n")}

Need a size that isn't listed? Browse all [commercial truck & trailer tires](/tires) or type it on the [quote form](/quote) — we quote most truck, OTR, forklift and farm sizes. Not sure of your size? Use the [tire size guide](/size-guide).`)}</div>
<div class="prose" data-reveal>${md(`## Getting tires to ${c.name}
- **Usual gateway:** ${list(gws)}
- **Local routes:** ${c.roads}
${seaLine(c.st, c.name) ? `- **Nearest major container seaports:** ${seaLine(c.st, c.name)}, straight-line from ${c.name} (road miles are longer)\n` : ""}${railLine(c.st, c.name) ? `- **Nearest major rail intermodal hubs:** ${railLine(c.st, c.name)}, straight-line — if one suits you better than our usual gateway, name it on the [quote form](/quote) and we'll check whether it can be quoted\n` : ""}- **Door delivery:** to your yard, shop or job site in ${c.name}, quoted with the tires
- **Paperwork:** commercial invoice, packing list and bill of lading for your customs broker

## What to know in ${c.name}
${c.note}`)}</div>
</div></section>${c.more ? `<section class="sec tight"><div class="wrap"><div class="prose" data-reveal>${md(c.more)}</div></div></section>` : ""}
<section class="sec sec-paper"><div class="wrap"><div class="sec-h row"><h2 class="h2">${esc(CAT_BY.get(a!)!.name)} for ${esc(c.name)}</h2><a class="link" href="/tires/${a}">See all →</a></div><div class="grid" data-stagger>${pick.map((t) => card(t)).join("")}</div></div></section>
<section class="sec"><div class="wrap split top">
<div data-reveal><h2 class="h3">More in ${esc(s.name)}</h2><p><a class="link" href="${statePath(s)}">Wholesale tires in ${esc(s.name)} →</a></p>${others.length ? `<div class="mchips">${others.map((x) => `<a href="${cityPath(x)}">${esc(x.name)}</a>`).join("")}</div>` : ""}
${guideLinks(c.focus)}
<p class="note" style="margin-top:24px">Brand names are trademarks of their owners. Eastern Tires is an independent supplier, not affiliated with any tire manufacturer — your quote names the brand and model.</p></div>
<div data-reveal><h2 class="h3">${esc(c.name)} questions</h2>${faqHtml(qa)}</div>
</div></section>${ctaBand(`Tires delivered to ${esc(c.name)}`, `Send your sizes and quantities — we reply within ${PROMISES.replyHours} with a full quote to your ${esc(c.name)} yard or nearest port.`)}`,
  };
}

export function usaHub(): Page {
  const qa: [string, string][] = [
    ["Do you deliver tires to every US state?", `Yes. We quote delivery to all 50 states and Washington, DC — to a US port or rail ramp you collect from, or to your door or yard. Alaska and Hawaii are quoted case by case.`],
    ["Do you sell to buyers outside the United States?", `No. Eastern Tires sells to US buyers only: fleets, tire dealers, distributors, contractors, farms and equipment dealers.`],
    ["How do I get a price for my state?", `Send your tire list on the [quote page](/quote) with your state and city. We reply within ${PROMISES.replyHours} with prices, the pallet or container plan and freight to your port or yard.`],
    ["Is there a minimum order?", `The smallest order is ${PROMISES.minOrder} (${PROMISES.palletTires}). Sizes and tire types can be mixed on one pallet or in one container.`],
  ];
  return {
    path: "/usa", title: "Wholesale Tires Shipped to Every US State", rawTitle: false,
    description: "Wholesale truck, trailer, OTR, forklift and tractor tires from Thailand for buyers in all 50 states and DC — to your nearest US port, rail ramp or door.",
    image: SITE.url + img("ship-port"),
    jsonLd: [faqLd(qa), crumbLd([["/usa", "Tires by state"]])],
    body: `<section class="page-h hero-img" style="--bg:url(${img("ship-port")})"><div class="wrap">${crumbs([["/usa", "Tires by state"]])}<h1 class="h1">Wholesale tires for every US state</h1><p class="lead">Eastern Tires ships truck, trailer, OTR, forklift, farm, used and retread tires from Chonburi, Thailand to buyers in all 50 states and Washington, DC — by the pallet or the container.</p></div></section>
<section class="sec tight"><div class="wrap"><div class="prose" data-reveal>${md(`Pick your state to see the tire types buyers there ask for, the ports and rail ramps we usually quote to, the main freight routes, and local conditions that change the tire choice.

## Ports and rail ramps we quote to
${PORTS.map((p) => `- ${p}`).join("\n")}

Prefer door delivery? Choose it on the [quote form](/quote) and we include trucking from the port to your yard. See [shipping to the USA](/shipping).`)}</div>
${REGIONS.map((r) => `<h2 class="h3" style="margin-top:34px">${r}</h2><div class="mchips">${STATES.filter((s) => s.region === r).map((s) => `<a href="${statePath(s)}">${esc(s.name)}</a>`).join("")}</div>`).join("")}
<h2 class="h3" style="margin-top:34px">Freight hubs and cities</h2><div class="mchips">${CITIES.map((c) => `<a href="${cityPath(c)}">${esc(c.name)}, ${c.st}</a>`).join("")}</div>
<div class="prose" style="margin-top:40px"><h2>Questions</h2>${faqHtml(qa)}</div></div></section>${ctaBand()}`,
  };
}

export function statePage(slug: string): Page | null {
  const s = STATE_BY.get(slug); if (!s) return null;
  const [a, b] = s.focus;
  const title = `Wholesale ${LABEL[a!]} & ${LABEL[b!]} Tires in ${s.name}`;
  const gws = s.gw.map(short);
  const full = `${LABEL[a!]}, ${low(LABEL[b!])} and ${low(LABEL[s.focus[2] ?? "trailer-tires"])} tires for ${s.name} buyers, shipped from Thailand by the pallet or container to ${gws[0]} or your door. Quote only.`;
  const desc = full.length > 160 ? full.replace(" by the pallet or container", "") : full;
  // 4 tire cards: alternate between the first two focus types
  const pick = [...rot(TIRES.filter((t) => t.cat === a), s.slug, 2), ...rot(TIRES.filter((t) => t.cat === b), s.slug + "b", 2)];
  const near = STATES.filter((x) => x.region === s.region && x.slug !== s.slug);
  const qa: [string, string][] = [
    [`Do you deliver tires to ${s.name}?`, `Yes. For ${s.name} we usually quote to ${list(gws)}, or door delivery to your yard anywhere in ${area(s)}${s.code === "AK" || s.code === "HI" ? " (quoted case by case)" : ""}. Name another port or rail ramp on the quote form if it suits you better.`],
    [`What is the minimum order for ${s.name} buyers?`, `The smallest order is ${PROMISES.minOrder} (${PROMISES.palletTires}). You can mix ${low(LABEL[a!])} and ${low(LABEL[b!])} tires in one 20 ft or 40 ft container.`],
    [`How do I get a price delivered to ${s.name}?`, `Add sizes to your quote list or type them on the [quote form](/quote), choose ${s.name} and your city. We reply within ${PROMISES.replyHours} with prices, brand options and freight to your port or door.`],
    [`Who handles US customs for ${s.name} deliveries?`, `Duties and fees depend on the tire type and current US trade rules, so we don't quote a duty figure on the site. Most buyers use a licensed US customs broker; we supply the commercial invoice, packing list and bill of lading. Your quote states exactly what is included.`],
  ];
  const cities = s.cities;
  return {
    path: statePath(s), title, description: desc, image: SITE.url + img(s.img),
    scriptData: { tires: quoteData() }, cta: { href: quoteHref({ state: s.code }) },
    jsonLd: [listLd(`Tires for ${s.name} buyers`, pick), faqLd(qa), crumbLd([["/usa", "Tires by state"], [statePath(s), s.name]])],
    body: `<section class="page-h hero-img" style="--bg:url(${img(s.img)})"><div class="wrap">${crumbs([["/usa", "Tires by state"], [statePath(s), s.name]])}<p class="kicker">${esc(s.region)} · ${esc(s.code)}</p><h1 class="h1">${esc(LABEL[a!])} &amp; ${esc(low(LABEL[b!]))} tires for ${esc(s.name)}</h1><p class="lead">${esc(s.intro)}</p></div></section>
<section class="sec tight"><div class="wrap split top">
<div class="prose" data-reveal>${md(`## What ${s.name} buyers order
${s.focus.map((c) => `### ${CAT_BY.get(c)!.name}\n${CAT_LINE[c](s)} [See all: ${c === "truck-tires" ? "wholesale semi truck tires" : CAT_BY.get(c)!.name}](/tires/${c}).`).join("\n\n")}`)}</div>
<div class="prose" data-reveal>${md(`## Delivery to ${s.name}
- **Usual gateways:** ${list(gws)}
- **Main freight routes:** ${s.roads}
${SEAPORTS[s.code] ? `- **Cargo seaports in ${s.name}:** ${list(SEAPORTS[s.code]!).replace(/ or ([^,]*)$/, " and $1")} — if one is closer to your yard than our usual gateway, name it on the quote form\n` : ""}- **Door delivery:** trucking from the port to your yard, quoted with the tires
- **Order size:** from ${PROMISES.minOrder} to full 20 ft and 40 ft containers, mixed sizes welcome

Every shipment comes with a commercial invoice, packing list and bill of lading for your customs broker. See [shipping to the USA](/shipping) and [how to order](/how-to-order).
${s.code === "AK" || s.code === "HI" ? "" : `
## Nearest major container seaports by city
Straight-line distance from each city to the closest of the main US container seaports (road miles are longer). Name the port you prefer on the [quote form](/quote).

${cities.filter((c) => seaLine(s.code, c)).map((c) => `- **${c}:** ${seaLine(s.code, c)}`).join("\n")}

## Nearest major rail intermodal hubs by city
Inland buyers often take containers at a rail ramp instead of a seaport. Straight-line distance from each city to the closest major hubs where US Class I railroads run container terminals; we usually quote Chicago or Dallas, so name a closer hub on the quote form and we'll check whether it can be quoted.

${cities.filter((c) => railLine(s.code, c)).map((c) => `- **${c}:** ${railLine(s.code, c)}`).join("\n")}
`}
## Local conditions
${s.local}`)}</div>
</div></section>
<section class="sec sec-paper"><div class="wrap"><div class="sec-h row"><h2 class="h2">Popular sizes for ${esc(s.name)}</h2><a class="link" href="/tires">All commercial truck &amp; trailer tires →</a></div><div class="grid" data-stagger>${pick.map((t) => card(t)).join("")}</div></div></section>
<section class="sec"><div class="wrap split top">
<div data-reveal><h2 class="h3">Where we deliver in ${esc(s.name)}</h2><p>Door delivery is quoted to any address that can take a pallet or a container, including:</p><div class="mchips">${cities.map((c) => cityChip(s, c)).join("")}</div>
${near.length ? `<h2 class="h3" style="margin-top:34px">Other ${esc(s.region)} states</h2><div class="mchips">${near.map((x) => `<a href="${statePath(x)}">${esc(x.name)}</a>`).join("")}</div>` : ""}
${guideLinks(s.focus)}
<p class="note" style="margin-top:24px">Brand names are trademarks of their owners. Eastern Tires is an independent supplier, not affiliated with any tire manufacturer — we name the brand and model in your quote.</p></div>
<div data-reveal><h2 class="h3">Questions from ${esc(s.name)} buyers</h2>${faqHtml(qa)}</div>
</div></section>${ctaBand(`Tires for ${esc(s.name)}`, `Send your sizes and quantities — we reply within ${PROMISES.replyHours} with a full quote delivered to your ${esc(s.name)} port or yard.`)}`,
  };
}
