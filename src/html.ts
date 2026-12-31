import { CATS, img, type Tire } from "./catalog";
import { SITE, addressLine, shown } from "./site";

export const esc = (v: unknown) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export type Page = {
  path: string; title: string; description: string; body: string;
  image?: string; jsonLd?: object[]; noindex?: boolean; ogType?: string; rawTitle?: boolean; scriptData?: Record<string, unknown>;
  /** Quote link for the sticky mobile CTA bar (pre-fills the quote form), e.g. "/quote?tire=<slug>". Default "/quote". */
  cta?: { href: string; label?: string; tire?: string };
};
export type Verify = { google?: string; bing?: string };
let VERIFY: Verify = {};
let SHOP_OPEN = false;
/** Shows the shop links and shop wording only while the online shop is live. */
export const setShopOpen = (on: boolean) => { SHOP_OPEN = on; };
export const shopOpen = () => SHOP_OPEN;
export const setVerify = (v: Verify) => { VERIFY = v; };

// Logo: a tire seen side-on (tread notches) around a gold Thai lotus — "Eastern" + rubber country.
export const MARK = `<svg class="mk" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#14161B"/><circle cx="24" cy="24" r="22" fill="none" stroke="#D9A521" stroke-width="1.4" stroke-dasharray="3.2 2.6"/><circle cx="24" cy="24" r="13.5" fill="#B3202A"/><path d="M24 14.5c2.6 3 3.4 6.4 0 11.5-3.4-5.1-2.6-8.5 0-11.5Z" fill="#F2C84B"/><path d="M15.5 22c3.4-.4 6.4 1 8.5 4.6-4.3.8-7.2-.9-8.5-4.6Z" fill="#D9A521"/><path d="M32.5 22c-3.4-.4-6.4 1-8.5 4.6 4.3.8 7.2-.9 8.5-4.6Z" fill="#D9A521"/><path d="M16.5 30.5h15" stroke="#F2C84B" stroke-width="1.6" stroke-linecap="round"/></svg>`;
export const LOGO = `<span class="logo">${MARK}<span class="logo-t"><b>Eastern Tires</b><i>Co., Ltd. · Thailand</i></span></span>`;

/** Kanok-style flame ornament used as a Thai accent between sections. */
export const ORN = `<svg class="orn" viewBox="0 0 120 16" aria-hidden="true"><path d="M60 1c4 4 5 8 0 14-5-6-4-10 0-14Z" fill="currentColor"/><path d="M48 8c3-3 6-3 9 0-3 3-6 3-9 0Zm15 0c3-3 6-3 9 0-3 3-6 3-9 0Z" fill="currentColor"/><path d="M2 8h40M78 8h40" stroke="currentColor" stroke-width="1.2"/></svg>`;

const condCls = (c: string) => (c === "New" ? "c-new" : c === "Used" ? "c-used" : "c-ret");

/** Tire card used in every listing. */
export function card(t: Tire, eager = false) {
  return `<article class="card" data-p data-cat="${t.cat}" data-cond="${t.cond}" data-q="${esc(`${t.name} ${t.size} ${t.position} ${t.fits.join(" ")}`.toLowerCase())}">
<a class="card-img" href="/tire/${t.slug}" tabindex="-1" aria-hidden="true"><img src="${img(t.img)}" alt="" width="400" height="300"${eager ? "" : ' loading="lazy"'} decoding="async"><span class="cond ${condCls(t.cond)}">${t.cond}</span>${t.badge ? `<span class="chip">${esc(t.badge)}</span>` : ""}</a>
<div class="card-b"><p class="card-size">${esc(t.size)}</p><h3 class="card-h"><a href="/tire/${t.slug}">${esc(t.name)}</a></h3>
<p class="card-m">${esc(t.position)}</p><p class="card-d">${esc(t.blurb)}</p>
<div class="card-f"><a class="link" href="/tire/${t.slug}">Details</a><button class="add" type="button" data-add="${t.slug}" aria-label="Add ${esc(t.name)} to quote list">+ Quote</button></div></div></article>`;
}

export const crumbs = (items: [string, string][]) =>
  `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>${items.map(([href, name], i) => (i === items.length - 1 ? ` <span>/</span> <span aria-current="page">${esc(name)}</span>` : ` <span>/</span> <a href="${href}">${esc(name)}</a>`)).join("")}</nav>`;
