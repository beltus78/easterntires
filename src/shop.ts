// Online shop for five exact tire models (Beltus, 2026-12-30). The rest of the site stays quote only.
// The shop is OFF (all its URLs are 404) until SHOP_SETTINGS in wrangler.jsonc is complete, "live" is true
// and the Stripe secrets are set. Never fill a setting with a guess: buyers and Google rely on each one.
import { crumbLd, crumbs, esc, type Page } from "./html";
import { SITE } from "./site";

export type Product = {
  slug: string; brand: string; model: string; mpn: string; size: string; ply: string; load: string; position: string;
  /** USD cents per tire: 35% below the lowest US retail price found (rule confirmed by Beltus). Sources: seo/shop-prices.md */
  cents: number;
  blurb: string; related: string;
};
export const PRODUCTS: Product[] = [
  { slug: "hankook-ah37-11r22-5-16-ply", brand: "Hankook", model: "AH37", mpn: "3002163", size: "11R22.5", ply: "16-ply (load range H)", load: "146/143", position: "Steer / all-position", cents: 37107, blurb: "Steer and all-position radial for highway tractors and straight trucks.", related: "11r22-5-all-position" },
  { slug: "hankook-dl21-11r22-5-14-ply", brand: "Hankook", model: "e3 MAX DL21", mpn: "3003179", size: "11R22.5", ply: "14-ply (load range G)", load: "144/142L", position: "Drive", cents: 44327, blurb: "Drive-axle radial for highway tractors.", related: "11r22-5-drive" },
  { slug: "hankook-tl21-11r22-5-14-ply", brand: "Hankook", model: "e3 MAX TL21", mpn: "3002769", size: "11R22.5", ply: "14-ply (load range G)", load: "144/142L", position: "Trailer", cents: 32711, blurb: "Trailer-axle radial for highway trailers.", related: "11r22-5-trailer" },
  { slug: "bridgestone-r213-ecopia-295-75r22-5-14-ply", brand: "Bridgestone", model: "R213 Ecopia", mpn: "001079", size: "295/75R22.5", ply: "14-ply (load range G)", load: "144", position: "Steer", cents: 57849, blurb: "Steer-axle radial for highway tractors.", related: "295-75r22-5-steer-all-position" },
  { slug: "bridgestone-m713-ecopia-295-75r22-5-14-ply", brand: "Bridgestone", model: "M713 Ecopia", mpn: "001050", size: "295/75R22.5", ply: "14-ply (load range G)", load: "144/141L", position: "Drive", cents: 56614, blurb: "Drive-axle radial for highway tractors.", related: "295-75r22-5-drive" },
];
export const PRODUCT_BY = new Map(PRODUCTS.map((p) => [p.slug, p]));

export type Settings = {
  live: boolean;
  minQty: number;            // smallest order of one model, in tires
  shippingCents: number;     // flat US shipping per order, 0 = included in the price
  dispatchDays: number;      // days from payment to dispatch
  deliveryDays: [number, number]; // days from dispatch to delivery
  shipsFrom: string;         // shown to buyers, e.g. "Chonburi, Thailand"
  returnDays: number;        // return window after delivery
  returnPaidBy: "buyer" | "seller"; // return freight for a change of mind
  restockingPct: number;     // 0 = none
  images: Record<string, string>; // mpn -> /img/... photo of that exact tire
  inStock: string[];         // mpns that can be ordered now
};
export type ShopEnv = { SHOP_SETTINGS?: string; STRIPE_SECRET_KEY?: string; STRIPE_WEBHOOK_SECRET?: string };

/** Settings, or null while anything is missing or invalid. */
export function shopSettings(env: ShopEnv): Settings | null {
  if (!env.STRIPE_SECRET_KEY || !env.STRIPE_WEBHOOK_SECRET) return null;
  let s: Partial<Settings>;
  try { s = JSON.parse(env.SHOP_SETTINGS ?? "{}"); } catch { return null; }
  const int = (x: unknown, min: number) => Number.isInteger(x) && (x as number) >= min;
  const ok = s.live === true && int(s.minQty, 1) && int(s.shippingCents, 0) && int(s.dispatchDays, 0) && !!s.shipsFrom
    && Array.isArray(s.deliveryDays) && s.deliveryDays.length === 2 && int(s.deliveryDays[0], 0) && int(s.deliveryDays[1], s.deliveryDays[0]!)
    && int(s.returnDays, 1) && (s.returnPaidBy === "buyer" || s.returnPaidBy === "seller") && int(s.restockingPct, 0)
    && Array.isArray(s.inStock) && !!s.images && PRODUCTS.every((p) => typeof s.images![p.mpn] === "string" && s.images![p.mpn]!.startsWith("/"));
  return ok ? (s as Settings) : null;
}

