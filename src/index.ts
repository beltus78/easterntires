import { BRANDS, BY_SLUG, CATS, MACHINES, TIRES } from "./catalog";
import { GUIDES } from "./guides";
import { CITIES, SEAPORTS, STATES } from "./locations";
import { cityPage, cityPath, statePage, statePath, usaHub } from "./locpages";
import { esc, layout, setShopOpen, setVerify, type Page } from "./html";
import * as P from "./pages";
import * as S from "./shop";
import { BIZ, ORDER_SIZES, PAY, PAY_LABEL, PORTS, PROMISES, SITE, STATE_CODES, addressLine, type PayMethod } from "./site";

export interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  EMAIL?: SendEmail; // Cloudflare Email Sending binding (optional)
  SALES_EMAIL: string;
  EMAIL_FROM: string;
  GOOGLE_SITE_VERIFICATION?: string;
  BING_SITE_VERIFICATION?: string;
  SHOP_SETTINGS?: string;
  STRIPE_SECRET_KEY?: string; // secret
  STRIPE_WEBHOOK_SECRET?: string; // secret
  STRIPE_API?: string; // tests only
}
const SEC = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-frame-options": "SAMEORIGIN",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
  "strict-transport-security": "max-age=31536000",
};
const html = (pg: Page, status = 200) => new Response(layout(pg), { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300", ...SEC } });
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", ...SEC } });

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.hostname.startsWith("www.")) { url.hostname = url.hostname.slice(4); return Response.redirect(url.toString(), 301); }
    const path = url.pathname;
    if (path.length > 1 && path.endsWith("/")) return Response.redirect(new URL(path.replace(/\/+$/, "") + url.search, url).toString(), 301);
    setVerify({ google: env.GOOGLE_SITE_VERIFICATION, bing: env.BING_SITE_VERIFICATION });

    const shop = S.shopSettings(env);
    setShopOpen(!!shop);

    if (req.method === "POST") {
      if (path === "/api/checkout" && shop) return checkout(req, env, shop);
      if (path === "/api/stripe-webhook" && env.STRIPE_WEBHOOK_SECRET) return stripeWebhook(req, env);
      if (path === "/api/quote") return quoteReq(req, env);
      if (path === "/api/contact") return contactMsg(req, env);
      return json({ ok: false }, 405);
    }
    if (path === "/robots.txt") return new Response(`User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /thanks\nSitemap: ${SITE.url}/sitemap.xml\n`, { headers: { "content-type": "text/plain" } });
    if (path === "/sitemap.xml") return sitemap(!!shop);
    if (path === "/merchant-feed.xml" && shop) return new Response(S.feed(shop), { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=900" } });
    if (/\.[a-z0-9]+$/i.test(path)) return env.ASSETS.fetch(req);
    const pg = (shop && shopRoute(path, shop)) || route(path, url);
    return pg ? html(pg) : html(P.notFound(), 404);
  },
};

function shopRoute(path: string, s: S.Settings): Page | null {
  if (path === "/shop") return S.shopIndex(s);
  if (path === "/returns") return S.returnsPage(s);
  if (path === "/order-complete") return S.orderDone();
  return path.startsWith("/shop/") ? S.productPage(path.slice(6), s) : null;
}

function route(path: string, url: URL): Page | null {
  switch (path) {
    case "/": return P.home();
    case "/tires": return P.tiresAll();
    case "/brands": return P.brands();
    case "/equipment": return P.equipment();
    case "/quote": return P.quote();
    case "/thanks": return P.thanks((url.searchParams.get("n") ?? "").replace(/[^A-Z0-9-]/g, "").slice(0, 30));
    case "/how-to-order": return P.howToOrder();
    case "/shipping": return P.shipping();
    case "/size-guide": return P.sizeGuide();
    case "/faq": return P.faq();
    case "/about": return P.about();
    case "/contact": return P.contact();
    case "/terms": return P.terms();
    case "/privacy": return P.privacy();
    case "/guides": return P.guides();
    case "/usa": return usaHub();
  }
  let m;
  if ((m = path.match(/^\/tires\/([a-z0-9-]+)$/))) return P.category(m[1]!);
  if ((m = path.match(/^\/tire\/([a-z0-9-]+)$/))) return P.tire(m[1]!);
  if ((m = path.match(/^\/brands\/([a-z0-9-]+)$/))) return P.brand(m[1]!);
  if ((m = path.match(/^\/equipment\/([a-z0-9-]+)$/))) return P.machine(m[1]!);
  if ((m = path.match(/^\/guides\/([a-z0-9-]+)$/))) return P.guide(m[1]!);
  if ((m = path.match(/^\/usa\/([a-z0-9-]+)$/))) return statePage(m[1]!);
  if ((m = path.match(/^\/usa\/([a-z0-9-]+)\/([a-z0-9-]+)$/))) return cityPage(m[1]!, m[2]!);
  return null;
}

// ---------- sitemap ----------
const CONTENT_UPDATED = "2026-12-04";
const SHOP_UPDATED = "2026-12-30"; // set to the launch date when the shop goes live
const LOC_UPDATED = "2026-12-10"; // /usa and /usa/<state> pages
const SEA_UPDATED = "2026-12-24"; // nearest-seaport lines on state and city pages (SC-040)
const RAIL_UPDATED = "2026-12-28"; // nearest rail-intermodal-hub lines on state and city pages + "Other <region> states" heading (SC-040)
const NO_SEA = new Set(["AK", "HI"]); // quoted case by case, no seaport line
// Pages rewritten after launch (bump the date when a page's content really changes).
const PAGE_UPDATED: Record<string, string> = {
  "/size-guide": "2026-12-09", "/shipping": "2026-12-10", "/tires/forklift-industrial-tires": "2026-12-11",
  ...Object.fromEntries(BRANDS.map((b) => [`/brands/${b.slug}`, "2026-12-09"])),
  ...Object.fromEntries(TIRES.map((t) => [`/tire/${t.slug}`, "2026-12-10"])), // Product markup removed (SC-030)
  // 2026-12-15 gap products (new listings), OTR tread options, and the category/size-guide pages that list them.
  ...Object.fromEntries(["retread-295-75r22-5-drive", "retread-11r24-5-drive", "retread-285-75r24-5-drive-trailer", "445-50r22-5-wide-base", "455-55r22-5-wide-base",
    "11r24-5-drive", "11r24-5-steer-all-position", "11r24-5-trailer", "285-75r24-5-drive", "285-75r24-5-steer-all-position", "285-75r24-5-trailer",
    "225-70r19-5", "10-16-5-skid-steer", "8-25-15-forklift", "380-85r34-tractor", "20-5-25-loader", "23-5-25-loader", "26-5-25-loader", "29-5-25-loader",
  ].map((s) => [`/tire/${s}`, "2026-12-15"])),
  ...Object.fromEntries(["/tires", "/size-guide", "/tires/truck-tires", "/tires/trailer-tires", "/tires/otr-tires", "/tires/forklift-industrial-tires", "/tires/agricultural-tires", "/tires/used-retread-tires"].map((p) => [p, "2026-12-15"])),
  "/tires/truck-tires": "2026-12-18", // size-first wholesale hub (SD 132, CW 31/81)
  // 2026-12-21 SC-040: category pages link their state/city pages; coastal state pages list their cargo seaports.
  ...Object.fromEntries(CATS.map((c) => [`/tires/${c.slug}`, "2026-12-21"])),
  ...Object.fromEntries(STATES.filter((s) => SEAPORTS[s.code]).map((s) => [statePath(s), "2026-12-21"])),
  // 2026-12-24 SC-040: state and city pages (not AK/HI) show their nearest container seaports by straight-line distance (src/geo.ts).
  ...Object.fromEntries(STATES.filter((s) => !NO_SEA.has(s.code)).map((s) => [statePath(s), SEA_UPDATED])),
  // 2026-12-28 SC-040: state pages get nearest rail intermodal hubs by city; all state pages say "Other <region> states" (was "Nearby states").
  ...Object.fromEntries(STATES.map((s) => [statePath(s), RAIL_UPDATED])),
};
function sitemap(shop: boolean) {
  const u = (p: string, d = PAGE_UPDATED[p] ?? CONTENT_UPDATED) => [p, d] as [string, string];
  const pages: [string, string][] = [
    ...["/", "/tires", "/brands", "/equipment", "/quote", "/how-to-order", "/shipping", "/size-guide", "/faq", "/about", "/contact"].map((p) => u(p)),
    ...(shop ? ["/shop", "/returns", ...S.PRODUCTS.map((p) => `/shop/${p.slug}`)].map((p) => u(p, SHOP_UPDATED)) : []),
    ...CATS.map((c) => u(`/tires/${c.slug}`)),
    ...TIRES.map((t) => u(`/tire/${t.slug}`)),
    ...BRANDS.map((b) => u(`/brands/${b.slug}`)),
    ...MACHINES.map((m) => u(`/equipment/${m.slug}`)),
    u("/guides", GUIDES.map((g) => g.updated ?? g.published).sort().at(-1)!),
    ...GUIDES.map((g) => u(`/guides/${g.slug}`, g.updated ?? g.published)),
    u("/usa", LOC_UPDATED),
    ...STATES.map((s) => u(statePath(s), PAGE_UPDATED[statePath(s)] ?? LOC_UPDATED)),
    ...CITIES.map((c) => u(cityPath(c), NO_SEA.has(c.st) ? c.updated ?? LOC_UPDATED : [c.updated ?? LOC_UPDATED, SEA_UPDATED, RAIL_UPDATED].sort().at(-1)!)),
  ];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(([p, d]) => `<url><loc>${SITE.url}${p}</loc><lastmod>${d}</lastmod></url>`).join("")}</urlset>`,
    { headers: { "content-type": "application/xml", "cache-control": "public, max-age=3600" } });
}

// ---------- database (tables are created on first use; migrations/0001_init.sql has the same schema) ----------
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS quote_requests (id TEXT PRIMARY KEY, request_number TEXT NOT NULL UNIQUE, company TEXT NOT NULL, name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT NOT NULL, state TEXT NOT NULL, city TEXT NOT NULL, delivery TEXT NOT NULL, port TEXT, biz_type TEXT, payment TEXT, condition TEXT, order_size TEXT, brands TEXT, items TEXT NOT NULL, other TEXT, message TEXT, status TEXT NOT NULL DEFAULT 'new', created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')))`,
  `CREATE TABLE IF NOT EXISTS contact_messages (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT, topic TEXT, message TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')))`,
  `CREATE TABLE IF NOT EXISTS shop_orders (order_number TEXT PRIMARY KEY, mpn TEXT NOT NULL, qty INTEGER NOT NULL, total_cents INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'pending', stripe_session TEXT, email TEXT, name TEXT, phone TEXT, address TEXT, created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')), paid_at TEXT)`,
];
let schemaReady = false;
async function ensureSchema(env: Env) {
  if (schemaReady) return;
  await env.DB.batch(SCHEMA.map((s) => env.DB.prepare(s)));
  schemaReady = true;
}

