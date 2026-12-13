import { renderToReadableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import i18n from './i18n'
import { HOME_CONTENT } from './data/homeContent'
import { QUICK_ANSWERS_SEO } from './data/quickAnswers'
import { getPageSeo } from './data/pageSeo'
import { getBlogPosts } from './data/blogPosts'
import { getTourBySlug, getTourCopy, getTourHeroPhoto } from './data/tours'

export type PrerenderHead = {
  title: string
  description: string
  image: string
  imageAlt: string
  canonical: string
}

const SITE_URL = 'https://wildpath.lat'
const SITE_NAME = 'Wild Path Costa Rica'

const absoluteImage = (path: string) =>
  path.startsWith('http') ? path : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`

/**
 * Mirrors the title composition in `useSeo` so the prerendered HTML and the
 * hydrated client agree. Titles that already include a brand separator are
 * left untouched.
 */
const composeTitle = (title: string) =>
  title.includes('|') ? title : `${title} | ${SITE_NAME}`

/** Head tags for the statically generated English snapshot. */
export function getHead(url: string): PrerenderHead {
  if (url === '/') {
    return {
      title: HOME_CONTENT.en.seo.title,
      description: HOME_CONTENT.en.seo.description,
      image: `${SITE_URL}/images/hero-1.jpeg`,
      imageAlt: HOME_CONTENT.en.hero.imageAlt,
      canonical: `${SITE_URL}/`,
    }
  }

  if (url === '/tours') {
    const seo = getPageSeo('tours', 'en')
    return {
      ...seo,
      image: `${SITE_URL}/images/exp-bosque.jpg`,
      imageAlt: 'Cloud forest in Bajos del Toro, Costa Rica',
      canonical: `${SITE_URL}/tours`,
    }
  }

  if (url === '/contacto') {
    const seo = getPageSeo('contact', 'en')
    return {
      ...seo,
      image: `${SITE_URL}/images/contact-hero.jpg`,
      imageAlt: 'Contact Wild Path Costa Rica',
      canonical: `${SITE_URL}/contacto`,
    }
  }

  if (url === '/inspiracion') {
    const seo = getPageSeo('inspiration', 'en')
    return {
      ...seo,
      image: `${SITE_URL}/images/pkg-hero.jpg`,
      imageAlt: 'Travel inspiration in Costa Rica',
      canonical: `${SITE_URL}/inspiracion`,
    }
  }

  if (url === '/quick-answers') {
    const seo = getPageSeo('quickAnswers', 'en')
    return {
      ...seo,
      image: QUICK_ANSWERS_SEO.image,
      imageAlt: QUICK_ANSWERS_SEO.imageAlt,
      canonical: `${SITE_URL}/quick-answers`,
    }
  }

  if (url === '/nosotros') {
    const seo = getPageSeo('about', 'en')
    return {
      ...seo,
      image: `${SITE_URL}/images/about-hero.jpg`,
      imageAlt: 'Wild Path Costa Rica naturalist guides in Bajos del Toro',
      canonical: `${SITE_URL}/nosotros`,
    }
  }

  if (url === '/galeria') {
    const seo = getPageSeo('gallery', 'en')
    return {
      ...seo,
      image: `${SITE_URL}/images/gal-bosque.jpg`,
      imageAlt: 'Cloud forest and wildlife photography from Bajos del Toro, Costa Rica',
      canonical: `${SITE_URL}/galeria`,
    }
  }

  if (url === '/blog') {
    const seo = getPageSeo('blog', 'en')
    return {
      ...seo,
      image: `${SITE_URL}/images/blog-hero.jpg`,
      imageAlt: 'Bajos del Toro and Costa Rica travel guides',
      canonical: `${SITE_URL}/blog`,
    }
  }

  if (url === '/terminos') {
    const seo = getPageSeo('terms', 'en')
    return {
      ...seo,
      image: `${SITE_URL}/images/hero-1.jpeg`,
      imageAlt: 'Wild Path Costa Rica',
      canonical: `${SITE_URL}/terminos`,
    }
  }

  if (url === '/cancelacion') {
    const seo = getPageSeo('cancellation', 'en')
    return {
      ...seo,
      image: `${SITE_URL}/images/hero-1.jpeg`,
      imageAlt: 'Wild Path Costa Rica',
      canonical: `${SITE_URL}/cancelacion`,
    }
  }

  if (url.startsWith('/blog/')) {
    const slug = url.split('/')[2]
    const post = getBlogPosts('en')[slug]
    if (!post) throw new Error(`No blog post found for ${url}`)
    return {
      title: composeTitle(post.title),
      description: post.excerpt,
      image: absoluteImage(post.image),
      imageAlt: post.title,
      canonical: `${SITE_URL}${url}`,
    }
  }

  const slug = url.split('/')[2]
  const tour = getTourBySlug(slug)
  if (!tour) throw new Error(`No tour found for ${url}`)
  const copy = getTourCopy(tour, 'en')

  return {
    title: copy.seoTitle,
    description: copy.seoDescription,
    image: `${SITE_URL}${getTourHeroPhoto(tour)}`,
    imageAlt: copy.heroImageAlt ?? copy.photoAlts[0],
    canonical: `${SITE_URL}${url}`,
  }
}

/**
 * Server-side snapshot used only at build time. It produces crawlable HTML for
 * every public page; the browser still hydrates the normal client app afterwards.
 */
export async function render(url: string): Promise<string> {
  if (i18n.language !== 'en') {
    await i18n.changeLanguage('en')
  }

  const stream = await renderToReadableStream(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
    {
      onError(error) {
        console.error('SSR render error:', error)
      },
    }
  )

  // Wait for lazy route chunks and Suspense boundaries before taking the snapshot.
  await stream.allReady
  return await new Response(stream).text()
}
