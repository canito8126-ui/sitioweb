/**
 * Dedicated tour pages.
 *
 * Each tour owns three gallery photos in `photos` and may define a separate
 * `heroPhoto`. To replace a picture, drop an optimized JPG into `public/images/`
 * and update the filename here. No upload backend is required.
 */
import { type ExperienceKey } from './experiencePrices'

export type TourLang = 'en' | 'es' | 'fr' | 'de'

export interface TourFact {
  label: string
  value: string
}

export interface TourLink {
  label: string
  to: string
}

export interface TourCopy {
  name: string
  /** Longer, factual H1 used when the tour name alone is too short. */
  heroTitle?: string
  heroIntro?: string
  heroImageAlt?: string
  /** Optional inline photograph used inside the description section. */
  storyPhoto?: string
  storyImageAlt?: string
  storyCaption?: string
  eyebrow: string
  shortDescription: string
  intro: string[]
  highlights: string[]
  duration: string
  difficulty: string
  meetingPoint: string
  groupSize: string
  /** Optional replacement for the default details list. */
  details?: TourFact[]
  factsNote?: string
  whatToBring: string[]
  whatToBringNote?: string
  includedItems?: string[]
  notIncludedItems?: string[]
  bookLabel?: string
  contactLabel?: string
  ctaText?: string
  galleryTitle?: string
  relatedLinks?: TourLink[]
  photoAlts: [string, string, string]
  photoCaptions: [string, string, string]
  faqs: { q: string; a: string }[]
  seoTitle: string
  seoDescription: string
}

export interface Tour {
  slug: string
  priceKey: ExperienceKey
  /** Hero image; defaults to the first gallery photo when omitted. */
  heroPhoto?: string
  heroSrcSet?: string
  photoSrcSets?: [string, string, string]
  /** Exactly three gallery image slots, in display order. */
  photos: [string, string, string]
  /** Factual fields used to enrich structured data. */
  destinationName?: string
  /** Additional factual properties for tours without verified distance/elevation data. */
  schemaFacts?: TourFact[]
  schema?: {
    destinationName: string
    durationHours: number
    distanceKm?: number
    elevationGainM?: number
    elevationDescentM?: number
    difficulty: string
  }
  copy: {
    en: TourCopy
    es: TourCopy
    fr?: Partial<TourCopy>
    de?: Partial<TourCopy>
  }
}

