import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  ArrowRight,
  Bird,
  Clock,
  Compass,
  HandHeart,
  Leaf,
  MapPin,
  MoonStar,
  Users,
  Waves,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import useSeo from '../hooks/useSeo'
import JsonLd from '../components/JsonLd'
import ReviewWidgets from '../components/ReviewWidgets'
import { EXPERIENCE_PRICES } from '../data/experiencePrices'
import {
  HOME_CONTENT,
  resolveHomeLang,
  type ActivityCard,
  type HeroActivityKey,
} from '../data/homeContent'
import { getTourBySlug, getTourCopy } from '../data/tours'
import { WILD_PATH_DIRECTIONS_URL, WILD_PATH_MAP_EMBED_URL } from '../data/location'

const WHATSAPP_URL = 'https://wa.me/50689857750'

const HERO_ACTIVITY_ICONS: Record<HeroActivityKey, LucideIcon> = {
  birdwatching: Bird,
  waterfalls: Waves,
  night: MoonStar,
  volunteering: HandHeart,
}

const HERO_ACTIVITY_LINKS: Record<HeroActivityKey, string> = {
  birdwatching: '/tours/birdwatching-tour-bajos-del-toro',
  waterfalls: '/tours/blue-falls-waterfall-tour-bajos-del-toro',
  night: '/tours/night-walk-tour-bajos-del-toro',
  volunteering: '/contacto',
}

function SectionHeader({
  eyebrow,
  title,
  light = false,
}: {
  eyebrow: string
  title: string
  light?: boolean
}) {
  return (
    <header className="mb-12 lg:mb-16">
      <p className="micro-label mb-4 tracking-[0.15em] text-wp-yellow">
        {eyebrow}
      </p>
      <h2 className={`headline-lg max-w-4xl ${light ? 'text-white' : 'text-wp-forest'}`}>
        {title}
      </h2>
    </header>
  )
}

