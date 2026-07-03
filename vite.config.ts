import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    server: {
      proxy: {
        "/shopify": {
          target: "https://y3r8x1-ki.myshopify.com",
          changeOrigin: true,
          secure: true,
          rewrite: (path) => path.replace(/^\/shopify/, ""),
        },
      },
    },
  },
});