export const crumbLd = (items: [string, string][]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: [["/", "Home"], ...items].map(([href, name], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + href })),
});

const fitTitle = (s: string) => (s.length <= 65 ? s : s.slice(0, 66).replace(/\s+\S*$/, "").replace(/[\s—–|,:-]+$/, ""));
/** Keeps meta descriptions at 110–160 characters without cutting a sentence off with "…". */
function fitDesc(raw: string) {
  let d = raw.trim();
  if (d.length < 110) {
    const base = /[.!?]$/.test(d) ? d : `${d}.`;
    for (const tag of [TAG, "Wholesale tire quotes for US buyers, by the pallet or container.", "Quotes for US buyers by the pallet or container.", "Quote only."]) {
      if (`${base} ${tag}`.length <= 160) return `${base} ${tag}`;
    }
    return base;
  }
  if (d.length <= 160) return d;
  // cut at the last sentence or clause end that keeps at least 110 characters
  const cut = d.slice(0, 160);
  const m = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf(" — "), cut.lastIndexOf("; "));
  if (m >= 110) return cut.slice(0, m).replace(/[\s—;]+$/, "") + ".";
  const w = cut.slice(0, 159).replace(/[\s,:;—–-]+\S*$/, "").replace(/\s+\S*$/, "");
  return /[.!?]$/.test(w) ? w : `${w}.`;
}
const TAG = "Truck, trailer, OTR, forklift and farm tires from Thailand to US buyers by the pallet or container.";

export const orgLd = () => {
  const phone = shown(SITE.phone);
  return {
    "@context": "https://schema.org", "@type": "Organization", "@id": `${SITE.url}/#org`, name: SITE.name, legalName: SITE.company, url: SITE.url,
    logo: `${SITE.url}/favicon.svg`, image: `${SITE.url}/og-default.jpg`, email: SITE.email, ...(phone ? { telephone: phone } : {}),
    ...(shown(SITE.whatsapp) ? { contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: SITE.whatsapp, email: SITE.email, areaServed: "US", availableLanguage: "English" } } : {}),
    foundingDate: "2020-12-04", taxID: SITE.regNo,
    address: { "@type": "PostalAddress", streetAddress: SITE.street, addressLocality: "Sriracha", addressRegion: "Chonburi", addressCountry: "TH" },
    areaServed: { "@type": "Country", name: "United States" },
    knowsAbout: ["Truck tires", "Trailer tires", "OTR tires", "Forklift tires", "Agricultural tires", "Retread tires"],
  };
};

