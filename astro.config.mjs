// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Set `site` to the domain you deploy on. Canonical URLs, Open Graph tags,
// the sitemap and robots.txt are all built from it.
export default defineConfig({
  site: "https://dardeejay.dev",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
