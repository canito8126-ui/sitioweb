import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'

// https://vite.dev/config/

export default defineConfig({
  // Absolute asset URLs so prerendered pages still load CSS/JS when served
  // from nested routes such as /tours/night-walk-tour-bajos-del-toro.
  base: '/',
  build: {
    rollupOptions: {
      output: {
        // Split stable libraries into cacheable chunks; keep the homepage bundle small.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (
            id.includes('/node_modules/react/') ||
            id.includes('/node_modules/react-dom/') ||
            id.includes('/node_modules/scheduler/') ||
            id.includes('/node_modules/react-is/')
          ) return 'react'
          if (id.includes('/node_modules/react-router')) return 'router'
          if (id.includes('/node_modules/i18next') || id.includes('/node_modules/react-i18next')) return 'i18n'
          if (id.includes('/node_modules/lucide-react/')) return 'icons'
          if (id.includes('/node_modules/gsap/')) return 'gsap'
          return 'vendor'
        },
      },
    },
  },
  plugins: [
    inspectAttr(),
    react(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
