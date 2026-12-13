import { useTranslation } from 'react-i18next'
import useSeo from '../hooks/useSeo'
import { getPageSeo } from '../data/pageSeo'
import {
  WILD_PATH_DIRECTIONS_URL,
  WILD_PATH_MAP_EMBED_URL,
  WILD_PATH_MAP_LINK,
} from '../data/location'
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle,
  Instagram,
  Facebook,
  Youtube,
  Clock,
  ExternalLink,
  Navigation,
} from 'lucide-react'

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
)

export default function Contact() {
  const { t, i18n } = useTranslation()

  useSeo({
    ...getPageSeo('contact', i18n.language),
    image: 'https://wildpath.lat/images/contact-hero.jpg',
    canonicalPath: '/contacto',
  })

  return (
    <div className="pt-24 lg:pt-32">
      <section className="relative py-24 lg:py-32 px-6 lg:px-12 bg-wp-forest overflow-hidden">
        <div className="absolute inset-0 opacity-50">
          <img 
            src="/images/contact-hero.jpg" 
            alt={t('pages.contact.hero.alt')} 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="micro-label text-wp-yellow mb-4 tracking-[0.15em]">
            {t('pages.contact.hero.badge')}
          </p>
          <h1 className="headline-xl text-white mb-6">
            {t('pages.contact.hero.title')}
          </h1>
          <p className="body-text text-white/70 max-w-2xl mx-auto">
            {t('pages.contact.hero.subtitle')}
          </p>
        </div>
      </section>

      <section className="py-24 lg:py-32 px-6 lg:px-12 bg-wp-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <h2 className="headline-lg text-wp-forest mb-8">
                {t('pages.contact.sectionTitle')}
              </h2>
              <p className="body-text text-graytext mb-10">
                {t('pages.contact.sectionIntro')}
              </p>

              <div className="space-y-6 mb-10">
                <a 
                  href="https://wa.me/50689857750"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white shadow-card hover:shadow-hover transition-shadow group"
                >
                  <div className="w-14 h-14 bg-[#25D366] flex items-center justify-center flex-shrink-0">
                    <MessageCircle size={28} className="text-white" fill="white" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-wp-forest group-hover:text-wp-yellow transition-colors">
                      {t('pages.contact.whatsapp')}
                    </p>
                    <p className="text-graytext">+506 8985 7750</p>
                  </div>
                </a>

                <a 
                  href="tel:+50689857750"
                  className="flex items-center gap-4 p-4 bg-white shadow-card hover:shadow-hover transition-shadow group"
                >
                  <div className="w-14 h-14 bg-wp-yellow flex items-center justify-center flex-shrink-0">
                    <Phone size={28} className="text-[#1B3A20]" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-wp-forest group-hover:text-wp-yellow transition-colors">
                      {t('pages.contact.callUs')}
                    </p>
                    <p className="text-graytext">+506 8985 7750</p>
                  </div>
                </a>

                <a 
                  href="mailto:wildpathcr@gmail.com"
                  className="flex items-center gap-4 p-4 bg-white shadow-card hover:shadow-hover transition-shadow group"
                >
                  <div className="w-14 h-14 bg-wp-forest flex items-center justify-center flex-shrink-0">
                    <Mail size={28} className="text-white" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-wp-forest group-hover:text-wp-yellow transition-colors">
                      {t('pages.contact.email')}
                    </p>
                    <p className="text-graytext">wildpathcr@gmail.com</p>
                  </div>
                </a>
              </div>

              <div className="flex items-start gap-4 mb-10">
                <a
                  href={WILD_PATH_MAP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0"
                >
                  <MapPin size={24} className="text-wp-yellow flex-shrink-0 mt-1" />
                </a>
                <div>
                  <p className="font-display font-semibold text-wp-forest mb-1">
                    {t('pages.contact.locationTitle')}
                  </p>
                  <p className="text-graytext">
                    <a
                      href={WILD_PATH_MAP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {t('pages.contact.locationLine')}
                    </a>
                  </p>
                  <p className="text-sm text-graytext/70 mt-1">
                    {t('pages.contact.locationNote')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 mb-10">
                <Clock size={24} className="text-wp-yellow flex-shrink-0 mt-1" />
                <div>
                  <p className="font-display font-semibold text-wp-forest mb-1">
                    {t('pages.contact.hoursTitle')}
                  </p>
                  <p className="text-graytext">
                    {t('contact.hours')}
                  </p>
                  <p className="text-sm text-graytext/70 mt-1">
                    {t('pages.contact.hoursNote')}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-display font-semibold text-wp-forest mb-4">
                  {t('pages.contact.followUs')}
                </p>
                <div className="flex gap-3">
                  <a
                    href="https://www.instagram.com/wildpath.cr/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-wp-forest flex items-center justify-center text-white hover:bg-wp-yellow transition-colors"
                  >
                    <Instagram size={20} />
                  </a>
                  <a
                    href="https://www.facebook.com/wildpath.cr/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-wp-forest flex items-center justify-center text-white hover:bg-wp-yellow transition-colors"
                  >
                    <Facebook size={20} />
                  </a>
                  <a
                    href="https://www.youtube.com/@WildPathCostaRica"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-wp-forest flex items-center justify-center text-white hover:bg-wp-yellow transition-colors"
                  >
                    <Youtube size={20} />
                  </a>
                  <a
                    href="https://www.tiktok.com/@wildpathcostarica"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-wp-forest flex items-center justify-center text-white hover:bg-wp-yellow transition-colors"
                  >
                    <TikTokIcon />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col bg-white p-8 shadow-card lg:p-10">
              <div>
                <h3 className="font-display font-bold text-xl text-wp-forest mb-5">
                  {t('pages.contact.formTitle')}
                </h3>

                <form
                  action="https://formsubmit.co/wildpathcr@gmail.com"
                  method="POST"
                  target="_blank"
                  className="space-y-4"
                >
                  <input type="hidden" name="_subject" value="New contact request from Wild Path" />
                  <input type="hidden" name="_captcha" value="false" />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      name="name"
                      placeholder={t('pages.contact.formNamePlaceholder')}
                      required
                      className="w-full rounded-3xl border border-wp-forest/10 bg-white px-4 py-4 text-sm text-wp-forest placeholder:text-gray-400 shadow-sm outline-none transition focus:border-wp-yellow focus:ring-2 focus:ring-wp-yellow/30"
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder={t('pages.contact.formEmailPlaceholder')}
                      required
                      className="w-full rounded-3xl border border-wp-forest/10 bg-white px-4 py-4 text-sm text-wp-forest placeholder:text-gray-400 shadow-sm outline-none transition focus:border-wp-yellow focus:ring-2 focus:ring-wp-yellow/30"
                    />
                  </div>
                  <div>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder={t('pages.contact.formMessagePlaceholder')}
                      required
                      className="w-full rounded-[2rem] border border-wp-forest/10 bg-white px-4 py-4 text-sm text-wp-forest placeholder:text-gray-400 shadow-sm outline-none transition focus:border-wp-yellow focus:ring-2 focus:ring-wp-yellow/30"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-wp-forest px-6 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-card transition duration-200 hover:bg-wp-yellow hover:text-[#1B3A20]"
                  >
                    {t('pages.contact.formButton')}
                  </button>
                </form>

                <p className="text-xs text-graytext text-center mt-3">
                  {t('pages.contact.formDisclaimer')}{' '}
                  <a href="/terminos" className="text-wp-yellow hover:underline">
                    {t('pages.contact.privacyLink')}
                  </a>
                </p>
              </div>

              <div className="mt-7 flex flex-1 flex-col border-t border-wp-forest/10 pt-7">
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="micro-label text-wp-yellow mb-1 tracking-[0.15em]">
                      {t('pages.contact.mapEyebrow')}
                    </p>
                    <h4 className="font-display font-bold text-lg text-wp-forest">
                      {t('pages.contact.mapTitle')}
                    </h4>
                  </div>
                  <a
                    href={WILD_PATH_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-wp-forest px-4 py-2.5 font-display text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-wp-yellow hover:text-[#1B3A20]"
                  >
                    <Navigation size={14} aria-hidden="true" />
                    {t('pages.contact.mapDirections')}
                  </a>
                </div>

                <div className="relative min-h-[280px] flex-1 overflow-hidden border border-wp-forest/10">
                  <iframe
                    title={`${t('pages.contact.mapTitle')} - Wild Path Costa Rica`}
                    src={WILD_PATH_MAP_EMBED_URL}
                    className="absolute inset-0 h-full w-full"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                  <div className="pointer-events-none absolute left-3 top-3 max-w-[calc(100%-1.5rem)] bg-white/95 px-3 py-2 shadow-md">
                    <p className="micro-label text-wp-yellow mb-0.5">
                      {t('pages.contact.mapBaseLabel')}
                    </p>
                    <p className="font-display text-xs font-semibold text-wp-forest">
                      {t('pages.contact.locationLine')}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-graytext">
                  <p className="max-w-xs leading-relaxed">
                    {t('pages.contact.mapDescription')}
                  </p>
                  <a
                    href={WILD_PATH_MAP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-wp-forest transition-colors hover:text-wp-yellow"
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                    {t('pages.contact.mapOpen')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
