# Eastern Tires — easterntiresco.com

Wholesale truck, trailer, OTR, forklift, farm, used and retread tires from Eastern Tires Co., Ltd. (Chonburi, Thailand) for buyers in the United States. Quote only — no prices on the site.

**Stack:** Cloudflare Worker (TypeScript, server-rendered HTML) · D1 `easterntires` (quote requests, contact messages; tables auto-created) · Cloudflare Email Sending (`EMAIL` binding) · static files in `public/`. Deploys from GitHub `main` with Cloudflare Workers Builds.

## How a quote works
1. Buyer adds tires to the quote list (stored in their browser) and/or types sizes, then sends the form (state, city, port/door, company, contact, preferred payment).
2. The request is saved in D1 and emailed to `sales@` (with the buyer as reply-to) plus a confirmation to the buyer.
3. Eastern Tires replies by email with the written quote. Payment details are sent only with the confirmed quote.

## Fill in
| What | Where |
|---|---|
| Phone / WhatsApp (placeholders stay hidden until filled) | `src/site.ts` → `SITE` |
| Promises (minimum order, reply time) | `src/site.ts` → `PROMISES` |
| More sizes | `src/catalog.ts` → `TIRES` |

## Cloudflare setup (done Dec 4, 2026)
- Zone easterntiresco.com on Cloudflare (nameservers betty/rayden.ns.cloudflare.com, set at name.com). Always Use HTTPS on.
- Worker `easterntires` builds from `beltus78/easterntires` `main` (deploy command `npx wrangler deploy`); custom domains easterntiresco.com + www.
- D1 `easterntires` (id aedc960d-47eb-44d8-b39a-209926102e69).
- Email Sending onboarded: the site sends from quotes@. Incoming sales@ mail: Zoho Mail Free mailbox (to be created; then add Zoho's MX/SPF/DKIM records in Cloudflare DNS).
- Search Console verified (DNS TXT — keep it), sitemap submitted.

## See quote requests
Cloudflare dashboard → Storage & databases → D1 → `easterntires` → Console:
```
SELECT request_number, company, email, phone, state, city, delivery, order_size, items, other, created_at FROM quote_requests ORDER BY created_at DESC;
SELECT name, email, topic, message, created_at FROM contact_messages ORDER BY created_at DESC;
```

## Local
`npm install && npx wrangler dev --port 8787 --ip 127.0.0.1` · type check: `npm run check`
