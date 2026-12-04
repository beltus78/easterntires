import { BRANDS, BRAND_BY, BY_SLUG, CATS, CAT_BY, MACHINES, MACHINE_BY, TIRES, img, tiresFor, type Tire } from "./catalog";
import { FAQ, PRIVACY, TERMS, md } from "./content";
import { GUIDES, GUIDE_BY } from "./guides";
import { ORN, card, crumbLd, crumbs, esc, type Page } from "./html";
import { BIZ, ORDER_SIZES, PAY, PAY_LABEL, PORTS, PROMISES, SITE, US_STATES, addressLine, shown } from "./site";

type P = Page;
const faqLd = (items: [string, string][]) => ({
  "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") } })),
});
const faqHtml = (items: [string, string][]) => `<div class="faq">${items.map(([q, a]) => `<details><summary>${esc(q)}</summary><div>${md(a)}</div></details>`).join("")}</div>`;
const listLd = (name: string, items: Tire[]) => ({
  "@context": "https://schema.org", "@type": "ItemList", name,
  itemListElement: items.map((t, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE.url}/tire/${t.slug}`, name: t.name })),
});
const quoteData = () => Object.fromEntries(TIRES.map((t) => [t.slug, { n: t.name, s: t.size, c: t.cond, i: img(t.img) }]));
const orn = `<div class="orn-row" aria-hidden="true">${ORN}</div>`;
const steps = `<ol class="steps" data-stagger>
<li><b>1</b><h3>Build your list</h3><p>Add sizes to your quote list, or type them in — new, used or retread, any mix.</p></li>
<li><b>2</b><h3>Get your quote</h3><p>Within ${PROMISES.replyHours} we email prices, the pallet or container plan and freight to your port or yard.</p></li>
<li><b>3</b><h3>Pay &amp; we ship</h3><p>Accept the quote, pay by wire, Zelle, Chime, Apple Pay or Cash App, and your tires leave Thailand.</p></li></ol>`;
const ctaBand = (h = "Send us your tire list", p = `Sizes, quantities, new or used — we reply within ${PROMISES.replyHours} with a full quote to your US port or yard.`) =>
  `<section class="sec sec-red"><div class="wrap cta-band" data-reveal><div><h2 class="h2">${h}</h2><p class="lead">${p}</p></div><a class="btn btn-gold" href="/quote">Request a quote</a></div></section>`;

// ---------------- home ----------------
export function home(): P {
  const best = ["295-75r22-5-drive", "11r22-5-drive", "295-75r22-5-trailer", "315-80r22-5-mixed-service", "385-65r22-5-wide-base", "20-5-25-loader", "6-50-10-forklift", "retread-11r22-5-drive"].map((s) => BY_SLUG.get(s)!);
  const chaps: [string, string, string, string][] = [
    ["Eastern Tires · Chonburi, Thailand", "Built for the <em>long haul.</em>", "Truck, trailer, OTR, forklift and farm tires for US fleets and dealers — 295/75R22.5, 11R22.5, 385/65R22.5 and hundreds more sizes.", `<a class="btn btn-gold" href="/tires">Browse tires</a><a class="link" href="/quote">Request a quote →</a>`],
    ["From rubber country", "Straight from <em>the East.</em>", "Thailand grows more natural rubber than almost anywhere on earth. We source, grade and load in Chonburi, close to the deep-sea port of Laem Chabang.", `<a class="btn btn-gold" href="/about">About us</a><a class="link" href="/tires/used-retread-tires">Used &amp; retread →</a>`],
    ["Every machine", "Every size. <em>Every axle.</em>", "Steer, drive and trailer tires — plus loader, grader, compactor, telehandler, forklift and tractor tires for CAT, Komatsu, Volvo, JCB, BOMAG and Manitou.", `<a class="btn btn-gold" href="/equipment">Find by machine</a><a class="link" href="/tires/otr-tires">OTR tires →</a>`],
    ["Pallets &amp; containers", "To your <em>US yard.</em>", `From ${PROMISES.minOrder} to full 40 ft containers, shipped to your nearest US port, rail ramp or door. Pay by wire, Zelle, Chime, Apple Pay or Cash App.`, `<a class="btn btn-gold" href="/quote">Get a quote</a><a class="link" href="/shipping">Shipping →</a>`],
  ];
  const flies: [number, string, string, string, string][] = [
    [0, "semi-red", "Truck tires", "/tires/truck-tires", "left:0;top:6%;width:36%"], [0, "drive-tread", "Drive tread", "/tire/295-75r22-5-drive", "right:0;bottom:6%;width:34%"],
    [1, "warehouse-tires", "Chonburi stock", "/about", "left:2%;bottom:6%;width:36%"], [1, "otr-tread", "Graded &amp; sorted", "/tires/used-retread-tires", "right:2%;top:4%;width:32%"],
    [2, "wheel-loader", "Loader tires", "/tires/otr-tires", "left:0;top:8%;width:35%"], [2, "forklift", "Forklift", "/tires/forklift-industrial-tires", "right:0;bottom:8%;width:31%"],
    [3, "ship-bangkok", "Container", "/shipping", "left:2%;top:6%;width:36%"], [3, "container-truck", "To your yard", "/shipping", "right:0;bottom:6%;width:34%"],
  ];
  return {
    path: "/", rawTitle: true,
    title: "Eastern Tires — Wholesale Truck & OTR Tires for the USA",
    description: "Wholesale truck, trailer, OTR, forklift and tractor tires from Thailand for US fleets and dealers. New, used and retread, by the pallet or container. Get a quote.",
    jsonLd: [{ "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url }, listLd("Most requested tires", best)],
    scriptData: { tires: quoteData() },
    body: `
<section class="story" data-story style="--n:4"><div class="story-stage"><div class="story-bg" aria-hidden="true"><span class="sun"></span><span class="tread-band"></span></div>
<div class="wrap story-in">
<ol class="story-dots" aria-hidden="true"><li data-dot>01</li><li data-dot>02</li><li data-dot>03</li><li data-dot>04</li></ol>
<div class="story-text">${chaps.map(([k, h, p, links], i) => `<div class="chap" data-chap><p class="kicker">${k}</p>${i === 0 ? `<h1 class="h-hero">${h}</h1>` : `<h2 class="h-hero">${h}</h2>`}<p class="lead">${p}</p><div class="links">${links}</div></div>`).join("")}</div>
<div class="story-visual" aria-hidden="true"><div class="hero-plate"><img src="/img/tread-stack.webp" alt="" width="1400" height="933" fetchpriority="high"></div>
${flies.map(([i, im, name, href, pos]) => `<div class="fly-pos" style="${pos}"><a class="fly" data-fly="${i}" href="${href}" tabindex="-1"><img src="/img/${im}.webp" alt="" width="400" height="300" loading="lazy"><i>${name}</i></a></div>`).join("")}
<span class="stamp">Made<br>for<br><b>USA</b></span></div>
</div><p class="story-hint">Scroll</p></div></section>

<div class="marquee" aria-hidden="true"><div class="marquee-in">${Array(2).fill(["295/75R22.5", "11R22.5", "315/80R22.5", "385/65R22.5", "425/65R22.5", "255/70R22.5", "235/75R17.5", "17.5-25", "20.5-25", "23.5-25", "6.50-10", "18.4-38"].map((n) => `<span>${n}</span>`).join("")).join("")}</div></div>

<section class="sec"><div class="wrap">
<div class="sec-h" data-reveal><p class="kicker">Shop by type</p><h2 class="h2" data-split>Six aisles of rubber</h2></div>
<div class="tiles" data-stagger>${CATS.map((c) => `<a class="tile" href="/tires/${c.slug}"><img src="${img(c.img)}" alt="" width="400" height="300" loading="lazy"><span class="tile-b"><b>${esc(c.name)}</b><small>${esc(c.intro.split(":")[0]!.split(" — ")[0])}</small><i>View →</i></span></a>`).join("")}</div>
</div></section>
${orn}
<section class="sec sec-dark"><div class="wrap">
<div class="sec-h row" data-reveal><div><p class="kicker">US favorites</p><h2 class="h2" data-split>The sizes fleets order most</h2></div><a class="link" href="/tires">All tires →</a></div>
<div class="grid" data-stagger>${best.map((t, i) => card(t, i < 2)).join("")}</div>
</div></section>

<section class="sec"><div class="wrap stats" data-stagger>
<div><b data-count="6">6</b><span>tire families — truck, trailer, OTR, forklift, farm, used &amp; retread</span></div>
<div><b data-count="50">50</b><span>US states served, to port, rail ramp or door</span></div>
<div><b data-count="18">18</b><span>brands we quote, plus your own requests</span></div>
<div><b data-count="2020">2020</b><span>Eastern Tires Co., Ltd. registered in Chonburi</span></div>
</div></section>

<section class="sec sec-paper"><div class="wrap split">
<div data-reveal="left"><p class="kicker">Find by machine</p><h2 class="h2" data-split>Tires for the iron you run</h2>
<p class="lead">Tell us the machine and we'll tell you the size. We supply tires for loaders, graders, compactors, backhoes, telehandlers, forklifts, dump trucks, tractors and trailers.</p>
<div class="mchips">${MACHINES.map((m) => `<a href="/equipment/${m.slug}">${esc(m.name)}</a>`).join("")}</div></div>
<div class="photo-stack" data-reveal="right"><img src="/img/loader-gravel.webp" alt="Wheel loader working a gravel pile" width="700" height="467" loading="lazy"><img src="/img/roller-asphalt.webp" alt="Road roller compacting fresh asphalt" width="420" height="280" loading="lazy"></div>
</div></section>

<section class="sec"><div class="wrap split">
<div data-reveal="left"><p class="kicker">How it works</p><h2 class="h2" data-split>Quote first. Pay when it's right.</h2>
<p class="lead">No prices to guess and no surprise freight. You send a list, we send one clear quote — tires, container plan and delivery to your US port or yard.</p>
<p><a class="btn btn-dark" href="/how-to-order">How to order &amp; pay</a></p></div>
<div data-reveal="right">${steps}</div>
</div></section>

<section class="sec sec-dark split-img"><div class="wrap split">
<div class="img-frame" data-reveal="zoom"><img src="/img/used-tire-yard.webp" alt="Rows of graded used truck tires" width="700" height="467" loading="lazy"></div>
<div data-reveal="right"><p class="kicker">Used &amp; retread</p><h2 class="h2" data-split>Graded casings. Honest tread.</h2>
<p class="lead">Used truck tires sorted by size and tread depth, retreaded drive and trailer tires, and used OTR tires — with photos of your load before you pay.</p>
<p><a class="btn btn-gold" href="/tires/used-retread-tires">Used &amp; retread tires</a></p></div>
</div></section>

<section class="sec"><div class="wrap">
<div class="sec-h row" data-reveal><div><p class="kicker">Brands we quote</p><h2 class="h2" data-split>The names US fleets trust</h2></div><a class="link" href="/brands">All brands →</a></div>
<div class="brandwall" data-stagger>${BRANDS.map((b) => `<a href="/brands/${b.slug}">${esc(b.name)}</a>`).join("")}</div>
<p class="note">Brand names are trademarks of their owners. Eastern Tires is an independent supplier, not affiliated with any manufacturer. Availability by size is confirmed in your quote.</p>
</div></section>

<section class="sec sec-paper"><div class="wrap">
<div class="sec-h row" data-reveal><div><p class="kicker">Tire guides</p><h2 class="h2" data-split>Know before you order</h2></div><a class="link" href="/guides">All guides →</a></div>
<div class="gcards" data-stagger>${GUIDES.slice(0, 3).map((g) => `<a class="gcard" href="/guides/${g.slug}"><img src="${img(g.img)}" alt="" width="400" height="300" loading="lazy"><b>${esc(g.title)}</b><small>${esc(g.description)}</small></a>`).join("")}</div>
</div></section>

<section class="sec"><div class="wrap narrow"><div class="sec-h" data-reveal><p class="kicker">Questions</p><h2 class="h2">Good to know</h2></div>${faqHtml(FAQ.slice(0, 5))}<p><a class="link" href="/faq">All questions →</a></p></div></section>
${ctaBand()}`,
  };
}

// ---------------- catalog ----------------
const listBody = (items: Tire[], active: string, h1: string, intro: string, extra = "") => `
<section class="page-h"><div class="wrap">${crumbs(active ? [["/tires", "Tires"], [`/tires/${active}`, CAT_BY.get(active)!.name]] : [["/tires", "Tires"]])}
<h1 class="h1">${esc(h1)}</h1><p class="lead">${esc(intro)}</p>
<nav class="pills" aria-label="Tire types"><a href="/tires"${active ? "" : ' aria-current="page"'}>All</a>${CATS.map((c) => `<a href="/tires/${c.slug}"${active === c.slug ? ' aria-current="page"' : ""}>${esc(c.short)}</a>`).join("")}</nav></div></section>
<section class="sec tight"><div class="wrap">
<form class="filters" data-filters onsubmit="return false"><label><span class="sr">Search</span><input type="search" name="q" placeholder="Search a size, e.g. 295/75 or 20.5-25…"></label>
<label><span class="sr">Condition</span><select name="cond"><option value="">New, used &amp; retread</option><option>New</option><option>Used</option><option>Retread</option></select></label><output data-count-out></output></form>
<div class="grid" data-list>${items.map((t, i) => card(t, i < 4)).join("")}</div><p data-empty hidden class="lead">No tire matches that search — <a href="/quote">ask us for it</a>, we source many more sizes than we list.</p>
${extra}
<p class="note">Don't see your size? We list the most requested sizes only. Type any size, brand or machine into the <a href="/quote">quote form</a>.</p>
</div></section>${ctaBand()}`;

export function tiresAll(): P {
  return {
    path: "/tires", title: "Wholesale Tires — Truck, Trailer, OTR, Forklift & Farm",
    description: "Browse wholesale truck, trailer, OTR, forklift, tractor, used and retread tires for US buyers. Add sizes to your quote list and get prices within one business day.",
    jsonLd: [listLd("All tires", TIRES), crumbLd([["/tires", "Tires"]])], scriptData: { tires: quoteData() },
    body: listBody(TIRES, "", "All tires", "Truck, trailer, OTR, forklift, farm, used and retread tires — shipped from Thailand to US buyers by the pallet or container."),
  };
}
export function category(slug: string): P | null {
  const c = CAT_BY.get(slug); if (!c) return null;
  const items = TIRES.filter((t) => t.cat === slug);
  return {
    path: `/tires/${slug}`, title: c.title, rawTitle: true, description: c.intro, image: SITE.url + img(c.img),
    jsonLd: [listLd(c.name, items), crumbLd([["/tires", "Tires"], [`/tires/${slug}`, c.name]])], scriptData: { tires: quoteData() },
    body: listBody(items, slug, c.name, c.intro, `<div class="prose cat-body" data-reveal><p>${esc(c.body)}</p></div>`),
  };
}

export function tire(slug: string): P | null {
  const t = BY_SLUG.get(slug); if (!t) return null;
  const c = CAT_BY.get(t.cat)!;
  const related = TIRES.filter((x) => x.cat === t.cat && x.slug !== t.slug).slice(0, 4);
  const pics = [t.img, ...(t.img2 ? [t.img2] : [])];
  const ms = t.machines.map((m) => MACHINE_BY.get(m)).filter((m): m is NonNullable<typeof m> => !!m);
  const qa: [string, string][] = [
    [`What is the minimum order for ${t.size}?`, `The smallest order is ${PROMISES.minOrder}. You can mix ${t.size} with other sizes on the same pallet or in the same container.`],
    [`Do you ship ${t.size} tires anywhere in the USA?`, `Yes — to any US port, rail ramp or door in all 50 states. Freight is included in your quote.`],
    [`How do I get a price for ${t.name}?`, `Add it to your quote list (or type the size on the quote form) with the quantity. We reply within ${PROMISES.replyHours} with the price, brand options and freight.`],
  ];
  return {
    path: `/tire/${slug}`, title: `${t.name} — Wholesale USA`,
    description: `${t.blurb} ${t.cond} ${t.size} tires by the pallet or container for US buyers — request a quote.`,
    image: SITE.url + img(t.img), scriptData: { tires: quoteData() },
    jsonLd: [{
      "@context": "https://schema.org", "@type": "Product", name: t.name, sku: t.slug, image: pics.map((p) => SITE.url + img(p)), description: t.about,
      category: c.name, itemCondition: `https://schema.org/${t.cond === "New" ? "NewCondition" : t.cond === "Used" ? "UsedCondition" : "RefurbishedCondition"}`,
      additionalProperty: t.specs.map(([k, v]) => ({ "@type": "PropertyValue", name: k, value: v })),
      brand: { "@type": "Brand", name: "Multiple brands — confirmed in quote" },
    }, faqLd(qa), crumbLd([["/tires", "Tires"], [`/tires/${t.cat}`, c.name], [`/tire/${slug}`, t.name]])],
    body: `
<section class="page-h slim"><div class="wrap">${crumbs([["/tires", "Tires"], [`/tires/${t.cat}`, c.name], [`/tire/${slug}`, t.name]])}</div></section>
<section class="sec tight"><div class="wrap pdp">
<div class="pdp-media" data-reveal="left">${pics.map((p, i) => `<img src="${img(p)}" alt="${esc(i === 0 ? t.name : `${t.size} tires in use`)}" width="700" height="525"${i ? ' loading="lazy"' : ' fetchpriority="high"'}>`).join("")}</div>
<div class="pdp-info" data-reveal="right"><p class="kicker">${esc(c.name)} · ${t.cond}</p><h1 class="h1">${esc(t.name)}</h1><p class="lead">${esc(t.blurb)}</p>
<div class="specs"><table>${t.specs.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table></div>
<div class="buy"><label>Tires <span class="qty"><button type="button" data-q="-10" aria-label="Less">−</button><input type="number" min="1" max="20000" value="20" data-qty aria-label="Number of tires"><button type="button" data-q="10" aria-label="More">+</button></span></label>
<button class="btn btn-gold" type="button" data-add="${t.slug}" data-withqty>Add to quote list</button></div>
<p class="note">Quote only — prices, brand options and freight to your US port or yard come by email within ${PROMISES.replyHours}. Minimum order: ${PROMISES.minOrder}.</p>
</div></div></section>
<section class="sec sec-paper"><div class="wrap split top">
<div class="prose" data-reveal><h2>About this tire</h2><p>${esc(t.about)}</p>
<h3>Typical fitments</h3><ul>${t.fits.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
<h3>Also ask about</h3><p>${t.also.map(esc).join(" · ")}</p>
${ms.length ? `<h3>Machines</h3><p>${ms.map((m) => `<a href="/equipment/${m.slug}">${esc(m.name)}</a>`).join(" · ")}</p>` : ""}</div>
<div data-reveal><h2 class="h3">Questions</h2>${faqHtml(qa)}<p class="note">Brand availability for each size changes — we name the brand and model in your quote. Eastern Tires is an independent supplier.</p></div>
</div></section>
${related.length ? `<section class="sec"><div class="wrap"><div class="sec-h row"><h2 class="h2">More ${esc(c.name.toLowerCase())}</h2><a class="link" href="/tires/${t.cat}">See all →</a></div><div class="grid" data-stagger>${related.map((r) => card(r)).join("")}</div></div></section>` : ""}`,
  };
}