export function layout(pg: Page) {
  const url = SITE.url + pg.path;
  const title = fitTitle(pg.rawTitle || pg.title.includes(SITE.name) || pg.title.length + SITE.name.length + 3 > 65 ? pg.title : `${pg.title} | ${SITE.name}`);
  let d = pg.description;
  d = fitDesc(d);
  const image = pg.image ?? `${SITE.url}/og-default.jpg`;
  const nav: [string, string][] = [["/tires", "All tires"], ["/tires/truck-tires", "Truck"], ["/tires/otr-tires", "OTR"], ["/tires/used-retread-tires", "Used & retread"], ["/equipment", "By machine"], ["/brands", "Brands"], ["/shipping", "Shipping"], ...(SHOP_OPEN ? [["/shop", "Buy online"] as [string, string]] : [])];
  const phone = shown(SITE.phone), wa = shown(SITE.whatsapp);
  const bar = !["/quote", "/thanks", "/contact"].includes(pg.path);
  return `<!doctype html><html lang="en-US"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script async src="https://www.googletagmanager.com/gtag/js?id=G-HVJVE3KJH6"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-HVJVE3KJH6');</script>
<title>${esc(title)}</title><meta name="description" content="${esc(d)}">
${pg.noindex ? `<meta name="robots" content="noindex,follow">` : `<link rel="canonical" href="${url}">`}
<meta property="og:site_name" content="${SITE.name}"><meta property="og:type" content="${pg.ogType ?? "website"}"><meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(d)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${esc(image)}"><meta property="og:locale" content="en_US"><meta name="twitter:card" content="summary_large_image">
${VERIFY.google ? `<meta name="google-site-verification" content="${esc(VERIFY.google)}">` : ""}${VERIFY.bing ? `<meta name="msvalidate.01" content="${esc(VERIFY.bing)}">` : ""}
<meta name="theme-color" content="#14161B"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/barlow-800.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/archivo-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css?v=3">
${[orgLd(), ...(pg.jsonLd ?? [])].map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`).join("")}
</head><body${bar ? ' class="with-mbar"' : ""}>
<a class="skip" href="#main">Skip to content</a>
<div class="util"><div class="wrap util-in"><span>Shipped from Thailand to US ports and yards · By the pallet or container · Quotes within one business day</span>
<a href="mailto:${SITE.email}">${SITE.email}</a></div></div>
<header class="hd"><div class="wrap hd-in">
<a href="/" class="hd-logo" aria-label="${SITE.name} — home">${LOGO}</a>
<nav class="hd-nav" aria-label="Main">${nav.map(([p, n]) => `<a href="${p}"${pg.path === p ? ' aria-current="page"' : ""}>${n}</a>`).join("")}</nav>
<a class="hd-quote" href="/quote"><span>Quote list</span><b data-qcount></b></a>
<button class="burger" type="button" aria-label="Menu" aria-expanded="false" data-burger><i></i><i></i></button>
</div></header>
<main id="main">${pg.body}</main>
<footer class="ft"><div class="wrap">
<div class="ft-top"><p class="ft-big">Rubber from the East.<br><em>Rolling on American roads.</em></p><a class="btn btn-gold" href="/quote">Request a quote</a></div>
<div class="ft-grid">
<div>${LOGO}<p class="small">${esc(SITE.company)}<br>${esc(SITE.street)}<br>${esc(`${SITE.district}, ${SITE.province}`)}<br>${esc(SITE.country)}<br>Company reg. no. ${SITE.regNo}<br><a href="mailto:${SITE.email}">${SITE.email}</a>${phone ? `<br><a href="tel:${phone.replace(/[^\d+]/g, "")}">${esc(phone)}</a>` : ""}${wa ? `<br><a href="https://wa.me/${wa.replace(/\D/g, "")}">WhatsApp ${esc(wa)}</a>` : ""}</p></div>
<div><h4>Tires</h4><a href="/tires">All tires</a>${CATS.map((c) => `<a href="/tires/${c.slug}">${esc(c.name)}</a>`).join("")}<a href="/size-guide">Tire size guide</a></div>
<div><h4>Buy</h4><a href="/quote">Request a quote</a>${SHOP_OPEN ? `<a href="/shop">Buy online</a><a href="/returns">Returns</a>` : ""}<a href="/how-to-order">How to order &amp; pay</a><a href="/shipping">Shipping to the USA</a><a href="/usa">Tires by state</a><a href="/equipment">Tires by machine</a><a href="/brands">Brands</a><a href="/faq">FAQ</a></div>
<div><h4>Company</h4><a href="/about">About Eastern Tires</a><a href="/guides">Tire guides</a><a href="/contact">Contact</a><a href="/terms">Terms of sale</a><a href="/privacy">Privacy</a></div>
</div>
<p class="small ft-pay">Brand names are trademarks of their owners. Eastern Tires is an independent supplier, not affiliated with any tire manufacturer. Payment by bank wire, Zelle, Chime, Apple Pay or Cash App — details are sent with your confirmed quote only.${SHOP_OPEN ? " Online shop orders are paid by card through Stripe." : ""}</p>
<p class="small ft-copy">© ${new Date().getUTCFullYear()} ${esc(SITE.company)} · ${esc(addressLine())}</p></div></footer>
${wa ? `<a class="wa${bar ? " has-bar" : ""}" href="https://wa.me/${wa.replace(/\D/g, "")}" aria-label="Chat on WhatsApp">WA</a>` : ""}
${bar ? `<div class="mbar" role="region" aria-label="Get a quote"><a class="mbar-q" href="${esc(pg.cta?.href ?? "/quote")}" data-quote-cta${pg.cta?.tire ? ` data-tire="${esc(pg.cta.tire)}"` : ""}>${esc(pg.cta?.label ?? "Get a quote")}</a>${wa ? `<a class="mbar-wa" href="https://wa.me/${wa.replace(/\D/g, "")}" aria-label="Chat on WhatsApp">WhatsApp</a>` : ""}</div>` : ""}
${pg.scriptData ? `<script>window.__D=${JSON.stringify(pg.scriptData).replace(/</g, "\\u003c")};</script>` : ""}
<script src="/app.js?v=4" defer></script><script src="/motion.js?v=1" defer></script>
</body></html>`;
}
