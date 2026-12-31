import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  // SEO: canonical origin + trailing-slash policy.
  // Search Console flagged /cv → /cv/ 307 redirects under the previous
  // implicit setting; `never` makes /cv the canonical form, so the sitemap,
  // <link rel="canonical">, and internal links all agree with what the site
  // actually serves.
  site: "https://nguyendinhngoc.dev",
  trailingSlash: "never",

  integrations: [
    sitemap({
      // /cv is meta robots="noindex"; keep it out of the sitemap too.
      filter: (page) => !page.includes("/cv"),
    }),
  ],
  vite: {
    // Every script ships as a file. An inlined one is refused: the policy
    // in public/_headers allows scripts from this site only.
    build: { assetsInlineLimit: 0 },
    plugins: [tailwindcss()],
  },
});
