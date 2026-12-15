import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "waku/config";

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
    resolve: { tsconfigPaths: true },
    environments: {
      // The server refers to jacketui's "use client" modules one file at a time, so the
      // browser must load them unbundled too, or it gets two copies of each.
      client: { optimizeDeps: { exclude: ["@torthu/jacketui-components"] } },
    },
  },
});
