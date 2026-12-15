import { site } from "../config/site";
export const GET = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap-index.xml", site.url).href}\n`, { headers: { "Content-Type": "text/plain" } });
