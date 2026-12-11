import { renderToReadableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import i18n from './i18n'
import { HOME_CONTENT } from './data/homeContent'
import { QUICK_ANSWERS_JSON_LD, QUICK_ANSWERS_SEO } from './data/quickAnswers'
import { getTourBySlug, getTourCopy, getTourHeroPhoto } from './data/tours'

export type PrerenderHead = {
  title: string
  description: string
  image: string
  imageAlt: string
  canonical: string
  jsonLd?: Record<string, unknown>
}

/** Head tags for the statically generated English snapshot. */
export function getHead(url: string): PrerenderHead {
  if (url === '/') {
    return {
      title: HOME_CONTENT.en.seo.title,
      description: HOME_CONTENT.en.seo.description,
      image: 'https://wildpath.lat/images/hero-1.jpeg',
      imageAlt: HOME_CONTENT.en.hero.imageAlt,
      canonical: 'https://wildpath.lat/',
    }
  }

  if (url === '/tours') {
    return {
      title: 'Tours in Bajos del Toro, Costa Rica | Wild Path',
      description:
        'Explore waterfalls, cloud forest hikes, birdwatching, night walks and cultural experiences in Bajos del Toro, Costa Rica with local naturalist guides.',
      image: 'https://wildpath.lat/images/exp-bosque.jpg',
      imageAlt: 'Cloud forest in Bajos del Toro, Costa Rica',
      canonical: 'https://wildpath.lat/tours',
    }
  }

  if (url === '/contacto') {
    return {
      title: 'Contact | Wild Path',
      description:
        'Book your free call and we’ll show you how we can design your perfect experience in Costa Rica.',
      image: 'https://wildpath.lat/images/contact-hero.jpg',
      imageAlt: 'Contact Wild Path',
      canonical: 'https://wildpath.lat/contacto',
    }
  }

  if (url === '/inspiracion') {
    return {
      title: 'Inspiration for your trip | Wild Path',
      description:
        '7 themed experiences designed based on what travelers seek in Costa Rica.',
      image: 'https://wildpath.lat/images/pkg-hero.jpg',
      imageAlt: 'Travel inspiration in Costa Rica',
      canonical: 'https://wildpath.lat/inspiracion',
    }
  }

  if (url === '/quick-answers') {
    return {
      title: QUICK_ANSWERS_SEO.title,
      description: QUICK_ANSWERS_SEO.description,
      image: QUICK_ANSWERS_SEO.image,
      imageAlt: QUICK_ANSWERS_SEO.imageAlt,
      canonical: QUICK_ANSWERS_SEO.canonical,
      jsonLd: QUICK_ANSWERS_JSON_LD,
    }
  }

  const slug = url.split('/')[2]
  const tour = getTourBySlug(slug)
  if (!tour) throw new Error(`No tour found for ${url}`)
  const copy = getTourCopy(tour, 'en')

  return {
    title: copy.seoTitle,
    description: copy.seoDescription,
    image: `https://wildpath.lat${getTourHeroPhoto(tour)}`,
    imageAlt: copy.heroImageAlt ?? copy.photoAlts[0],
    canonical: `https://wildpath.lat${url}`,
  }
}

/**
 * Server-side snapshot used only at build time. It produces crawlable HTML for
 * the homepage and every dedicated tour page; the browser still hydrates the
 * normal client app afterwards.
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
