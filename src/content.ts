import { esc, shopOpen } from "./html";
import { PROMISES, SITE, addressLine } from "./site";

// Wording that changes only while the online shop is live (src/shop.ts).
const SHOP_SCOPE = "These terms cover quote orders. Tires bought in our [online shop](/shop) are sold at the price and delivery terms shown on the product page, paid by card through Stripe, and covered by our [returns policy](/returns).";
export const faqItems = (): [string, string][] => FAQ.map(([q, a]) => !shopOpen() ? [q, a]
  : q.startsWith("Why are there no prices") ? ["Why do only some tires show prices?", `Five popular models have fixed prices in our [online shop](/shop). ${a}`]
  : q === "How do I pay?" ? [q, `For quote orders: ${a} Orders in our [online shop](/shop) are paid by card on Stripe's secure page.`]
  : q === "What is the minimum order?" ? [q, `${a} These minimums are for quote orders. Each product in our [online shop](/shop) shows its own minimum.`] : [q, a]);
export const termsText = () => !shopOpen() ? TERMS : TERMS.replace("## Who we sell to", `## Online shop orders\n${SHOP_SCOPE}\n\n## Who we sell to`)
  .replace("Prices are not shown on this website. Every order starts", "Outside the online shop, prices are not shown on this website and every order starts")
  .replace("We never ask for card numbers, passwords or one-time codes.", "We never ask for card numbers, passwords or one-time codes by email, phone or WhatsApp.");
export const privacyText = () => !shopOpen() ? PRIVACY : PRIVACY.replace("email delivery, and", "email delivery, Stripe (card payments in our online shop; we never see your card number), and");

