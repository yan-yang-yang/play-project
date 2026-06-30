import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "@legacy": fileURLToPath(new URL("../admin/src", import.meta.url))
    }
  },
  server: {
    port: 5176,
    strictPort: true,
    fs: {
      allow: [fileURLToPath(new URL("../..", import.meta.url))]
    },
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true
      }
    }
  }
});
