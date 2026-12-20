import { readFileSync, writeFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

const rawBase = process.env.VITE_BASE_PATH || "/";
const base = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;

export default defineConfig({
  base,
  define: {
    __APP_BUILD__: JSON.stringify(new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC"),
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "prompt",
      useCredentials: false,
      includeAssets: [
        "favicon-16x16.png",
        "favicon-32x32.png",
        "apple-touch-icon.png",
        "icons/icon-192.png",
        "icons/icon-512.png",
        "images/logo.webp",
        "images/logo.jpg",
      ],
      manifest: {
        name: "UK Offline Survival Guide (Survival-DB)",
        short_name: "UK Survival",
        description:
          "Offline UK and Ireland survival encyclopedia with a tactical map, off-grid comms, medical, medicines, coastal, plant, and fungi libraries.",
        theme_color: "#10140f",
        background_color: "#10140f",
        display: "standalone",
        start_url: base,
        scope: base,
        lang: "en-GB",
        icons: [
          {
            src: `${base}icons/icon-192.png`,
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: `${base}icons/icon-512.png`,
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,mjs,css,html,svg,png,jpg,jpeg,webp,ico,woff,woff2,json,webmanifest}"],
        maximumFileSizeToCacheInBytes: 12 * 1024 * 1024,
        navigateFallback: `${base}index.html`,
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: /[?&]reachability=/,
            handler: "NetworkOnly",
          },
        ],
      },
    }),
    {
      name: "single-manifest-link",
      closeBundle() {
        const file = "dist/index.html";
        const html = readFileSync(file, "utf8");
        const tags = html.match(/<link rel="manifest"[^>]*>/g) ?? [];
        if (tags.length === 0) return;
        let kept = false;
        const next = html.replace(/\s*<link rel="manifest"[^>]*>/g, (tag) => {
          if (kept) return "";
          kept = true;
          return tag.replace(/\s*crossorigin(?:=(?:"[^"]*"|'[^']*'))?/, "");
        });
        writeFileSync(file, next);
      },
    },
  ],
});