// ---------- forms ----------
class UserError extends Error {}
function v() {
  const fail = (msg: string): never => { throw new UserError(msg); };
  const str = (x: unknown, max: number, required = true) => {
    const s = typeof x === "string" ? x.trim() : "";
    if (required && !s) fail("Please fill in all required fields.");
    if (s.length > max) fail("One of the fields is too long.");
    return s;
  };
  const email = (x: unknown) => { const s = str(x, 200).toLowerCase(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) fail("Please enter a valid email address."); return s; };
  return { fail, str, email };
}
const one = <T extends string>(x: unknown, list: readonly T[], dflt: T): T => (list.includes(x as T) ? (x as T) : dflt);
const ymd = () => new Date().toISOString().slice(2, 10).replace(/-/g, "");
const rnd = () => crypto.getRandomValues(new Uint32Array(1))[0]!.toString(36).toUpperCase().padStart(6, "0").slice(0, 5);
const handle = (env: Env, fn: () => Promise<Response>) => ensureSchema(env).then(fn).catch((e) => {
  if (e instanceof UserError) return json({ ok: false, error: e.message }, 400);
  console.error(e);
  return json({ ok: false, error: `Something went wrong. Please try again or email ${SITE.email}.` }, 500);
});

async function quoteReq(req: Request, env: Env) {
  return handle(env, async () => {
    const d = (await req.json()) as Record<string, unknown>;
    if (d["website"]) return json({ ok: true, requestNumber: "ET-OK" });
    const c = v();
    const r = {
      // Required: name, email, US state and the tires (list or typed). Company, phone and city are optional (stored as "" when empty).
      name: c.str(d["name"], 120), email: c.email(d["email"]), state: c.str(d["state"], 2, false).toUpperCase(),
      company: c.str(d["company"], 160, false), phone: c.str(d["phone"], 40, false), city: c.str(d["city"], 120, false),
      delivery: one(d["delivery"], ["port", "door", "unsure"] as const, "port"), port: one(d["port"], ["", ...PORTS], ""),
      biz: one(d["bizType"], BIZ, "Other"), payment: one(d["payment"], PAY, "wire") as PayMethod,
      condition: c.str(d["condition"], 60, false), orderSize: one(d["orderSize"], ORDER_SIZES, "Not sure yet"),
      brands: c.str(d["brands"], 200, false) || null, other: c.str(d["other"], 3000, false) || null, message: c.str(d["message"], 2000, false) || null,
    };
    if (!STATE_CODES.includes(r.state)) c.fail("Please choose your US state. We ship to buyers in the United States only.");
    const raw = (d["items"] && typeof d["items"] === "object" ? d["items"] : {}) as Record<string, unknown>;
    const items = Object.entries(raw).map(([slug, q]) => {
      const t = BY_SLUG.get(slug); const qty = Math.floor(Number(q));
      if (!t || !(qty >= 1 && qty <= 20000)) return null;
      return { slug: t.slug, name: t.name, size: t.size, cond: t.cond, qty };
    }).filter((x): x is NonNullable<typeof x> => !!x).slice(0, 60);
    if (!items.length && !r.other) c.fail("Please add at least one tire to your list, or type the sizes you need.");

    const n = `ET-${ymd()}-${rnd()}`;
    await env.DB.prepare(`INSERT INTO quote_requests (id, request_number, company, name, email, phone, state, city, delivery, port, biz_type, payment, condition, order_size, brands, items, other, message) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
      .bind(crypto.randomUUID(), n, r.company, r.name, r.email, r.phone, r.state, r.city, r.delivery, r.port || null, r.biz, r.payment, r.condition || null, r.orderSize, r.brands, JSON.stringify(items), r.other, r.message).run();

    const table = items.length ? `<table cellpadding="8" style="border-collapse:collapse;font-size:14px;width:100%">${items.map((i) => `<tr style="border-bottom:1px solid #E3DCCB"><td>${esc(i.name)} <span style="color:#6B6B6B">(${esc(i.cond)})</span></td><td align="right"><b>${i.qty.toLocaleString("en-US")}</b> tires</td></tr>`).join("")}</table>` : "";
    const where = r.city ? `${r.city}, ${r.state}` : r.state;
    const deliv = r.delivery === "door" ? `Door delivery to ${where}` : r.delivery === "port" ? `Port / rail ramp${r.port ? `: ${r.port}` : " nearest to " + where}` : `Not sure — advise (${where})`;
    await Promise.all([
      sendEmail(env, env.SALES_EMAIL, `Quote request ${n} — ${r.company || r.name} (${where}) — ${r.orderSize}`,
        mail("New quote request", fields([["Request", n], ["Company", r.company], ["Contact", r.name], ["Email", r.email], ["Phone / WhatsApp", r.phone], ["Business type", r.biz], ["Delivery", deliv], ["Order size", r.orderSize], ["Condition", r.condition], ["Brands", r.brands], ["Preferred payment", PAY_LABEL[r.payment]], ["Other sizes / details", r.other], ["Message", r.message]]) + table +
          `<p style="margin-top:16px">Next step: reply with the written quote (tires, brand/model, price, pallet or container plan, freight, what's included, payment terms, validity). Reference: ${n}.</p>`), r.email),
      sendEmail(env, r.email, `We received your tire quote request ${n} — ${SITE.name}`,
        mail("Thank you — your quote request is in", `<p>Hello ${esc(r.name.split(" ")[0])},</p><p>Thank you for your quote request <b>${n}</b>${r.company ? ` for ${esc(r.company)}` : ""}.</p>${table}${r.other ? `<p><b>Other sizes / details:</b> ${esc(r.other)}</p>` : ""}
<p><b>Delivery:</b> ${esc(deliv)}</p><p>Within ${PROMISES.replyHours} we'll email your written quote: prices, brand and model, the pallet or container plan and freight to your port or yard. Nothing is charged until you accept it.</p>
<p style="font-size:13px">Only pay to payment details sent from ${SITE.email}. We never ask for card numbers, passwords or one-time codes.</p><p>Questions? Just reply to this email.</p>`), env.SALES_EMAIL),
    ]);
    return json({ ok: true, requestNumber: n });
  });
}