export const TOURS: Tour[] = [
  {
    slug: 'blue-falls-costa-rica',
    priceKey: 'blueFalls',
    heroPhoto: '/images/blue-falls-costa-rica-hero.jpg',
    heroSrcSet: '/images/blue-falls-costa-rica-hero-960.jpg 960w, /images/blue-falls-costa-rica-hero.jpg 1280w',
    photoSrcSets: [
      '/images/blue-falls-costa-rica-cascades-480.jpg 480w, /images/blue-falls-costa-rica-cascades.jpg 960w',
      '/images/blue-falls-costa-rica-pools-480.jpg 480w, /images/blue-falls-costa-rica-pools.jpg 960w',
      '/images/blue-falls-costa-rica-trail-480.jpg 480w, /images/blue-falls-costa-rica-trail.jpg 960w',
    ],
    photos: [
      '/images/blue-falls-costa-rica-cascades.jpg',
      '/images/blue-falls-costa-rica-pools.jpg',
      '/images/blue-falls-costa-rica-trail.jpg',
    ],
    destinationName: 'Blue Falls of Costa Rica (Cataratas Celestes)',
    schemaFacts: [
      { label: 'Spanish name', value: 'Cataratas Celestes' },
      { label: 'Waterfalls', value: 'Six turquoise waterfalls' },
      { label: 'Duration', value: 'Approximately 3–4 hours' },
      { label: 'Difficulty', value: 'Moderate' },
      { label: 'Swimming', value: 'Possible in suitable natural pools, subject to conditions' },
    ],
    copy: {
      en: {
        name: 'Blue Falls of Costa Rica (Cataratas Celestes)',
        heroTitle: 'Blue Falls of Costa Rica: Explore 6 Turquoise Waterfalls in Bajos del Toro',
        heroIntro: "Discover the Blue Falls of Costa Rica, a spectacular waterfall destination in Bajos del Toro, Alajuela. Explore a series of turquoise waterfalls, natural pools and forest trails surrounded by the lush landscapes of Costa Rica's Central Mountain Range. Experience the region with a local naturalist guide and discover the biodiversity, geology and natural beauty that make Bajos del Toro such a remarkable destination.",
        heroImageAlt: 'Turquoise waterfall at Blue Falls of Costa Rica in Bajos del Toro',
        storyPhoto: '/images/blue-falls-costa-rica-visitors.jpg',
        storyImageAlt: 'Visitors at the natural pools of Blue Falls of Costa Rica in Bajos del Toro',
        storyCaption: 'Visitors enjoy the turquoise pools at Blue Falls of Costa Rica.',
        eyebrow: 'WATERFALL HIKE · BAJOS DEL TORO',
        shortDescription: 'Explore six turquoise waterfalls, natural pools and forest trails with a local naturalist guide in Bajos del Toro.',
        intro: [
          'Discover the Blue Falls of Costa Rica, a collection of spectacular turquoise waterfalls and natural pools hidden within the mountainous landscapes of Bajos del Toro, Alajuela.',
          'This experience takes you along forest trails connecting several waterfalls, river sections and natural swimming pools. The distinctive blue tones of the water, surrounded by lush vegetation, volcanic landscapes and the richness of the local ecosystem, make this an extraordinary place to explore.',
          'During the hike, you will discover different waterfalls and landscapes while enjoying the opportunity to swim in natural pools where conditions permit, observe the surrounding biodiversity and experience the forest at your own pace.',
          'With a local naturalist guide, the visit becomes more than a walk between waterfalls. Learn about the region\'s natural history, local ecology, plants, wildlife, geology and the ecosystems that make this mountainous region of Costa Rica unique.',
          'Whether you are visiting Costa Rica for adventure, photography, nature or simply to experience its spectacular waterfalls, Blue Falls offers an opportunity to explore the natural beauty of Bajos del Toro.',
        ],
        highlights: [
          'Explore six spectacular turquoise waterfalls.',
          'Discover natural pools surrounded by lush tropical vegetation.',
          'Hike through beautiful forest landscapes in Bajos del Toro.',
          'Enjoy opportunities for swimming where conditions permit.',
          'Experience the beauty of Costa Rica\'s mountainous landscapes.',
          'Observe local wildlife and forest biodiversity.',
          'Learn about the ecology, geology and natural history of the region with a local naturalist guide.',
          'Explore a distinctive waterfall experience in Bajos del Toro.',
        ],
        duration: 'Approximately 3–4 hours',
        difficulty: 'Moderate',
        meetingPoint: 'Bajos del Toro, Alajuela, Costa Rica (confirmed when you book)',
        groupSize: 'Small groups',
        details: [
          { label: 'Destination', value: 'Blue Falls of Costa Rica / Cataratas Celestes' },
          { label: 'Location', value: 'Bajos del Toro, Alajuela, Costa Rica' },
          { label: 'Waterfalls', value: 'Six turquoise waterfalls' },
          { label: 'Duration', value: 'Approximately 3–4 hours' },
          { label: 'Difficulty', value: 'Moderate, subject to trail conditions' },
          { label: 'Activity', value: 'Hiking, nature observation, waterfall exploration and swimming where conditions permit' },
          { label: 'Group size', value: 'Small groups' },
        ],
        factsNote: 'Routes, conditions and swimming access can change with rainfall. Your guide will confirm the safest option on the day.',
        whatToBring: [
          'Hiking shoes or trail shoes with good grip',
          'Water shoes or footwear appropriate for wet conditions and slippery surfaces',
          'Swimsuit',
          'Towel',
          'Comfortable clothing suitable for hiking',
          'Extra clothes',
          'Water bottle',
          'Snacks',
          'Waterproof bag or dry bag for electronics and personal belongings',
          'Sunscreen',
          'Insect repellent',
        ],
        whatToBringNote: 'Footwear deserves special attention: trails, rocks and pool edges can be slippery, and you may walk through wet sections.',
        bookLabel: 'Book Now',
        contactLabel: 'Contact for more info',
        ctaText: 'Explore the Blue Falls with a local naturalist guide.',
        galleryTitle: 'Blue Falls of Costa Rica gallery',
        photoAlts: [
          'Turquoise waterfall at Blue Falls of Costa Rica in Bajos del Toro',
          'Natural pool surrounded by tropical forest at Blue Falls Costa Rica',
          'Forest trail connecting waterfalls in Bajos del Toro',
        ],
        photoCaptions: [
          'One of the turquoise cascades at Blue Falls',
          'A natural pool along the route',
          'Forest trail between the waterfalls',
        ],
        faqs: [
          { q: 'Where are the Blue Falls of Costa Rica located?', a: 'The Blue Falls of Costa Rica are located in Bajos del Toro, Alajuela, in the mountainous region of Costa Rica\'s Central Valley, surrounded by forests, rivers and volcanic landscapes.' },
          { q: 'How many waterfalls are there at the Blue Falls of Costa Rica?', a: 'The Blue Falls experience features six turquoise waterfalls, along with natural pools and other scenic areas throughout the property.' },
          { q: 'How long does it take to visit the Blue Falls?', a: 'A guided exploration generally takes approximately 3–4 hours, depending on the route, hiking pace, trail conditions and time spent at the waterfalls.' },
          { q: 'Can you swim at the Blue Falls of Costa Rica?', a: 'Swimming is possible in designated or suitable natural pools, depending on current conditions and safety. Your guide will advise you about the safest places to enter the water.' },
          { q: 'How difficult is the hike at the Blue Falls?', a: 'The hike involves forest trails, uneven terrain, wet and potentially slippery sections, and walking between different waterfalls. A moderate level of physical fitness is recommended. The difficulty may vary depending on the route and current conditions.' },
          { q: 'Is the Blue Falls hike suitable for children?', a: 'Families with children may enjoy the experience, but suitability depends on the children\'s age, physical ability, hiking experience and the current trail and water conditions. Some sections may be challenging for younger children.' },
          { q: 'What should I bring to the Blue Falls?', a: 'Bring hiking shoes with good grip, footwear suitable for wet conditions, a swimsuit, towel, water, snacks, sunscreen, insect repellent, extra clothes and a waterproof bag for personal belongings.' },
          { q: 'Do I need a guide to visit the Blue Falls?', a: 'A local naturalist guide can enhance the experience by helping you navigate the trails, understand the surrounding ecosystems, identify wildlife and plants, and make the most of your visit while paying attention to changing conditions.' },
          { q: 'What happens if it rains?', a: 'Rain is common in Bajos del Toro. Trails, rocks and river sections can become slippery, and water levels may change quickly. The route or activity may be adjusted, postponed or cancelled if conditions become unsafe.' },
          { q: 'What other waterfalls can I visit in Bajos del Toro?', a: 'Bajos del Toro is home to several spectacular waterfalls and outdoor experiences, including Catarata del Toro, Vuelta del Cañón Waterfall, Río Agrio and other nature and hiking destinations. Explore our other tours to discover more of the region.' },
        ],
        relatedLinks: [
          { label: 'Vuelta del Cañón Waterfall', to: '/tours/vuelta-del-canon-waterfall-hike' },
          { label: 'Catarata del Toro', to: '/tours/catarata-del-toro' },
          { label: 'Río Agrio and Dino Land', to: '/tours/rio-agrio-dino-land' },
          { label: 'Cloud Forest Night Walk', to: '/tours/caminata-nocturna' },
          { label: 'Hiking and nature tours in Bajos del Toro', to: '/tours/senderismo-naturaleza' },
          { label: 'Things to do in Bajos del Toro', to: '/#things-to-do' },
        ],
        seoTitle: 'Blue Falls of Costa Rica Hike | 6 Waterfalls in Bajos del Toro',
        seoDescription: 'Explore the Blue Falls of Costa Rica in Bajos del Toro. Discover six turquoise waterfalls, natural pools, forest trails and local naturalist-guided experiences.',
      },
      es: {
        name: 'Cataratas Celestes de Costa Rica (Blue Falls)',
        heroTitle: 'Cataratas Celestes de Costa Rica: explora 6 cataratas turquesas en Bajos del Toro',
        heroIntro: 'Descubre las Cataratas Celestes de Costa Rica, un destino de cataratas en Bajos del Toro, Alajuela. Explora una serie de cataratas turquesas, piscinas naturales y senderos de bosque rodeados de los paisajes de la Cordillera Central de Costa Rica. Vive la región con un guía naturalista local y descubre la biodiversidad, la geología y la belleza natural que hacen de Bajos del Toro un destino tan especial.',
        heroImageAlt: 'Catarata turquesa en las Cataratas Celestes de Costa Rica, Bajos del Toro',
        storyPhoto: '/images/blue-falls-costa-rica-visitors.jpg',
        storyImageAlt: 'Visitantes en las piscinas naturales de las Cataratas Celestes de Costa Rica',
        storyCaption: 'Los visitantes disfrutan de las piscinas turquesas de las Cataratas Celestes.',
        eyebrow: 'CAMINATA A CATARATAS · BAJOS DEL TORO',
        shortDescription: 'Explora seis cataratas turquesas, piscinas naturales y senderos de bosque con un guía naturalista local en Bajos del Toro.',
        intro: [
          'Descubre las Cataratas Celestes de Costa Rica, un conjunto de cataratas turquesas y piscinas naturales escondidas entre los paisajes montañosos de Bajos del Toro, Alajuela.',
          'Esta experiencia recorre senderos de bosque que conectan varias cataratas, tramos de río y piscinas naturales. Los tonos azules del agua, rodeados de vegetación exuberante, paisajes volcánicos y la riqueza del ecosistema local, hacen de este lugar un destino excepcional.',
          'Durante la caminata descubrirás diferentes cataratas y paisajes, con la oportunidad de nadar en piscinas naturales cuando las condiciones lo permiten, observar la biodiversidad del entorno y disfrutar del bosque a tu ritmo.',
          'Con un guía naturalista local, la visita es mucho más que un paseo entre cataratas. Aprende sobre la historia natural de la región, la ecología local, las plantas, la fauna, la geología y los ecosistemas que hacen única esta zona montañosa de Costa Rica.',
          'Ya sea que viajes a Costa Rica por aventura, fotografía, naturaleza o simplemente para conocer sus cataratas, las Cataratas Celestes ofrecen una oportunidad para explorar la belleza natural de Bajos del Toro.',
        ],
        highlights: [
          'Explora seis cataratas turquesas.',
          'Descubre piscinas naturales rodeadas de vegetación tropical exuberante.',
          'Camina por hermosos paisajes de bosque en Bajos del Toro.',
          'Disfruta oportunidades de natación cuando las condiciones lo permiten.',
          'Conoce la belleza de los paisajes montañosos de Costa Rica.',
          'Observa la fauna local y la biodiversidad del bosque.',
          'Aprende sobre la ecología, la geología y la historia natural de la región con un guía naturalista local.',
          'Explora una experiencia de cataratas distintiva en Bajos del Toro.',
        ],
        duration: 'Aproximadamente 3–4 horas',
        difficulty: 'Moderada',
        meetingPoint: 'Bajos del Toro, Alajuela, Costa Rica (se confirma al reservar)',
        groupSize: 'Grupos pequeños',
        details: [
          { label: 'Destino', value: 'Cataratas Celestes / Blue Falls of Costa Rica' },
          { label: 'Ubicación', value: 'Bajos del Toro, Alajuela, Costa Rica' },
          { label: 'Cataratas', value: 'Seis cataratas turquesas' },
          { label: 'Duración', value: 'Aproximadamente 3–4 horas' },
          { label: 'Dificultad', value: 'Moderada, según las condiciones del sendero' },
          { label: 'Actividad', value: 'Senderismo, observación de naturaleza, exploración de cataratas y natación cuando las condiciones lo permiten' },
          { label: 'Tamaño del grupo', value: 'Grupos pequeños' },
        ],
        factsNote: 'Las rutas, las condiciones y el acceso a las piscinas pueden cambiar con la lluvia. Tu guía confirmará la opción más segura el día de la visita.',
        whatToBring: [
          'Zapatos de senderismo o zapatillas con buen agarre',
          'Zapatos de agua o calzado adecuado para condiciones húmedas y superficies resbaladizas',
          'Traje de baño',
          'Toalla',
          'Ropa cómoda adecuada para caminar',
          'Ropa extra',
          'Botella de agua',
          'Meriendas',
          'Bolsa impermeable o bolsa seca para objetos personales',
          'Protector solar',
          'Repelente de insectos',
        ],
        whatToBringNote: 'El calzado merece especial atención: los senderos, las rocas y los bordes de las piscinas pueden ser resbaladizos y es posible caminar por tramos húmedos.',
        bookLabel: 'Reservar ahora',
        contactLabel: 'Contactar para más información',
        ctaText: 'Explora las Cataratas Celestes con un guía naturalista local.',
        galleryTitle: 'Galería de las Cataratas Celestes de Costa Rica',
        photoAlts: [
          'Catarata turquesa en las Cataratas Celestes de Costa Rica, Bajos del Toro',
          'Piscina natural rodeada de bosque tropical en las Cataratas Celestes',
          'Sendero de bosque que conecta cataratas en Bajos del Toro',
        ],
        photoCaptions: [
          'Una de las cascadas turquesas de las Cataratas Celestes',
          'Una piscina natural en el recorrido',
          'Sendero de bosque entre las cataratas',
        ],
        faqs: [
          { q: '¿Dónde están las Cataratas Celestes de Costa Rica?', a: 'Las Cataratas Celestes de Costa Rica están en Bajos del Toro, Alajuela, en la región montañosa del Valle Central de Costa Rica, rodeadas de bosques, ríos y paisajes volcánicos.' },
          { q: '¿Cuántas cataratas hay en las Cataratas Celestes?', a: 'La experiencia de las Cataratas Celestes incluye seis cataratas turquesas, además de piscinas naturales y otras áreas paisajísticas.' },
          { q: '¿Cuánto dura la visita a las Cataratas Celestes?', a: 'Una exploración guiada dura aproximadamente 3–4 horas, según la ruta, el ritmo de caminata, las condiciones del sendero y el tiempo dedicado a las cataratas.' },
          { q: '¿Se puede nadar en las Cataratas Celestes?', a: 'La natación es posible en piscinas naturales designadas o adecuadas, según las condiciones actuales y la seguridad. Tu guía te indicará los lugares más seguros para entrar al agua.' },
          { q: '¿Qué tan difícil es la caminata en las Cataratas Celestes?', a: 'La caminata incluye senderos de bosque, terreno irregular, tramos húmedos y potencialmente resbaladizos, y desplazamientos entre cataratas. Se recomienda una condición física moderada. La dificultad puede variar según la ruta y las condiciones actuales.' },
          { q: '¿Es la caminata adecuada para niños?', a: 'Las familias con niños pueden disfrutar la experiencia, pero la idoneidad depende de la edad, la condición física, la experiencia en senderismo y las condiciones actuales del sendero y del agua. Algunos tramos pueden ser difíciles para los niños más pequeños.' },
          { q: '¿Qué debo llevar a las Cataratas Celestes?', a: 'Lleva zapatos con buen agarre, calzado adecuado para condiciones húmedas, traje de baño, toalla, agua, meriendas, protector solar, repelente de insectos, ropa extra y una bolsa impermeable para objetos personales.' },
          { q: '¿Necesito guía para visitar las Cataratas Celestes?', a: 'Un guía naturalista local puede mejorar la experiencia al ayudarte a recorrer los senderos, comprender los ecosistemas, identificar fauna y plantas y aprovechar la visita, prestando atención a las condiciones cambiantes.' },
          { q: '¿Qué pasa si llueve?', a: 'La lluvia es común en Bajos del Toro. Los senderos, las rocas y los tramos de río pueden volverse resbaladizos y los niveles de agua pueden cambiar rápidamente. La ruta o la actividad pueden ajustarse, posponerse o cancelarse si las condiciones no son seguras.' },
          { q: '¿Qué otras cataratas puedo visitar en Bajos del Toro?', a: 'Bajos del Toro cuenta con varias cataratas y experiencias al aire libre, como la Catarata del Toro, la catarata Vuelta del Cañón, Río Agrio y otros destinos de naturaleza y senderismo. Explora nuestros otros tours para conocer más de la región.' },
        ],
        relatedLinks: [
          { label: 'Catarata Vuelta del Cañón', to: '/tours/vuelta-del-canon-waterfall-hike' },
          { label: 'Catarata del Toro', to: '/tours/catarata-del-toro' },
          { label: 'Río Agrio y Dino Land', to: '/tours/rio-agrio-dino-land' },
          { label: 'Caminata nocturna en bosque nublado', to: '/tours/caminata-nocturna' },
          { label: 'Tours de senderismo y naturaleza en Bajos del Toro', to: '/tours/senderismo-naturaleza' },
          { label: 'Qué hacer en Bajos del Toro', to: '/#things-to-do' },
        ],
        seoTitle: 'Caminata a las Cataratas Celestes | 6 cataratas en Bajos del Toro',
        seoDescription: 'Explora las Cataratas Celestes de Costa Rica en Bajos del Toro. Descubre seis cataratas turquesas, piscinas naturales, senderos de bosque y experiencias guiadas por naturalistas locales.',
      },
      fr: { name: 'Blue Falls of Costa Rica (Cataratas Celestes)', shortDescription: 'Explorez six cascades turquoise, des piscines naturelles et des sentiers forestiers avec un guide naturaliste à Bajos del Toro.' },
      de: { name: 'Blue Falls of Costa Rica (Cataratas Celestes)', shortDescription: 'Entdecken Sie sechs türkisblaue Wasserfälle, natürliche Pools und Waldwege mit einem Naturkundeführer in Bajos del Toro.' },
    },
  },
  {
    slug: 'catarata-del-toro',
    priceKey: 'waterfalls',
    photos: ['/images/gal-catarata.jpg', '/images/exp-catarata.jpg', '/images/gal-amanecer.jpg'],
    copy: {
      en: {
        name: 'Catarata del Toro',
        eyebrow: 'WATERFALL EXPERIENCE · BAJOS DEL TORO',
        shortDescription: 'A dramatic waterfall plunging into an ancient volcanic crater, with trails and viewpoints.',
        intro: [
          'Catarata del Toro is one of the most striking landscapes in the Bajos del Toro area. The waterfall drops into an old volcanic crater, creating a setting unlike any other in Costa Rica.',
          'Your local guide explains the volcanic history of the site and helps you discover the plant and animal life of the surrounding rainforest.',
        ],
        highlights: ['Viewpoints over the volcanic crater', 'Guided interpretation of the geology', 'Rainforest trails and native plants', 'Bird and wildlife observation opportunities'],
        duration: 'Half day',
        difficulty: 'Moderate',
        meetingPoint: 'Bajos del Toro, Alajuela (confirmed when you book)',
        groupSize: 'Small groups',
        whatToBring: ['Comfortable hiking shoes', 'Rain jacket', 'Camera', 'Water'],
        photoAlts: ['Catarata del Toro falling into a volcanic crater', 'View of the waterfall from the trail', 'Sunrise over the Bajos del Toro mountains'],
        photoCaptions: ['The crater and the falls', 'A closer look at the waterfall', 'Mountain morning in Bajos del Toro'],
        faqs: [
          { q: 'How demanding is the visit?', a: 'The visit includes trails and viewpoints. Let us know your fitness level and we will advise you before booking.' },
          { q: 'Is food included?', a: 'No. Meals and drinks are not included in the tour price.' },
        ],
        seoTitle: 'Catarata del Toro Guided Tour | Wild Path',
        seoDescription: 'Visit Catarata del Toro with a local naturalist guide. Volcanic crater, rainforest trails and wildlife in Bajos del Toro.',
      },
      es: {
        name: 'Catarata del Toro',
        eyebrow: 'EXPERIENCIA DE CATARATAS · BAJOS DEL TORO',
        shortDescription: 'Una catarata imponente que cae en un cráter volcánico antiguo, con senderos y miradores.',
        intro: [
          'La Catarata del Toro es uno de los paisajes más impactantes de la zona de Bajos del Toro. La caída de agua dentro de un cráter volcánico antiguo crea un escenario único en Costa Rica.',
          'Tu guía local explica la historia volcánica del lugar y te ayuda a descubrir la flora y fauna del bosque que lo rodea.',
        ],
        highlights: ['Miradores sobre el cráter volcánico', 'Interpretación guiada de la geología', 'Senderos en bosque y plantas nativas', 'Oportunidades para observar aves y fauna'],
        duration: 'Media jornada',
        difficulty: 'Moderada',
        meetingPoint: 'Bajos del Toro, Alajuela (se confirma al reservar)',
        groupSize: 'Grupos pequeños',
        whatToBring: ['Zapatos cómodos para caminar', 'Impermeable', 'Cámara', 'Agua'],
        photoAlts: ['Catarata del Toro cayendo en un cráter volcánico', 'Vista de la catarata desde el sendero', 'Amanecer sobre las montañas de Bajos del Toro'],
        photoCaptions: ['El cráter y la catarata', 'La catarata de cerca', 'Mañana de montaña en Bajos del Toro'],
        faqs: [
          { q: '¿Qué tan exigente es la visita?', a: 'Incluye senderos y miradores. Cuéntanos tu condición física y te aconsejaremos antes de reservar.' },
          { q: '¿La comida está incluida?', a: 'No. Las comidas y bebidas no están incluidas en el precio del tour.' },
        ],
        seoTitle: 'Tour guiado a la Catarata del Toro | Wild Path',
        seoDescription: 'Visita la Catarata del Toro con un guía naturalista local. Cráter volcánico, senderos y fauna en Bajos del Toro.',
      },
      fr: { name: 'Catarata del Toro', shortDescription: 'Une cascade spectaculaire qui plonge dans un ancien cratère volcanique.' },
      de: { name: 'Catarata del Toro', shortDescription: 'Ein beeindruckender Wasserfall in einem alten Vulkankrater.' },
    },
  },
  {
    slug: 'vuelta-del-canon-waterfall-hike',
    priceKey: 'waterfalls',
    heroPhoto: '/images/vuelta-del-canon-waterfall-hero.jpg',
    heroSrcSet: '/images/vuelta-del-canon-waterfall-hero-960.jpg 960w, /images/vuelta-del-canon-waterfall-hero-1440.jpg 1440w, /images/vuelta-del-canon-waterfall-hero.jpg 1920w',
    photoSrcSets: [
      '/images/vuelta-del-canon-river-crossing-480.jpg 480w, /images/vuelta-del-canon-river-crossing.jpg 720w',
      '/images/vuelta-del-canon-canyon-trail-480.jpg 480w, /images/vuelta-del-canon-canyon-trail-800.jpg 800w, /images/vuelta-del-canon-canyon-trail.jpg 962w',
      '/images/vuelta-del-canon-waterfall-view-640.jpg 640w, /images/vuelta-del-canon-waterfall-view-960.jpg 960w, /images/vuelta-del-canon-waterfall-view.jpg 1200w',
    ],
    photos: [
      '/images/vuelta-del-canon-river-crossing.jpg',
      '/images/vuelta-del-canon-canyon-trail.jpg',
      '/images/vuelta-del-canon-waterfall-view.jpg',
    ],
    schema: {
      destinationName: 'Vuelta del Cañón Waterfall',
      durationHours: 5,
      distanceKm: 9.8,
      elevationGainM: 300,
      elevationDescentM: 300,
      difficulty: 'Moderate to challenging',
    },
    copy: {
      en: {
        name: 'Vuelta del Cañón Waterfall Hike',
        heroTitle: 'Vuelta del Cañón Waterfall Hike in Bajos del Toro, Costa Rica',
        heroIntro: 'Discover Vuelta del Cañón Waterfall, one of the most rewarding hiking adventures in Bajos del Toro, Costa Rica. Journey through lush mountain forests, rugged trails and river crossings to reach an impressive waterfall hidden within a natural canyon. This hike is ideal for travelers looking for an authentic outdoor adventure and a deeper connection with Costa Rica\'s natural landscapes.',
        heroImageAlt: 'Vuelta del Cañón Waterfall surrounded by canyon landscape in Bajos del Toro, Costa Rica',
        eyebrow: 'WATERFALL HIKE · BAJOS DEL TORO',
        shortDescription: 'A challenging 9.8 km hike through mountain forest, rivers and canyon landscapes to Vuelta del Cañón Waterfall.',
        intro: [
          'Explore one of the most rewarding hiking adventures in Bajos del Toro. The trail to Vuelta del Cañón Waterfall takes you through lush mountain forests, rugged terrain and river crossings before reaching an impressive waterfall hidden within a natural canyon.',
          'This hike offers an immersive experience in nature, ideal for travelers seeking adventure, beautiful landscapes and a more remote side of Costa Rica. Along the way, discover the landscapes and biodiversity of the region with an experienced local naturalist guide who can help you understand the surrounding ecosystem and natural history.',
          'The journey involves uneven terrain, muddy sections, river crossings and elevation changes, making it a rewarding adventure for hikers with a reasonable level of fitness.',
        ],
        highlights: [
          'Hike through lush tropical mountain forests.',
          'Cross natural streams and rivers along the trail.',
          'Discover a spectacular waterfall surrounded by a canyon.',
          'Experience the biodiversity of the Bajos del Toro region.',
          'Enjoy a challenging hike away from crowded tourist attractions.',
          'Explore the area with a local naturalist guide and learn about the forest, wildlife and natural history.',
        ],
        duration: 'Approximately 5 hours',
        difficulty: 'Moderate to challenging',
        meetingPoint: 'Bajos del Toro, Alajuela, Costa Rica (confirmed when you book)',
        groupSize: 'Small groups',
        details: [
          { label: 'Duration', value: 'Approximately 5 hours' },
          { label: 'Distance', value: 'Approximately 9.8 km / 6.1 miles round trip' },
          { label: 'Elevation gain', value: 'Approximately 300 m / 984 ft' },
          { label: 'Difficulty', value: 'Moderate to challenging' },
          { label: 'Location', value: 'Bajos del Toro, Alajuela, Costa Rica' },
          { label: 'Group size', value: 'Small groups' },
        ],
        factsNote: 'These figures are approximate and may vary depending on trail and weather conditions.',
        whatToBring: [
          'Hiking shoes with good grip, preferably waterproof',
          'Comfortable clothing suitable for hiking',
          'Extra clothes and socks',
          'At least 1.5–2 litres of water per person',
          'Snacks or lunch',
          'Waterproof bag or dry bag for personal belongings',
          'Sunscreen',
          'Insect repellent',
          'Swimsuit, if you wish to swim and conditions allow',
          'Towel',
        ],
        includedItems: ['Local naturalist guide', 'Walking stick', 'Private reserve entrance', 'Parking'],
        notIncludedItems: ['Meals and drinks', 'Private transfers'],
        bookLabel: 'Book Now',
        contactLabel: 'Contact for more info',
        ctaText: 'Explore Vuelta del Cañón Waterfall with a local naturalist guide.',
        galleryTitle: 'Vuelta del Cañón Waterfall gallery',
        relatedLinks: [
          { label: 'Blue Falls of Costa Rica (Cataratas Celestes)', to: '/tours/blue-falls-costa-rica' },
          { label: 'Catarata del Toro', to: '/tours/catarata-del-toro' },
          { label: 'Río Agrio and Dino Land', to: '/tours/rio-agrio-dino-land' },
          { label: 'Cloud Forest Night Walk', to: '/tours/caminata-nocturna' },
          { label: 'Hiking experiences in Bajos del Toro', to: '/tours/senderismo-naturaleza' },
          { label: 'Things to do in Bajos del Toro', to: '/#things-to-do' },
        ],
        photoAlts: [
          'Hiker crossing a river on the trail to Vuelta del Cañón Waterfall in Bajos del Toro',
          'Mountain forest trail on the route to Vuelta del Cañón Waterfall',
          'Vuelta del Cañón Waterfall surrounded by canyon landscape in Bajos del Toro',
        ],
        photoCaptions: [
          'River crossing on the way to the waterfall',
          'Forest trail toward Vuelta del Cañón',
          'Vuelta del Cañón Waterfall in its natural canyon',
        ],
        faqs: [
          { q: 'How difficult is the hike to Vuelta del Cañón Waterfall?', a: 'The hike is moderate to challenging due to uneven terrain, steep sections, muddy trails and river crossings. A reasonable level of physical fitness and previous hiking experience are recommended.' },
          { q: 'How long does the hike take?', a: 'The hike takes approximately 5 hours, depending on weather conditions, trail conditions, group pace and time spent at the waterfall.' },
          { q: 'Do we have to cross rivers?', a: 'Yes. The trail includes several river crossings, and water levels can vary depending on recent rainfall.' },
          { q: 'Can I swim at Vuelta del Cañón Waterfall?', a: 'Swimming may be possible depending on water conditions, currents and safety at the time of the visit. Your guide will assess conditions and advise accordingly.' },
          { q: 'Is this hike suitable for children?', a: 'It may be suitable for physically active older children with hiking experience. However, the challenging terrain, distance and river crossings should be considered before booking.' },
          { q: 'Do I need a guide for Vuelta del Cañón Waterfall?', a: 'We highly recommend hiking with an experienced local guide who knows the trail, river crossings and changing conditions. A guide also enriches the experience through naturalist interpretation of the surrounding ecosystem.' },
          { q: 'What happens if it rains?', a: 'Rain is common in the cloud forest. Trail and river conditions can change quickly, so the hike may be adjusted, postponed or cancelled if conditions become unsafe.' },
          { q: 'What should I bring on the hike?', a: 'Bring hiking shoes with good grip, comfortable hiking clothing, extra clothes, water, snacks or lunch, a waterproof bag, sunscreen and insect repellent. A swimsuit and towel may also be useful if conditions allow swimming.' },
        ],
        seoTitle: 'Vuelta del Cañón Waterfall Hike | Bajos del Toro, Costa Rica',
        seoDescription: 'Explore Vuelta del Cañón Waterfall in Bajos del Toro, Costa Rica. A challenging 9.8 km hike through mountain forests, rivers and spectacular canyon landscapes.',
      },
      es: {
        name: 'Caminata a la Catarata Vuelta del Cañón',
        heroTitle: 'Caminata a la Catarata Vuelta del Cañón en Bajos del Toro, Costa Rica',
        heroIntro: 'Descubre la catarata Vuelta del Cañón, una de las aventuras de senderismo más gratificantes en Bajos del Toro, Costa Rica. Recorre bosques de montaña, senderos irregulares y cruces de río hasta llegar a una impresionante catarata escondida en un cañón natural. Esta caminata es ideal para viajeros que buscan una aventura auténtica al aire libre y una conexión más profunda con los paisajes naturales de Costa Rica.',
        heroImageAlt: 'Catarata Vuelta del Cañón rodeada por el paisaje del cañón en Bajos del Toro, Costa Rica',
        eyebrow: 'CAMINATA A CATARATA · BAJOS DEL TORO',
        shortDescription: 'Una caminata exigente de 9,8 km entre bosques de montaña, ríos y paisajes de cañón hasta la catarata Vuelta del Cañón.',
        intro: [
          'Explora una de las aventuras de senderismo más gratificantes en Bajos del Toro. El sendero hacia la catarata Vuelta del Cañón atraviesa bosques de montaña, terrenos irregulares y cruces de río antes de llegar a una impresionante catarata escondida en un cañón natural.',
          'Esta caminata ofrece una experiencia inmersiva en la naturaleza, ideal para viajeros que buscan aventura, paisajes hermosos y un lado más remoto de Costa Rica. Durante el recorrido, descubre los paisajes y la biodiversidad de la región con un guía naturalista local que puede ayudarte a comprender el ecosistema y la historia natural.',
          'El recorrido incluye terreno irregular, secciones con barro, cruces de río y cambios de elevación, lo que lo convierte en una aventura gratificante para senderistas con una condición física razonable.',
        ],
        highlights: [
          'Caminar entre bosques tropicales de montaña.',
          'Cruzar arroyos y ríos naturales durante el sendero.',
          'Descubrir una catarata espectacular rodeada por un cañón.',
          'Conocer la biodiversidad de la región de Bajos del Toro.',
          'Disfrutar una caminata exigente lejos de los destinos turísticos masivos.',
          'Explorar la zona con un guía naturalista local y aprender sobre el bosque, la fauna y la historia natural.',
        ],
        duration: 'Aproximadamente 5 horas',
        difficulty: 'Moderada a exigente',
        meetingPoint: 'Bajos del Toro, Alajuela, Costa Rica (se confirma al reservar)',
        groupSize: 'Grupos pequeños',
        details: [
          { label: 'Duración', value: 'Aproximadamente 5 horas' },
          { label: 'Distancia', value: 'Aproximadamente 9,8 km / 6,1 millas ida y vuelta' },
          { label: 'Ganancia de elevación', value: 'Aproximadamente 300 m / 984 pies' },
          { label: 'Dificultad', value: 'Moderada a exigente' },
          { label: 'Ubicación', value: 'Bajos del Toro, Alajuela, Costa Rica' },
          { label: 'Tamaño del grupo', value: 'Grupos pequeños' },
        ],
        factsNote: 'Estas cifras son aproximadas y pueden variar según el estado del sendero y las condiciones climáticas.',
        whatToBring: [
          'Zapatos de senderismo con buen agarre, preferiblemente impermeables',
          'Ropa cómoda adecuada para caminar',
          'Ropa y calcetines extra',
          'Al menos 1,5–2 litros de agua por persona',
          'Meriendas o almuerzo',
          'Bolsa impermeable o bolsa seca para pertenencias',
          'Protector solar',
          'Repelente de insectos',
          'Traje de baño, si deseas nadar y las condiciones lo permiten',
          'Toalla',
        ],
        includedItems: ['Guía naturalista local', 'Bastón de caminata', 'Entrada a la reserva privada', 'Parqueo'],
        notIncludedItems: ['Comidas y bebidas', 'Traslados privados'],
        bookLabel: 'Reservar ahora',
        contactLabel: 'Contactar para más información',
        ctaText: 'Explora la catarata Vuelta del Cañón con un guía naturalista local.',
        galleryTitle: 'Galería de la catarata Vuelta del Cañón',
        relatedLinks: [
          { label: 'Cataratas Celestes de Costa Rica', to: '/tours/blue-falls-costa-rica' },
          { label: 'Catarata del Toro', to: '/tours/catarata-del-toro' },
          { label: 'Río Agrio y Dino Land', to: '/tours/rio-agrio-dino-land' },
          { label: 'Caminata nocturna en el bosque de niebla', to: '/tours/caminata-nocturna' },
          { label: 'Caminatas en Bajos del Toro', to: '/tours/senderismo-naturaleza' },
          { label: 'Qué hacer en Bajos del Toro', to: '/#things-to-do' },
        ],
        photoAlts: [
          'Excursionista cruzando un río en el sendero hacia la catarata Vuelta del Cañón en Bajos del Toro',
          'Sendero de bosque de montaña en la ruta hacia la catarata Vuelta del Cañón',
          'Catarata Vuelta del Cañón rodeada por el paisaje del cañón en Bajos del Toro',
        ],
        photoCaptions: [
          'Cruce de río en el camino hacia la catarata',
          'Sendero de bosque hacia Vuelta del Cañón',
          'La catarata Vuelta del Cañón en su cañón natural',
        ],
        faqs: [
          { q: '¿Qué tan difícil es la caminata a la catarata Vuelta del Cañón?', a: 'La caminata es moderada a exigente debido al terreno irregular, las secciones empinadas, los senderos con barro y los cruces de río. Se recomienda una condición física razonable y experiencia previa en senderismo.' },
          { q: '¿Cuánto dura la caminata?', a: 'La caminata dura aproximadamente 5 horas, según las condiciones climáticas, el estado del sendero, el ritmo del grupo y el tiempo dedicado a la catarata.' },
          { q: '¿Tenemos que cruzar ríos?', a: 'Sí. El sendero incluye varios cruces de río, y los niveles de agua pueden variar según las lluvias recientes.' },
          { q: '¿Puedo nadar en la catarata Vuelta del Cañón?', a: 'Es posible nadar según las condiciones del agua, las corrientes y la seguridad al momento de la visita. El guía evaluará las condiciones y te aconsejará.' },
          { q: '¿Es adecuada esta caminata para niños?', a: 'Puede ser adecuada para niños mayores físicamente activos con experiencia en senderismo. Sin embargo, hay que considerar el terreno exigente, la distancia y los cruces de río antes de reservar.' },
          { q: '¿Necesito un guía para la catarata Vuelta del Cañón?', a: 'Recomendamos ampliamente caminar con un guía local experimentado que conozca el sendero, los cruces de río y las condiciones cambiantes. El guía también enriquece la experiencia con interpretación naturalista del ecosistema.' },
          { q: '¿Qué pasa si llueve?', a: 'La lluvia es común en el bosque de niebla. Las condiciones del sendero y los ríos pueden cambiar rápidamente, por lo que la caminata puede ajustarse, posponerse o cancelarse si las condiciones no son seguras.' },
          { q: '¿Qué debo llevar en la caminata?', a: 'Lleva zapatos de senderismo con buen agarre, ropa cómoda para caminar, ropa extra, agua, meriendas o almuerzo, una bolsa impermeable, protector solar y repelente de insectos. Un traje de baño y una toalla también pueden ser útiles si las condiciones permiten nadar.' },
        ],
        seoTitle: 'Caminata a la Catarata Vuelta del Cañón | Bajos del Toro, Costa Rica',
        seoDescription: 'Explora la catarata Vuelta del Cañón en Bajos del Toro, Costa Rica. Una caminata exigente de 9,8 km entre bosques de montaña, ríos y paisajes de cañón.',
      },
      fr: { name: 'Randonnée à la cascade Vuelta del Cañón', shortDescription: 'Une randonnée exigeante de 9,8 km vers la cascade Vuelta del Cañón, à Bajos del Toro.' },
      de: { name: 'Wanderung zum Vuelta-del-Cañón-Wasserfall', shortDescription: 'Eine anspruchsvolle 9,8 km Wanderung zum Vuelta-del-Cañón-Wasserfall in Bajos del Toro.' },
    },
  },
  {
    slug: 'tesoro-escondido',
    priceKey: 'forest',
    photos: ['/images/exp-bosque.jpg', '/images/gal-bosque.jpg', '/images/gal-helechos.jpg'],
    copy: {
      en: {
        name: 'Tesoro Escondido',
        eyebrow: 'NATURE RESERVE · BAJOS DEL TORO',
        shortDescription: 'Explore a forest area rich in birds and wildlife with a guide who knows where to look.',
        intro: [
          'Tesoro Escondido is a quiet forest area where the value is in the details: birds in the canopy, frogs in the understory and the small signs of wildlife that are easy to overlook.',
          'A guided walk helps you slow down and understand the relationships between the forest, its animals and the landscape of Bajos del Toro.',
        ],
        highlights: ['Guided forest walk', 'Bird and amphibian observation', 'Native plants and forest ecology', 'Interpretation by a local naturalist'],
        duration: '2–4 hours',
        difficulty: 'Easy to moderate',
        meetingPoint: 'Bajos del Toro, Alajuela (confirmed when you book)',
        groupSize: 'Small groups',
        whatToBring: ['Comfortable walking shoes', 'Rain jacket', 'Binoculars if you have them', 'Camera and insect repellent'],
        photoAlts: ['Mature forest trail at Tesoro Escondido', 'Cloud forest interior near Bajos del Toro', 'Ferns along a forest trail'],
        photoCaptions: ['Inside the forest', 'Cloud forest vegetation', 'Details of the understory'],
        faqs: [
          { q: 'Is it suitable for children?', a: 'Many walks can be adapted for families. Tell us the ages in your group and we will suggest the best option.' },
          { q: 'Is food included?', a: 'No. Meals and drinks are not included in the tour price.' },
        ],
        seoTitle: 'Tesoro Escondido Nature Walk | Wild Path',
        seoDescription: 'Guided nature walk at Tesoro Escondido in Bajos del Toro: birds, wildlife and cloud forest interpretation.',
      },
      es: {
        name: 'Tesoro Escondido',
        eyebrow: 'RESERVA NATURAL · BAJOS DEL TORO',
        shortDescription: 'Explora un área de bosque rica en aves y fauna con un guía que sabe dónde mirar.',
        intro: [
          'Tesoro Escondido es un área de bosque tranquila donde el valor está en los detalles: aves en el dosel, ranas en el sotobosque y pequeñas señales de fauna fáciles de pasar por alto.',
          'Una caminata guiada te ayuda a bajar el ritmo y comprender las relaciones entre el bosque, sus animales y el paisaje de Bajos del Toro.',
        ],
        highlights: ['Caminata guiada por el bosque', 'Observación de aves y anfibios', 'Plantas nativas y ecología forestal', 'Interpretación de un naturalista local'],
        duration: '2–4 horas',
        difficulty: 'Fácil a moderada',
        meetingPoint: 'Bajos del Toro, Alajuela (se confirma al reservar)',
        groupSize: 'Grupos pequeños',
        whatToBring: ['Zapatos cómodos', 'Impermeable', 'Binoculares si tienes', 'Cámara y repelente de insectos'],
        photoAlts: ['Sendero de bosque maduro en Tesoro Escondido', 'Interior del bosque nublado cerca de Bajos del Toro', 'Helechos junto a un sendero'],
        photoCaptions: ['Dentro del bosque', 'Vegetación de bosque nublado', 'Detalles del sotobosque'],
        faqs: [
          { q: '¿Es adecuado para niños?', a: 'Muchas caminatas se pueden adaptar para familias. Cuéntanos las edades y te sugeriremos la mejor opción.' },
          { q: '¿La comida está incluida?', a: 'No. Las comidas y bebidas no están incluidas en el precio del tour.' },
        ],
        seoTitle: 'Caminata natural en Tesoro Escondido | Wild Path',
        seoDescription: 'Caminata guiada en Tesoro Escondido, Bajos del Toro: aves, fauna e interpretación del bosque nublado.',
      },
      fr: { name: 'Tesoro Escondido', shortDescription: 'Explorer une zone forestière riche en oiseaux et en faune avec un guide local.' },
      de: { name: 'Tesoro Escondido', shortDescription: 'Ein Waldgebiet reich an Vögeln und Tierwelt – mit einem ortskundigen Führer.' },
    },
  },
  {
    slug: 'rio-agrio-dino-land',
    priceKey: 'naturalist',
    photos: ['/images/gal-rana.jpg', '/images/wildlife_jungle_thumb.jpg', '/images/gal-sendero.jpg'],
    copy: {
      en: {
        name: 'Río Agrio & Dino Land',
        eyebrow: 'NATURE & LOCAL HISTORY · BAJOS DEL TORO',
        shortDescription: 'A different side of Bajos del Toro: rivers, forest trails and surprising natural history details.',
        intro: [
          'This experience combines a riverside walk with the unusual natural and local history of the area. It is a good choice for travelers who enjoy stories as much as landscapes.',
          'Your guide connects what you see along the trail with the geology, the river and the communities of Bajos del Toro.',
        ],
        highlights: ['Riverside forest walk', 'Local natural history interpretation', 'Wildlife observation', 'A lesser-visited side of the region'],
        duration: '2–4 hours',
        difficulty: 'Easy to moderate',
        meetingPoint: 'Bajos del Toro, Alajuela (confirmed when you book)',
        groupSize: 'Small groups',
        whatToBring: ['Comfortable walking shoes', 'Rain jacket', 'Camera', 'Water and insect repellent'],
        photoAlts: ['Frog near a river in Bajos del Toro', 'Lush vegetation along a forest trail', 'Forest path in the Río Agrio area'],
        photoCaptions: ['Wildlife near the river', 'Forest along the route', 'The trail through the area'],
        faqs: [
          { q: 'What makes this experience different?', a: 'It focuses on local history and natural details rather than only on a single viewpoint.' },
          { q: 'Is food included?', a: 'No. Meals and drinks are not included in the tour price.' },
        ],
        seoTitle: 'Río Agrio & Dino Land Tour | Wild Path',
        seoDescription: 'Explore rivers, forest trails and local natural history in Bajos del Toro with a naturalist guide.',
      },
      es: {
        name: 'Río Agrio y Dino Land',
        eyebrow: 'NATURALEZA E HISTORIA LOCAL · BAJOS DEL TORO',
        shortDescription: 'Un lado distinto de Bajos del Toro: ríos, senderos y detalles sorprendentes de historia natural.',
        intro: [
          'Esta experiencia combina una caminata junto al río con la particular historia natural y local de la zona. Es una buena opción para quienes disfrutan las historias tanto como los paisajes.',
          'Tu guía conecta lo que ves en el sendero con la geología, el río y las comunidades de Bajos del Toro.',
        ],
        highlights: ['Caminata junto al río', 'Interpretación de historia natural local', 'Observación de fauna', 'Un lado menos visitado de la región'],
        duration: '2–4 horas',
        difficulty: 'Fácil a moderada',
        meetingPoint: 'Bajos del Toro, Alajuela (se confirma al reservar)',
        groupSize: 'Grupos pequeños',
        whatToBring: ['Zapatos cómodos', 'Impermeable', 'Cámara', 'Agua y repelente de insectos'],
        photoAlts: ['Rana cerca de un río en Bajos del Toro', 'Vegetación exuberante junto a un sendero', 'Sendero en la zona de Río Agrio'],
        photoCaptions: ['Fauna cerca del río', 'Bosque en el recorrido', 'El sendero de la zona'],
        faqs: [
          { q: '¿Qué hace distinta esta experiencia?', a: 'Se centra en la historia local y los detalles naturales, no solo en un mirador.' },
          { q: '¿La comida está incluida?', a: 'No. Las comidas y bebidas no están incluidas en el precio del tour.' },
        ],
        seoTitle: 'Tour Río Agrio y Dino Land | Wild Path',
        seoDescription: 'Explora ríos, senderos e historia natural local en Bajos del Toro con un guía naturalista.',
      },
      fr: { name: 'Río Agrio & Dino Land', shortDescription: 'Rivières, sentiers et histoire naturelle locale à Bajos del Toro.' },
      de: { name: 'Río Agrio & Dino Land', shortDescription: 'Flüsse, Waldpfade und lokale Naturgeschichte in Bajos del Toro.' },
    },
  },
  {
    slug: 'caminata-nocturna',
    priceKey: 'nocturnal',
    photos: ['/images/exp-nocturna.jpg', '/images/gal-rana.jpg', '/images/gal-amanecer.jpg'],
    copy: {
      en: {
        name: 'Cloud Forest Night Walk',
        eyebrow: 'NIGHT WALK · BAJOS DEL TORO',
        shortDescription: 'Explore the cloud forest after dark with flashlights and a naturalist guide.',
        intro: [
          'At night the cloud forest becomes a different world. Frogs, insects, reptiles and other creatures that hide during the day become active after sunset.',
          'Walk with a local naturalist guide who knows the trails and can point out species you would otherwise miss, while explaining their behaviour and ecological roles.',
        ],
        highlights: ['Guided walk with flashlights', 'Nocturnal frogs, insects and reptiles', 'Behaviour and ecology interpretation', 'A different perspective on the cloud forest'],
        duration: '2 hours',
        difficulty: 'Easy',
        meetingPoint: 'Bajos del Toro, Alajuela (confirmed when you book)',
        groupSize: 'Small groups',
        whatToBring: ['Closed shoes', 'Warm layer and rain jacket', 'Insect repellent', 'Camera'],
        photoAlts: ['Guided night walk in the cloud forest', 'Frog found during a night walk', 'Cloud forest at dawn'],
        photoCaptions: ['Night walk with flashlights', 'A nocturnal frog', 'The forest after the walk'],
        faqs: [
          { q: 'Are flashlights provided?', a: 'Yes. Flashlights are provided for the night walk.' },
          { q: 'Is food included?', a: 'No. Meals and drinks are not included in the tour price.' },
        ],
        seoTitle: 'Cloud Forest Night Walk in Bajos del Toro | Wild Path',
        seoDescription: 'Guided night walk in the cloud forest of Bajos del Toro. Find nocturnal wildlife with a local naturalist guide.',
      },
      es: {
        name: 'Caminata nocturna en bosque nublado',
        eyebrow: 'CAMINATA NOCTURNA · BAJOS DEL TORO',
        shortDescription: 'Explora el bosque nublado de noche con linternas y un guía naturalista.',
        intro: [
          'De noche, el bosque nublado se convierte en otro mundo. Ranas, insectos, reptiles y otras criaturas que se esconden de día se activan después del atardecer.',
          'Camina con un guía naturalista local que conoce los senderos y te señala especies que de otro modo pasarían desapercibidas, mientras explica su comportamiento y su papel ecológico.',
        ],
        highlights: ['Caminata guiada con linternas', 'Ranas, insectos y reptiles nocturnos', 'Interpretación de comportamiento y ecología', 'Otra perspectiva del bosque nublado'],
        duration: '2 horas',
        difficulty: 'Fácil',
        meetingPoint: 'Bajos del Toro, Alajuela (se confirma al reservar)',
        groupSize: 'Grupos pequeños',
        whatToBring: ['Zapatos cerrados', 'Ropa abrigadora e impermeable', 'Repelente de insectos', 'Cámara'],
        photoAlts: ['Caminata nocturna en el bosque nublado', 'Rana encontrada durante una caminata nocturna', 'Bosque nublado al amanecer'],
        photoCaptions: ['Caminata con linternas', 'Una rana nocturna', 'El bosque después del recorrido'],
        faqs: [
          { q: '¿Se proporcionan linternas?', a: 'Sí. Las linternas se proporcionan para la caminata nocturna.' },
          { q: '¿La comida está incluida?', a: 'No. Las comidas y bebidas no están incluidas en el precio del tour.' },
        ],
        seoTitle: 'Caminata nocturna en Bajos del Toro | Wild Path',
        seoDescription: 'Caminata nocturna guiada en el bosque nublado de Bajos del Toro. Descubre fauna nocturna con un guía naturalista.',
      },
      fr: { name: 'Marche nocturne en forêt de nuage', shortDescription: 'Explorez la forêt de nuage de nuit avec lampes torches et un guide naturaliste.' },
      de: { name: 'Nachtwanderung im Nebelwald', shortDescription: 'Erkunden Sie den Nebelwald nachts mit Taschenlampen und einem Naturführer.' },
    },
  },
  {
    slug: 'avistamiento-de-aves',
    priceKey: 'birds',
    photos: ['/images/exp-aves.jpg', '/images/gal-quetzal.jpg', '/images/gal-colibri.jpg'],
    copy: {
      en: {
        name: 'Birdwatching in Bajos del Toro',
        eyebrow: 'BIRDWATCHING · BAJOS DEL TORO',
        shortDescription: 'Look for birds in cloud forest and mid-elevation habitats with a guide who knows the area.',
        intro: [
          'Bajos del Toro sits between cloud forest and mid-elevation habitats, which makes it an underrated destination for birdwatching.',
          'A local guide helps you find the birds, recognize their calls and understand the habitats they use, whether you are an experienced birder or simply curious.',
        ],
        highlights: ['Guided birding walk', 'Cloud forest and mid-elevation species', 'Calls and behaviour interpretation', 'Small group pace'],
        duration: '2 hours',
        difficulty: 'Easy',
        meetingPoint: 'Bajos del Toro, Alajuela (confirmed when you book)',
        groupSize: 'Small groups',
        whatToBring: ['Binoculars', 'Comfortable walking shoes', 'Rain jacket', 'Notebook or bird app'],
        photoAlts: ['Wild bird during a birdwatching tour', 'Quetzal in a Costa Rican cloud forest', 'Hummingbird in Bajos del Toro'],
        photoCaptions: ['Birdwatching in the forest', 'A quetzal sighting', 'Hummingbird at a flower'],
        faqs: [
          { q: 'Do I need to be an experienced birder?', a: 'No. The walk can be adapted to your level of experience.' },
          { q: 'Is food included?', a: 'No. Meals and drinks are not included in the tour price.' },
        ],
        seoTitle: 'Birdwatching Tour in Bajos del Toro | Wild Path',
        seoDescription: 'Birdwatching in Bajos del Toro with a local naturalist guide. Cloud forest birds, calls and habitats.',
      },
      es: {
        name: 'Avistamiento de aves en Bajos del Toro',
        eyebrow: 'AVISTAMIENTO DE AVES · BAJOS DEL TORO',
        shortDescription: 'Busca aves en el bosque nublado con un guía que conoce la zona.',
        intro: [
          'Bajos del Toro se encuentra entre el bosque nublado y hábitats de media altitud, lo que lo convierte en un destino subestimado para el avistamiento de aves.',
          'Un guía local te ayuda a encontrar las aves, reconocer sus cantos y entender sus hábitats, tanto si eres observador experimentado como si solo tienes curiosidad.',
        ],
        highlights: ['Caminata guiada de avistamiento', 'Especies de bosque nublado y media altitud', 'Interpretación de cantos y comportamiento', 'Ritmo de grupo pequeño'],
        duration: '2 horas',
        difficulty: 'Fácil',
        meetingPoint: 'Bajos del Toro, Alajuela (se confirma al reservar)',
        groupSize: 'Grupos pequeños',
        whatToBring: ['Binoculares', 'Zapatos cómodos', 'Impermeable', 'Cuaderno o app de aves'],
        photoAlts: ['Ave silvestre durante un tour de avistamiento', 'Quetzal en un bosque nublado de Costa Rica', 'Colibrí en Bajos del Toro'],
        photoCaptions: ['Avistamiento en el bosque', 'Un quetzal', 'Colibrí en una flor'],
        faqs: [
          { q: '¿Necesito ser observador experimentado?', a: 'No. La caminata se adapta a tu nivel de experiencia.' },
          { q: '¿La comida está incluida?', a: 'No. Las comidas y bebidas no están incluidas en el precio del tour.' },
        ],
        seoTitle: 'Tour de avistamiento de aves en Bajos del Toro | Wild Path',
        seoDescription: 'Avistamiento de aves en Bajos del Toro con guía naturalista local. Aves del bosque nublado, cantos y hábitats.',
      },
      fr: { name: 'Observation des oiseaux à Bajos del Toro', shortDescription: 'Observer les oiseaux en forêt de nuage avec un guide qui connaît la région.' },
      de: { name: 'Vogelbeobachtung in Bajos del Toro', shortDescription: 'Vögel im Nebelwald mit einem Führer beobachten, der die Region kennt.' },
    },
  },
  {
    slug: 'senderismo-naturaleza',
    priceKey: 'forest',
    photos: ['/images/gal-sendero.jpg', '/images/exp-bosque.jpg', '/images/gal-bosque.jpg'],
    copy: {
      en: {
        name: 'Nature & Wildlife Hiking',
        eyebrow: 'NATURE HIKE · BAJOS DEL TORO',
        shortDescription: 'Walk mature forest trails and discover the wildlife and ecology of Bajos del Toro.',
        intro: [
          'This is a nature-first hike along mature forest trails in the Bajos del Toro mountains. The focus is as much on what lives in the forest as on the scenery.',
          'Your naturalist guide points out birds, frogs, plants and the ecological relationships that connect them, and adapts the route to your interests and fitness.',
        ],
        highlights: ['Guided hike through mature forest', 'Wildlife and plant observation', 'Naturalist interpretation along the trail', 'Route matched to your fitness level'],
        duration: '4–6 hours',
        difficulty: 'Moderate',
        meetingPoint: 'Bajos del Toro, Alajuela (confirmed when you book)',
        groupSize: 'Small groups',
        whatToBring: ['Hiking shoes', 'Rain jacket', 'Water and insect repellent', 'Camera'],
        photoAlts: ['Hiking trail in the Bajos del Toro cloud forest', 'Forest trail used for nature hikes', 'Cloud forest interior'],
        photoCaptions: ['The hiking trail', 'Inside the forest', 'Cloud forest landscape'],
        faqs: [
          { q: 'Can the route be adapted?', a: 'Yes. We adjust the pace and focus of the hike to your group and fitness level.' },
          { q: 'Is food included?', a: 'No. Meals and drinks are not included in the tour price.' },
        ],
        seoTitle: 'Nature & Wildlife Hike in Bajos del Toro | Wild Path',
        seoDescription: 'Guided nature hike in Bajos del Toro. Wildlife, plants and cloud forest ecology with a local naturalist.',
      },
      es: {
        name: 'Senderismo y vida silvestre',
        eyebrow: 'CAMINATA DE NATURALEZA · BAJOS DEL TORO',
        shortDescription: 'Recorre senderos de bosque maduro y descubre la fauna y la ecología de Bajos del Toro.',
        intro: [
          'Esta caminata se centra en la naturaleza, a lo largo de senderos de bosque maduro en las montañas de Bajos del Toro. El objetivo es comprender qué vive en el bosque tanto como disfrutar el paisaje.',
          'Tu guía naturalista te señala aves, ranas, plantas y las relaciones ecológicas que las conectan, y adapta la ruta a tus intereses y condición física.',
        ],
        highlights: ['Caminata guiada por bosque maduro', 'Observación de fauna y plantas', 'Interpretación naturalista del sendero', 'Ruta acorde a tu condición física'],
        duration: '4–6 horas',
        difficulty: 'Moderada',
        meetingPoint: 'Bajos del Toro, Alajuela (se confirma al reservar)',
        groupSize: 'Grupos pequeños',
        whatToBring: ['Zapatos de senderismo', 'Impermeable', 'Agua y repelente de insectos', 'Cámara'],
        photoAlts: ['Sendero en el bosque nublado de Bajos del Toro', 'Sendero usado en caminatas de naturaleza', 'Interior del bosque nublado'],
        photoCaptions: ['El sendero', 'Dentro del bosque', 'Paisaje de bosque nublado'],
        faqs: [
          { q: '¿Se puede adaptar la ruta?', a: 'Sí. Ajustamos el ritmo y el enfoque según tu grupo y condición física.' },
          { q: '¿La comida está incluida?', a: 'No. Las comidas y bebidas no están incluidas en el precio del tour.' },
        ],
        seoTitle: 'Caminata de naturaleza en Bajos del Toro | Wild Path',
        seoDescription: 'Caminata guiada en Bajos del Toro. Fauna, plantas y ecología del bosque nublado con un naturalista local.',
      },
      fr: { name: 'Randonnée nature et faune', shortDescription: 'Parcourir des sentiers en forêt mature et découvrir la faune de Bajos del Toro.' },
      de: { name: 'Natur- und Tierwanderung', shortDescription: 'Wandern Sie durch alten Wald und entdecken Sie die Tierwelt von Bajos del Toro.' },
    },
  },
  {
    slug: 'guia-naturalista',
    priceKey: 'naturalist',
    photos: ['/images/exp-naturalista.jpg', '/images/gal-orquidea.jpg', '/images/gal-mono.jpg'],
    copy: {
      en: {
        name: 'Private Naturalist Guide',
        eyebrow: 'NATURALIST EXPERIENCE · BAJOS DEL TORO',
        shortDescription: 'Explore Bajos del Toro with a local naturalist who interprets the forest as you go.',
        intro: [
          'This experience is built around interpretation. Instead of only visiting a place, you learn how the forest, waterfalls, wildlife and volcanic landscape connect.',
          'It is ideal for travelers who want a flexible, informative walk and are interested in biodiversity, natural history and the region beyond the usual routes.',
        ],
        highlights: ['Personalized naturalist interpretation', 'Flora, fauna and geology explained', 'Flexible route based on your interests', 'Small group or private format'],
        duration: 'Half day',
        difficulty: 'Adaptable',
        meetingPoint: 'Bajos del Toro, Alajuela (confirmed when you book)',
        groupSize: 'Private or small group',
        whatToBring: ['Comfortable walking shoes', 'Rain jacket', 'Binoculars if you have them', 'Camera'],
        photoAlts: ['Naturalist guide in Bajos del Toro', 'Orchid in the cloud forest', 'Monkey observed in the forest'],
        photoCaptions: ['A local naturalist guide', 'Forest orchid', 'Wildlife on the walk'],
        faqs: [
          { q: 'Can the itinerary be customized?', a: 'Yes. Tell us your interests and we will suggest a route that fits your group.' },
          { q: 'Is food included?', a: 'No. Meals and drinks are not included in the tour price.' },
        ],
        seoTitle: 'Local Naturalist Guide in Bajos del Toro | Wild Path',
        seoDescription: 'Explore Bajos del Toro with a local naturalist guide. Flora, fauna, geology and personalized interpretation.',
      },
      es: {
        name: 'Guía naturalista privado',
        eyebrow: 'EXPERIENCIA NATURALISTA · BAJOS DEL TORO',
        shortDescription: 'Explora Bajos del Toro con un naturalista local que interpreta el bosque durante el recorrido.',
        intro: [
          'Esta experiencia se basa en la interpretación. En lugar de solo visitar un lugar, aprendes cómo se conectan el bosque, las cataratas, la fauna y el paisaje volcánico.',
          'Es ideal para viajeros que buscan una caminata flexible e informativa y les interesa la biodiversidad, la historia natural y la región más allá de las rutas habituales.',
        ],
        highlights: ['Interpretación naturalista personalizada', 'Flora, fauna y geología explicadas', 'Ruta flexible según tus intereses', 'Formato privado o grupo pequeño'],
        duration: 'Media jornada',
        difficulty: 'Adaptable',
        meetingPoint: 'Bajos del Toro, Alajuela (se confirma al reservar)',
        groupSize: 'Privado o grupo pequeño',
        whatToBring: ['Zapatos cómodos', 'Impermeable', 'Binoculares si tienes', 'Cámara'],
        photoAlts: ['Guía naturalista en Bajos del Toro', 'Orquídea en el bosque nublado', 'Mono observado en el bosque'],
        photoCaptions: ['Un guía naturalista local', 'Orquídea del bosque', 'Fauna durante la caminata'],
        faqs: [
          { q: '¿Se puede personalizar el itinerario?', a: 'Sí. Cuéntanos tus intereses y te sugeriremos una ruta adecuada para tu grupo.' },
          { q: '¿La comida está incluida?', a: 'No. Las comidas y bebidas no están incluidas en el precio del tour.' },
        ],
        seoTitle: 'Guía naturalista local en Bajos del Toro | Wild Path',
        seoDescription: 'Explora Bajos del Toro con un guía naturalista local. Flora, fauna, geología e interpretación personalizada.',
      },
      fr: { name: 'Guide naturaliste privé', shortDescription: 'Explorer Bajos del Toro avec un naturaliste local qui interprète la forêt.' },
      de: { name: 'Privater Naturführer', shortDescription: 'Bajos del Toro mit einem lokalen Naturführer erkunden, der den Wald erklärt.' },
    },
  },
  {
    slug: 'cocina-tradicional',
    priceKey: 'cooking',
    photos: ['/images/exp-cocina.jpg', '/images/culture_cooking.jpg', '/images/culture_town_thumb.jpg'],
    copy: {
      en: {
        name: 'Traditional Costa Rican Cooking Experience',
        eyebrow: 'CULTURAL EXPERIENCE · BAJOS DEL TORO',
        shortDescription: 'Learn about traditional Costa Rican cooking techniques with a local host.',
        intro: [
          'This cultural experience introduces you to traditional Costa Rican cooking methods and the role of food in local family life.',
          'It is a relaxed, hands-on activity led by local hosts. It can be combined with a nature walk in Bajos del Toro.',
        ],
        highlights: ['Introduction to traditional cooking methods', 'Local host and small group setting', 'Cultural context and family traditions', 'Optional combination with a nature walk'],
        duration: '2–3 hours',
        difficulty: 'Easy',
        meetingPoint: 'Bajos del Toro, Alajuela (confirmed when you book)',
        groupSize: 'Small groups',
        whatToBring: ['Comfortable clothing', 'Closed shoes', 'Camera', 'Insect repellent'],
        photoAlts: ['Traditional Costa Rican cooking experience', 'Local cooking activity', 'Traditional town near Bajos del Toro'],
        photoCaptions: ['Traditional cooking', 'With a local host', 'The local setting'],
        faqs: [
          { q: 'Is food included?', a: 'No. Meals and drinks are not included in the tour price.' },
          { q: 'Can it be combined with a nature tour?', a: 'Yes. Contact us with your dates and we will suggest a combination.' },
        ],
        seoTitle: 'Traditional Cooking Experience in Bajos del Toro | Wild Path',
        seoDescription: 'Learn traditional Costa Rican cooking methods with a local host in Bajos del Toro. Small groups.',
      },
      es: {
        name: 'Experiencia de cocina tradicional costarricense',
        eyebrow: 'EXPERIENCIA CULTURAL · BAJOS DEL TORO',
        shortDescription: 'Aprende técnicas de cocina tradicional costarricense con una persona local.',
        intro: [
          'Esta experiencia cultural te introduce a los métodos tradicionales de cocina costarricense y al papel de la comida en la vida familiar local.',
          'Es una actividad relajada y participativa, dirigida por personas locales. Puede combinarse con una caminata de naturaleza en Bajos del Toro.',
        ],
        highlights: ['Introducción a métodos tradicionales de cocina', 'Anfitrión local y grupo pequeño', 'Contexto cultural y tradiciones familiares', 'Combinación opcional con caminata natural'],
        duration: '2–3 horas',
        difficulty: 'Fácil',
        meetingPoint: 'Bajos del Toro, Alajuela (se confirma al reservar)',
        groupSize: 'Grupos pequeños',
        whatToBring: ['Ropa cómoda', 'Zapatos cerrados', 'Cámara', 'Repelente de insectos'],
        photoAlts: ['Experiencia de cocina tradicional costarricense', 'Actividad de cocina local', 'Pueblo tradicional cerca de Bajos del Toro'],
        photoCaptions: ['Cocina tradicional', 'Con una persona local', 'El entorno local'],
        faqs: [
          { q: '¿La comida está incluida?', a: 'No. Las comidas y bebidas no están incluidas en el precio del tour.' },
          { q: '¿Se puede combinar con un tour de naturaleza?', a: 'Sí. Escríbenos con tus fechas y te sugeriremos una combinación.' },
        ],
        seoTitle: 'Experiencia de cocina tradicional en Bajos del Toro | Wild Path',
        seoDescription: 'Aprende métodos de cocina tradicional costarricense con una persona local en Bajos del Toro. Grupos pequeños.',
      },
      fr: { name: 'Expérience de cuisine traditionnelle', shortDescription: 'Découvrez les méthodes de cuisine traditionnelle du Costa Rica avec un hôte local.' },
      de: { name: 'Erlebnis traditionelle Küche', shortDescription: 'Lernen Sie traditionelle costa-ricanische Kochmethoden mit einem lokalen Gastgeber kennen.' },
    },
  },
]

