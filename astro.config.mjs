import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { site } from "./src/config/site.ts";

// The before/after photo page exists only while developing (`astro dev`). It is never part of the built site.
const devOnly = {
  name: "dev-only-pages",
  hooks: {
    "astro:config:setup": ({ command, injectRoute }) => {
      if (command === "dev") injectRoute({ pattern: "/photo-check", entrypoint: "./src/dev/photo-check.astro" });
    },
  },
};

export default defineConfig({
  site: site.url,
  // The About page was removed. Old links go to Contact so nothing is a dead end.
  redirects: { "/about": "/contact/" },
  integrations: [sitemap(), devOnly],
  vite: { plugins: [tailwindcss()] },
  build: { inlineStylesheets: "auto" },
});
