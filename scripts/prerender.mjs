import { createServer } from 'vite'
import fs from 'node:fs/promises'
import path from 'node:path'

// HTML is regenerated for every public route. `scripts/generate-sitemap.mjs`
// runs afterwards and is the only step that writes dist/sitemap.xml.

const root = process.cwd()
const dist = path.join(root, 'dist')
const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8')

const toursSource = await fs.readFile(path.join(root, 'src/data/tours.ts'), 'utf8')
const tourSlugs = Array.from(toursSource.matchAll(/\n {4}slug: '([a-z0-9-]+)'/g)).map(
  (match) => match[1]
)
const blogSlugs = (await fs.readdir(path.join(root, 'src/data/blogPosts/posts')))
  .filter((file) => file.endsWith('.ts'))
  .map((file) => file.replace(/\.ts$/, ''))
const routes = [
  '/',
  '/tours',
  '/contacto',
  '/inspiracion',
  '/quick-answers',
  '/nosotros',
  '/galeria',
  '/blog',
  '/terminos',
  '/cancelacion',
  ...tourSlugs.map((slug) => `/tours/${slug}`),
  ...blogSlugs.map((slug) => `/blog/${slug}`),
]

// Legacy URLs are handled by public/_redirects with real 301 responses.

const server = await createServer({
  root,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'warn',
})

try {
  const { render, getHead } = await server.ssrLoadModule('/src/entry-server.tsx')

  if (!template.includes('<div id="root"></div>')) {
    throw new Error('Root container not found in dist/index.html')
  }

  const escape = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  const replaceAttr = (source, regex, value) => {
    if (!regex.test(source)) throw new Error(`Missing head tag: ${regex}`)
    return source.replace(regex, value)
  }

  for (const url of routes) {
    const appHtml = await render(url)
    const head = getHead(url)
    let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)

    html = replaceAttr(html, /<title>.*?<\/title>/, `<title>${escape(head.title)}</title>`)
    html = replaceAttr(html, /(<meta name="description" content=")[^"]*(")/, `$1${escape(head.description)}$2`)
    html = replaceAttr(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${escape(head.canonical)}$2`)
    html = html.replace(
      /(<link rel="alternate" hreflang="[^"]+" href=")[^"]*(")/g,
      `$1${escape(head.canonical)}$2`
    )
    html = replaceAttr(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${escape(head.canonical)}$2`)
    html = replaceAttr(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${escape(head.title)}$2`)
    html = replaceAttr(html, /(<meta property="og:description" content=")[^"]*(")/, `$1${escape(head.description)}$2`)
    html = replaceAttr(html, /(<meta property="og:image" content=")[^"]*(")/, `$1${escape(head.image)}$2`)
    html = replaceAttr(html, /(<meta property="og:image:alt" content=")[^"]*(")/, `$1${escape(head.imageAlt)}$2`)
    html = replaceAttr(html, /(<meta name="twitter:title" content=")[^"]*(")/, `$1${escape(head.title)}$2`)
    html = replaceAttr(html, /(<meta name="twitter:description" content=")[^"]*(")/, `$1${escape(head.description)}$2`)
    html = replaceAttr(html, /(<meta name="twitter:image" content=")[^"]*(")/, `$1${escape(head.image)}$2`)
    const outputDir = url === '/' ? dist : path.join(dist, url)
    await fs.mkdir(outputDir, { recursive: true })
    await fs.writeFile(path.join(outputDir, 'index.html'), html)
    console.log(`prerendered ${url}`)
  }
} finally {
  await server.close()
}
