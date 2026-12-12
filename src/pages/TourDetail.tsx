import { useMemo } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  MapPin,
  Mountain,
  Users,
  X,
} from 'lucide-react'
import useSeo from '../hooks/useSeo'
import JsonLd from '../components/JsonLd'
import { EXPERIENCE_PRICES } from '../data/experiencePrices'
import {
  getTourBySlug,
  getTourCopy,
  getTourHeroPhoto,
  getTourUi,
  TOURS,
  type Tour,
} from '../data/tours'

const WHATSAPP_URL = 'https://wa.me/50689857750'

/** Blue Falls has its own price but stays grouped with the other waterfall tours. */
const tourGroup = (priceKey: string) => (priceKey === 'blueFalls' ? 'waterfalls' : priceKey)

const BIRD_SPECIES = [
  ['Black-faced Solitaire', 'Solitario carinegro', 'Myadestes melanops'],
  ['Slaty-backed Nightingale-Thrush', 'Solitario dorsiplomizo', 'Catharus fuscater'],
  ['Gray-breasted Wood-Wren', 'Cucarachero pechigrís', 'Henicorhina leucophrys'],
  ['Chestnut-capped Brushfinch', 'Chincol gorgicastaño', 'Arremon brunneinucha'],
  ['Golden-browed Chlorophonia', 'Clorofonia cejidorada', 'Chlorophonia callophrys'],
  ['Olive-striped Flycatcher', 'Mosquerito oliváceo rayado', 'Mionectes olivaceus'],
  ['Scale-crested Pygmy-Tyrant', 'Tirano pigmeo crestiescamoso', 'Lophotriccus pileatus'],
  ['Black Guan', 'Pava negra', 'Chamaepetes unicolor'],
  ['Resplendent Quetzal', 'Quetzal resplandeciente', 'Pharomachrus mocinno'],
  ['Fiery-throated Hummingbird', 'Colibrí gorjiacintado', 'Panterpe insignis'],
  ['Volcano Hummingbird', 'Colibrí volcanero', 'Selasphorus flammula'],
  ['Violet Sabrewing', 'Gran colibrí coronado', 'Campylopterus hemileucurus'],
  ['Northern Emerald-Toucanet', 'Tucancillo verde', 'Aulacorhynchus prasinus'],
  ['Coppery-headed Emerald', 'Esmeralda cabecicobriza', 'Microchera cupreiceps'],
] as const

