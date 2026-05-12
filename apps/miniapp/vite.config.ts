import { defineConfig } from "vite";
import uniPlugin from "@dcloudio/vite-plugin-uni";

const uni = typeof uniPlugin === "function" ? uniPlugin : (uniPlugin as unknown as { default: typeof uniPlugin }).default;

export default defineConfig({
  plugins: [uni()],
  server: {
    host: "0.0.0.0",
    port: 9000
  }
});