async function contactMsg(req: Request, env: Env) {
  return handle(env, async () => {
    const d = (await req.json()) as Record<string, unknown>;
    if (d["website"]) return json({ ok: true });
    const c = v();
    const m = { name: c.str(d["name"], 120), email: c.email(d["email"]), phone: c.str(d["phone"], 40, false) || null, topic: c.str(d["topic"], 60, false) || null, message: c.str(d["message"], 3000) };
    await env.DB.prepare("INSERT INTO contact_messages (id, name, email, phone, topic, message) VALUES (?,?,?,?,?,?)").bind(crypto.randomUUID(), m.name, m.email, m.phone, m.topic, m.message).run();
    await sendEmail(env, env.SALES_EMAIL, `Website message: ${m.topic ?? "General"} — ${m.name}`, mail("New contact message", fields([["Name", m.name], ["Email", m.email], ["Phone", m.phone], ["Topic", m.topic], ["Message", m.message]])), m.email);
    return json({ ok: true });
  });
}

// ---------- online shop ----------
async function checkout(req: Request, env: Env, s: S.Settings) {
  try {
    await ensureSchema(env);
    const o = S.makeOrder(new URLSearchParams(await req.text()), s, `ETS-${ymd()}-${rnd()}`);
    await env.DB.prepare("INSERT INTO shop_orders (order_number, mpn, qty, total_cents) VALUES (?,?,?,?)").bind(o.number, o.product.mpn, o.qty, o.totalCents).run();
    const session = await S.stripeSession(o, s, env.STRIPE_SECRET_KEY!, env.STRIPE_API);
    await env.DB.prepare("UPDATE shop_orders SET stripe_session = ? WHERE order_number = ?").bind(session.id, o.number).run();
    return new Response(null, { status: 303, headers: { location: session.url, "cache-control": "no-store" } });
  } catch (e) {
    if (e instanceof S.ShopError) return html(S.checkoutError(e.message), 400);
    console.error(e);
    return html(S.checkoutError(`Something went wrong and you were not charged. Please try again or email ${SITE.email}.`), 502);
  }
}