function Paragraphs({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <div className={`space-y-4 body-text ${light ? 'text-white/75' : 'text-graytext'}`}>
      {items.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  )
}

function ActivityTile({ card, ctaLabel }: { card: ActivityCard; ctaLabel: string }) {
  const { t, i18n } = useTranslation()
  const tour = getTourBySlug(card.tourSlug)
  const tourCopy = tour ? getTourCopy(tour, i18n.language || 'en') : null
  const images = card.images?.length ? card.images : [card.image]
  const imageAlts = card.imageAlts?.length ? card.imageAlts : [card.imageAlt]

  return (
    <Link
      to={`/tours/${card.tourSlug}`}
      className="group flex flex-col bg-white shadow-card hover:shadow-hover transition-shadow overflow-hidden"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-wp-cream">
        <img
          src={images[0]}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl"
        />
        {images.length > 1 ? (
          <>
            <div className="swipe-track relative z-10 flex h-full w-full snap-x snap-mandatory overflow-x-auto">
              {images.map((src, index) => (
                <div key={src} className="h-full w-full shrink-0 snap-center overflow-hidden">
                  <img
                    src={src}
                    srcSet={card.imageSrcSets?.[index]}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    width={960}
                    height={720}
                    alt={imageAlts[index] ?? card.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </div>
              ))}
            </div>
            <div
              className="pointer-events-none absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5"
              aria-hidden="true"
            >
              {images.map((src) => (
                <span key={src} className="h-1.5 w-1.5 rounded-full bg-white/80 shadow-sm" />
              ))}
            </div>
          </>
        ) : (
          <img
            src={card.image}
            alt={card.imageAlt}
            loading="lazy"
            decoding="async"
            className="relative z-10 h-full w-full object-contain"
          />
        )}
      </div>
      <div className="flex flex-col flex-1 p-5 lg:p-6">
        <p className="micro-label text-wp-yellow mb-2">
          {card.meta}{tourCopy ? ` · ${tourCopy.duration}` : ''}
        </p>
        <h3 className="font-display font-bold text-lg text-wp-forest mb-2">{card.title}</h3>
        <p className="text-sm leading-relaxed text-graytext flex-1 mb-4">{card.description}</p>
        {card.priceKey && (
          <p className="font-display font-bold text-wp-forest mb-4">
            {t('pricePerPerson', { price: EXPERIENCE_PRICES[card.priceKey] })}
          </p>
        )}
        <span className="inline-flex items-center gap-2 text-wp-yellow font-medium text-sm">
          {ctaLabel}
          <ArrowRight size={16} aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}

export default function Home() {
  const { t, i18n } = useTranslation()
  const lang = resolveHomeLang(i18n.language || 'en')
  const content = HOME_CONTENT[lang]

  useSeo({
    title: content.seo.title,
    description: content.seo.description,
    image: 'https://wildpath.lat/images/hero-1.jpeg',
    canonicalPath: '/',
  })

  const pageJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': 'https://wildpath.lat/#webpage',
          url: 'https://wildpath.lat/',
          name: content.seo.title,
          description: content.seo.description,
          inLanguage: lang,
          isPartOf: { '@id': 'https://wildpath.lat/#website' },
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: 'https://wildpath.lat/images/hero-1.jpeg',
          },
          about: {
            '@type': 'Place',
            name: 'Bajos del Toro',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Bajos del Toro',
              addressRegion: 'Alajuela',
              addressCountry: 'CR',
            },
            containedInPlace: {
              '@type': 'Country',
              name: 'Costa Rica',
            },
          },
        },
        {
          '@type': 'FAQPage',
          '@id': 'https://wildpath.lat/#home-faq',
          mainEntity: content.planning.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: { '@type': 'Answer', text: faq.a },
          })),
        },
      ],
    }),
    [content, lang]
  )

  return (
    <>
      <JsonLd data={pageJsonLd} />

      {/* 1. HERO */}
      <section className="relative flex items-center overflow-hidden bg-wp-forest pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="absolute inset-0">
          <img
            src="/images/hero-1.jpeg"
            alt={content.hero.imageAlt}
            width={1280}
            height={720}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-wp-forest/80 via-wp-forest/45 to-wp-forest/10" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="micro-label text-wp-yellow mb-5 tracking-[0.18em]">{content.hero.eyebrow}</p>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-white mb-5">
              {content.hero.h1}
            </h1>
            <p className="font-display font-semibold text-xl lg:text-2xl text-wp-yellow-light mb-7">
              {content.hero.headline}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 max-w-3xl">
              {content.hero.activities.map((activity) => {
                const Icon = HERO_ACTIVITY_ICONS[activity.key]
                return (
                  <Link
                    key={activity.key}
                    to={HERO_ACTIVITY_LINKS[activity.key]}
                    className="group flex flex-col items-center gap-2.5 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-yellow focus-visible:ring-offset-4 focus-visible:ring-offset-wp-forest rounded-sm"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-wp-yellow transition-colors duration-200 group-hover:border-wp-yellow group-hover:bg-wp-yellow group-hover:text-wp-forest">
                      <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="font-display text-[11px] font-semibold uppercase leading-snug tracking-[0.12em] text-white/85 transition-colors duration-200 group-hover:text-white">
                      {activity.label}
                    </span>
                  </Link>
                )
              })}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mt-9">
              <Link to="/tours" className="btn-primary inline-flex items-center justify-center gap-2">
                {content.hero.primaryCta}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                to="/contacto"
                className="inline-flex items-center justify-center px-8 py-4 border border-white/50 font-display font-semibold text-sm tracking-wide text-white hover:bg-white/10 transition-colors"
              >
                {content.hero.secondaryCta}
              </Link>
            </div>
            <div className="mt-8 space-y-3 text-sm text-white/60">
              <p className="flex items-center gap-2 flex-wrap">
                <Leaf size={15} className="text-wp-yellow shrink-0" aria-hidden="true" />
                {content.hero.interpretationNote}
              </p>
              <p className="flex items-center gap-2 flex-wrap">
                <MapPin size={15} className="text-wp-yellow shrink-0" aria-hidden="true" />
                {content.hero.trust}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THINGS TO DO IN BAJOS DEL TORO */}
      <section id="things-to-do" className="py-20 lg:py-28 px-6 lg:px-12 bg-wp-cream">
        <div className="max-w-7xl mx-auto">
          <SectionHeader eyebrow={content.things.eyebrow} title={content.things.h2} />
          <div className="max-w-4xl mb-12">
            <Paragraphs items={content.things.paragraphs} />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {content.things.cards.map((card) => (
              <ActivityTile key={card.title} card={card} ctaLabel={content.things.cardCta} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/tours" className="btn-primary inline-flex items-center gap-2">
              {content.things.cta}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <p className="mt-5">
              <Link
                to={content.things.guideHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-wp-forest underline decoration-wp-yellow decoration-2 underline-offset-4 hover:text-wp-yellow"
              >
                {content.things.guideCta}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY WILD PATH */}
      <section id="why-wild-path" className="py-20 lg:py-28 px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader eyebrow={content.why.eyebrow} title={content.why.h2} />
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-3">
              <div className="max-w-3xl">
                <Paragraphs items={content.why.paragraphs} />
              </div>
              <div className="grid sm:grid-cols-2 gap-5 mt-10">
                {content.why.points.map((point, index) => (
                  <div key={point.title} className="border-t-2 border-wp-yellow pt-4">
                    <span className="font-display font-bold text-wp-yellow text-sm">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-display font-bold text-wp-forest mb-2 mt-1">{point.title}</h3>
                    <p className="text-sm leading-relaxed text-graytext">{point.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-2">
              <div className="aspect-[4/5] overflow-hidden shadow-card bg-wp-cream">
                <img
                  src={content.why.image}
                  alt={content.why.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WATERFALL AUTHORITY */}
      <section id="waterfalls" className="py-20 lg:py-28 px-6 lg:px-12 bg-wp-forest">
        <div className="max-w-7xl mx-auto">
          <SectionHeader eyebrow={content.waterfalls.eyebrow} title={content.waterfalls.h2} light />
          <div className="max-w-4xl mb-10">
            <Paragraphs items={content.waterfalls.paragraphs} light />
          </div>
          <p className="inline-flex items-center gap-2 bg-wp-yellow/15 text-wp-yellow-light font-display font-bold text-sm px-4 py-2 mb-12">
            <Clock size={16} aria-hidden="true" />
            {content.waterfalls.priceLabel}
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {content.waterfalls.cards.map((card) => (
              <Link
                key={card.title}
                to={card.href}
                className="group bg-white/5 border border-white/10 hover:border-wp-yellow/60 transition-colors overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-wp-forest">
                  <img
                    src={card.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl"
                  />
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="relative z-10 h-full w-full object-contain"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-xl text-white mb-3">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-white/65 mb-5">{card.description}</p>
                  {card.priceKey && (
                    <p className="font-display font-bold text-wp-yellow text-sm mb-4">
                      {t('pricePerPerson', { price: EXPERIENCE_PRICES[card.priceKey] })}
                    </p>
                  )}
                  <span className="inline-flex items-center gap-2 text-wp-yellow font-medium text-sm">
                    {content.things.cardCta}
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WILDLIFE & BIRDWATCHING */}
      <section id="wildlife" className="py-20 lg:py-28 px-6 lg:px-12 bg-wp-cream">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="aspect-[4/5] lg:aspect-[5/6] overflow-hidden shadow-card order-2 lg:order-1 bg-white">
            <img
              src={content.wildlife.image}
              alt={content.wildlife.imageAlt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeader eyebrow={content.wildlife.eyebrow} title={content.wildlife.h2} />
            <div className="max-w-2xl">
              <Paragraphs items={content.wildlife.paragraphs} />
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mt-9">
              <Link to="/tours#birds" className="btn-primary inline-flex items-center gap-2">
                {content.wildlife.primaryCta}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                to="/tours#naturalist"
                className="inline-flex items-center justify-center px-6 py-4 border border-wp-forest/30 font-display font-semibold text-sm text-wp-forest hover:bg-wp-forest/5 transition-colors"
              >
                {content.wildlife.secondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. NIGHT WALK */}
      <section id="night-walk" className="relative py-20 lg:py-28 px-6 lg:px-12 overflow-hidden bg-wp-forest">
        <div className="absolute inset-0">
          <img
            src={content.night.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-wp-forest/50" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="micro-label text-wp-yellow mb-4 tracking-[0.15em]">{content.night.eyebrow}</p>
          <h2 className="headline-lg text-white mb-8">{content.night.h2}</h2>
          <div className="max-w-3xl mx-auto">
            <Paragraphs items={content.night.paragraphs} light />
          </div>
          <Link to="/tours#nocturnal" className="btn-primary inline-flex items-center gap-2 mt-9">
            {content.night.cta}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 7. ABOUT WILD PATH */}
      <section id="about" className="py-20 lg:py-28 px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="aspect-[4/5] overflow-hidden shadow-card bg-wp-cream">
            <img
              src={content.about.image}
              alt={content.about.imageAlt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <SectionHeader eyebrow={content.about.eyebrow} title={content.about.h2} />
            <div className="max-w-2xl">
              <Paragraphs items={content.about.paragraphs} />
            </div>
            <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-wp-forest">
              <Leaf size={16} className="text-wp-yellow" aria-hidden="true" />
              {content.about.proof}
            </p>
            <div className="mt-8">
              <Link to="/nosotros" className="btn-primary inline-flex items-center gap-2">
                {content.about.cta}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SOCIAL PROOF */}
      <section id="reviews" className="bg-wp-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-20 lg:pt-28">
          <SectionHeader eyebrow={content.social.eyebrow} title={content.social.h2} />
          <p className="body-text text-graytext max-w-3xl mb-2">{content.social.description}</p>
          <p className="text-xs text-graytext/70 mb-10">{content.social.trust}</p>
        </div>
        <ReviewWidgets />
      </section>

      {/* 9. PLANNING YOUR VISIT */}
      <section id="plan-your-visit" className="py-20 lg:py-28 px-6 lg:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <SectionHeader eyebrow={content.planning.eyebrow} title={content.planning.h2} />
          <p className="body-text text-graytext max-w-4xl mb-12">{content.planning.intro}</p>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-10">
            {content.planning.topics.map((topic) => (
              <div key={topic.title} className="border-l-2 border-wp-yellow/60 pl-5">
                <h3 className="font-display font-bold text-wp-forest mb-2 flex items-start gap-2">
                  <Compass size={18} className="text-wp-yellow mt-0.5 shrink-0" aria-hidden="true" />
                  {topic.title}
                </h3>
                <p className="text-sm leading-relaxed text-graytext">{topic.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-2">
              <h3 className="font-display font-bold text-2xl text-wp-forest mb-4">
                {t('pages.experiences.cta.title')}
              </h3>
              <p className="body-text text-graytext mb-6">{content.planning.intro}</p>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">
                {content.planning.cta}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
            <div className="lg:col-span-3">
              <h3 className="font-display font-bold text-2xl text-wp-forest mb-4">
                {lang === 'es' ? 'Preguntas frecuentes' : lang === 'fr' ? 'Questions fréquentes' : lang === 'de' ? 'Häufige Fragen' : 'Frequently asked questions'}
              </h3>
              <div className="border-t border-wp-forest/10">
                {content.planning.faqs.map((faq) => (
                  <details key={faq.q} className="group border-b border-wp-forest/10 py-4">
                    <summary className="cursor-pointer list-none font-display font-semibold text-wp-forest flex items-start justify-between gap-4 marker:hidden">
                      {faq.q}
                      <span className="text-wp-yellow text-xl leading-none" aria-hidden="true">+</span>
                    </summary>
                    <p className="text-sm leading-relaxed text-graytext mt-3 pr-6">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 overflow-hidden border border-wp-forest/10 shadow-card">
            <iframe
              title={`${t('home.mapTitle')} - Wild Path Costa Rica`}
              src={WILD_PATH_MAP_EMBED_URL}
              className="block h-72 w-full sm:h-80"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="mt-6 text-center">
            <a href={WILD_PATH_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">
              {t('home.mapDirections')}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <section className="relative py-20 lg:py-28 px-6 lg:px-12 overflow-hidden bg-wp-forest">
        <div className="absolute inset-0">
          <img
            src="/images/cta-naturaleza.jpg"
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-wp-forest/60" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="micro-label text-wp-yellow mb-4 tracking-[0.15em]">{content.final.eyebrow}</p>
          <h2 className="headline-lg text-white mb-7">{content.final.h2}</h2>
          <div className="max-w-2xl mx-auto">
            <Paragraphs items={content.final.paragraphs} light />
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-9">
            <Link to="/contacto" className="btn-primary inline-flex items-center justify-center gap-2">
              {content.final.primaryCta}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-8 py-4 border border-white/50 font-display font-semibold text-sm tracking-wide text-white hover:bg-white/10 transition-colors">
              {content.final.secondaryCta}
            </a>
          </div>
          <p className="mt-8 text-white/60 text-sm flex items-center justify-center gap-2 flex-wrap">
            <Users size={15} aria-hidden="true" />
            {content.hero.trust}
          </p>
        </div>
      </section>
    </>
  )
}
