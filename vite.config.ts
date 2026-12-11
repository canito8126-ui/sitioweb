import path from "path"
import fs from 'fs'
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'
import Sitemap from 'vite-plugin-sitemap'

// https://vite.dev/config/

// Discover blog slugs at config time and pass them to the sitemap plugin
const postsDir = path.resolve(__dirname, 'src/data/blogPosts/posts')
let blogRoutes: string[] = []
try {
  blogRoutes = fs.readdirSync(postsDir)
    .filter((f) => f.endsWith('.ts'))
    .map((f) => `/blog/${f.replace(/\.ts$/, '')}`)
} catch {
  blogRoutes = []
}

// Discover dedicated tour slugs at config time so new tours enter the sitemap automatically.
const toursFile = fs.readFileSync(path.resolve(__dirname, 'src/data/tours.ts'), 'utf8')
const tourRoutes = Array.from(toursFile.matchAll(/\n {4}slug: '([a-z0-9-]+)'/g)).map(
  (match) => `/tours/${match[1]}`
)

// When the prerender script loads this config through a dev server, skip the
// sitemap plugin. Otherwise closing that server regenerates the sitemap from
// dist and duplicates every prerendered tour URL.
const isPrerender = process.env.PRERENDER === 'true'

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
    ...(isPrerender
      ? []
      : [
          Sitemap({
            hostname: 'https://wildpath.lat',
            dynamicRoutes: [
              // '/' is generated from dist/index.html; listing it here duplicates it.
              '/tours',
              '/inspiracion',
              '/galeria',
              '/blog',
              '/quick-answers',
              '/nosotros',
              '/contacto',
              '/terminos',
              '/cancelacion',
              ...tourRoutes,
              ...blogRoutes,
            ],
            generateRobotsTxt: false,
            // When a custom public/robots.txt is present, prefer that file. If you prefer plugin-generated
            // robots, set generateRobotsTxt: true and configure `robots` below.
            robots: [
              {
                userAgent: '*',
                allow: '/',
              },
            ],
          }),
        ]),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
