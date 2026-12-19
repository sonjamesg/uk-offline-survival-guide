import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg", "icons/icon-192.png", "icons/icon-512.png"],
      manifest: {
        name: "Survival-DB · UK",
        short_name: "Survival-DB UK",
        description:
          "Offline UK survival encyclopedia with medical, medicines, coastal, plant, and fungi libraries, and a field toolkit.",
        theme_color: "#10140f",
        background_color: "#10140f",
        display: "standalone",
        start_url: "/",
        scope: "/",
        lang: "en-GB",
        icons: [
          {
            src: "/icons/icon-192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any",
          },
          {
            src: "/icons/icon-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,mjs,css,html,svg,png,jpg,jpeg,webp,ico,woff,woff2,json,webmanifest}"],
        maximumFileSizeToCacheInBytes: 12 * 1024 * 1024,
        navigateFallback: "/index.html",
      },
    }),
  ],
});
