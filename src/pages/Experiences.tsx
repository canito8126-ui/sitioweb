import { useEffect, useMemo, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import useSeo from '../hooks/useSeo'
import ImageLightbox from '../components/ImageLightbox'
import { EXPERIENCE_PRICES, type ExperienceKey } from '../data/experiencePrices'
import { getTourUi } from '../data/tours'
import { 
  Moon, 
  Bird, 
  Droplets, 
  Mountain,
  Trees,
  UtensilsCrossed,
  MapPin,
  ArrowRight,
  Clock,
  Users,
  ZoomIn
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

type ExpKey = ExperienceKey

const EXP_META: { key: ExpKey; priceKey?: ExpKey; image: string; icon: typeof Moon; tourSlug: string }[] = [
  { key: 'nocturnal', image: '/images/night-walk-frog-960.jpg', icon: Moon, tourSlug: 'night-walk-tour-bajos-del-toro' },
  { key: 'birds', image: '/images/exp-aves-card.jpg', icon: Bird, tourSlug: 'birdwatching-tour-bajos-del-toro' },
  { key: 'blueFalls', image: '/images/blue-falls-costa-rica-card.jpg', icon: Droplets, tourSlug: 'blue-falls-waterfall-tour-bajos-del-toro' },
  { key: 'catarata', image: '/images/catarata-del-toro-card.jpg', icon: Droplets, tourSlug: 'catarata-del-toro-waterfall-tour' },
  { key: 'tesoro', image: '/images/tesoro-escondido-card.jpg', icon: Droplets, tourSlug: 'tesoro-escondido-waterfall-tour-bajos-del-toro' },
  { key: 'vuelta', image: '/images/vuelta-del-canon-card.jpg', icon: Mountain, tourSlug: 'vuelta-del-canon-waterfall-hike-bajos-del-toro' },
  { key: 'rioAgrio', image: '/images/rio-agrio-5-card.jpg', icon: Mountain, tourSlug: 'rio-agrio-dino-land-tour-bajos-del-toro' },
  { key: 'forest', image: '/images/exp-bosque-card.jpg', icon: Trees, tourSlug: 'nature-wildlife-hiking-tour-bajos-del-toro' },
  { key: 'naturalist', image: '/images/exp-naturalista-card.jpg', icon: MapPin, tourSlug: 'private-naturalist-guide-bajos-del-toro' },
  { key: 'cooking', image: '/images/exp-cocina-card.jpg', icon: UtensilsCrossed, tourSlug: 'traditional-cooking-experience-bajos-del-toro' },
]

export default function Experiences() {
  const { t, i18n } = useTranslation()
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null)

  useSeo({
    title: t('pages.experiences.hero.title'),
    description: t('pages.experiences.hero.subtitle'),
    image: 'https://wildpath.lat/images/exp-bosque.jpg',
    canonicalPath: '/tours',
  })

  const experiences = useMemo(
    () =>
      EXP_META.map(({ key, priceKey, image, icon, tourSlug }) => {
        const data = t(`pages.experiences.items.${key}`, { returnObjects: true }) as {
          title: string
          description: string
          duration: string
          groupSize: string
          location: string
          highlights: string[]
        }
        return {
          ...data,
          image,
          icon,
          key,
          tourSlug,
          price: t('pricePerPerson', { price: EXPERIENCE_PRICES[priceKey ?? key] }),
        }
      }),
    [t]
  )

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.experience-card').forEach((card, i) => {
        gsap.fromTo(card, 
          { y: 50, opacity: 0 }, 
          { 
            y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            },
            delay: i * 0.1
          }
        )
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div className="pt-24 lg:pt-32">
      <section className="relative py-24 lg:py-32 px-6 lg:px-12 bg-wp-forest overflow-hidden">
        <div className="absolute inset-0 opacity-50">
          <img 
            src="/images/exp-bosque.jpg" 
            alt={t('pages.experiences.hero.alt')} 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="micro-label text-wp-yellow mb-4 tracking-[0.15em]">
            {t('pages.experiences.hero.badge')}
          </p>
          <h1 className="headline-xl text-white mb-6">
            {t('pages.experiences.hero.title')}
          </h1>
          <p className="body-text text-white/70 max-w-2xl mx-auto">
            {t('pages.experiences.hero.subtitle')}
          </p>
        </div>
      </section>

      <section className="py-24 lg:py-32 px-6 lg:px-12 bg-wp-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {experiences.map((exp) => (
              <div
                key={exp.key}
                id={exp.key}
                className="experience-card scroll-mt-28 bg-white shadow-card overflow-hidden group hover:shadow-hover transition-shadow"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-wp-forest">
                  <img
                    src={exp.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl"
                  />
                  <button
                    type="button"
                    className="group/image absolute inset-0 flex h-full w-full cursor-zoom-in items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-wp-yellow"
                    aria-label={`${t('pages.experiences.viewImage')}: ${exp.title}`}
                    onClick={() => setSelectedImage({ src: exp.image, alt: exp.title })}
                  >
                    <img
                      src={exp.image}
                      alt={exp.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center bg-wp-forest/0 transition-colors duration-300 group-hover/image:bg-wp-forest/20"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-wp-forest opacity-0 shadow-lg transition-opacity duration-300 group-hover/image:opacity-100 group-focus-visible/image:opacity-100">
                        <ZoomIn size={20} />
                      </span>
                    </span>
                  </button>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-wp-forest shadow-md"
                  >
                    <ZoomIn size={16} />
                  </span>
                  <div className="pointer-events-none absolute top-4 left-4 z-10 w-12 h-12 bg-wp-yellow flex items-center justify-center">
                    <exp.icon size={24} className="text-[#1B3A20]" />
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="font-display font-bold text-2xl text-wp-forest mb-4">
                    {exp.title}
                  </h3>
                  <p className="body-text text-graytext mb-6">
                    {exp.description}
                  </p>

                  <div className="inline-flex items-center bg-wp-yellow/10 text-wp-forest font-display font-bold text-lg px-4 py-2 mb-6">
                    {exp.price}
                  </div>

                  <div className="flex flex-wrap gap-4 mb-6 text-sm text-wp-forest/70">
                    <span className="flex items-center gap-1">
                      <Clock size={14} className="text-wp-yellow" />
                      {exp.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={14} className="text-wp-yellow" />
                      {exp.groupSize}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} className="text-wp-yellow" />
                      {exp.location}
                    </span>
                  </div>

                  <ul className="space-y-2 mb-8">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-wp-forest/70">
                        <span className="w-1.5 h-1.5 bg-wp-yellow rounded-full" />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link
                      to={`/tours/${exp.tourSlug}`}
                      className="inline-flex items-center gap-2 font-display font-semibold text-wp-forest hover:text-wp-yellow"
                    >
                      {getTourUi(i18n.language || 'en').viewDetails}
                      <ArrowRight size={18} />
                    </Link>
                    <Link 
                      to="/contacto"
                      className="inline-flex items-center gap-2 text-wp-yellow font-medium hover:underline"
                    >
                      {t('pages.experiences.bookCta')}
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-wp-forest/10 bg-white px-6 py-14 lg:px-12">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="micro-label mb-2 tracking-[0.16em] text-wp-olive">Planning help</p>
            <h2 className="font-display text-2xl font-bold text-wp-forest">
              Bajos del Toro Quick Answers
            </h2>
            <p className="body-text mt-2 max-w-2xl text-graytext">
              Distances from SJO, 4x4 advice, weather, the best waterfalls, and when you need a
              local guide—answered by bilingual naturalists who live here.
            </p>
          </div>
          <Link
            to="/quick-answers"
            className="btn-primary inline-flex shrink-0 items-center justify-center gap-2"
          >
            Read Quick Answers
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="py-24 lg:py-32 px-6 lg:px-12 bg-wp-forest">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="headline-lg text-white mb-6">
            {t('pages.experiences.cta.title')}
          </h2>
          <p className="body-text text-white/70 mb-10 max-w-2xl mx-auto">
            {t('pages.experiences.cta.subtitle')}
          </p>
          <Link to="/contacto" className="btn-primary">
            {t('pages.experiences.cta.button')}
          </Link>
        </div>
      </section>

      {selectedImage && (
        <ImageLightbox
          src={selectedImage.src}
          alt={selectedImage.alt}
          closeLabel={t('pages.experiences.closeImage')}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </div>
  )
}
