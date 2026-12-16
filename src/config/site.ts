// ONE place for business facts. Change them here and the whole site updates.
// Anything marked TODO is NOT known yet and is also listed in TODO.md.

export const site = {
  name: "RD Marine & Build",
  area: "Cape Town",
  country: "South Africa",

  // Phone numbers. `display` is what people read, `tel` is what the phone dials.
  phone: { display: "068 084 4926", tel: "+27680844926" }, // call and WhatsApp
  phone2: { display: "078 203 1056", tel: "+27782031056" }, // call and WhatsApp
  whatsapp: { display: "068 084 4926", url: "https://wa.me/27680844926" },
  whatsapp2: { display: "078 203 1056", url: "https://wa.me/27782031056" },
  email: "ntalimanjarich@gmail.com",

  // TODO: replace with the real domain once the business has one. Used for the sitemap,
  // share links and search engine data. This is a placeholder, not a real address.
  url: "https://rd-marine-build.pages.dev",

  // ---------------------------------------------------------------------
  // TRUST DATA. Every block below is empty on purpose. Nothing is known yet.
  // When the business supplies real information, fill it in here and the matching
  // section on the site switches on by itself. Do not guess. Each item is also
  // listed in TODO.md.
  // ---------------------------------------------------------------------

  // TODO: real customer reviews, with permission. Shape: { name, area?, text }
  reviews: [] as { name: string; area?: string; text: string }[],
  // TODO: years in business, as a number (for example 10). Leave null if unknown.
  yearsInBusiness: null as number | null,
  // TODO: certifications, registrations or insurance, only with proof. Shape: { name, detail? }
  certifications: [] as { name: string; detail?: string }[],
  // TODO: a real written guarantee. Shape: { title, text, points?: string[] }
  guarantee: null as { title: string; text: string; points?: string[] } | null,
  // TODO: business hours, for example "Mon to Fri 08:00 to 17:00". Leave null if unknown.
  hours: null as string | null,
  // TODO: suburbs or areas we cover, beyond "Cape Town".
  areas: [] as string[],
  // TODO: social media links. Shape: { label: "Facebook", url: "https://..." }
  social: [] as { label: string; url: string }[],
};

export const marineServices = [
  { title: "Marine Electrical Installation", text: "We fit new electrical systems on boats." },
  { title: "Boat Wiring and Rewiring", text: "We run new wiring, or replace old wiring." },
  { title: "Navigation and Anchor Lights", text: "We fit and wire navigation lights and anchor lights." },
  { title: "Battery Systems and Inverters", text: "We install battery banks, chargers and inverters." },
  { title: "Solar Power Systems", text: "We install solar panels and the wiring that goes with them." },
  { title: "Marine Equipment Installation", text: "We fit electronics and other equipment on board." },
];

export const buildServices = [
  { title: "Wood Work and Deck Repairs", text: "We do woodwork and repair timber decks." },
  { title: "Custom Cabinetry and Joinery", text: "We make cupboards and cabinets to fit your space." },
  { title: "Built-in Storage", text: "We build storage into stairs, walls and corners." },
  { title: "Murphy Beds", text: "We build fold-away beds into a wall unit." },
  { title: "Staircases", text: "We build timber staircases with rails and balustrades." },
  { title: "Tiling", text: "We do wall tiling, including large tiles." },
  { title: "Timber Roof Frames", text: "We build roof frames in timber." },
];

// The eight services from the client's services sign. Used by the home page sections and the ticker.
export const headlineServices = [
  ...marineServices.map((s, i) => ({ ...s, group: "marine" as const, href: "/marine/", icon: ["svc-bolt", "svc-wiring", "svc-anchor", "svc-battery", "svc-sun", "svc-chip"][i] })),
  ...buildServices.slice(0, 2).map((s, i) => ({ ...s, group: "build" as const, href: "/build/", icon: ["svc-hammer", "svc-cabinet"][i] })),
];

export const waLink = (message?: string) =>
  message ? `${site.whatsapp.url}?text=${encodeURIComponent(message)}` : site.whatsapp.url;

export const defaultMessage = "Hi, I found your website and I need help with a job in Cape Town.";