// ---------------- brands ----------------
export function brands(): P {
  return {
    path: "/brands", title: "Tire Brands We Quote — Michelin, Bridgestone, Goodyear & More",
    description: "Truck, OTR and farm tire brands Eastern Tires quotes for US buyers: Michelin, Bridgestone, Goodyear, Continental, Hankook, Yokohama, Toyo, BFGoodrich and more.",
    jsonLd: [crumbLd([["/brands", "Brands"]])],
    body: `<section class="page-h"><div class="wrap">${crumbs([["/brands", "Brands"]])}<h1 class="h1">Brands we quote</h1>
<p class="lead">Ask for the brand your fleet runs — or let us suggest a good-value alternative in the same size. Availability changes by size and season, so every quote names the exact brand and model.</p></div></section>
<section class="sec tight"><div class="wrap"><div class="brandcards" data-stagger>${BRANDS.map((b) => `<a class="bcard" href="/brands/${b.slug}"><b>${esc(b.name)}</b><small>${esc(b.origin)}</small><span>${esc(b.note)}</span></a>`).join("")}</div>
<p class="note">All brand names are trademarks of their respective owners and are used only to describe the tires we can supply. Eastern Tires is an independent supplier and is not affiliated with, authorized by or sponsored by these manufacturers.</p></div></section>${ctaBand("Need a brand that isn't listed?", "Tell us the brand, size and quantity — we check availability and quote it.")}`,
  };
}
export function brand(slug: string): P | null {
  const b = BRAND_BY.get(slug); if (!b) return null;
  const pop = ["295-75r22-5-drive", "11r22-5-drive", "295-75r22-5-trailer", "385-65r22-5-wide-base", "20-5-25-loader", "18-4-38-tractor"].map((s) => BY_SLUG.get(s)!);
  return {
    path: `/brands/${slug}`, title: `${b.name} Truck & OTR Tires — Wholesale Quotes`,
    description: `Request wholesale quotes for ${b.name} tires in the US: truck, trailer and off-road sizes by the pallet or container from Eastern Tires.`,
    jsonLd: [crumbLd([["/brands", "Brands"], [`/brands/${slug}`, b.name]])],
    body: `<section class="page-h"><div class="wrap">${crumbs([["/brands", "Brands"], [`/brands/${slug}`, b.name]])}<h1 class="h1">${esc(b.name)} tires</h1>
<p class="lead">${esc(b.name)} (${esc(b.origin)}) — ${esc(b.note)}. Tell us the ${esc(b.name)} size and model you need and we'll quote it with freight to your US port or yard.</p></div></section>
<section class="sec tight"><div class="wrap"><div class="sec-h"><h2 class="h2">Popular sizes to ask about</h2></div><div class="grid" data-stagger>${pop.map((t) => card(t)).join("")}</div>
<div class="prose" data-reveal><h2>How to order ${esc(b.name)} tires</h2><ul><li>Add the sizes to your quote list, or type "${esc(b.name)}" with the size and model on the <a href="/quote">quote form</a>.</li><li>We confirm availability and, if a size is short, offer an equivalent from another brand — you choose.</li><li>Minimum order ${esc(PROMISES.minOrder)}; mixed containers welcome.</li></ul>
<p class="note">${esc(b.name)} is a trademark of its owner. Eastern Tires is an independent supplier and is not affiliated with or authorized by ${esc(b.name)}.</p></div></div></section>${ctaBand()}`,
  };
}