export const usd = (c: number) => `$${(c / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const productName = (p: Product) => `${p.brand} ${p.model} ${p.size} ${p.ply.split(" ")[0]} ${p.position.toLowerCase()} tire`;
const MAX_QTY = 500;
const shipText = (s: Settings) => (s.shippingCents ? `${usd(s.shippingCents)} flat per order` : "Included in the price");
const timeText = (s: Settings) => `Ships from ${s.shipsFrom} within ${s.dispatchDays} days of payment. Delivery takes an estimated ${s.deliveryDays[0]}–${s.deliveryDays[1]} days after that.`;
const minTotal = (p: Product, s: Settings) => p.cents * s.minQty;

export function shopIndex(s: Settings): Page {
  return {
    path: "/shop", title: "Buy Truck Tires Online", description: "Five popular Hankook and Bridgestone truck tires with fixed prices for US buyers. Pay securely by card. Every other size is available by quote.",
    jsonLd: [crumbLd([["/shop", "Buy online"]])],
    body: `<section class="page-h"><div class="wrap">${crumbs([["/shop", "Buy online"]])}<h1 class="h1">Buy truck tires online</h1><p class="lead">Fixed prices on five models. For any other size, or by the pallet and container, <a href="/quote">ask for a quote</a>.</p></div></section>
<section class="sec tight"><div class="wrap"><div class="grid">${PRODUCTS.map((p) => `<article class="card"><a class="card-img" href="/shop/${p.slug}" tabindex="-1" aria-hidden="true"><img src="${esc(s.images[p.mpn])}" alt="" width="400" height="300" loading="lazy"></a><div class="card-b"><p class="card-size">${esc(p.size)}</p><h2 class="card-h"><a href="/shop/${p.slug}">${esc(`${p.brand} ${p.model}`)}</a></h2><p class="card-m">${esc(p.position)} · ${esc(p.ply)}</p><p class="card-d"><b>${usd(p.cents)}</b> per tire, minimum ${s.minQty}</p><div class="card-f"><a class="link" href="/shop/${p.slug}">${s.inStock.includes(p.mpn) ? "View and buy" : "Sold out"}</a></div></div></article>`).join("")}</div></div></section>`,
  };
}

export function productPage(slug: string, s: Settings): Page | null {
  const p = PRODUCT_BY.get(slug); if (!p) return null;
  const name = productName(p), url = `${SITE.url}/shop/${slug}`, stock = s.inStock.includes(p.mpn), img = s.images[p.mpn]!;
  const trail: [string, string][] = [["/shop", "Buy online"], [`/shop/${slug}`, `${p.brand} ${p.model}`]];
  return {
    path: `/shop/${slug}`, title: `${p.brand} ${p.model} ${p.size} ${p.position} Tire`, image: SITE.url + img, ogType: "product",
    description: `${name}, part number ${p.mpn}. ${usd(p.cents)} per tire, minimum ${s.minQty}. US delivery, secure card payment.`,
    cta: { href: "#buy", label: stock ? `Buy: ${usd(p.cents)} each` : "Sold out" },
    jsonLd: [crumbLd(trail), {
      "@context": "https://schema.org", "@type": "Product", name, sku: p.mpn, mpn: p.mpn, image: SITE.url + img, description: p.blurb, brand: { "@type": "Brand", name: p.brand },
      offers: {
        "@type": "Offer", url, priceCurrency: "USD", price: (minTotal(p, s) / 100).toFixed(2), itemCondition: "https://schema.org/NewCondition",
        availability: `https://schema.org/${stock ? "InStock" : "OutOfStock"}`, seller: { "@id": `${SITE.url}/#org` },
        eligibleQuantity: { "@type": "QuantitativeValue", minValue: s.minQty, unitCode: "C62" },
        priceSpecification: { "@type": "UnitPriceSpecification", priceCurrency: "USD", price: (p.cents / 100).toFixed(2), unitText: "tire" },
        shippingDetails: {
          "@type": "OfferShippingDetails", shippingDestination: { "@type": "DefinedRegion", addressCountry: "US" },
          shippingRate: { "@type": "MonetaryAmount", currency: "USD", value: (s.shippingCents / 100).toFixed(2) },
          deliveryTime: { "@type": "ShippingDeliveryTime", handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: s.dispatchDays, unitCode: "DAY" }, transitTime: { "@type": "QuantitativeValue", minValue: s.deliveryDays[0], maxValue: s.deliveryDays[1], unitCode: "DAY" } },
        },
        hasMerchantReturnPolicy: {
          "@type": "MerchantReturnPolicy", applicableCountry: "US", returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow", merchantReturnDays: s.returnDays,
          returnMethod: "https://schema.org/ReturnByMail", returnFees: `https://schema.org/${s.returnPaidBy === "seller" ? "FreeReturn" : "ReturnFeesCustomerResponsibility"}`, merchantReturnLink: `${SITE.url}/returns`,
        },
      },
    }],
    body: `<section class="page-h slim"><div class="wrap">${crumbs(trail)}</div></section>
<section class="sec tight"><div class="wrap pdp"><div class="pdp-media"><img src="${esc(img)}" alt="${esc(name)}" width="700" height="525" fetchpriority="high"></div>
<div class="pdp-info"><p class="kicker">New · ${stock ? "In stock" : "Sold out"}</p><h1 class="h1">${esc(`${p.brand} ${p.model} ${p.size}`)}</h1><p class="lead">${esc(p.blurb)}</p>
<p style="font-size:2.4rem;font-weight:700;line-height:1.1;margin:18px 0 4px">${usd(minTotal(p, s))}</p><p style="margin:0 0 18px">${s.minQty > 1 ? `for the minimum order of ${s.minQty} tires (${usd(p.cents)} per tire)` : "per tire"}</p>
<div class="specs"><table>${([["Part number", p.mpn], ["Size", p.size], ["Ply", p.ply], ["Load index", p.load], ["Position", p.position], ["Shipping", shipText(s)], ["Minimum order", `${s.minQty} ${s.minQty === 1 ? "tire" : "tires"}`]] as const).map(([k, v]) => `<tr><th>${k}</th><td>${esc(v)}</td></tr>`).join("")}</table></div>
${stock ? `<form class="buy" id="buy" method="post" action="/api/checkout"><input type="hidden" name="slug" value="${p.slug}"><label>Tires <input type="number" name="qty" min="${s.minQty}" max="${MAX_QTY}" value="${s.minQty}" required></label> <button class="btn btn-gold" type="submit">Buy now</button></form>` : `<p class="buy" id="buy"><b>Sold out.</b> <a href="/quote">Ask for a quote</a></p>`}
<p class="note">${esc(timeText(s))} US addresses only. You pay by card on Stripe's secure page. <a href="/returns">Returns and refunds</a>.</p>
<p class="note">${esc(p.brand)} is a trademark of its owner. Eastern Tires is an independent supplier and is not affiliated with ${esc(p.brand)}.</p>
<p><a href="/tire/${p.related}">Other brands in this size, by quote</a></p></div></div></section>`,
  };
}

