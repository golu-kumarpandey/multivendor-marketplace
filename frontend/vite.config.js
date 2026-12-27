import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "0.0.0.0",
    port: 5174,
    watch: {
      usePolling: true,
      interval: 100,
    },
  },
  preview: {
    host: "0.0.0.0",
  },
});
