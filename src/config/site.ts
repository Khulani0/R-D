// ONE place for business facts. Change them here and the whole site updates.
// Anything marked TODO is NOT known yet and is also listed in TODO.md.

export const site = {
  name: "RD Marine & Build",
  owner: "Richard Willard Ntalimanja",
  area: "Cape Town",
  country: "South Africa",

  // Phone numbers. `display` is what people read, `tel` is what the phone dials.
  phone: { display: "068 084 4926", tel: "+27680844926" }, // call and WhatsApp
  phone2: { display: "078 203 1056", tel: "+27782031056" }, // call only
  whatsapp: { display: "068 084 4926", url: "https://wa.me/27680844926" },
  email: "ntalimanjarich@gmail.com",

  // TODO: replace with the real domain once Richard has one. Used for the sitemap,
  // share links and search engine data. This is a placeholder, not a real address.
  url: "https://rd-marine-build.pages.dev",

  // ---------------------------------------------------------------------
  // TRUST DATA. Every block below is empty on purpose. Nothing is known yet.
  // When Richard supplies real information, fill it in here and the matching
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
  // TODO: suburbs or areas Richard covers, beyond "Cape Town".
  areas: [] as string[],
  // TODO: social media links. Shape: { label: "Facebook", url: "https://..." }
  social: [] as { label: string; url: string }[],
};

export const marineServices = [
  { title: "Marine Electrical Installation", text: "New electrical systems fitted on boats." },
  { title: "Boat Wiring and Rewiring", text: "New wiring, or replacing old wiring." },
  { title: "Navigation and Anchor Lights", text: "Fitting and wiring of navigation and anchor lights." },
  { title: "Battery Systems and Inverters", text: "Battery banks, chargers and inverters." },
  { title: "Solar Power Systems", text: "Solar panels and the wiring that goes with them." },
  { title: "Marine Equipment Installation", text: "Fitting electronics and other equipment on board." },
];

export const buildServices = [
  { title: "Wood Work and Deck Repairs", text: "Timber repairs and woodwork." },
  { title: "Custom Cabinetry and Joinery", text: "Cupboards and cabinets made to fit your space." },
  { title: "Built-in Storage", text: "Storage built into stairs, walls and corners." },
  { title: "Murphy Beds", text: "Fold-away beds built into a wall unit." },
  { title: "Staircases", text: "Timber staircases, with rails and balustrades." },
  { title: "Tiling", text: "Wall tiling, including large tiles." },
  { title: "Timber Roof Frames", text: "Roof frames built in timber." },
];

export const waLink = (message?: string) =>
  message ? `${site.whatsapp.url}?text=${encodeURIComponent(message)}` : site.whatsapp.url;

export const defaultMessage = "Hi Richard, I found your website and I need help with a job in Cape Town.";