/** Tiny markdown: ## / ### headings, "- " lists, blank-line paragraphs, **bold**, [text](/link), | tables |. */
export function md(src: string) {
  const inline = (s: string) =>
    esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, t, h) => `<a href="${h}">${t}</a>`);
  const out: string[] = [];
  for (const block of src.trim().split(/\n\s*\n/)) {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.length && lines.every((l) => l.startsWith("|"))) {
      const rows = lines.filter((l) => !/^\|[\s:|-]+\|$/.test(l)).map((l) => l.replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
      const [head, ...body] = rows;
      out.push(`<div class="tbl"><table><thead><tr>${head!.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
      continue;
    }
    let list: string[] = [], para: string[] = [];
    const flush = () => { if (list.length) { out.push(`<ul>${list.map((l) => `<li>${inline(l)}</li>`).join("")}</ul>`); list = []; } };
    const flushP = () => { if (para.length) { out.push(`<p>${inline(para.join(" "))}</p>`); para = []; } };
    for (const t of lines) {
      if (t.startsWith("- ")) { flushP(); list.push(t.slice(2)); continue; }
      flush();
      if (t.startsWith("### ")) { flushP(); out.push(`<h3>${inline(t.slice(4))}</h3>`); }
      else if (t.startsWith("## ")) { flushP(); out.push(`<h2>${inline(t.slice(3))}</h2>`); }
      else para.push(t);
    }
    flush(); flushP();
  }
  return out.join("\n");
}

export const FAQ: [string, string][] = [
  ["Do you sell to buyers outside the USA?", `No. Eastern Tires serves buyers in the United States only — fleets, tire dealers, distributors, contractors, farms and equipment dealers in all 50 states.`],
  ["What is the minimum order?", `The smallest order is ${PROMISES.minOrder} (${PROMISES.palletTires}; fewer for large OTR tires). Most customers order several pallets or a full 20 ft or 40 ft container, and you can mix sizes in one container.`],
  ["Why are there no prices on the site?", `Tire prices depend on the size, brand, load range, quantity and the freight rate to your port or yard on the day you order. We quote all of that together so the price you see is the price you pay. Send your list on the [quote page](/quote) and we reply within ${PROMISES.replyHours}.`],
  ["Are your truck tires DOT approved?", `New truck, trailer and light-truck tires we ship to the US carry the DOT code required for sale in the United States. Your quote names the exact model and markings. OTR, forklift and farm tires follow the markings used for off-highway tires.`],
  ["Do you sell used and retread tires?", `Yes. We supply graded used truck tires, retreaded drive and trailer tires and used OTR tires. Each load is sorted by size and tread depth, and you get photos before you pay. See [used & retread tires](/tires/used-retread-tires).`],
  ["How do I pay?", `After you accept your quote we send an invoice with payment details. We accept bank wire / ACH, Zelle, Chime, Apple Pay and Cash App. Payment details only ever come from ${SITE.email} — never pay details sent from any other address.`],
  ["Where do you ship from and to?", `Tires ship from Chonburi, Thailand — close to Laem Chabang, the country's largest deep-sea port — to your nearest US port or rail ramp, or all the way to your door or yard. Freight, port and delivery costs are listed in your quote. See [shipping to the USA](/shipping).`],
  ["Who pays US import duties?", `Duties, customs entry and port fees depend on the tire type and your delivery terms. Your quote states clearly what is included. Most US buyers use a customs broker; we provide the commercial invoice, packing list and bill of lading they need.`],
  ["Can I order brands that aren't listed?", `Yes. Tell us the brand, size and quantity on the [quote form](/quote) and we'll check availability. Brand names on this site are trademarks of their owners; Eastern Tires is an independent supplier.`],
  ["Can I see the tires before they ship?", `Yes — we send photos of your tires and the loaded pallets or container before departure, and we're happy to arrange an inspection at our Chonburi warehouse by you or your agent.`],
];

export const TERMS = `
These terms apply to every order placed with ${SITE.company} ("Eastern Tires", "we"), ${addressLine()}, company registration no. ${SITE.regNo}.

## Who we sell to
We sell to business and private buyers in the United States only. The smallest order is ${PROMISES.minOrder}.

## Quotes
Prices are not shown on this website. Every order starts with a written quote by email listing the tires (size, brand, model, load range, condition and quantity), the price, the delivery terms (for example to a named US port or to your address), what freight, insurance, duties and fees are included, the payment terms and how long the quote is valid. A quote request is not an order and you are not committed until you accept a quote in writing.

## Payment
We accept bank wire / ACH, Zelle, Chime, Apple Pay and Cash App. Payment details are sent only from ${SITE.email}. We never ask for card numbers, passwords or one-time codes. Goods are released for shipping when payment has been received under the terms in your quote.

## Delivery
Delivery terms, the shipping route and estimated departure are stated in your quote. Ocean and inland transit times are estimates from the carriers and are not guaranteed. Risk passes to you as stated in the delivery terms of your quote.

## Condition of goods
New tires are new and unused. Used tires are sold as described in your quote (for example by tread-depth range), and we send photos before payment. Retreaded tires are new treads on inspected casings. Please inspect your delivery on arrival and note any visible damage on the delivery receipt.

## Claims
Email ${SITE.email} within 7 days of delivery with your quote number, photos and a description of the problem. We will review every claim in good faith and offer a replacement, credit or refund for tires that do not match your quote.

## Use
Tires must be fitted by qualified technicians, matched to the vehicle's load and speed requirements and inflated to the manufacturer's recommendations. We are not responsible for damage caused by incorrect fitting, overloading, under-inflation or misuse.

## Trademarks
Brand and machine names on this website (for example tire brands and equipment makers) are trademarks of their owners and are used only to describe the products and fitments we supply. Eastern Tires is an independent supplier and is not affiliated with these companies.

## Contact
${SITE.company} · ${addressLine()} · ${SITE.email}
`;

export const PRIVACY = `
${SITE.company} ("we") runs easterntiresco.com. This notice explains what we collect and why.

## What we collect
- When you send a quote request or a message: your name, company, email, phone, US state, city or ZIP, the tires you need and your message.
- Basic technical data your browser sends (IP address, browser type) for security and to keep the site running.
- Your quote list is stored in your own browser (local storage) until you send it. It is not sent to us until you submit the form.

## How we use it
Only to answer your request, prepare quotes, process and ship orders, and keep records required by law. We do not sell your data and we do not send marketing emails unless you ask us to.

## Who we share it with
Only with the service providers we need to run the business: our web host (Cloudflare), email delivery, and — for confirmed orders — the shipping lines, freight forwarders and customs brokers who move your tires.

## How long we keep it
Quote requests: up to 2 years. Orders and invoices: as long as accounting and tax law require.

## Your choices
Email ${SITE.email} to see, correct or delete your data.

## Cookies
This site does not use advertising or tracking cookies.
`;