// ---------------- equipment ----------------
export function equipment(): P {
  return {
    path: "/equipment", title: "Tires by Machine — CAT, Komatsu, Volvo, JCB, Mack & More",
    description: "Find tires by machine: Caterpillar, Komatsu, Volvo, Mack, JCB, BOMAG, Manitou, forklifts, dump trucks, tractors and trailers. Wholesale quotes for US buyers.",
    jsonLd: [crumbLd([["/equipment", "By machine"]])],
    body: `<section class="page-h"><div class="wrap">${crumbs([["/equipment", "By machine"]])}<h1 class="h1">Tires by machine</h1><p class="lead">Pick your machine to see the sizes that usually fit — then check the size on your current tire and send us your list.</p></div></section>
<section class="sec tight"><div class="wrap"><div class="tiles four" data-stagger>${MACHINES.map((m) => `<a class="tile" href="/equipment/${m.slug}"><img src="${img(m.img)}" alt="" width="400" height="300" loading="lazy"><span class="tile-b"><b>${esc(m.name)}</b><small>${esc(m.kind)}</small><i>Sizes →</i></span></a>`).join("")}</div>
<p class="note">Machine and brand names are trademarks of their owners and are used only to describe fitment. Always confirm the size molded on your current tire.</p></div></section>${ctaBand()}`,
  };
}
export function machine(slug: string): P | null {
  const m = MACHINE_BY.get(slug); if (!m) return null;
  const items = tiresFor(slug);
  return {
    path: `/equipment/${slug}`, title: m.title, rawTitle: true, description: m.intro, image: SITE.url + img(m.img),
    jsonLd: [listLd(`Tires for ${m.name}`, items), crumbLd([["/equipment", "By machine"], [`/equipment/${slug}`, m.name]])], scriptData: { tires: quoteData() },
    body: `<section class="page-h hero-img" style="--bg:url(${img(m.img)})"><div class="wrap">${crumbs([["/equipment", "By machine"], [`/equipment/${slug}`, m.name]])}<h1 class="h1">Tires for ${esc(m.name)}</h1><p class="lead">${esc(m.intro)}</p></div></section>
<section class="sec tight"><div class="wrap"><div class="sec-h"><h2 class="h2">Sizes for ${esc(m.kind)}</h2></div><div class="grid" data-stagger>${items.map((t) => card(t)).join("")}</div>
<div class="prose" data-reveal><h2>Check before you order</h2><ul><li>Read the size, ply rating or load range and tread code molded on your current tire.</li><li>Replace tires in pairs on the same axle so the diameters match.</li><li>Tell us the machine model and serial range if you're unsure — we'll help match the size.</li></ul>
<p class="note">${esc(m.name)} is a trademark of its owner, used here only to describe fitment. Eastern Tires is an independent supplier.</p></div></div></section>${ctaBand()}`,
  };
}