const plain = (path: string, title: string, description: string, body: string, noindex = false): Page => ({
  path, title, description, noindex, body: `<section class="page-h"><div class="wrap"><h1 class="h1">${esc(title)}</h1></div></section><section class="sec tight"><div class="wrap narrow prose">${body}</div></section>`,
});
export const returnsPage = (s: Settings): Page => plain("/returns", "Returns and refunds", `Return policy for tires bought online from ${SITE.name}: ${s.returnDays}-day window, how to start a return and when refunds are paid.`, `
<p>This policy covers tires bought and paid for in our <a href="/shop">online shop</a>. Quote orders follow our <a href="/terms">terms of sale</a>.</p>
<h2>Change of mind</h2><p>You can return unmounted, unused tires within ${s.returnDays} days of delivery. ${s.returnPaidBy === "seller" ? "We pay the return freight." : "You arrange and pay the return freight."} ${s.restockingPct ? `A ${s.restockingPct}% restocking fee applies.` : "There is no restocking fee."}</p>
<h2>Wrong, damaged or faulty tires</h2><p>Email us with your order number and photos. We pay the return freight and send a replacement or a full refund. No restocking fee applies.</p>
<h2>How to start a return</h2><p>Email <a href="mailto:${SITE.email}">${SITE.email}</a> with your order number before sending anything back. We reply with the return address.</p>
<h2>Refunds</h2><p>We refund the card you paid with after we receive and check the tires.</p>
<h2>Cancelling</h2><p>You can cancel for a full refund at any time before your tires ship.</p>`);
export const orderDone = (): Page => plain("/order-complete", "Thank you for your order", "Your order was received.", `<p>Your payment is being confirmed. We'll email your order number and receipt once it goes through.</p><p>Questions? Email <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>`, true);
export const checkoutError = (msg: string): Page => plain("/shop", "We couldn't start your checkout", "Checkout error.", `<p>${esc(msg)}</p><p><a href="/shop">Back to the shop</a></p>`, true);

