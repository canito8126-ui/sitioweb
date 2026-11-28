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
  getTourUi,
  TOURS,
  type Tour,
} from '../data/tours'

const WHATSAPP_URL = 'https://wa.me/50689857750'

/** Blue Falls has its own price but stays grouped with the other waterfall tours. */
const tourGroup = (priceKey: string) => (priceKey === 'blueFalls' ? 'waterfalls' : priceKey)

function TourContent({ tour }: { tour: Tour }) {
  const { i18n } = useTranslation()
  const language = i18n.language || 'en'
  const copy = getTourCopy(tour, language)
  const ui = getTourUi(language)
  const price = EXPERIENCE_PRICES[tour.priceKey]
  const numericPrice = price.replace(/[^\d.]/g, '')

  useSeo({
    title: copy.seoTitle,
    description: copy.seoDescription,
    image: `https://wildpath.lat${tour.photos[0]}`,
    canonicalPath: `/tours/${tour.slug}`,
  })

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          '@id': `https://wildpath.lat/tours/${tour.slug}#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: ui.breadcrumbHome, item: 'https://wildpath.lat/' },
            { '@type': 'ListItem', position: 2, name: ui.breadcrumbExperiences, item: 'https://wildpath.lat/experiencias' },
            { '@type': 'ListItem', position: 3, name: copy.name, item: `https://wildpath.lat/tours/${tour.slug}` },
          ],
        },
        {
          '@type': 'TouristTrip',
          '@id': `https://wildpath.lat/tours/${tour.slug}#trip`,
          name: copy.name,
          description: copy.shortDescription,
          image: tour.photos.map((photo) => `https://wildpath.lat${photo}`),
          tourOperator: { '@id': 'https://wildpath.lat/#business' },
          offers: {
            '@type': 'Offer',
            price: numericPrice,
            priceCurrency: 'USD',
            description: `${price} ${ui.pricePerPerson}`,
          },
        },
        {
          '@type': 'FAQPage',
          '@id': `https://wildpath.lat/tours/${tour.slug}#faq`,
          mainEntity: copy.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: { '@type': 'Answer', text: faq.a },
          })),
        },
      ],
    }),
    [copy, numericPrice, price, tour, ui]
  )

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
            src={tour.photos[0]}
            alt={copy.photoAlts[0]}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-wp-forest/95 via-wp-forest/75 to-wp-forest/35" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-white/60 mb-8">
            <Link to="/" className="hover:text-white">{ui.breadcrumbHome}</Link>
            <ChevronRight size={12} aria-hidden="true" />
            <Link to="/experiencias" className="hover:text-white">{ui.breadcrumbExperiences}</Link>
            <ChevronRight size={12} aria-hidden="true" />
            <span className="text-wp-yellow">{copy.name}</span>
          </nav>
          <div className="max-w-3xl">
            <p className="micro-label text-wp-yellow mb-4 tracking-[0.15em]">{copy.eyebrow}</p>
            <h1 className="headline-md text-white mb-5">{copy.name}</h1>
            <p className="text-lg lg:text-xl text-white/80 leading-relaxed mb-8">{copy.shortDescription}</p>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">
                {ui.book}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <Link
                to="/contacto"
                className="inline-flex items-center px-6 py-4 border border-white/50 font-display font-semibold text-sm text-white hover:bg-white/10 transition-colors"
              >
                {ui.contact}
              </Link>
            </div>
            <p className="mt-7 font-display font-bold text-wp-yellow text-lg">
              {price} <span className="font-normal text-sm text-white/70">{ui.pricePerPerson}</span>
            </p>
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
                  <span className="w-1.5 h-1.5 bg-wp-yellow rounded-full mt-2 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-2">
            <div className="bg-wp-cream p-7 lg:p-8 sticky top-28">
              <h3 className="font-display font-bold text-xl text-wp-forest mb-6">{ui.details}</h3>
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

              <div className="border-t border-wp-forest/10 mt-7 pt-6">
                <p className="font-display font-bold text-2xl text-wp-forest">
                  {price} <span className="text-sm font-normal text-graytext">{ui.pricePerPerson}</span>
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5">
                <div>
                  <p className="font-display font-bold text-wp-forest mb-2">{ui.included}</p>
                  <ul className="space-y-1.5">
                    {ui.includedItems.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-graytext">
                        <Check size={14} className="text-wp-yellow mt-0.5 shrink-0" aria-hidden="true" />{item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-display font-bold text-wp-forest mb-2">{ui.notIncluded}</p>
                  <ul className="space-y-1.5">
                    {ui.notIncludedItems.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-graytext">
                        <X size={14} className="text-wp-yellow mt-0.5 shrink-0" aria-hidden="true" />{item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-6 bg-wp-forest text-white font-display font-bold text-sm px-4 py-3">
                {ui.foodNote}
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Three photo slots */}
      <section className="py-20 lg:py-28 px-6 lg:px-12 bg-wp-cream">
        <div className="max-w-7xl mx-auto">
          <p className="micro-label text-wp-yellow mb-4">{ui.gallery}</p>
          <h2 className="headline-md text-wp-forest mb-4">{copy.name}</h2>
          <p className="body-text text-graytext max-w-3xl mb-10">{ui.galleryNote}</p>
          <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
            {tour.photos.map((photo, index) => (
              <figure key={photo} className="bg-white shadow-card overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={photo}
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
            <Link to="/experiencias" className="btn-primary inline-flex items-center gap-2">
              {ui.allTours}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 lg:py-24 px-6 lg:px-12 bg-wp-forest">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="headline-md text-white mb-6">{copy.name}</h2>
          <p className="body-text text-white/70 mb-9">{copy.shortDescription}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center justify-center gap-2">
              {ui.book}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link to="/contacto" className="inline-flex items-center justify-center px-8 py-4 border border-white/50 font-display font-semibold text-sm text-white hover:bg-white/10 transition-colors">
              {ui.contact}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default function TourDetail() {
  const { slug } = useParams()
  const tour = getTourBySlug(slug)

  if (!tour) {
    return <Navigate to="/experiencias" replace />
  }

  return <TourContent tour={tour} />
}
