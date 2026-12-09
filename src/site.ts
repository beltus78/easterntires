// Business details and promises. Anything in [square brackets] is a placeholder:
// it is hidden on the public site until the real value is filled in (see README → "Fill in").
export const SITE = {
  name: "Eastern Tires",
  url: "https://easterntiresco.com",
  company: "Eastern Tires Co., Ltd.",
  regNo: "0205563036012",
  registered: "December 4, 2020",
  capital: "THB 100,000,000",
  street: "115/31 Moo 9, Nong Kham Subdistrict",
  district: "Sriracha District",
  province: "Chonburi Province",
  country: "Thailand",
  email: "sales@easterntiresco.com",
  phone: "[+66 00 000 0000]",
  whatsapp: "+66 80 209 7336",
  hours: "Monday–Saturday, 8 AM–6 PM Thailand time (we answer US emails every morning, Eastern Time)",
  // Second office (Beltus, 2026-12-09). The Thai address above stays the registered address.
  office2: { label: "Australia office", street: "109 Auburn Street", city: "Wollongong", region: "NSW", postcode: "2500", country: "Australia" },
  indexNowKey: "e3a91c7d52f04b6a8d17c2f95e40b8a1",
};

/** Hides "[placeholder]" values on public pages. */
export const shown = (s: string) => (s.includes("[") ? "" : s);
export const office2Line = () => { const o = SITE.office2; return `${o.street}, ${o.city} ${o.region} ${o.postcode}, ${o.country}`; };
export const addressLine = () => `${SITE.street}, ${SITE.district}, ${SITE.province}, ${SITE.country}`;

/** Promises shown on the site. Change them here only. */
export const PROMISES = {
  market: "the United States", // US buyers only
  minOrder: "one pallet", // smallest order
  palletTires: "about 20–40 truck tires per pallet, depending on size",
  replyHours: "one business day", // every quote request gets an answer within this time
};

/** US states + DC for the quote form. */
export const US_STATES: [string, string][] = [
  ["AL", "Alabama"], ["AK", "Alaska"], ["AZ", "Arizona"], ["AR", "Arkansas"], ["CA", "California"], ["CO", "Colorado"], ["CT", "Connecticut"], ["DE", "Delaware"], ["DC", "District of Columbia"], ["FL", "Florida"], ["GA", "Georgia"], ["HI", "Hawaii"], ["ID", "Idaho"], ["IL", "Illinois"], ["IN", "Indiana"], ["IA", "Iowa"], ["KS", "Kansas"], ["KY", "Kentucky"], ["LA", "Louisiana"], ["ME", "Maine"], ["MD", "Maryland"], ["MA", "Massachusetts"], ["MI", "Michigan"], ["MN", "Minnesota"], ["MS", "Mississippi"], ["MO", "Missouri"], ["MT", "Montana"], ["NE", "Nebraska"], ["NV", "Nevada"], ["NH", "New Hampshire"], ["NJ", "New Jersey"], ["NM", "New Mexico"], ["NY", "New York"], ["NC", "North Carolina"], ["ND", "North Dakota"], ["OH", "Ohio"], ["OK", "Oklahoma"], ["OR", "Oregon"], ["PA", "Pennsylvania"], ["RI", "Rhode Island"], ["SC", "South Carolina"], ["SD", "South Dakota"], ["TN", "Tennessee"], ["TX", "Texas"], ["UT", "Utah"], ["VT", "Vermont"], ["VA", "Virginia"], ["WA", "Washington"], ["WV", "West Virginia"], ["WI", "Wisconsin"], ["WY", "Wyoming"],
];
export const STATE_CODES = US_STATES.map(([c]) => c);

/** Main US container ports we quote to (door delivery is quoted separately). */
export const PORTS = ["Los Angeles / Long Beach, CA", "Oakland, CA", "Seattle / Tacoma, WA", "Houston, TX", "New Orleans, LA", "Savannah, GA", "Charleston, SC", "Norfolk, VA", "New York / New Jersey", "Miami, FL", "Jacksonville, FL", "Baltimore, MD", "Chicago (rail ramp), IL", "Dallas (rail ramp), TX"];

export const PAY = ["wire", "zelle", "chime", "applepay", "cashapp"] as const;
export type PayMethod = (typeof PAY)[number];
export const PAY_LABEL: Record<PayMethod, string> = {
  wire: "Bank wire / ACH",
  zelle: "Zelle",
  chime: "Chime",
  applepay: "Apple Pay",
  cashapp: "Cash App",
};

export const ORDER_SIZES = ["One pallet", "Several pallets", "20 ft container", "40 ft / 40 ft high-cube container", "More than one container", "Not sure yet"] as const;
export const BIZ = ["Trucking company / fleet", "Tire dealer or shop", "Distributor / wholesaler", "Construction / mining", "Farm / agriculture", "Equipment dealer / rental", "Port, warehouse or forklift fleet", "Other"] as const;