async function stripeWebhook(req: Request, env: Env) {
  const body = await req.text();
  if (!(await S.verifyStripe(body, req.headers.get("stripe-signature") ?? "", env.STRIPE_WEBHOOK_SECRET!))) return json({ ok: false }, 400);
  const ev = JSON.parse(body) as { type: string; data: { object: any } };
  if (ev.type !== "checkout.session.completed" || ev.data.object.payment_status !== "paid") return json({ ok: true });
  const c = ev.data.object, who = c.customer_details ?? {}, ship = c.collected_information?.shipping_details ?? c.shipping_details ?? {};
  const a = ship.address ?? {}, address = [ship.name, a.line1, a.line2, a.city, a.state, a.postal_code, a.country].filter(Boolean).join(", ");
  await ensureSchema(env);
  // Only the first delivery of an event moves the order to paid, so repeats send no second email.
  const row = await env.DB.prepare("UPDATE shop_orders SET status='paid', paid_at=?, email=?, name=?, phone=?, address=? WHERE order_number=? AND status='pending' AND total_cents=? RETURNING mpn, qty, total_cents")
    .bind(new Date().toISOString(), who.email ?? null, who.name ?? null, who.phone ?? null, address, c.client_reference_id ?? "", c.amount_total).first<{ mpn: string; qty: number; total_cents: number }>();
  if (!row) { console.warn(`Stripe payment without a matching pending order: ${c.id}`); return json({ ok: true }); }
  const p = S.PRODUCTS.find((x) => x.mpn === row.mpn), n = String(c.client_reference_id);
  const rows = fields([["Order", n], ["Tire", p ? S.productName(p) : row.mpn], ["Part number", row.mpn], ["Quantity", row.qty], ["Total paid", S.usd(row.total_cents)], ["Ship to", address]]);
  await Promise.all([
    sendEmail(env, env.SALES_EMAIL, `PAID online order ${n}`, mail("New paid order", rows + fields([["Email", who.email], ["Phone", who.phone]])), who.email),
    who.email ? sendEmail(env, who.email, `Your order ${n} — ${SITE.name}`, mail("Thank you for your order", `${rows}<p>We'll email you when your tires ship. You can cancel for a full refund before then by replying to this email.</p><p><a href="${SITE.url}/returns">Returns and refunds</a></p>`), env.SALES_EMAIL) : null,
  ]);
  return json({ ok: true });
}

