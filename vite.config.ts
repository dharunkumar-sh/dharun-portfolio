import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    allowedHosts: ["unwoven-unsworn-vitally.ngrok-free.dev"],
    headers: {
      "X-Robots-Tag": "index, follow",
    },
  },
  preview: {
    allowedHosts: ["unwoven-unsworn-vitally.ngrok-free.dev"],
    headers: {
      "X-Robots-Tag": "index, follow",
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          "framer-motion": ["framer-motion"],
          "ui-vendor": ["lucide-react", "react-hot-toast"],
          "charts-vendor": ["recharts"],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
});
