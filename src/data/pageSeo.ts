/**
 * SEO metadata for the static pages.
 *
 * Kept in one module so the prerender step (which writes the HTML crawlers see
 * first) and the client-side `useSeo` hook can use exactly the same titles and
 * descriptions. Every title is written for a real search intent and stays
 * within a readable length; nothing here is generated keyword filler.
 */

export type SeoLang = 'en' | 'es' | 'fr' | 'de'

export type PageSeoKey =
  | 'tours'
  | 'about'
  | 'blog'
  | 'gallery'
  | 'contact'
  | 'inspiration'
  | 'quickAnswers'
  | 'terms'
  | 'cancellation'

type LocalizedSeo = Record<SeoLang, { title: string; description: string }>

export const PAGE_SEO: Record<PageSeoKey, LocalizedSeo> = {
  tours: {
    en: {
      title: 'Bajos del Toro Tours & Nature Experiences | Wild Path',
      description:
        'Guided nature tours in Bajos del Toro, Costa Rica: waterfalls, cloud forest hikes, birdwatching, night walks and cultural experiences with local naturalists.',
    },
    es: {
      title: 'Tours y experiencias de naturaleza en Bajos del Toro | Wild Path',
      description:
        'Tours en Bajos del Toro, Costa Rica: cataratas, caminatas por bosque nublado, aves, caminatas nocturnas y experiencias culturales con naturalistas locales.',
    },
    fr: {
      title: 'Tours et expériences nature à Bajos del Toro | Wild Path',
      description:
        'Tours guidés à Bajos del Toro, Costa Rica : cascades, forêt de nuage, oiseaux, marches nocturnes et expériences culturelles avec des naturalistes locaux.',
    },
    de: {
      title: 'Touren und Naturerlebnisse in Bajos del Toro | Wild Path',
      description:
        'Naturtouren in Bajos del Toro, Costa Rica: Wasserfälle, Nebelwald, Vogelbeobachtung, Nachtwanderungen und kulturelle Erlebnisse mit lokalen Naturführern.',
    },
  },
  about: {
    en: {
      title: 'About Wild Path | Local Naturalist Guides in Bajos del Toro',
      description:
        'Meet Wild Path Costa Rica, founded by naturalist guides Daniel Sibaja and Isaac Sánchez to share the waterfalls, cloud forest and wildlife of Bajos del Toro.',
    },
    es: {
      title: 'Sobre Wild Path | Guías naturalistas locales en Bajos del Toro',
      description:
        'Conoce Wild Path Costa Rica, fundada por Daniel Sibaja e Isaac Sánchez para compartir las cataratas, el bosque nublado y la fauna de Bajos del Toro.',
    },
    fr: {
      title: 'À propos de Wild Path | Guides naturalistes à Bajos del Toro',
      description:
        'Découvrez Wild Path Costa Rica, fondé par Daniel Sibaja et Isaac Sánchez pour partager les cascades, la forêt de nuage et la faune de Bajos del Toro.',
    },
    de: {
      title: 'Über Wild Path | Naturführer in Bajos del Toro, Costa Rica',
      description:
        'Wild Path Costa Rica wurde von Daniel Sibaja und Isaac Sánchez gegründet, um Wasserfälle, Nebelwald und Tierwelt in Bajos del Toro zu zeigen.',
    },
  },
  blog: {
    en: {
      title: 'Bajos del Toro & Costa Rica Travel Guides | Wild Path',
      description:
        'Field notes and practical travel guides for Bajos del Toro and Costa Rica: waterfalls, birdwatching, wildlife, weather, hiking and itinerary planning.',
    },
    es: {
      title: 'Guías de viaje de Bajos del Toro y Costa Rica | Wild Path',
      description:
        'Notas de campo y guías prácticas de Bajos del Toro y Costa Rica: cataratas, aves, vida silvestre, clima, senderismo y planificación de itinerarios.',
    },
    fr: {
      title: 'Guides de voyage Bajos del Toro et Costa Rica | Wild Path',
      description:
        'Notes de terrain et guides pratiques pour Bajos del Toro et le Costa Rica : cascades, oiseaux, faune, météo, randonnée et préparation d’itinéraires.',
    },
    de: {
      title: 'Reiseguides für Bajos del Toro und Costa Rica | Wild Path',
      description:
        'Feldnotizen und praktische Reiseguides für Bajos del Toro und Costa Rica: Wasserfälle, Vögel, Tierwelt, Wetter, Wandern und Routenplanung.',
    },
  },
  gallery: {
    en: {
      title: 'Wildlife & Waterfall Photos from Bajos del Toro | Wild Path',
      description:
        'Photographs from Wild Path experiences in Bajos del Toro: cloud forest, waterfalls, birds, frogs, insects and the travelers who join our guided walks.',
    },
    es: {
      title: 'Fotos de fauna y cataratas de Bajos del Toro | Wild Path',
      description:
        'Fotografías de las experiencias de Wild Path en Bajos del Toro: bosque nublado, cataratas, aves, ranas, insectos y los viajeros que nos acompañan.',
    },
    fr: {
      title: 'Photos de faune et de cascades à Bajos del Toro | Wild Path',
      description:
        'Photographies des expériences Wild Path à Bajos del Toro : forêt de nuage, cascades, oiseaux, grenouilles, insectes et voyageurs accompagnés.',
    },
    de: {
      title: 'Fotos von Tierwelt und Wasserfällen in Bajos del Toro | Wild Path',
      description:
        'Fotografien aus den Wild-Path-Erlebnissen in Bajos del Toro: Nebelwald, Wasserfälle, Vögel, Frösche, Insekten und die Reisenden, die uns begleiten.',
    },
  },
  contact: {
    en: {
      title: 'Book a Tour in Bajos del Toro, Costa Rica | Wild Path',
      description:
        'Book a private nature tour in Bajos del Toro or ask about birdwatching, night walks, waterfalls and cloud forest routes. Contact us by WhatsApp, email or phone.',
    },
    es: {
      title: 'Reserva un tour en Bajos del Toro, Costa Rica | Wild Path',
      description:
        'Reserva un tour privado de naturaleza en Bajos del Toro o consulta sobre aves, caminatas nocturnas, cataratas y bosque nublado. WhatsApp, email o teléfono.',
    },
    fr: {
      title: 'Réserver un tour à Bajos del Toro, Costa Rica | Wild Path',
      description:
        'Réservez un tour nature privé à Bajos del Toro ou renseignez-vous sur les oiseaux, marches nocturnes, cascades et forêt de nuage. Contact par WhatsApp, e-mail ou téléphone.',
    },
    de: {
      title: 'Tour in Bajos del Toro, Costa Rica buchen | Wild Path',
      description:
        'Buchen Sie eine private Naturtour in Bajos del Toro oder fragen Sie nach Vögeln, Nachtwanderungen, Wasserfällen und Nebelwald. Kontakt per WhatsApp, E-Mail oder Telefon.',
    },
  },
  inspiration: {
    en: {
      title: 'Bajos del Toro Trip Ideas & Itineraries | Wild Path',
      description:
        'Trip ideas for Bajos del Toro and Costa Rica, organized around waterfalls, wildlife, birdwatching, cloud forest and authentic local experiences.',
    },
    es: {
      title: 'Ideas de viaje e itinerarios para Bajos del Toro | Wild Path',
      description:
        'Ideas de viaje para Bajos del Toro y Costa Rica, organizadas en torno a cataratas, vida silvestre, aves, bosque nublado y experiencias locales auténticas.',
    },
    fr: {
      title: 'Idées de voyage et itinéraires à Bajos del Toro | Wild Path',
      description:
        'Idées de voyage pour Bajos del Toro et le Costa Rica, autour des cascades, de la faune, des oiseaux, de la forêt de nuage et d’expériences locales authentiques.',
    },
    de: {
      title: 'Reiseideen und Routen für Bajos del Toro | Wild Path',
      description:
        'Reiseideen für Bajos del Toro und Costa Rica rund um Wasserfälle, Tierwelt, Vogelbeobachtung, Nebelwald und authentische lokale Erlebnisse.',
    },
  },
  quickAnswers: {
    en: {
      title: 'Bajos del Toro Travel FAQs: Planning Your Visit | Wild Path',
      description:
        'Local naturalist answers about visiting Bajos del Toro: why choose it over La Fortuna, distances from SJO, 4x4 advice, weather, waterfalls, hiking and guides.',
    },
    es: {
      title: 'Preguntas frecuentes para visitar Bajos del Toro | Wild Path',
      description:
        'Respuestas de naturalistas locales sobre Bajos del Toro: por qué elegirlo frente a La Fortuna, distancias desde el SJO, 4x4, clima, cataratas, senderismo y guías.',
    },
    fr: {
      title: 'FAQ voyage pour Bajos del Toro : préparer sa visite | Wild Path',
      description:
        'Réponses de naturalistes locaux sur Bajos del Toro : pourquoi le choisir plutôt que La Fortuna, distances depuis SJO, 4x4, météo, cascades, randonnée et guides.',
    },
    de: {
      title: 'Bajos del Toro Reise-FAQ: Besuch richtig planen | Wild Path',
      description:
        'Antworten lokaler Naturführer zu Bajos del Toro: warum statt La Fortuna, Entfernungen vom SJO, 4x4, Wetter, Wasserfälle, Wandern und Guides.',
    },
  },
  terms: {
    en: {
      title: 'Terms & Conditions | Wild Path Costa Rica',
      description:
        'Booking, payment, cancellation and participation terms for Wild Path Costa Rica nature tours in Bajos del Toro, Alajuela.',
    },
    es: {
      title: 'Términos y condiciones | Wild Path Costa Rica',
      description:
        'Condiciones de reserva, pago, cancelación y participación en los tours de naturaleza de Wild Path Costa Rica en Bajos del Toro, Alajuela.',
    },
    fr: {
      title: 'Conditions générales | Wild Path Costa Rica',
      description:
        'Conditions de réservation, de paiement, d’annulation et de participation aux tours nature de Wild Path Costa Rica à Bajos del Toro, Alajuela.',
    },
    de: {
      title: 'Allgemeine Geschäftsbedingungen | Wild Path Costa Rica',
      description:
        'Buchungs-, Zahlungs-, Stornierungs- und Teilnahmebedingungen für die Naturtouren von Wild Path Costa Rica in Bajos del Toro, Alajuela.',
    },
  },
  cancellation: {
    en: {
      title: 'Cancellation & Refund Policy | Wild Path Costa Rica',
      description:
        'Cancellation, rescheduling and refund conditions for Wild Path Costa Rica tours and private nature experiences in Bajos del Toro.',
    },
    es: {
      title: 'Política de cancelación y reembolso | Wild Path Costa Rica',
      description:
        'Condiciones de cancelación, reprogramación y reembolso de los tours y experiencias privadas de Wild Path Costa Rica en Bajos del Toro.',
    },
    fr: {
      title: 'Politique d’annulation et de remboursement | Wild Path Costa Rica',
      description:
        'Conditions d’annulation, de report et de remboursement des tours et expériences privées de Wild Path Costa Rica à Bajos del Toro.',
    },
    de: {
      title: 'Stornierung & Rückerstattung | Wild Path Costa Rica',
      description:
        'Bedingungen für Stornierung, Umbuchung und Rückerstattung der Touren und privaten Naturerlebnisse von Wild Path Costa Rica in Bajos del Toro.',
    },
  },
}

export function resolveSeoLang(language?: string): SeoLang {
  const code = (language || 'en').slice(0, 2).toLowerCase()
  return code === 'es' || code === 'fr' || code === 'de' ? code : 'en'
}

export function getPageSeo(key: PageSeoKey, language?: string) {
  return PAGE_SEO[key][resolveSeoLang(language)]
}
