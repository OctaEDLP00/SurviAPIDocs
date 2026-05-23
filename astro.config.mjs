// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  devToolbar: {
    enabled: false,
  },
  integrations: [
    starlight({
      title: "Survi API Docs",
      favicon: "/favicon.png",
      tableOfContents: false,
      customCss: ["./src/styles/global.css"],
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/OctaEDLP00/SurviAPIDocs",
        },
        {
          icon: "x.com",
          label: "x.com",
          href: "https://x.com/MrOctaMC",
        },
        {
          icon: "discord",
          label: "Discord",
          href: "",
        },
        {
          icon: "rss",
          label: "RSS",
          href: "/rss.xml",
        },
      ],
      sidebar: [
        {
          label: "Getting Started",
          items: [
            {
              label: "Introduction",
              slug: "getting-started/introduction",
            },
            {
              label: "Rate Limits",
              slug: "getting-started/rate-limit",
            },
          ],
        },
        {
          label: "Guides",
          items: [
            {
              label: "Quick Start",
              slug: "guides/quick-start",
            },
            {
              label: "Error Handling",
              slug: "guides/error-handling",
            },
            {
              label: "Best Practices",
              slug: "guides/best-practices",
            },
          ],
        },
        {
          label: "API Reference",
          items: [
            {
              label: "Data Models",
              slug: "api-reference/data-models",
            },
            {
              label: "Types",
              slug: "api-reference/types",
            },
            {
              label: "Response Codes",
              slug: "api-reference/response-codes",
            },
          ],
        },
        {
          collapsed: true,
          label: "Endpoints",
          items: [
            {
              label: "Armors",
              slug: "endpoints/armors",
            },
            {
              label: "Tools",
              slug: "endpoints/tools",
            },
            {
              label: "Weapons",
              slug: "endpoints/weapons",
            },
            {
              label: "Entities",
              slug: "endpoints/entities",
            },
            {
              label: "Episodes",
              slug: "endpoints/episodes",
            },
            {
              label: "Items",
              slug: "endpoints/items",
            },
            {
              label: "Pets",
              slug: "endpoints/pets",
            },
            {
              label: "Projects",
              slug: "endpoints/projects",
            },
            {
              label: "SVSG",
              slug: "endpoints/svsg",
            },
            {
              label: "CALC",
              slug: "endpoints/calc",
            },
            {
              label: "Without Category",
              slug: "endpoints/without-category",
            },
          ],
        },
        {
          label: "Reference",
          autogenerate: { directory: "reference" },
        },
      ],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
