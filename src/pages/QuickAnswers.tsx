import { useEffect, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Droplets,
  MapPin,
  MessageCircle,
  Mountain,
} from 'lucide-react'
import useSeo from '../hooks/useSeo'
import {
  QUICK_ANSWER_STAGES,
  QUICK_ANSWERS_JSON_LD,
  QUICK_ANSWERS_SEO,
} from '../data/quickAnswers'

const TOURS_URL = 'https://wildpath.lat/tours'
const WHATSAPP_URL =
  'https://api.whatsapp.com/send/?phone=50689857750&text&type=phone_number&app_absent=0'

const STAGE_LINKS = [
  { id: 'getting-inspired', label: '1. Getting Inspired' },
  { id: 'planning-travel', label: '2. Getting Here (SJO & La Fortuna)' },
  { id: 'hikes-guides', label: '3. Trails, National Park & Guides' },
]

type StageFigureProps = {
  src: string
  srcSet?: string
  sizes?: string
  width: number
  height: number
  alt: string
  caption: string
  tourHref: string
  tourLabel: string
  icon: typeof Droplets
}

function StageFigure({
  src,
  srcSet,
  sizes,
  width,
  height,
  alt,
  caption,
  tourHref,
  tourLabel,
  icon: Icon,
}: StageFigureProps) {
  return (
    <figure className="mb-10 overflow-hidden bg-wp-forest shadow-card lg:mb-12">
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          width={width}
          height={height}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-wp-forest/55 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 inline-flex items-center gap-2 bg-wp-yellow px-3 py-1.5 text-[10px] font-display font-bold uppercase tracking-[0.14em] text-[#1B3A20]">
          <Icon size={13} aria-hidden="true" />
          Local waterfall
        </span>
      </div>
      <figcaption className="flex flex-col gap-3 bg-white px-5 py-4 text-sm text-graytext sm:flex-row sm:items-center sm:justify-between">
        <span>{caption}</span>
        <Link
          to={tourHref}
          className="inline-flex shrink-0 items-center gap-2 font-display font-semibold text-wp-forest hover:text-wp-olive"
        >
          {tourLabel}
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </figcaption>
    </figure>
  )
}

function AnswerBody({ text }: { text: string }) {
  const match = text.match(/^(.+?[.!?])(\s+)([\s\S]*)$/)
  if (!match) return <>{text}</>

  return (
    <>
      <strong className="font-semibold text-wp-forest">{match[1]}</strong>
      {match[2]}
      {match[3]}
    </>
  )
}

export default function QuickAnswers() {
  useSeo({
    title: QUICK_ANSWERS_SEO.title,
    description: QUICK_ANSWERS_SEO.description,
    image: QUICK_ANSWERS_SEO.image,
    imageAlt: QUICK_ANSWERS_SEO.imageAlt,
    canonicalPath: '/quick-answers',
    keywords:
      'Bajos del Toro quick answers, best waterfalls of Costa Rica hidden gems, best things to do in Bajos del Toro, Juan Castro Blanco National Park, SJO to La Fortuna, Wild Path Costa Rica',
  })

  useEffect(() => {
    const id = 'quick-answers-faq'
    let script = document.getElementById(id) as HTMLScriptElement | null

    if (!script) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = id
      document.head.appendChild(script)
    }

    script.textContent = JSON.stringify(QUICK_ANSWERS_JSON_LD).replace(/</g, '\\u003c')

    return () => {
      document.getElementById(id)?.remove()
    }
  }, [])

  const scrollToStage = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id)
    if (!target) return

    event.preventDefault()
    const headerOffset = window.innerWidth >= 1024 ? 112 : 80
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset
    window.scrollTo({ top, behavior: 'smooth' })
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <div className="bg-wp-cream pt-24 lg:pt-32">
      <header className="relative overflow-hidden bg-wp-forest">
        <div className="absolute inset-0">
          <img
            src="/images/catarata-del-toro-waterfall-hero-1440.jpg"
            srcSet="/images/catarata-del-toro-waterfall-hero-960.jpg 960w, /images/catarata-del-toro-waterfall-hero-1440.jpg 1440w, /images/catarata-del-toro-waterfall-hero.jpg 1920w"
            sizes="100vw"
            width={1920}
            height={1080}
            alt="Catarata del Toro, one of the best waterfalls of Costa Rica hidden gems and best things to do in Bajos del Toro"
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-wp-forest/95 via-wp-forest/80 to-wp-forest/35" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:px-12 lg:py-24">
          <p className="micro-label mb-5 tracking-[0.18em] text-wp-yellow">
            Local Naturalist Knowledge Base • Bajos del Toro, Alajuela
          </p>
          <h1 className="headline-xl mb-6 max-w-4xl text-white">
            Bajos del Toro Quick Answers: Planning Your Off-the-Beaten-Path Escape
          </h1>
          <p className="body-text mb-8 max-w-3xl text-white/75">
            Honest, practical answers from bilingual local naturalist guides living and hiking
            daily in Bajos del Toro—Costa Rica’s quiet mountain alternative to La Fortuna and
            Manuel Antonio.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={TOURS_URL}
              className="btn-primary inline-flex items-center justify-center gap-2"
            >
              Explore Guided Tours
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] px-8 py-4 font-display text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#1EBE5D]"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Chat with a Local Guide
            </a>
          </div>
          <p className="mt-6 text-xs uppercase tracking-[0.16em] text-white/45">
            Local knowledge • Updated December 2026
          </p>
        </div>
      </header>

      <nav
        aria-label="Travel Planning Stages"
        className="sticky top-16 z-30 border-y border-wp-forest/10 bg-wp-cream/95 backdrop-blur lg:top-20"
      >
        <div className="swipe-track mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6 py-3 lg:px-12">
          {STAGE_LINKS.map((stage) => (
            <a
              key={stage.id}
              href={`#${stage.id}`}
              onClick={(event) => scrollToStage(event, stage.id)}
              className="whitespace-nowrap px-4 py-2 font-display text-xs font-semibold uppercase tracking-wide text-wp-forest/70 transition-colors hover:bg-wp-yellow/20 hover:text-wp-forest"
            >
              {stage.label}
            </a>
          ))}
        </div>
      </nav>

      <main className="quick-answers-page">
        {QUICK_ANSWER_STAGES.map((stage) => (
          <section
            key={stage.id}
            id={stage.id}
            className="scroll-mt-32 px-6 py-16 even:bg-white lg:px-12 lg:py-24"
          >
            <div className="mx-auto max-w-5xl">
              <div className="mb-10 max-w-3xl lg:mb-12">
                <p className="micro-label mb-3 tracking-[0.16em] text-wp-olive">
                  Stage {stage.number}
                </p>
                <h2 className="headline-md mb-4 text-wp-forest">
                  {stage.number}. {stage.title}
                </h2>
                <p className="body-text text-graytext">{stage.intro}</p>
              </div>

              {stage.id === 'getting-inspired' && (
                <StageFigure
                  src="/images/blue-falls-costa-rica-hero-960.jpg"
                  srcSet="/images/blue-falls-costa-rica-hero-960.jpg 960w, /images/blue-falls-costa-rica-hero.jpg 1280w"
                  sizes="(min-width: 1024px) 900px, 100vw"
                  width={1280}
                  height={720}
                  alt="Blue Falls in Bajos del Toro, one of the best waterfalls of Costa Rica hidden gems and best things to do in Bajos del Toro"
                  caption="Blue Falls: turquoise cascades and pools tucked into the cloud forest above Bajos del Toro."
                  tourHref="/tours/blue-falls-waterfall-tour-bajos-del-toro"
                  tourLabel="Explore the Blue Falls tour"
                  icon={Droplets}
                />
              )}

              {stage.id === 'hikes-guides' && (
                <StageFigure
                  src="/images/vuelta-del-canon-waterfall-hero-960.jpg"
                  srcSet="/images/vuelta-del-canon-waterfall-hero-960.jpg 960w, /images/vuelta-del-canon-waterfall-hero-1440.jpg 1440w, /images/vuelta-del-canon-waterfall-hero.jpg 1920w"
                  sizes="(min-width: 1024px) 900px, 100vw"
                  width={1920}
                  height={1080}
                  alt="Wild Path Costa Rica bilingual naturalist guide at Vuelta del Cañón waterfall in Bajos del Toro, one of the best things to do in Bajos del Toro"
                  caption="Vuelta del Cañón: a hidden canyon waterfall reached on a guided hike through primary forest and river crossings."
                  tourHref="/tours/vuelta-del-canon-waterfall-hike-bajos-del-toro"
                  tourLabel="Explore the Vuelta del Cañón hike"
                  icon={Mountain}
                />
              )}

              <div className="space-y-4">
                {stage.questions.map((item) => (
                  <article
                    key={item.question}
                    className="border border-wp-forest/10 bg-white p-6 shadow-card lg:p-8"
                  >
                    <h3 className="mb-3 font-display text-xl font-bold leading-snug text-wp-forest lg:text-2xl">
                      {item.question}
                    </h3>
                    <p className="body-text text-graytext">
                      <AnswerBody text={item.answer} />
                    </p>
                  </article>
                ))}
              </div>

              {stage.id === 'planning-travel' && (
                <div className="mt-8 flex flex-col gap-3 border-l-2 border-wp-yellow pl-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex items-center gap-2 text-sm text-wp-forest/80">
                    <Compass size={16} className="shrink-0 text-wp-olive" aria-hidden="true" />
                    Driving from SJO or La Fortuna and want help with the logistics?
                  </p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 font-display text-sm font-semibold text-wp-forest hover:text-wp-olive"
                  >
                    Ask a local guide
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              )}

              {stage.id === 'hikes-guides' && (
                <aside className="mt-12 grid overflow-hidden bg-wp-forest text-white shadow-card lg:mt-16 lg:grid-cols-[1.15fr_0.85fr]">
                  <div className="p-8 lg:p-12">
                    <p className="micro-label mb-3 tracking-[0.16em] text-wp-yellow">
                      Local authority
                    </p>
                    <h3 className="headline-md mb-4 text-white">
                      Plan your hike with local bilingual naturalists
                    </h3>
                    <p className="body-text mb-7 text-white/75">
                      Whether you are driving from SJO Airport, taking a day trip from La Fortuna,
                      or staying in Bajos del Toro, our small-group and private guided tours connect
                      you directly with hidden waterfalls and mature cloud forest.
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <a
                        href={TOURS_URL}
                        className="btn-primary inline-flex items-center justify-center gap-2"
                      >
                        Explore Our Guided Tours
                        <ArrowRight size={18} aria-hidden="true" />
                      </a>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 border border-white/30 px-6 py-4 font-display text-sm font-semibold tracking-wide text-white transition-colors hover:bg-white/10"
                      >
                        <MessageCircle size={18} aria-hidden="true" />
                        Chat on WhatsApp
                      </a>
                    </div>
                    <ul className="mt-7 grid gap-2 text-sm text-white/70 sm:grid-cols-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-wp-yellow"
                          aria-hidden="true"
                        />
                        Certified bilingual naturalists
                      </li>
                      <li className="flex items-start gap-2">
                        <MapPin
                          size={15}
                          className="mt-0.5 shrink-0 text-wp-yellow"
                          aria-hidden="true"
                        />
                        Based in Bajos del Toro
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-wp-yellow"
                          aria-hidden="true"
                        />
                        Private and small-group options
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-wp-yellow"
                          aria-hidden="true"
                        />
                        SJO and La Fortuna logistics
                      </li>
                    </ul>
                  </div>
                  <figure className="relative min-h-[280px] lg:min-h-full">
                    <img
                      src="/images/exp-naturalista.jpg"
                      width={864}
                      height={1184}
                      alt="Wild Path Costa Rica bilingual naturalist guide in the field in Bajos del Toro"
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-wp-night/90 to-transparent p-5 text-xs leading-relaxed text-white/80">
                      Real local guides, real field knowledge—not a call center reading a script.
                    </figcaption>
                  </figure>
                </aside>
              )}
            </div>
          </section>
        ))}
      </main>
    </div>
  )
}