// ---------------- quote ----------------
const opt = (v: string, label = v) => `<option value="${esc(v)}">${esc(label)}</option>`;
export function quote(): P {
  return {
    path: "/quote", title: "Request a Tire Quote — Pallets & Containers to the USA",
    description: "Send your tire list — sizes, quantities, new, used or retread — and get prices with freight to your US port or yard within one business day.",
    scriptData: { tires: quoteData() }, jsonLd: [crumbLd([["/quote", "Request a quote"]])],
    body: `<section class="page-h"><div class="wrap">${crumbs([["/quote", "Request a quote"]])}<h1 class="h1">Request a quote</h1><p class="lead">Your list, your port, one clear price. We reply within ${PROMISES.replyHours} — nothing is charged until you accept the quote.</p></div></section>
<section class="sec tight"><div class="wrap qwrap">
<form class="form" data-quote novalidate>
<fieldset><legend>1. Your tire list</legend>
<div class="qlist" data-qlist><p class="note" data-qempty>Your list is empty. <a href="/tires">Browse tires</a> and press "+ Quote", or type the sizes below.</p></div>
<label class="full">Other sizes, brands or details <textarea name="other" rows="4" placeholder="e.g. 40 × 11R22.5 drive, load range H, Bridgestone or equal; 8 × 23.5-25 L3 for CAT 966"></textarea></label>
<div class="row3"><label>Condition<select name="condition">${["New", "Used", "Retread", "Mix of new and used/retread"].map((v) => opt(v)).join("")}</select></label>
<label>Order size<select name="orderSize">${ORDER_SIZES.map((v) => opt(v)).join("")}</select></label>
<label>Brand preference<input name="brands" maxlength="200" placeholder="Any, or e.g. Michelin, Hankook"></label></div></fieldset>
<fieldset><legend>2. Delivery</legend>
<div class="row3"><label>State *<select name="state" required><option value="">Choose…</option>${US_STATES.map(([c, n]) => opt(c, n)).join("")}</select></label>
<label>City / ZIP *<input name="city" required maxlength="120" autocomplete="postal-code"></label>
<label>Deliver to<select name="delivery"><option value="port">Nearest US port / rail ramp</option><option value="door">My door / yard</option><option value="unsure">Not sure — advise me</option></select></label></div>
<label>Preferred port (optional)<select name="port"><option value="">Nearest to me</option>${PORTS.map((p) => opt(p)).join("")}</select></label></fieldset>
<fieldset><legend>3. Your details</legend>
<div class="row2"><label>Company *<input name="company" required maxlength="160" autocomplete="organization"></label><label>Your name *<input name="name" required maxlength="120" autocomplete="name"></label>
<label>Email *<input name="email" type="email" required maxlength="200" autocomplete="email"></label><label>Phone / WhatsApp *<input name="phone" required maxlength="40" autocomplete="tel"></label>
<label>Business type<select name="bizType">${BIZ.map((v) => opt(v)).join("")}</select></label><label>Preferred payment<select name="payment">${PAY.map((p) => opt(p, PAY_LABEL[p])).join("")}</select></label></div>
<label class="full">Message<textarea name="message" rows="3" maxlength="2000" placeholder="Timing, inspection needs, anything else"></textarea></label>
<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"></fieldset>
<p class="err" data-err hidden role="alert"></p>
<button class="btn btn-gold wide" type="submit">Send my quote request</button>
<p class="note">We only use your details to answer this request (<a href="/privacy">privacy</a>). Payment details are never requested on this site.</p>
</form>
<aside class="qside"><div class="card-box"><h2 class="h3">What you'll get</h2><ul class="ticks"><li>Price per tire, brand and model</li><li>Pallet or container plan</li><li>Freight to your port, ramp or door</li><li>What's included: duties, fees, insurance</li><li>Payment terms and quote validity</li></ul></div>
<div class="card-box dark"><h2 class="h3">Prefer email?</h2><p>Send your list to <a href="mailto:${SITE.email}">${SITE.email}</a>${shown(SITE.whatsapp) ? ` or WhatsApp ${esc(SITE.whatsapp)}` : ""}.</p></div></aside>
</div></section>`,
  };
}
export function thanks(n: string): P {
  return {
    path: "/thanks", noindex: true, title: "Quote request received", description: "Thank you — your tire quote request has been received.",
    body: `<section class="sec"><div class="wrap narrow center"><p class="kicker">Thank you</p><h1 class="h1">Your request is in.</h1>
${n ? `<p class="lead">Reference <b>${esc(n)}</b>. A copy is on its way to your inbox.</p>` : ""}<p class="lead">We'll reply within ${PROMISES.replyHours} with prices, the pallet or container plan and freight to your US port or yard.</p>
<p><a class="btn btn-dark" href="/tires">Back to tires</a> <a class="link" href="/guides">Read our tire guides →</a></p></div></section>`,
  };
}

