import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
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
