import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import i18n from './i18n'
import { HOME_CONTENT } from './data/homeContent'
import { getTourBySlug, getTourCopy, getTourHeroPhoto } from './data/tours'

export type PrerenderHead = {
  title: string
  description: string
  image: string
  imageAlt: string
  canonical: string
}

/** Head tags for the statically generated English snapshot. */
export function getHead(url: string): PrerenderHead {
  if (url === '/') {
    return {
      title: HOME_CONTENT.en.seo.title,
      description: HOME_CONTENT.en.seo.description,
      image: 'https://wildpath.lat/images/hero_cloud_forest.jpg',
      imageAlt: HOME_CONTENT.en.hero.imageAlt,
      canonical: 'https://wildpath.lat/',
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

  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  )
}