/** Shared interface strings for the dedicated tour pages. */
export const TOUR_UI = {
  en: {
    breadcrumbHome: 'Home',
    breadcrumbExperiences: 'Experiences',
    overview: 'About this experience',
    gallery: 'Gallery',
    highlights: 'Highlights',
    details: 'Good to know',
    duration: 'Duration',
    difficulty: 'Difficulty',
    meetingPoint: 'Meeting point',
    groupSize: 'Group size',
    pricePerPerson: 'per person',
    whatToBring: 'What to bring',
    included: 'Included',
    notIncluded: 'Not included',
    includedItems: ['Local naturalist guide', 'Guided walk or activity'],
    notIncludedItems: ['Meals and drinks', 'Private transfers'],
    faq: 'Frequently asked questions',
    related: 'More experiences in Bajos del Toro',
    exploreMore: 'Explore more in Bajos del Toro',
    book: 'BOOK THIS EXPERIENCE',
    contact: 'ASK US ABOUT THIS TOUR',
    viewDetails: 'VIEW FULL DETAILS',
    allTours: 'VIEW ALL EXPERIENCES',
    notFoundTitle: 'Experience not found',
    notFoundText: 'This experience does not exist. Browse all Wild Path tours instead.',
  },
  es: {
    breadcrumbHome: 'Inicio',
    breadcrumbExperiences: 'Experiencias',
    overview: 'Sobre esta experiencia',
    gallery: 'Galería',
    highlights: 'Lo que incluye la experiencia',
    details: 'Datos útiles',
    duration: 'Duración',
    difficulty: 'Dificultad',
    meetingPoint: 'Punto de encuentro',
    groupSize: 'Tamaño del grupo',
    pricePerPerson: 'por persona',
    whatToBring: 'Qué llevar',
    included: 'Incluido',
    notIncluded: 'No incluido',
    includedItems: ['Guía naturalista local', 'Caminata o actividad guiada'],
    notIncludedItems: ['Comidas y bebidas', 'Traslados privados'],
    faq: 'Preguntas frecuentes',
    related: 'Más experiencias en Bajos del Toro',
    exploreMore: 'Explora más en Bajos del Toro',
    book: 'RESERVAR ESTA EXPERIENCIA',
    contact: 'CONSULTANOS SOBRE ESTE TOUR',
    viewDetails: 'VER DETALLES COMPLETOS',
    allTours: 'VER TODAS LAS EXPERIENCIAS',
    notFoundTitle: 'Experiencia no encontrada',
    notFoundText: 'Esta experiencia no existe. Explora todos los tours de Wild Path.',
  },
  fr: {
    breadcrumbHome: 'Accueil',
    breadcrumbExperiences: 'Expériences',
    overview: 'À propos de cette expérience',
    gallery: 'Galerie',
    highlights: 'Points forts',
    details: 'Bon à savoir',
    duration: 'Durée',
    difficulty: 'Difficulté',
    meetingPoint: 'Point de rendez-vous',
    groupSize: 'Taille du groupe',
    pricePerPerson: 'par personne',
    whatToBring: 'À apporter',
    included: 'Inclus',
    notIncluded: 'Non inclus',
    includedItems: ['Guide naturaliste local', 'Marche ou activité guidée'],
    notIncludedItems: ['Repas et boissons', 'Transports privés'],
    faq: 'Questions fréquentes',
    related: 'D’autres expériences à Bajos del Toro',
    exploreMore: 'Explorer davantage à Bajos del Toro',
    book: 'RÉSERVER CETTE EXPÉRIENCE',
    contact: 'NOUS DEMANDER DES INFOS',
    viewDetails: 'VOIR LES DÉTAILS',
    allTours: 'VOIR TOUTES LES EXPÉRIENCES',
    notFoundTitle: 'Expérience introuvable',
    notFoundText: 'Cette expérience n’existe pas. Découvrez tous les tours Wild Path.',
  },
  de: {
    breadcrumbHome: 'Startseite',
    breadcrumbExperiences: 'Erlebnisse',
    overview: 'Über dieses Erlebnis',
    gallery: 'Galerie',
    highlights: 'Highlights',
    details: 'Gut zu wissen',
    duration: 'Dauer',
    difficulty: 'Schwierigkeit',
    meetingPoint: 'Treffpunkt',
    groupSize: 'Gruppengröße',
    pricePerPerson: 'pro Person',
    whatToBring: 'Was mitbringen',
    included: 'Inbegriffen',
    notIncluded: 'Nicht inbegriffen',
    includedItems: ['Lokaler Naturführer', 'Geführte Wanderung oder Aktivität'],
    notIncludedItems: ['Mahlzeiten und Getränke', 'Private Transfers'],
    faq: 'Häufige Fragen',
    related: 'Weitere Erlebnisse in Bajos del Toro',
    exploreMore: 'Mehr in Bajos del Toro entdecken',
    book: 'DIESES ERLEBNIS BUCHEN',
    contact: 'FRAGEN SIE UNS ZU DIESER TOUR',
    viewDetails: 'DETAILS ANSEHEN',
    allTours: 'ALLE ERLEBNISSE ANSEHEN',
    notFoundTitle: 'Erlebnis nicht gefunden',
    notFoundText: 'Dieses Erlebnis existiert nicht. Entdecken Sie alle Wild Path Touren.',
  },
} as const

export function getTourBySlug(slug: string | undefined): Tour | undefined {
  return TOURS.find((tour) => tour.slug === slug)
}

/** Hero image shared by the page, metadata and structured data. */
export function getTourHeroPhoto(tour: Tour): string {
  return tour.heroPhoto ?? tour.photos[0]
}

export function getTourCopy(tour: Tour, language: string): TourCopy {
  const lang: TourLang = (['en', 'es', 'fr', 'de'] as const).includes(language.split('-')[0] as TourLang)
    ? (language.split('-')[0] as TourLang)
    : 'en'
  const fallback = tour.copy.en
  return { ...fallback, ...(tour.copy[lang] ?? {}) }
}

export function getTourUi(language: string) {
  const lang: TourLang = (['en', 'es', 'fr', 'de'] as const).includes(language.split('-')[0] as TourLang)
    ? (language.split('-')[0] as TourLang)
    : 'en'
  return TOUR_UI[lang]
}