/** Google Merchant Center product feed. The price is the total for the minimum order, as Google requires. */
export function feed(s: Settings) {
  const x = (k: string, v: string) => `<g:${k}>${esc(v)}</g:${k}>`;
  const money = (c: number) => `${(c / 100).toFixed(2)} USD`;
  return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel><title>${SITE.name}</title><link>${SITE.url}/shop</link><description>Truck tires</description>${PRODUCTS.map((p) => `<item>${[
    x("id", `ET-${p.mpn}`), x("title", productName(p) + (s.minQty > 1 ? `, minimum ${s.minQty}` : "")), x("description", `${p.blurb} Part number ${p.mpn}, ${p.size}, ${p.ply}. ${usd(p.cents)} per tire, minimum order ${s.minQty}.`),
    x("link", `${SITE.url}/shop/${p.slug}`), x("image_link", SITE.url + s.images[p.mpn]), x("availability", s.inStock.includes(p.mpn) ? "in_stock" : "out_of_stock"),
    x("price", money(minTotal(p, s))), x("condition", "new"), x("brand", p.brand), x("mpn", p.mpn),
    `<g:shipping>${x("country", "US")}${x("price", money(s.shippingCents))}${x("min_handling_time", "0")}${x("max_handling_time", String(s.dispatchDays))}${x("min_transit_time", String(s.deliveryDays[0]))}${x("max_transit_time", String(s.deliveryDays[1]))}</g:shipping>`,
  ].join("")}</item>`).join("")}</channel></rss>`;
}

export class ShopError extends Error {}
export type Order = { number: string; product: Product; qty: number; totalCents: number };
export function makeOrder(form: URLSearchParams, s: Settings, number: string): Order {
  const product = PRODUCT_BY.get(form.get("slug") ?? ""), qty = Number(form.get("qty"));
  if (!product) throw new ShopError("We couldn't find that tire.");
  if (!s.inStock.includes(product.mpn)) throw new ShopError("That tire is sold out.");
  if (!Number.isInteger(qty) || qty < s.minQty || qty > MAX_QTY) throw new ShopError(`Please order between ${s.minQty} and ${MAX_QTY} tires.`);
  return { number, product, qty, totalCents: product.cents * qty + s.shippingCents };
}
/** Creates a Stripe Checkout page (guest checkout, card details never touch this site). */
export async function stripeSession(o: Order, s: Settings, key: string, api = "https://api.stripe.com") {
  const f = new URLSearchParams({
    mode: "payment", client_reference_id: o.number, "metadata[order]": o.number,
    success_url: `${SITE.url}/order-complete`, cancel_url: `${SITE.url}/shop/${o.product.slug}`,
    "payment_method_types[0]": "card", "shipping_address_collection[allowed_countries][0]": "US", "phone_number_collection[enabled]": "true",
    "line_items[0][quantity]": String(o.qty), "line_items[0][price_data][currency]": "usd", "line_items[0][price_data][unit_amount]": String(o.product.cents),
    "line_items[0][price_data][product_data][name]": `${productName(o.product)} (part ${o.product.mpn})`,
    "shipping_options[0][shipping_rate_data][type]": "fixed_amount", "shipping_options[0][shipping_rate_data][display_name]": "US delivery",
    "shipping_options[0][shipping_rate_data][fixed_amount][amount]": String(s.shippingCents), "shipping_options[0][shipping_rate_data][fixed_amount][currency]": "usd",
  });
  const r = await fetch(`${api}/v1/checkout/sessions`, { method: "POST", headers: { authorization: `Bearer ${key}`, "content-type": "application/x-www-form-urlencoded", "idempotency-key": o.number }, body: f });
  const d = (await r.json()) as { url?: string; id?: string; error?: { message?: string } };
  if (!r.ok || !d.url || !d.id) throw new Error(`Stripe: ${r.status} ${d.error?.message ?? ""}`);
  return { url: d.url, id: d.id };
}
/** Checks a Stripe webhook signature (HMAC-SHA256 over "<t>.<body>", 5-minute window). */
export async function verifyStripe(body: string, header: string, secret: string, now = Date.now() / 1000) {
  const parts = header.split(",").map((x) => x.split("=") as [string, string]);
  const t = parts.find(([k]) => k === "t")?.[1];
  if (!t || !(Math.abs(now - Number(t)) <= 300)) return false;
  const enc = new TextEncoder(), key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
  for (const [k, v] of parts) {
    if (k !== "v1" || !/^[0-9a-f]{64}$/.test(v)) continue;
    if (await crypto.subtle.verify("HMAC", key, Uint8Array.from(v.match(/../g)!, (h) => parseInt(h, 16)), enc.encode(`${t}.${body}`))) return true;
  }
  return false;
}