function BirdwatchingSections({ language }: { language: string }) {
  const isSpanish = language.startsWith('es')

  if (isSpanish) {
    return (
      <section className="py-20 lg:py-28 px-6 lg:px-12 bg-wp-cream" aria-labelledby="birds-bajos-del-toro">
        <div className="max-w-7xl mx-auto">
          <p className="micro-label text-wp-yellow mb-4">AVES DE LA REGIÓN</p>
          <h2 id="birds-bajos-del-toro" className="headline-md text-wp-forest mb-6">Aves de Bajos del Toro, Costa Rica</h2>
          <p className="body-text text-graytext max-w-4xl mb-10">
            El avistamiento en Bajos del Toro ofrece la oportunidad de explorar una comunidad de aves de montaña diversa. Los registros de eBird y las observaciones aportadas por observadores documentan una variedad de especies en los bosques montanos y hábitats cercanos. La presencia y frecuencia varían según el lugar, la temporada, el clima y las condiciones.
          </p>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white p-7 lg:p-8">
              <h3 className="font-display font-bold text-xl text-wp-forest mb-4">Referencia regional de eBird</h3>
              <p className="text-sm leading-relaxed text-graytext mb-5">
                Consulta el área regional <strong>PN Juan Castro Blanco–Bajos del Toro, Alajuela, Costa Rica</strong>. La siguiente lista está compuesta por especies candidatas propuestas para investigación regional, no por un listado vigente garantizado para cada ruta. Confirma cada especie en eBird antes de planificar una búsqueda específica.
              </p>
              <a
                href="https://ebird.org/hotspot/L3608284"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-wp-yellow font-medium"
              >
                Ver registros de eBird <ArrowRight size={16} aria-hidden="true" />
              </a>
              <p className="mt-4 text-xs text-graytext/70">Datos consultados el 11 de diciembre de 2026. Los totales numéricos no se muestran porque no pudieron verificarse públicamente en esta consulta.</p>
            </div>

            <div className="bg-white p-7 lg:p-8">
              <h3 className="font-display font-bold text-xl text-wp-forest mb-4">Hábitats de observación</h3>
              <ul className="space-y-3 text-sm text-graytext">
                <li><strong>Bosque nublado montano:</strong> aves de sotobosque, dosel y especialistas de montaña.</li>
                <li><strong>Bordes y bosque secundario:</strong> tangaras, mosqueros, colibríes y especies oportunistas.</li>
                <li><strong>Quebradas y ríos:</strong> aves asociadas a agua, zonas húmedas y corredores forestales.</li>
                <li><strong>Paisajes rurales:</strong> jardines, cercas vivas y áreas agrícolas que conectan fragmentos de bosque.</li>
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <h3 className="font-display font-bold text-xl text-wp-forest mb-5">Especies regionales candidatas</h3>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {BIRD_SPECIES.map(([english, spanish, scientific]) => (
                <li key={scientific} className="bg-white px-5 py-4">
                  <span className="block font-display font-semibold text-wp-forest">{spanish}</span>
                  <span className="block text-sm text-graytext">{english}</span>
                  <em className="block text-xs text-graytext/70 mt-1">{scientific}</em>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-graytext/80 max-w-4xl">
              Esta es una lista regional para orientar la conversación científica, no una lista actual verificada de especies observadas en cada recorrido. Ninguna especie se garantiza.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-display font-bold text-xl text-wp-forest mb-4">Observación responsable</h3>
              <ul className="space-y-2 text-sm text-graytext">
                <li>• Respetar la fauna y mantener una distancia prudente.</li>
                <li>• Evitar reproducción excesiva de cantos o llamadas de aves.</li>
                <li>• No acercarse a nidos ni áreas de reproducción.</li>
                <li>• Permanecer en senderos autorizados y no alimentar aves.</li>
                <li>• Apoyar la educación ambiental y la conservación local.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-display font-bold text-xl text-wp-forest mb-4">Opciones personalizadas</h3>
              <p className="text-sm leading-relaxed text-graytext">
                Consulta sobre recorridos de medio día, día completo, experiencias privadas, fotografía de aves, transporte cuando esté disponible y combinaciones personalizadas con caminatas y cataratas.
              </p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 lg:py-28 px-6 lg:px-12 bg-wp-cream" aria-labelledby="birds-bajos-del-toro">
      <div className="max-w-7xl mx-auto">
        <p className="micro-label text-wp-yellow mb-4">REGIONAL BIRD LIFE</p>
        <h2 id="birds-bajos-del-toro" className="headline-md text-wp-forest mb-6">Birds of Bajos del Toro, Costa Rica</h2>
        <p className="body-text text-graytext max-w-4xl mb-10">
          Birdwatching in Bajos del Toro offers opportunities to explore a diverse highland bird community. Records from eBird and observations contributed by birdwatchers document a variety of species across mountain forests and surrounding habitats. Species presence and observation frequency vary with location, season, weather and habitat conditions.
        </p>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white p-7 lg:p-8">
            <h3 className="font-display font-bold text-xl text-wp-forest mb-4">Primary eBird reference</h3>
            <p className="text-sm leading-relaxed text-graytext mb-5">
              Explore the regional area <strong>PN Juan Castro Blanco–Bajos del Toro, Alajuela, Costa Rica</strong>. The list below is a candidate regional species list for further verification, not a confirmed current checklist for every Wild Path route.
            </p>
            <a
              href="https://ebird.org/hotspot/L3608284"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-wp-yellow font-medium"
            >
              Explore eBird records <ArrowRight size={16} aria-hidden="true" />
            </a>
            <p className="mt-4 text-xs text-graytext/70">Data review date: December 11, 2026. Numerical totals are omitted because they could not be verified through public retrieval during this update.</p>
          </div>

          <div className="bg-white p-7 lg:p-8">
            <h3 className="font-display font-bold text-xl text-wp-forest mb-4">Birdwatching habitats</h3>
            <ul className="space-y-3 text-sm text-graytext">
              <li><strong>Montane cloud forest:</strong> understory, canopy and mountain-specialist birds.</li>
              <li><strong>Forest edges and secondary forest:</strong> tanagers, flycatchers, hummingbirds and edge species.</li>
              <li><strong>Mountain streams and rivers:</strong> birds associated with water and forest corridors.</li>
              <li><strong>Rural landscapes:</strong> gardens, live fences and agricultural areas connecting forest fragments.</li>
            </ul>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="font-display font-bold text-xl text-wp-forest mb-5">Candidate regional species</h3>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {BIRD_SPECIES.map(([english, spanish, scientific]) => (
              <li key={scientific} className="bg-white px-5 py-4">
                <span className="block font-display font-semibold text-wp-forest">{english}</span>
                <span className="block text-sm text-graytext">{spanish}</span>
                <em className="block text-xs text-graytext/70 mt-1">{scientific}</em>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-graytext/80 max-w-4xl">
            This list is a regional reference for birdwatching planning, not a verified checklist for every tour route or a guarantee of sightings.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-display font-bold text-xl text-wp-forest mb-4">Responsible birdwatching</h3>
            <ul className="space-y-2 text-sm text-graytext">
              <li>• Respect wildlife and maintain a suitable distance.</li>
              <li>• Avoid playback or excessive use of bird calls.</li>
              <li>• Do not approach nests or breeding areas.</li>
              <li>• Stay on authorized trails and never feed wild birds.</li>
              <li>• Support environmental education and local conservation awareness.</li>
            </ul>
          </div>
          <div>
            <h3 className="font-display font-bold text-xl text-wp-forest mb-4">Customized experiences</h3>
            <p className="text-sm leading-relaxed text-graytext">
              Ask about half-day or full-day birdwatching, private guided experiences, bird photography outings, transportation when available and itineraries combining birdwatching with waterfall hikes.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * Old and alternate tour URLs kept as client-side fallbacks. The production
 * site also returns real 301 redirects from public/_redirects.
 */
const LEGACY_TOUR_REDIRECTS: Record<string, string> = {
  'vuelta-del-canon': '/tours/vuelta-del-canon-waterfall-hike-bajos-del-toro',
  'cataratas-celestes': '/tours/blue-falls-waterfall-tour-bajos-del-toro',
  'catarata-del-toro-waterfall': '/tours/catarata-del-toro-waterfall-tour',
  'catarata-tesoro-escondido': '/tours/tesoro-escondido-waterfall-tour-bajos-del-toro',
  'caminata-nocturna': '/tours/night-walk-tour-bajos-del-toro',
  'night-walk-in-bajos-del-toro': '/tours/night-walk-tour-bajos-del-toro',

  // Previous canonical slugs.
  'blue-falls-costa-rica': '/tours/blue-falls-waterfall-tour-bajos-del-toro',
  'catarata-del-toro': '/tours/catarata-del-toro-waterfall-tour',
  'vuelta-del-canon-waterfall-hike': '/tours/vuelta-del-canon-waterfall-hike-bajos-del-toro',
  'tesoro-escondido': '/tours/tesoro-escondido-waterfall-tour-bajos-del-toro',
  'rio-agrio-dino-land': '/tours/rio-agrio-dino-land-tour-bajos-del-toro',
  'night-walk-bajos-del-toro': '/tours/night-walk-tour-bajos-del-toro',
  'avistamiento-de-aves': '/tours/birdwatching-tour-bajos-del-toro',
  'senderismo-naturaleza': '/tours/nature-wildlife-hiking-tour-bajos-del-toro',
  'guia-naturalista': '/tours/nature-wildlife-hiking-tour-bajos-del-toro',
  'private-naturalist-guide-bajos-del-toro': '/tours/nature-wildlife-hiking-tour-bajos-del-toro',
  'cocina-tradicional': '/tours/traditional-cooking-experience-bajos-del-toro',
}

function TourContent({ tour }: { tour: Tour }) {
  const { i18n } = useTranslation()
  const language = i18n.language || 'en'
  const copy = getTourCopy(tour, language)
  const ui = getTourUi(language)
  const price = EXPERIENCE_PRICES[tour.priceKey]
  const numericPrice = price.replace(/[^\d.]/g, '')
  const heroPhoto = getTourHeroPhoto(tour)
  const bookLabel = copy.bookLabel ?? ui.book
  const contactLabel = copy.contactLabel ?? ui.contact

  useSeo({
    title: copy.seoTitle,
    description: copy.seoDescription,
    image: `https://wildpath.lat${heroPhoto}`,
    imageAlt: copy.heroImageAlt ?? copy.photoAlts[0],
    canonicalPath: `/tours/${tour.slug}`,
  })

  const jsonLd = useMemo(() => {
    const pageUrl = `https://wildpath.lat/tours/${tour.slug}`
    const schemaImages = [heroPhoto, ...tour.photos.filter((photo) => photo !== heroPhoto)]
    const trip: Record<string, unknown> = {
      '@type': 'TouristTrip',
      '@id': `${pageUrl}#trip`,
      url: pageUrl,
      name: copy.name,
      description: copy.shortDescription,
      image: schemaImages.map((photo) => `https://wildpath.lat${photo}`),
      provider: { '@id': 'https://wildpath.lat/#business' },
      offers: {
        '@type': 'Offer',
        url: pageUrl,
        price: numericPrice,
        priceCurrency: 'USD',
        description: `${price} ${ui.pricePerPerson}`,
      },
    }

    const destinationName = tour.schema?.destinationName ?? tour.destinationName
    if (destinationName) {
      trip.touristType = 'Hiking'
      trip.destination = {
        '@type': 'Place',
        name: destinationName,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bajos del Toro',
          addressRegion: 'Alajuela',
          addressCountry: 'CR',
        },
      }
    }

    if (tour.schema) {
      trip.tripDuration = {
        '@type': 'QuantitativeValue',
        value: tour.schema.durationHours,
        unitCode: 'HUR',
      }
    }

    const properties: Record<string, unknown>[] = []
    if (tour.schema?.distanceKm !== undefined) {
      properties.push({ '@type': 'PropertyValue', name: 'Distance', value: `${tour.schema.distanceKm} km` })
    }
    if (tour.schema?.elevationGainM !== undefined) {
      properties.push({ '@type': 'PropertyValue', name: 'Elevation gain', value: `${tour.schema.elevationGainM} m` })
    }
    if (tour.schema?.elevationDescentM !== undefined) {
      properties.push({ '@type': 'PropertyValue', name: 'Elevation descent', value: `${tour.schema.elevationDescentM} m` })
    }
    if (tour.schema?.difficulty) {
      properties.push({ '@type': 'PropertyValue', name: 'Difficulty', value: tour.schema.difficulty })
    }
    if (tour.schemaFacts?.length) {
      properties.push(
        ...tour.schemaFacts.map((fact) => ({
          '@type': 'PropertyValue',
          name: fact.label,
          value: fact.value,
        }))
      )
    }
    if (properties.length) trip.additionalProperty = properties

    const imageUrls = schemaImages.map((photo) => `https://wildpath.lat${photo}`)
    const address = {
      '@type': 'PostalAddress',
      addressLocality: 'Bajos del Toro',
      addressRegion: 'Alajuela',
      addressCountry: 'CR',
    }

    const webPage: Record<string, unknown> = {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: copy.seoTitle,
      description: copy.seoDescription,
      inLanguage: language.split('-')[0],
      isPartOf: { '@id': 'https://wildpath.lat/#website' },
      breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: `https://wildpath.lat${heroPhoto}`,
        caption: copy.heroImageAlt ?? copy.photoAlts[0],
      },
      mainEntity: { '@id': `${pageUrl}#trip` },
    }

    const attraction = destinationName
      ? {
          '@type': 'TouristAttraction',
          '@id': `${pageUrl}#attraction`,
          name: destinationName,
          description: copy.shortDescription,
          image: imageUrls,
          address,
          touristType: ['Nature lovers', 'Hikers', 'Photographers'],
          isPartOf: {
            '@type': 'Place',
            name: 'Bajos del Toro',
            address,
          },
        }
      : null

    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          '@id': `${pageUrl}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: ui.breadcrumbHome, item: 'https://wildpath.lat/' },
            { '@type': 'ListItem', position: 2, name: ui.breadcrumbExperiences, item: 'https://wildpath.lat/tours' },
            { '@type': 'ListItem', position: 3, name: copy.name, item: pageUrl },
          ],
        },
        webPage,
        trip,
        ...(attraction ? [attraction] : []),
        {
          '@type': 'FAQPage',
          '@id': `${pageUrl}#faq`,
          mainEntity: copy.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: { '@type': 'Answer', text: faq.a },
          })),
        },
      ],
    }
  }, [copy, heroPhoto, language, numericPrice, price, tour, ui])

  const related = useMemo(() => {
    const group = tourGroup(tour.priceKey)
    return [
      ...TOURS.filter((item) => item.slug !== tour.slug && tourGroup(item.priceKey) === group),
      ...TOURS.filter((item) => item.slug !== tour.slug && tourGroup(item.priceKey) !== group),
    ].slice(0, 3)
  }, [tour])

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-wp-forest pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="absolute inset-0">
          <img
            src={heroPhoto}
            srcSet={tour.heroSrcSet}
            sizes="100vw"
            width={1920}
            height={1080}
            alt={copy.heroImageAlt ?? copy.photoAlts[0]}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-wp-forest/80 via-wp-forest/45 to-wp-forest/10" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-white/60 mb-8">
            <Link to="/" className="hover:text-white">{ui.breadcrumbHome}</Link>
            <ChevronRight size={12} aria-hidden="true" />
            <Link to="/tours" className="hover:text-white">{ui.breadcrumbExperiences}</Link>
            <ChevronRight size={12} aria-hidden="true" />
            <span className="text-wp-yellow">{copy.name}</span>
          </nav>
          <div className="max-w-3xl">
            <p className="micro-label text-wp-yellow mb-4 tracking-[0.15em]">{copy.eyebrow}</p>
            <h1 className="headline-md text-white mb-5">{copy.heroTitle ?? copy.name}</h1>
            <p className="text-lg lg:text-xl text-white/80 leading-relaxed mb-8">{copy.heroIntro ?? copy.shortDescription}</p>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">
                {bookLabel}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <Link
                to="/contacto"
                className="inline-flex items-center px-6 py-4 border border-white/50 font-display font-semibold text-sm text-white hover:bg-white/10 transition-colors"
              >
                {contactLabel}
              </Link>
            </div>
            <p className="mt-7 font-display font-bold text-wp-yellow text-lg">
              {price} <span className="font-normal text-sm text-white/70">{ui.pricePerPerson}</span>
            </p>
            {copy.details && (
              <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/20 pt-6 sm:grid-cols-3">
                {copy.details.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[11px] uppercase tracking-wide text-white/50">{fact.label}</dt>
                    <dd className="mt-1 font-display font-semibold text-sm text-white">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </section>

      {/* Overview + details */}
      <section className="py-20 lg:py-28 px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-3">
            <p className="micro-label text-wp-yellow mb-4">{ui.overview}</p>
            <h2 className="headline-md text-wp-forest mb-8">{copy.name}</h2>
            <div className="space-y-5 body-text text-graytext max-w-3xl">
              {copy.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>

            {copy.storyPhoto && (
              <figure className="mt-10 max-w-3xl overflow-hidden bg-wp-cream">
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={copy.storyPhoto}
                    alt={copy.storyImageAlt ?? copy.photoAlts[0]}
                    width={1200}
                    height={675}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                {copy.storyCaption && (
                  <figcaption className="px-5 py-4 text-sm text-graytext">{copy.storyCaption}</figcaption>
                )}
              </figure>
            )}

            <h3 className="font-display font-bold text-xl text-wp-forest mt-12 mb-5">{ui.highlights}</h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {copy.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3 text-sm text-graytext bg-wp-cream px-4 py-3">
                  <Check size={16} className="text-wp-yellow mt-0.5 shrink-0" aria-hidden="true" />
                  {highlight}
                </li>
              ))}
            </ul>

            <h3 className="font-display font-bold text-xl text-wp-forest mt-12 mb-5">{ui.whatToBring}</h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {copy.whatToBring.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-graytext">
                  <Check size={14} className="text-wp-yellow mt-0.5 shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            {copy.whatToBringNote && (
              <p className="mt-4 text-sm leading-relaxed text-graytext/80 max-w-3xl">
                {copy.whatToBringNote}
              </p>
            )}
          </div>

          <aside className="lg:col-span-2">
            <div className="bg-wp-cream p-7 lg:p-8 sticky top-28">
              <h3 className="font-display font-bold text-xl text-wp-forest mb-6">{ui.details}</h3>
              {copy.details ? (
                <dl className="space-y-4">
                  {copy.details.map((fact) => (
                    <div key={fact.label} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 bg-wp-yellow rounded-full mt-2 shrink-0" aria-hidden="true" />
                      <div>
                        <dt className="text-xs uppercase tracking-wide text-graytext">{fact.label}</dt>
                        <dd className="font-display font-semibold text-wp-forest">{fact.value}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              ) : (
                <dl className="space-y-5">
                  <div className="flex items-start gap-3">
                    <Clock size={18} className="text-wp-yellow mt-0.5 shrink-0" aria-hidden="true" />
                    <div><dt className="text-xs uppercase tracking-wide text-graytext">{ui.duration}</dt><dd className="font-display font-semibold text-wp-forest">{copy.duration}</dd></div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mountain size={18} className="text-wp-yellow mt-0.5 shrink-0" aria-hidden="true" />
                    <div><dt className="text-xs uppercase tracking-wide text-graytext">{ui.difficulty}</dt><dd className="font-display font-semibold text-wp-forest">{copy.difficulty}</dd></div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="text-wp-yellow mt-0.5 shrink-0" aria-hidden="true" />
                    <div><dt className="text-xs uppercase tracking-wide text-graytext">{ui.meetingPoint}</dt><dd className="font-display font-semibold text-wp-forest">{copy.meetingPoint}</dd></div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users size={18} className="text-wp-yellow mt-0.5 shrink-0" aria-hidden="true" />
                    <div><dt className="text-xs uppercase tracking-wide text-graytext">{ui.groupSize}</dt><dd className="font-display font-semibold text-wp-forest">{copy.groupSize}</dd></div>
                  </div>
                </dl>
              )}
              {copy.factsNote && (
                <p className="mt-4 text-xs leading-relaxed text-graytext/70">{copy.factsNote}</p>
              )}

              <div className="border-t border-wp-forest/10 mt-7 pt-6">
                <p className="font-display font-bold text-2xl text-wp-forest">
                  {price} <span className="text-sm font-normal text-graytext">{ui.pricePerPerson}</span>
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5">
                <div>
                  <p className="font-display font-bold text-wp-forest mb-2">{ui.included}</p>
                  <ul className="space-y-1.5">
                    {(copy.includedItems ?? ui.includedItems).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-graytext">
                        <Check size={14} className="text-wp-yellow mt-0.5 shrink-0" aria-hidden="true" />{item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-display font-bold text-wp-forest mb-2">{ui.notIncluded}</p>
                  <ul className="space-y-1.5">
                    {(copy.notIncludedItems ?? ui.notIncludedItems).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-graytext">
                        <X size={14} className="text-wp-yellow mt-0.5 shrink-0" aria-hidden="true" />{item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </aside>
        </div>
      </section>

      {tour.slug === 'birdwatching-tour-bajos-del-toro' && (
        <BirdwatchingSections language={language} />
      )}

      {/* Gallery */}
      <section className="py-20 lg:py-28 px-6 lg:px-12 bg-wp-cream">
        <div className="max-w-7xl mx-auto">
          <p className="micro-label text-wp-yellow mb-4">{ui.gallery}</p>
          <h2 className="headline-md text-wp-forest mb-10">{copy.galleryTitle ?? copy.name}</h2>
          <div className={`swipe-track -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:overflow-visible md:px-0 md:pb-0 lg:gap-6 ${tour.photos.length === 1 ? 'md:grid-cols-1' : tour.photos.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
            {tour.photos.map((photo, index) => (
              <figure key={photo} className="min-w-[85%] snap-center bg-white shadow-card overflow-hidden md:min-w-0">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={photo}
                    srcSet={tour.photoSrcSets?.[index]}
                    sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                    width={960}
                    height={540}
                    alt={copy.photoAlts[index]}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-5 flex items-start gap-3">
                  <span className="font-display font-bold text-wp-yellow text-sm">0{index + 1}</span>
                  <span className="text-sm text-graytext">{copy.photoCaptions[index]}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28 px-6 lg:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="micro-label text-wp-yellow mb-4">FAQ</p>
          <h2 className="headline-md text-wp-forest mb-10">{ui.faq}</h2>
          <div className="border-t border-wp-forest/10">
            {copy.faqs.map((faq) => (
              <details key={faq.q} className="group border-b border-wp-forest/10 py-5">
                <summary className="cursor-pointer list-none font-display font-semibold text-wp-forest flex items-start justify-between gap-4 marker:hidden">
                  {faq.q}
                  <span className="text-wp-yellow text-xl leading-none" aria-hidden="true">+</span>
                </summary>
                <p className="text-sm leading-relaxed text-graytext mt-3 pr-6">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related tours */}
      <section className="py-20 lg:py-28 px-6 lg:px-12 bg-wp-cream">
        <div className="max-w-7xl mx-auto">
          <h2 className="headline-md text-wp-forest mb-10">{ui.related}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((item) => {
              const relatedCopy = getTourCopy(item, language)
              return (
                <Link key={item.slug} to={`/tours/${item.slug}`} className="group bg-white shadow-card overflow-hidden">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={item.photos[0]}
                      alt={relatedCopy.photoAlts[0]}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display font-bold text-lg text-wp-forest mb-2">{relatedCopy.name}</h3>
                    <p className="text-sm text-graytext mb-4">{relatedCopy.shortDescription}</p>
                    <span className="inline-flex items-center gap-2 text-wp-yellow font-medium text-sm">
                      {ui.book}
                      <ArrowRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
          <div className="text-center mt-12">
            <Link to="/tours" className="btn-primary inline-flex items-center gap-2">
              {ui.allTours}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {copy.relatedLinks && (
        <section className="py-16 lg:py-20 px-6 lg:px-12 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="headline-md text-wp-forest mb-8">{ui.exploreMore}</h2>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {copy.relatedLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="flex items-center justify-between gap-4 border border-wp-forest/10 bg-wp-cream px-5 py-4 text-sm font-display font-semibold text-wp-forest hover:border-wp-yellow transition-colors"
                  >
                    {link.label}
                    <ArrowRight size={16} className="text-wp-yellow shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="py-20 lg:py-24 px-6 lg:px-12 bg-wp-forest">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="headline-md text-white mb-6">{copy.name}</h2>
          <p className="body-text text-white/70 mb-9">{copy.ctaText ?? copy.shortDescription}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center justify-center gap-2">
              {bookLabel}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link to="/contacto" className="inline-flex items-center justify-center px-8 py-4 border border-white/50 font-display font-semibold text-sm text-white hover:bg-white/10 transition-colors">
              {contactLabel}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default function TourDetail() {
  const { slug } = useParams()

  const legacyTarget = slug ? LEGACY_TOUR_REDIRECTS[slug] : undefined
  if (legacyTarget) {
    return <Navigate to={legacyTarget} replace />
  }

  const tour = getTourBySlug(slug)

  if (!tour) {
    return <Navigate to="/tours" replace />
  }

  return <TourContent tour={tour} />
}