// ---------------- info pages ----------------
const simple = (path: string, title: string, description: string, h1: string, lead: string, body: string, extraLd: object[] = []): P => ({
  path, title, description, jsonLd: [crumbLd([[path, h1]]), ...extraLd],
  body: `<section class="page-h"><div class="wrap">${crumbs([[path, h1]])}<h1 class="h1">${esc(h1)}</h1><p class="lead">${esc(lead)}</p></div></section><section class="sec tight"><div class="wrap narrow prose">${body}</div></section>`,
});

export function howToOrder(): P {
  return simple("/how-to-order", "How to Order & Pay — Wholesale Tires to the USA", "How ordering tires from Eastern Tires works: send your list, get a written quote, pay by wire, Zelle, Chime, Apple Pay or Cash App, and we ship to your port or yard.",
    "How to order & pay", "Five simple steps from tire list to tires in your yard.",
    `${steps}
${md(`## 1. Send your list
Use the [quote page](/quote): add sizes from the catalog or type them in. Include quantity, axle position or machine, load range or ply rating, new/used/retread, your state and city, and whether you want port or door delivery.

## 2. Receive your written quote
Within ${PROMISES.replyHours} we email a quote listing every tire (brand, model, size, load range, condition, quantity), the price, the pallet or container plan, delivery terms, what's included (freight, insurance, duties, fees), payment terms and how long the quote is valid.

## 3. Accept and pay
Reply to accept and we send an invoice. We accept:
${PAY.map((p) => `- ${PAY_LABEL[p]}`).join("\n")}

Payment details only ever come from ${SITE.email}. We never ask for card numbers, passwords or codes.

## 4. We load and ship
Your tires are picked, checked and loaded in Chonburi. We send the commercial invoice, packing list and bill of lading for your customs broker.

## 5. Receive your tires
Collect at the port or rail ramp, or receive at your door if door delivery is in your quote. Inspect on arrival and email us within 7 days if anything doesn't match your quote — see our [terms](/terms).`)}`);
}

export function shipping(): P {
  const qa: [string, string][] = [
    ["Which US ports do you ship to?", `All major US container ports — including ${PORTS.slice(0, 8).join(", ")} — plus inland rail ramps such as Chicago and Dallas.`],
    ["How long does shipping take?", `Ocean transit time depends on the route and the carrier's schedule. Your quote shows the planned departure and the carrier's estimated arrival; carrier dates are estimates, not guarantees.`],
    ["Do you deliver to my yard?", `Yes. Choose door delivery on the quote form and we include trucking from the port to your address.`],
  ];
  return simple("/shipping", "Shipping Tires to the USA — Pallets, Containers, Ports", "How Eastern Tires ships truck, OTR, forklift and farm tires from Thailand to US ports, rail ramps and doors by the pallet or 20/40 ft container.",
    "Shipping to the USA", "From Chonburi, Thailand to any US port, rail ramp or yard — by the pallet or the container.",
    `<img class="wide-img" src="/img/ship-port.webp" alt="Container ship at a port" width="1200" height="800" loading="lazy">
${md(`## Pallets
The smallest order is ${PROMISES.minOrder} — ${PROMISES.palletTires}, fewer for large OTR tires. Pallets ship as consolidated (LCL) ocean freight with other cargo.

## Containers
- **20 ft container** — for dealers and fleets mixing a few sizes.
- **40 ft / 40 ft high-cube** — the lowest cost per tire for large orders.
- Mixed loads are welcome: steer, drive, trailer, OTR and used tires can share one container. Your quote shows the exact tire count.

## Ports and delivery
${PORTS.map((p) => `- ${p}`).join("\n")}

Choose **port / rail ramp** to collect yourself, or **door delivery** and we include trucking to your yard.

## Documents
Every shipment comes with a commercial invoice, packing list and bill of lading. A certificate of origin is available on request.

## Duties and customs
US customs duties and fees depend on the tire type and current US trade rules. Most buyers use a licensed customs broker — your quote states exactly what's included. Read [buying truck tires from Thailand](/guides/buying-truck-tires-from-thailand).`)}
<h2>Questions</h2>${faqHtml(qa)}`, [faqLd(qa)]);
}

export function sizeGuide(): P {
  return simple("/size-guide", "Tire Size Guide — Truck, OTR, Forklift & Tractor Sizes", "A quick reference of common truck, trailer, OTR loader, forklift and tractor tire sizes, what they fit and how to read them — with links to quote each size.",
    "Tire size guide", "The sizes US buyers ask us for most, in one table. Click a size to see details and add it to your quote.",
    `${md(`## How to read a size
- **295/75R22.5** — 295 mm wide, sidewall 75% of width, Radial, 22.5" rim.
- **11R22.5** — about 11" wide, Radial, 22.5" rim.
- **20.5-25** — 20.5" wide, bias (dash), 25" rim. **20.5R25** is the radial version.
- **18.4-38** — tractor tire 18.4" wide on a 38" rim.

More detail: [how to read truck tire sizes](/guides/how-to-read-truck-tire-sizes) and [loader tire sizes & tread ratings](/guides/loader-tire-sizes-and-tread-ratings).`)}
<div class="tbl"><table><thead><tr><th>Size</th><th>Type</th><th>Position / use</th><th>Condition</th></tr></thead><tbody>${TIRES.map((t) => `<tr><td><a href="/tire/${t.slug}">${esc(t.size)}</a></td><td>${esc(CAT_BY.get(t.cat)!.short)}</td><td>${esc(t.position)}</td><td>${t.cond}</td></tr>`).join("")}</tbody></table></div>`);
}

export function faq(): P {
  return simple("/faq", "FAQ — Ordering Wholesale Tires From Eastern Tires", "Answers about minimum orders, DOT markings, used and retread tires, payment, shipping to US ports and import duties when buying tires from Eastern Tires.",
    "Frequently asked questions", "Everything US buyers usually ask before their first order.", faqHtml(FAQ), [faqLd(FAQ)]);
}

export function about(): P {
  return simple("/about", "About Eastern Tires Co., Ltd. — Chonburi, Thailand", "Eastern Tires Co., Ltd. is a registered Thai tire exporter in Sriracha, Chonburi, supplying truck, OTR, forklift and farm tires to US buyers.",
    "About Eastern Tires", "A Thai tire company built to serve American fleets, dealers and contractors.",
    `<img class="wide-img" src="/img/warehouse-tires.webp" alt="Stacked truck tires in a warehouse" width="1200" height="800" loading="lazy">
${md(`Eastern Tires Co., Ltd. is based in Sriracha District, Chonburi — Thailand's Eastern Seaboard industrial region, close to Laem Chabang, the country's largest deep-sea port. Thailand is one of the world's leading natural-rubber producers, with a large tire manufacturing industry around it.

We supply new, used and retreaded tires to buyers in the United States: truck and trailer tires for fleets and dealers, OTR tires for construction and quarry machines, forklift and telehandler tires, and tractor tires for farms and dealers.

## How we work
- **Quote first.** Every order starts with a written quote — tires, container plan, freight and terms — so you know the full cost before you pay.
- **Your brand, or ours to suggest.** We quote the brands US fleets ask for and suggest good-value alternatives where it helps.
- **Pallets to containers.** From ${PROMISES.minOrder} to full 40 ft containers, mixed sizes welcome.
- **To your door.** Delivery to any US port, rail ramp or yard.`)}
<h2>Company details</h2><div class="specs"><table>
<tr><th>Company</th><td>${esc(SITE.company)}</td></tr><tr><th>Registration no.</th><td>${SITE.regNo}</td></tr><tr><th>Registered</th><td>${esc(SITE.registered)}</td></tr>
<tr><th>Registered capital</th><td>${esc(SITE.capital)}</td></tr><tr><th>Address</th><td>${esc(addressLine())}</td></tr><tr><th>Email</th><td><a href="mailto:${SITE.email}">${SITE.email}</a></td></tr></table></div>
<p class="note">Brand and machine names on this site are trademarks of their owners. Eastern Tires is an independent supplier, not affiliated with any manufacturer.</p>`);
}

export function contact(): P {
  const phone = shown(SITE.phone), wa = shown(SITE.whatsapp);
  return {
    path: "/contact", title: "Contact Eastern Tires — Email, Quotes & Questions",
    description: "Contact Eastern Tires Co., Ltd. in Chonburi, Thailand about truck, OTR, forklift and farm tire orders for the USA. Email sales@easterntiresco.com.",
    jsonLd: [crumbLd([["/contact", "Contact"]])],
    body: `<section class="page-h"><div class="wrap">${crumbs([["/contact", "Contact"]])}<h1 class="h1">Contact us</h1><p class="lead">For prices, use the <a href="/quote">quote form</a> — it gets you the fastest answer. For anything else, write to us here.</p></div></section>
<section class="sec tight"><div class="wrap split top">
<form class="form" data-contact novalidate><div class="row2"><label>Name *<input name="name" required maxlength="120" autocomplete="name"></label><label>Email *<input name="email" type="email" required maxlength="200" autocomplete="email"></label>
<label>Phone<input name="phone" maxlength="40" autocomplete="tel"></label><label>Topic<select name="topic">${["General question", "Existing quote or order", "Inspection visit", "Partnership / supply", "Other"].map((v) => opt(v)).join("")}</select></label></div>
<label class="full">Message *<textarea name="message" required rows="6" maxlength="3000"></textarea></label><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
<p class="err" data-err hidden role="alert"></p><p class="ok" data-ok hidden role="status">Thank you — your message has been sent. We'll reply within ${PROMISES.replyHours}.</p>
<button class="btn btn-gold" type="submit">Send message</button></form>
<div class="card-box dark"><h2 class="h3">${esc(SITE.company)}</h2><p>${esc(SITE.street)}<br>${esc(SITE.district)}, ${esc(SITE.province)}<br>${esc(SITE.country)}</p>
<p><a href="mailto:${SITE.email}">${SITE.email}</a>${phone ? `<br><a href="tel:${phone.replace(/[^\d+]/g, "")}">${esc(phone)}</a>` : ""}${wa ? `<br><a href="https://wa.me/${wa.replace(/\D/g, "")}">WhatsApp ${esc(wa)}</a>` : ""}</p><p class="small">${esc(SITE.hours)}</p><p class="small">Company reg. no. ${SITE.regNo}</p></div>
</div></section>`,
  };
}

export const terms = (): P => ({ path: "/terms", noindex: true, title: "Terms of Sale", description: "Terms of sale for wholesale tire orders from Eastern Tires Co., Ltd.", body: `<section class="page-h"><div class="wrap"><h1 class="h1">Terms of sale</h1></div></section><section class="sec tight"><div class="wrap narrow prose">${md(TERMS)}</div></section>` });
export const privacy = (): P => ({ path: "/privacy", noindex: true, title: "Privacy Notice", description: "How Eastern Tires Co., Ltd. handles personal data from quote requests and messages.", body: `<section class="page-h"><div class="wrap"><h1 class="h1">Privacy notice</h1></div></section><section class="sec tight"><div class="wrap narrow prose">${md(PRIVACY)}</div></section>` });

// ---------------- guides ----------------
export function guides(): P {
  return {
    path: "/guides", title: "Tire Guides — Sizes, Treads, Retreads & Importing",
    description: "Practical guides for US tire buyers: reading truck tire sizes, steer vs drive vs trailer tires, OTR tread codes, retreads and importing tires from Thailand.",
    jsonLd: [crumbLd([["/guides", "Guides"]])],
    body: `<section class="page-h"><div class="wrap">${crumbs([["/guides", "Guides"]])}<h1 class="h1">Tire guides</h1><p class="lead">Straight answers for fleets, dealers and contractors buying tires by the pallet or container.</p></div></section>
<section class="sec tight"><div class="wrap"><div class="gcards" data-stagger>${[...GUIDES].sort((a, b) => b.published.localeCompare(a.published)).map((g) => `<a class="gcard" href="/guides/${g.slug}"><img src="${img(g.img)}" alt="" width="400" height="300" loading="lazy"><b>${esc(g.title)}</b><small>${esc(g.description)}</small></a>`).join("")}</div></div></section>`,
  };
}
export function guide(slug: string): P | null {
  const g = GUIDE_BY.get(slug); if (!g) return null;
  const more = GUIDES.filter((x) => x.slug !== slug).slice(0, 3);
  return {
    path: `/guides/${slug}`, title: g.title, rawTitle: true, description: g.description, image: SITE.url + img(g.img), ogType: "article",
    jsonLd: [{ "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.description, image: SITE.url + img(g.img), datePublished: g.published, dateModified: g.updated ?? g.published, author: { "@type": "Organization", name: SITE.name }, publisher: { "@id": `${SITE.url}/#org` }, mainEntityOfPage: `${SITE.url}/guides/${slug}` },
      crumbLd([["/guides", "Guides"], [`/guides/${slug}`, g.title]])],
    body: `<section class="page-h"><div class="wrap narrow">${crumbs([["/guides", "Guides"], [`/guides/${slug}`, g.title]])}<h1 class="h1">${esc(g.title)}</h1><p class="lead">${esc(g.description)}</p><p class="note">Eastern Tires · ${new Date(g.updated ?? g.published).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</p></div></section>
<section class="sec tight"><div class="wrap narrow prose"><img class="wide-img" src="${img(g.img)}" alt="" width="1200" height="800">${md(g.body)}</div></section>
<section class="sec sec-paper"><div class="wrap"><h2 class="h2">More guides</h2><div class="gcards">${more.map((x) => `<a class="gcard" href="/guides/${x.slug}"><img src="${img(x.img)}" alt="" width="400" height="300" loading="lazy"><b>${esc(x.title)}</b><small>${esc(x.description)}</small></a>`).join("")}</div></div></section>${ctaBand()}`,
  };
}

export const notFound = (): P => ({
  path: "/404", noindex: true, title: "Page not found", description: "This page doesn't exist.",
  body: `<section class="sec"><div class="wrap narrow center"><p class="kicker">404</p><h1 class="h1">Flat tire — page not found.</h1><p class="lead">Try the <a href="/tires">tire catalog</a> or the <a href="/size-guide">size guide</a>.</p></div></section>`,
});
