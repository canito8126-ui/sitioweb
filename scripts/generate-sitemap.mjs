import fs from 'node:fs/promises'
import path from 'node:path'
import { execFileSync } from 'node:child_process'

/**
 * Generates dist/sitemap.xml after prerendering.
 *
 * The list is explicit so redirect URLs and other non-canonical paths never
 * leak into the sitemap. `lastmod` comes from the last git commit that touched
 * the page's source file, which is more meaningful than stamping every URL with
 * the build timestamp. Priorities are relative, not a promise of ranking.
 */

const root = process.cwd()
const dist = path.join(root, 'dist')
const today = new Date().toISOString().slice(0, 10)

const toursSource = await fs.readFile(path.join(root, 'src/data/tours.ts'), 'utf8')
const tourSlugs = Array.from(toursSource.matchAll(/\n {4}slug: '([a-z0-9-]+)'/g)).map(
  (match) => match[1]
)
const blogSlugs = (await fs.readdir(path.join(root, 'src/data/blogPosts/posts')))
  .filter((file) => file.endsWith('.ts'))
  .map((file) => file.replace(/\.ts$/, ''))

/** @type {{ path: string, source: string, priority: string, changefreq?: string }[]} */
const entries = [
  { path: '/', source: 'src/data/homeContent.ts', priority: '1.0', changefreq: 'weekly' },
  { path: '/tours', source: 'src/pages/Experiences.tsx', priority: '0.9', changefreq: 'weekly' },
  ...tourSlugs.map((slug) => ({
    path: `/tours/${slug}`,
    source: 'src/data/tours.ts',
    priority: '0.8',
    changefreq: 'monthly',
  })),
  { path: '/blog', source: 'src/pages/Blog.tsx', priority: '0.7', changefreq: 'weekly' },
  ...blogSlugs.map((slug) => ({
    path: `/blog/${slug}`,
    source: `src/data/blogPosts/posts/${slug}.ts`,
    priority: '0.7',
    changefreq: 'monthly',
  })),
  { path: '/quick-answers', source: 'src/data/quickAnswers.ts', priority: '0.7', changefreq: 'monthly' },
  { path: '/nosotros', source: 'src/pages/About.tsx', priority: '0.6', changefreq: 'yearly' },
  { path: '/contacto', source: 'src/pages/Contact.tsx', priority: '0.6', changefreq: 'yearly' },
  { path: '/inspiracion', source: 'src/pages/Inspiration.tsx', priority: '0.6', changefreq: 'monthly' },
  { path: '/galeria', source: 'src/pages/Gallery.tsx', priority: '0.5', changefreq: 'yearly' },
  { path: '/terminos', source: 'src/pages/Terms.tsx', priority: '0.3', changefreq: 'yearly' },
  { path: '/cancelacion', source: 'src/pages/Cancellation.tsx', priority: '0.3', changefreq: 'yearly' },
]

const lastmodCache = new Map()
function lastmodFor(source) {
  if (lastmodCache.has(source)) return lastmodCache.get(source)
  let value = today
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', source], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    if (out) value = out
  } catch {
    // Git history is unavailable in some build environments; use the build date.
  }
  lastmodCache.set(source, value)
  return value
}

const escapeXml = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const urls = entries
  .map(
    (entry) => `  <url>
    <loc>https://wildpath.lat${escapeXml(entry.path)}</loc>
    <lastmod>${lastmodFor(entry.source)}</lastmod>
    <changefreq>${entry.changefreq ?? 'monthly'}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

await fs.writeFile(path.join(dist, 'sitemap.xml'), xml)
console.log(`sitemap written: ${entries.length} URLs`)