const fields = (rows: [string, unknown][]) => rows.filter(([, x]) => x != null && x !== "").map(([k, x]) => `<p style="margin:0 0 6px"><b>${esc(k)}:</b> ${esc(x)}</p>`).join("");
const mail = (title: string, body: string) => `<!doctype html><html lang="en"><body style="margin:0;background:#F4F1EA;font-family:Arial,Helvetica,sans-serif;color:#1B1D22">
<div style="max-width:620px;margin:0 auto;background:#fff"><div style="background:#14161B;padding:18px 24px;border-bottom:4px solid #D9A521"><p style="margin:0;font:800 22px Arial,sans-serif;letter-spacing:.04em;color:#fff;text-transform:uppercase">Eastern <span style="color:#D9A521">Tires</span></p></div>
<div style="padding:24px"><h1 style="font:700 22px Arial,sans-serif;margin:0 0 14px">${esc(title)}</h1>${body}<hr style="border:none;border-top:1px solid #E3DCCB;margin:22px 0">
<p style="font-size:12px;color:#6B6B6B">${esc(SITE.company)} · ${esc(addressLine())} · ${SITE.email} · ${SITE.url}</p></div></div></body></html>`;

async function sendEmail(env: Env, to: string, subject: string, htmlBody: string, replyTo?: string) {
  const text = htmlBody.replace(/<(br|\/p|\/tr|\/h1|hr)[^>]*>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\n{3,}/g, "\n\n").trim();
  const fm = env.EMAIL_FROM.match(/^(.*?)\s*<([^>]+)>$/);
  const from = fm ? { name: fm[1]!.trim(), email: fm[2]!.trim() } : env.EMAIL_FROM;
  if (!env.EMAIL) { console.warn(`Email not sent (no EMAIL binding): ${subject}`); return false; }
  try { await env.EMAIL.send({ from, to, subject, html: htmlBody, text, ...(replyTo ? { replyTo } : {}) }); return true; }
  catch (e) { console.error(`Email Sending failed: ${(e as Error).message} — ${subject}`); return false; }
}
