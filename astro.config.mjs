import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { site } from "./src/config/site.ts";

export default defineConfig({
  site: site.url,
  integrations: [sitemap({ filter: (page) => !page.includes("/photo-check") })],
  vite: { plugins: [tailwindcss()] },
  build: { inlineStylesheets: "auto" },
});
