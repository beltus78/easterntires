// /usa hub and /usa/<state> pages. Data in src/locations.ts. Quote only: no prices, no transit times, no duty amounts.
import { CAT_BY, TIRES, img } from "./catalog";
import { md } from "./content";
import { card, crumbLd, crumbs, esc, type Page } from "./html";
import { REGIONS, STATES, STATE_BY, type CatSlug, type State } from "./locations";
import { ctaBand, faqHtml, faqLd, listLd, quoteData } from "./pages";
import { PORTS, PROMISES, SITE } from "./site";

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
const short = (p: string) => p.replace(/ \(rail ramp\)/, " rail ramp");
const list = (a: string[]) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} or ${a.at(-1)}`);

export const statePath = (s: State) => `/usa/${s.slug}`;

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
  const pick = [...TIRES.filter((t) => t.cat === a).slice(0, 2), ...TIRES.filter((t) => t.cat === b).slice(0, 2)];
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
    scriptData: { tires: quoteData() },
    jsonLd: [listLd(`Tires for ${s.name} buyers`, pick), faqLd(qa), crumbLd([["/usa", "Tires by state"], [statePath(s), s.name]])],
    body: `<section class="page-h hero-img" style="--bg:url(${img(s.img)})"><div class="wrap">${crumbs([["/usa", "Tires by state"], [statePath(s), s.name]])}<p class="kicker">${esc(s.region)} · ${esc(s.code)}</p><h1 class="h1">${esc(LABEL[a!])} &amp; ${esc(low(LABEL[b!]))} tires for ${esc(s.name)}</h1><p class="lead">${esc(s.intro)}</p></div></section>
<section class="sec tight"><div class="wrap split top">
<div class="prose" data-reveal>${md(`## What ${s.name} buyers order
${s.focus.map((c) => `### ${CAT_BY.get(c)!.name}\n${CAT_LINE[c](s)} [See all: ${CAT_BY.get(c)!.name}](/tires/${c}).`).join("\n\n")}`)}</div>
<div class="prose" data-reveal>${md(`## Delivery to ${s.name}
- **Usual gateways:** ${list(gws)}
- **Main freight routes:** ${s.roads}
- **Door delivery:** trucking from the port to your yard, quoted with the tires
- **Order size:** from ${PROMISES.minOrder} to full 20 ft and 40 ft containers, mixed sizes welcome

Every shipment comes with a commercial invoice, packing list and bill of lading for your customs broker. See [shipping to the USA](/shipping) and [how to order](/how-to-order).

## Local conditions
${s.local}`)}</div>
</div></section>
<section class="sec sec-paper"><div class="wrap"><div class="sec-h row"><h2 class="h2">Popular sizes for ${esc(s.name)}</h2><a class="link" href="/tires">All tires →</a></div><div class="grid" data-stagger>${pick.map((t) => card(t)).join("")}</div></div></section>
<section class="sec"><div class="wrap split top">
<div data-reveal><h2 class="h3">Where we deliver in ${esc(s.name)}</h2><p>Door delivery is quoted to any address that can take a pallet or a container, including:</p><div class="mchips">${cities.map((c) => `<span>${esc(c)}</span>`).join("")}</div>
${near.length ? `<h2 class="h3" style="margin-top:34px">Nearby states</h2><div class="mchips">${near.map((x) => `<a href="${statePath(x)}">${esc(x.name)}</a>`).join("")}</div>` : ""}
<p class="note" style="margin-top:24px">Brand names are trademarks of their owners. Eastern Tires is an independent supplier, not affiliated with any tire manufacturer — we name the brand and model in your quote.</p></div>
<div data-reveal><h2 class="h3">Questions from ${esc(s.name)} buyers</h2>${faqHtml(qa)}</div>
</div></section>${ctaBand(`Tires for ${esc(s.name)}`, `Send your sizes and quantities — we reply within ${PROMISES.replyHours} with a full quote delivered to your ${esc(s.name)} port or yard.`)}`,
  };
}
