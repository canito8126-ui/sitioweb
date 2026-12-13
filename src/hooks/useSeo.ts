import { useEffect, useLayoutEffect } from 'react'

/** Avoid SSR warnings while keeping synchronous head updates in the browser. */
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

type SeoParams = {
  title: string
  description: string
  url?: string
  image?: string
  imageAlt?: string
  canonicalPath?: string
  keywords?: string
  noindex?: boolean
  // Optional title-building pieces per site SEO formula
  targetKeyword?: string
  benefit?: string
}

function upsertMetaTag(attrName: string, attrValue: string, content: string) {
  const el = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null
  if (el) {
    el.content = content
    return
  }

  const meta = document.createElement('meta')
  meta.setAttribute(attrName, attrValue)
  meta.setAttribute('content', content)
  document.head.appendChild(meta)
}

function upsertLinkTag(rel: string, href: string, hreflang?: string) {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`
  let el = document.querySelector(selector) as HTMLLinkElement | null
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    if (hreflang) el.setAttribute('hreflang', hreflang)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function normalizeNonEmpty(value: string, fallback: string) {
  const trimmed = value?.trim()
  return trimmed && trimmed.length > 0 ? trimmed : fallback
}

export default function useSeo({
  title,
  description,
  url,
  image,
  imageAlt,
  canonicalPath,
  keywords,
  noindex = false,
  targetKeyword,
  benefit,
}: SeoParams) {
  useIsomorphicLayoutEffect(() => {
    // Prefer a build-time configured canonical host when available (Vite env),
    // then fall back to the production origin. Using the request origin here
    // would emit a different canonical whenever the site is reached through an
    // alias host (for example www.wildpath.lat).
    const siteBase =
      (import.meta.env && (import.meta.env.VITE_SITE_URL as string)) || 'https://wildpath.lat'
    const finalUrl = url ?? (canonicalPath ? new URL(canonicalPath, siteBase).toString() : window.location.href)

    // Brand name preference (Vite env or fallback)
    const siteName = (import.meta.env && (import.meta.env.VITE_SITE_NAME as string)) || 'Wild Path Costa Rica'

    // Keep titles short and readable. A title that already contains the brand
    // separator is treated as fully composed; other pages get "Title | Brand".
    // `targetKeyword` and `benefit` remain in the API for backwards compatibility,
    // but a truncated description must never be used as a title suffix.
    void targetKeyword
    void benefit
    const trimmedTitle = title.trim()
    const safeTitle = normalizeNonEmpty(
      trimmedTitle.includes('|') ? trimmedTitle : `${trimmedTitle} | ${siteName}`,
      `${siteName} | Tailor-Made Travel Experiences in Costa Rica`
    )

    const safeDescription = normalizeNonEmpty(
      description,
      'Wild Path offers tailor-made travel in Costa Rica — private wildlife, waterfall & cloud forest tours in Bajos del Toro.'
    )

    document.title = safeTitle

    // Standard description
    upsertMetaTag('name', 'description', safeDescription)

    // Keywords (optional, but cheap)
    if (keywords && keywords.trim().length > 0) {
      upsertMetaTag('name', 'keywords', keywords)
    }

    // Robots directive (index/noindex)
    upsertMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')

    // Canonical
    if (finalUrl) {
      upsertLinkTag('canonical', finalUrl)
    }

    // This site serves one URL per page and switches language on the client,
    // so there are no language-specific URLs to advertise. Emitting hreflang
    // tags that all point at the same URL sends conflicting signals, so we
    // deliberately do not create them here.

    // Open Graph
    upsertMetaTag('property', 'og:title', safeTitle)
    upsertMetaTag('property', 'og:description', safeDescription)
    if (image) upsertMetaTag('property', 'og:image', image)
    if (imageAlt) upsertMetaTag('property', 'og:image:alt', imageAlt)
    if (finalUrl) upsertMetaTag('property', 'og:url', finalUrl)
    upsertMetaTag('property', 'og:type', 'website')
    upsertMetaTag('property', 'og:site_name', siteName)

    // Twitter
    upsertMetaTag('name', 'twitter:title', safeTitle)
    upsertMetaTag('name', 'twitter:description', safeDescription)
    if (image) upsertMetaTag('name', 'twitter:image', image)
    if (imageAlt) upsertMetaTag('name', 'twitter:image:alt', imageAlt)
    upsertMetaTag('name', 'twitter:card', 'summary_large_image')
  }, [title, description, url, image, imageAlt, canonicalPath, keywords, noindex, targetKeyword, benefit])
}
