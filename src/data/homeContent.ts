/**
 * Homepage content for the Bajos del Toro local-naturalist positioning.
 * Kept in one typed module so every language stays structurally identical.
 */

export type HomeLang = 'en' | 'es' | 'fr' | 'de'

export type HeroActivityKey =
  | 'birdwatching'
  | 'waterfalls'
  | 'night'
  | 'volunteering'

export interface HeroActivity {
  key: HeroActivityKey
  label: string
}

export type ExperienceKey =
  | 'nocturnal'
  | 'birds'
  | 'waterfalls'
  | 'catarata'
  | 'tesoro'
  | 'vuelta'
  | 'blueFalls'
  | 'forest'
  | 'naturalist'
  | 'rioAgrio'
  | 'cooking'

export interface ActivityCard {
  title: string
  description: string
  image: string
  imageAlt: string
  /** Optional extra photos for a swipeable card image strip. */
  images?: string[]
  imageAlts?: string[]
  imageSrcSets?: string[]
  href: string
  tourSlug: string
  meta: string
  priceKey?: ExperienceKey
}

export interface HomeContent {
  seo: {
    title: string
    description: string
    imageAlt: string
  }
  hero: {
    eyebrow: string
    h1: string
    headline: string
    activities: HeroActivity[]
    interpretationNote: string
    primaryCta: string
    secondaryCta: string
    imageAlt: string
    trust: string
  }
  things: {
    eyebrow: string
    h2: string
    paragraphs: string[]
    cta: string
    cardCta: string
    guideCta: string
    guideHref: string
    cards: ActivityCard[]
  }
  why: {
    eyebrow: string
    h2: string
    paragraphs: string[]
    points: { title: string; description: string }[]
    image: string
    imageAlt: string
  }
  waterfalls: {
    eyebrow: string
    h2: string
    paragraphs: string[]
    priceLabel: string
    cards: { title: string; description: string; image: string; imageAlt: string; href: string; tourSlug: string; priceKey?: ExperienceKey }[]
  }
  wildlife: {
    eyebrow: string
    h2: string
    paragraphs: string[]
    primaryCta: string
    secondaryCta: string
    image: string
    imageAlt: string
  }
  night: {
    eyebrow: string
    h2: string
    paragraphs: string[]
    cta: string
    image: string
    imageAlt: string
  }
  about: {
    eyebrow: string
    h2: string
    paragraphs: string[]
    proof: string
    cta: string
    image: string
    imageAlt: string
  }
  social: {
    eyebrow: string
    h2: string
    description: string
    trust: string
    cta: string
  }
  planning: {
    eyebrow: string
    h2: string
    intro: string
    topics: { title: string; body: string }[]
    faqs: { q: string; a: string }[]
    cta: string
  }
  final: {
    eyebrow: string
    h2: string
    paragraphs: string[]
    primaryCta: string
    secondaryCta: string
  }
}

const IMAGES = {
  hero: '/images/hero-1.jpeg',
  blueFalls: '/images/blue-falls-costa-rica-card.jpg',
  vueltaCard: '/images/vuelta-del-canon-card.jpg',
  catarata: '/images/catarata-del-toro-card.jpg',
  canyon: '/images/adventure_hiker.jpg',
  tesoro: '/images/tesoro-escondido-card.jpg',
  rioAgrio: '/images/rio-agrio-5-card.jpg',
  night: '/images/exp-nocturna-card.jpg',
  birds: '/images/exp-aves-card.jpg',
  hiking: '/images/mature-cloud-forest-1-card.jpg',
  why: '/images/exp-naturalista-card.jpg',
  waterfallThumb: '/images/adventure_waterfall_thumb.jpg',
  wildlife: '/images/gal-quetzal.jpg',
  team: '/images/about-team.jpg',
  final: '/images/cta-naturaleza.jpg',
}

const NIGHT_WALK_IMAGES = [
  '/images/night-walk-frog-960.jpg',
  '/images/night-walk-frog-leaf-960.jpg',
  '/images/night-walk-insect-960.jpg',
  '/images/night-walk-spider-960.jpg',
]

const NIGHT_WALK_SRCSETS = [
  '/images/night-walk-frog-480.jpg 480w, /images/night-walk-frog-960.jpg 960w',
  '/images/night-walk-frog-leaf-480.jpg 480w, /images/night-walk-frog-leaf-960.jpg 960w',
  '/images/night-walk-insect-480.jpg 480w, /images/night-walk-insect-960.jpg 960w',
  '/images/night-walk-spider-480.jpg 480w, /images/night-walk-spider-960.jpg 960w',
]

const en: HomeContent = {
  seo: {
    title: 'Things to Do in Bajos del Toro, Costa Rica | Wild Path',
    description:
      'Discover waterfalls, cloud forest hikes, birdwatching, night walks and wildlife in Bajos del Toro, Costa Rica with expert local naturalist guides.',
    imageAlt: 'Cloud forest in Bajos del Toro, Costa Rica',
  },
  hero: {
    eyebrow: 'BAJOS DEL TORO, ALAJUELA · COSTA RICA',
    h1: 'Nature Tours in Bajos del Toro, Costa Rica',
    headline: 'Waterfalls, cloud forest and wildlife with local naturalist guides',
    activities: [
      { key: 'birdwatching', label: 'Birdwatching' },
      { key: 'waterfalls', label: 'Waterfall Hikes' },
      { key: 'night', label: 'Night walks' },
      { key: 'volunteering', label: 'National Park Volunteering' },
    ],
    interpretationNote:
      'Every experience is led with local naturalist interpretation.',
    primaryCta: 'EXPLORE OUR TOURS',
    secondaryCta: 'BOOK A TOUR',
    imageAlt: 'Cloud forest in the mountains of Bajos del Toro, Costa Rica',
    trust: 'Local guides · Small groups · Nature-focused experiences',
  },
  things: {
    eyebrow: 'THINGS TO DO IN BAJOS DEL TORO',
    h2: 'The Best Things to Do in Bajos del Toro',
    paragraphs: [
      "Bajos del Toro is one of Costa Rica's most remarkable mountain destinations, surrounded by cloud forests, rivers, waterfalls and rich biodiversity.",
      'Whether you are looking for spectacular waterfalls, hiking, birdwatching or a deeper connection with nature, there is much more to discover than meets the eye.',
      'Explore the region through guided experiences led by local naturalists.',
    ],
    cta: 'VIEW ALL EXPERIENCES',
    cardCta: 'EXPLORE EXPERIENCE',
    guideCta: 'READ THE FULL BAJOS DEL TORO TRAVEL GUIDE',
    guideHref: '/blog/things-to-do-in-bajos-del-toro',
    cards: [
      {
        title: 'Blue Falls of Costa Rica',
        description:
          'Follow forest trails to turquoise cascades hidden in the mountains. A local guide helps you read the landscape, the forest and the wildlife along the way.',
        image: IMAGES.blueFalls,
        imageAlt: 'Turquoise waterfall in the forest near Bajos del Toro, Costa Rica',
        tourSlug: 'blue-falls-waterfall-tour-bajos-del-toro',
        href: '/tours/blue-falls-waterfall-tour-bajos-del-toro',
        priceKey: 'blueFalls',
        meta: 'Waterfalls · Guided hike',
      },
      {
        title: 'Catarata del Toro',
        description:
          "One of Costa Rica's most dramatic waterfalls, plunging into an ancient volcanic crater. We combine viewpoints and trails with interpretation of the surrounding rainforest.",
        image: IMAGES.catarata,
        imageAlt: 'Catarata del Toro plunging into a volcanic crater in Costa Rica',
        tourSlug: 'catarata-del-toro-waterfall-tour',
        href: '/tours/catarata-del-toro-waterfall-tour',
        priceKey: 'catarata',
        meta: 'Waterfalls · Viewpoints',
      },
      {
        title: 'Vuelta del Cañón',
        description:
          'An adventurous hike with river crossings and canyon scenery. Our guides know the route and help you move through it safely while observing the forest.',
        image: IMAGES.vueltaCard,
        imageAlt: 'Vuelta del Cañón Waterfall surrounded by canyon landscape in Bajos del Toro',
        tourSlug: 'vuelta-del-canon-waterfall-hike-bajos-del-toro',
        href: '/tours/vuelta-del-canon-waterfall-hike-bajos-del-toro',
        priceKey: 'vuelta',
        meta: 'Hiking · River crossings',
      },
      {
        title: 'Catarata Tesoro Escondido',
        description:
          'A hidden blue waterfall in Bajos del Toro, reached by forest trails and wooden bridges, with natural pools and a private-reserve setting.',
        image: IMAGES.tesoro,
        imageAlt: 'Catarata Tesoro Escondido waterfall in Bajos del Toro, Costa Rica',
        tourSlug: 'tesoro-escondido-waterfall-tour-bajos-del-toro',
        href: '/tours/tesoro-escondido-waterfall-tour-bajos-del-toro',
        priceKey: 'tesoro',
        meta: 'Waterfall · Natural pools',
      },
      {
        title: 'Río Agrio & Dino Land',
        description:
          'A different side of Bajos del Toro, combining rivers, forest trails and surprising details of the region’s natural history.',
        image: IMAGES.rioAgrio,
        imageAlt: 'Wildlife alongside a river in the Bajos del Toro area',
        tourSlug: 'rio-agrio-dino-land-tour-bajos-del-toro',
        href: '/tours/rio-agrio-dino-land-tour-bajos-del-toro',
        meta: 'Nature · Local history',
        priceKey: 'rioAgrio',
      },
      {
        title: 'Night Walk in Bajos del Toro',
        description:
          'When the sun goes down, the forest changes. Walk with flashlights and a naturalist guide to find frogs, insects, reptiles and other nocturnal species.',
        image: NIGHT_WALK_IMAGES[0],
        imageAlt: 'Frog found during a guided night walk in the cloud forest of Bajos del Toro',
        images: NIGHT_WALK_IMAGES,
        imageAlts: [
          'Frog found during a guided night walk in the cloud forest of Bajos del Toro',
          'Frog on a leaf during a guided night walk in Bajos del Toro',
          'Insect spotted during a cloud forest night walk in Bajos del Toro',
          'Spider in the cloud forest at night in Bajos del Toro',
        ],
        imageSrcSets: NIGHT_WALK_SRCSETS,
        tourSlug: 'night-walk-tour-bajos-del-toro',
        href: '/tours/night-walk-tour-bajos-del-toro',
        meta: 'Night walk · 2 hours',
        priceKey: 'nocturnal',
      },
      {
        title: 'Birdwatching',
        description:
          'Bajos del Toro sits between cloud forest and mid-elevation habitats, making it an underrated birding destination. Join a guide who knows the trails and the best light.',
        image: IMAGES.birds,
        imageAlt: 'Wild bird observed during a birdwatching tour in Costa Rica',
        tourSlug: 'birdwatching-tour-bajos-del-toro',
        href: '/tours/birdwatching-tour-bajos-del-toro',
        meta: 'Birdwatching · Half/full-day options',
        priceKey: 'birds',
      },
      {
        title: 'Nature & Wildlife Hiking',
        description:
          'Walk mature forest trails with a naturalist who can point out birds, frogs, plants and the ecological relationships that connect them.',
        image: IMAGES.hiking,
        imageAlt: 'Forest hiking trail in the Bajos del Toro cloud forest',
        tourSlug: 'nature-wildlife-hiking-tour-bajos-del-toro',
        href: '/tours/nature-wildlife-hiking-tour-bajos-del-toro',
        meta: 'Hiking · 4–6 hours',
        priceKey: 'forest',
      },
    ],
  },
  why: {
    eyebrow: 'WHY WILD PATH',
    h2: 'A Waterfall Is Only Part of the Experience',
    paragraphs: [
      'Visiting a waterfall is unforgettable. Understanding the forest that surrounds it makes the experience even richer.',
      'Our naturalist guides help you discover the biodiversity, ecological relationships, geological features and natural history of Bajos del Toro. Along the trail, you may encounter birds, frogs, reptiles, insects, plants and other wildlife while learning how these ecosystems function.',
      "We don't simply guide you from point A to point B. We help you understand what you are experiencing.",
    ],
    points: [
      {
        title: 'Local knowledge',
        description:
          'We live and guide in Bajos del Toro. We know the trails, the mountain weather, the wildlife and the people who make this region special.',
      },
      {
        title: 'Naturalist interpretation',
        description:
          'Our guides have a background in ecotourism and natural history. They explain what you are seeing, from bird behaviour to forest ecology and volcanic geology.',
      },
      {
        title: 'Small groups, personal attention',
        description:
          'We keep groups small and adapt the pace and focus of each walk to your interests and fitness level.',
      },
      {
        title: 'Wildlife observation',
        description:
          'We help you notice the frogs, insects, birds and plants that many visitors walk straight past.',
      },
      {
        title: 'Responsible tourism and community',
        description:
          'Our work is rooted in rural tourism and local communities, with experiences designed around respect for the ecosystems we visit.',
      },
    ],
    image: IMAGES.why,
    imageAlt: 'Wild Path naturalist guide interpreting the forest in Bajos del Toro',
  },
  waterfalls: {
    eyebrow: 'WATERFALLS OF BAJOS DEL TORO',
    h2: 'Explore the Waterfalls of Bajos del Toro',
    paragraphs: [
      "Bajos del Toro is home to extraordinary waterfalls hidden among volcanic landscapes, rivers and lush mountain forests. Each trail offers a different perspective on the region's natural beauty.",
      'From the turquoise waters of Blue Falls to the dramatic landscape of Catarata del Toro and the adventurous trails of Vuelta del Cañón, we help you discover the waterfall experiences that best match your interests, fitness and available time.',
      'Explore each waterfall with a local guide and discover more along the way.',
    ],
    priceLabel: 'GUIDED WATERFALL HIKE',
    cards: [
      {
        title: 'Blue Falls / Cataratas Celestes',
        description:
          'Turquoise water, several cascades and a forest walk. A favourite for photography and for travelers who want a gentler introduction to the area.',
        image: IMAGES.blueFalls,
        imageAlt: 'Turquoise cascades of Blue Falls in Costa Rica',
        tourSlug: 'blue-falls-waterfall-tour-bajos-del-toro',
        href: '/tours/blue-falls-waterfall-tour-bajos-del-toro',
        priceKey: 'blueFalls',
      },
      {
        title: 'Catarata del Toro',
        description:
          'A tall waterfall inside an ancient volcanic crater, with viewpoints and trails that reveal the geological history of the region.',
        image: IMAGES.catarata,
        imageAlt: 'Catarata del Toro waterfall in its volcanic crater',
        tourSlug: 'catarata-del-toro-waterfall-tour',
        href: '/tours/catarata-del-toro-waterfall-tour',
        priceKey: 'catarata',
      },
      {
        title: 'Vuelta del Cañón',
        description:
          'A more demanding route with river crossings and canyon views, ideal for travelers looking for an active guided hike.',
        image: IMAGES.vueltaCard,
        imageAlt: 'Vuelta del Cañón Waterfall surrounded by canyon landscape in Bajos del Toro',
        tourSlug: 'vuelta-del-canon-waterfall-hike-bajos-del-toro',
        href: '/tours/vuelta-del-canon-waterfall-hike-bajos-del-toro',
        priceKey: 'vuelta',
      },
    ],
  },
  wildlife: {
    eyebrow: 'WILDLIFE & BIRDWATCHING',
    h2: 'Discover the Biodiversity of the Cloud Forest',
    paragraphs: [
      'The cloud forests of Bajos del Toro are home to an extraordinary variety of birds, amphibians, reptiles, mammals, insects and plants.',
      'With experienced local naturalist guides, wildlife observation becomes more than spotting animals. Learn about their behaviour, habitats, ecological roles and the remarkable relationships that sustain these forests.',
      'Whether you are an experienced birder or simply curious about wildlife, we can help you discover the forest through a different perspective.',
    ],
    primaryCta: 'EXPLORE BIRDWATCHING',
    secondaryCta: 'DISCOVER NATURE WALKS',
    image: IMAGES.wildlife,
    imageAlt: 'Resplendent quetzal, one of the birds found in Costa Rican cloud forests',
  },
  night: {
    eyebrow: 'CLOUD FOREST NIGHT WALKS',
    h2: 'Experience the Cloud Forest After Dark',
    paragraphs: [
      'When night falls, the cloud forest reveals a different world.',
      'Join a guided night walk in the forests of Bajos del Toro to discover nocturnal wildlife, frogs, insects, reptiles and other creatures that become active after sunset.',
      'Accompanied by an experienced local naturalist guide and equipped with flashlights, you will explore the forest safely while learning about the ecology and behaviour of nocturnal species.',
    ],
    cta: 'EXPLORE OUR NIGHT WALK',
    image: IMAGES.night,
    imageAlt: 'Night walk in the cloud forest with flashlights and a local naturalist guide',
  },
  about: {
    eyebrow: 'ABOUT WILD PATH',
    h2: 'Local Guides. Naturalists. Nature Enthusiasts.',
    paragraphs: [
      'Wild Path Costa Rica is a local nature and adventure tourism project based in Bajos del Toro, Alajuela.',
      'It was founded by Daniel Sibaja and Isaac Sánchez, who met in 2014 while studying ecotourism at the University of Costa Rica and began imagining a tourism project with a positive impact on rural communities.',
      'Our work is rooted in a genuine connection with the mountains, forests, waterfalls and communities of this region. We are naturalist guides who believe that travel can be an opportunity to learn, appreciate biodiversity and support the people and places that make each destination unique.',
      'Our experiences combine local knowledge, natural history, adventure and personal attention, helping visitors discover Costa Rica beyond the usual tourist routes.',
    ],
    proof: 'Founded in 2014 · Based in Bajos del Toro · Ecotourism background',
    cta: 'MEET WILD PATH',
    image: IMAGES.team,
    imageAlt: 'The Wild Path guides in Bajos del Toro, Costa Rica',
  },
  social: {
    eyebrow: 'TRAVELER REVIEWS',
    h2: 'What Travelers Say About Exploring with Wild Path',
    description:
      'Read genuine feedback from travelers who explored Bajos del Toro with our guides, shared on Google and TripAdvisor.',
    trust: 'Reviews are presented as published on the original platforms.',
    cta: 'MORE TRAVELER STORIES',
  },
  planning: {
    eyebrow: 'PLAN YOUR VISIT',
    h2: 'Planning Your Visit to Bajos del Toro, Costa Rica?',
    intro:
      'A little preparation makes a big difference in a mountain destination. Here is the practical information travelers usually ask us for before booking a guided experience.',
    topics: [
      {
        title: 'Where is Bajos del Toro?',
        body: 'Bajos del Toro is a mountain district in Alajuela province, central Costa Rica, surrounded by cloud forest, rivers and waterfalls.',
      },
      {
        title: 'How do I get there?',
        body: 'Most visitors travel by car or with a private driver. The drive from San José typically takes around 2 to 3 hours, depending on traffic and weather conditions.',
      },
      {
        title: 'What is the weather like?',
        body: 'This is a cool, humid mountain area. Clear mornings are common in the dry season, roughly December to April, while the rainy season brings lush vegetation and fuller waterfalls. A rain jacket is useful year-round.',
      },
      {
        title: 'What should I bring?',
        body: 'Comfortable hiking shoes, a rain jacket, insect repellent, water and a camera. Flashlights are provided for night walks.',
      },
      {
        title: 'How demanding are the hikes?',
        body: 'Our experiences range from short nature walks to longer waterfall hikes with river crossings. Tell us your fitness level and we will suggest a route that suits you.',
      },
      {
        title: 'Do I need to book in advance?',
        body: 'We recommend booking ahead, especially for custom itineraries and small-group experiences. Contact us with your dates and interests.',
      },
    ],
    faqs: [
      {
        q: 'Is Bajos del Toro worth visiting?',
        a: 'Yes. It combines waterfalls, cloud forest, birds and wildlife with a much quieter feel than Costa Rica’s better-known destinations.',
      },
      {
        q: 'How far is Bajos del Toro from San José?',
        a: 'The drive typically takes around 2 to 3 hours, depending on traffic and weather conditions.',
      },
      {
        q: 'Can I visit Bajos del Toro as a day trip?',
        a: 'Yes. Many visitors come for the day from San José, Alajuela and Heredia, or combine Bajos del Toro with other destinations.',
      },
      {
        q: 'Do I need a guide in Bajos del Toro?',
        a: 'You can visit on your own, but a local naturalist guide helps you find wildlife, understand the ecosystems and reach trails that are not always obvious.',
      },
      {
        q: 'What is the best time of year to visit?',
        a: 'The area can be visited year-round. December to April usually offers clearer mornings, while the rainy season offers fuller waterfalls and greener forest.',
      },
      {
        q: 'Are the tours suitable for families?',
        a: 'Many of our walks can be adapted for families. Let us know the ages and interests of your group and we will suggest an appropriate experience.',
      },
    ],
    cta: 'ASK US A QUESTION',
  },
  final: {
    eyebrow: 'YOUR NEXT ADVENTURE',
    h2: 'Discover More Than the Trail. Discover Bajos del Toro.',
    paragraphs: [
      'Waterfalls, cloud forests, wildlife and local knowledge.',
      'Explore Bajos del Toro with naturalist guides who know this region and are passionate about sharing it.',
      'Let us help you make the most of your visit.',
    ],
    primaryCta: 'BOOK YOUR EXPERIENCE',
    secondaryCta: 'CONTACT US',
  },
}

const es: HomeContent = {
  seo: {
    title: 'Qué hacer en Bajos del Toro, Costa Rica | Wild Path',
    description:
      'Descubre cataratas, caminatas por bosque nublado, aves, caminatas nocturnas y vida silvestre en Bajos del Toro, Costa Rica con guías naturalistas locales.',
    imageAlt: 'Bosque nublado en Bajos del Toro, Costa Rica',
  },
  hero: {
    eyebrow: 'BAJOS DEL TORO, ALAJUELA · COSTA RICA',
    h1: 'Tours de naturaleza en Bajos del Toro, Costa Rica',
    headline: 'Cataratas, bosque nublado y vida silvestre con guías naturalistas locales',
    activities: [
      { key: 'birdwatching', label: 'Avistamiento de aves' },
      { key: 'waterfalls', label: 'Caminatas a cataratas' },
      { key: 'night', label: 'Caminatas nocturnas' },
      { key: 'volunteering', label: 'Voluntariado en el parque nacional' },
    ],
    interpretationNote:
      'Todas las experiencias incluyen interpretación naturalista local.',
    primaryCta: 'EXPLORA NUESTROS TOURS',
    secondaryCta: 'RESERVA UN TOUR',
    imageAlt: 'Bosque nublado en las montañas de Bajos del Toro, Costa Rica',
    trust: 'Guías locales · Grupos pequeños · Experiencias de naturaleza',
  },
  things: {
    eyebrow: 'COSAS QUE HACER EN BAJOS DEL TORO',
    h2: 'Las mejores cosas que hacer en Bajos del Toro',
    paragraphs: [
      'Bajos del Toro es uno de los destinos de montaña más notables de Costa Rica, rodeado de bosques nublados, ríos, cataratas y gran biodiversidad.',
      'Ya sea que busques cataratas impresionantes, senderismo, avistamiento de aves o una conexión más profunda con la naturaleza, hay mucho más por descubrir de lo que aparece a simple vista.',
      'Explora la región mediante experiencias guiadas por naturalistas locales.',
    ],
    cta: 'VER TODAS LAS EXPERIENCIAS',
    cardCta: 'EXPLORAR EXPERIENCIA',
    guideCta: 'LEE LA GUÍA COMPLETA DE BAJOS DEL TORO',
    guideHref: '/blog/things-to-do-in-bajos-del-toro',
    cards: [
      {
        title: 'Cataratas Celestes de Costa Rica',
        description:
          'Sigue senderos forestales hasta cascadas de agua turquesa escondidas en la montaña. Un guía local te ayuda a interpretar el paisaje, el bosque y la fauna del camino.',
        image: IMAGES.blueFalls,
        imageAlt: 'Catarata de agua turquesa cerca de Bajos del Toro, Costa Rica',
        tourSlug: 'blue-falls-waterfall-tour-bajos-del-toro',
        href: '/tours/blue-falls-waterfall-tour-bajos-del-toro',
        priceKey: 'blueFalls',
        meta: 'Cataratas · Caminata guiada',
      },
      {
        title: 'Catarata del Toro',
        description:
          'Una de las cataratas más impresionantes de Costa Rica, que cae en un cráter volcánico antiguo. Combinamos miradores y senderos con interpretación del bosque.',
        image: IMAGES.catarata,
        imageAlt: 'Catarata del Toro en un cráter volcánico en Costa Rica',
        tourSlug: 'catarata-del-toro-waterfall-tour',
        href: '/tours/catarata-del-toro-waterfall-tour',
        priceKey: 'catarata',
        meta: 'Cataratas · Miradores',
      },
      {
        title: 'Vuelta del Cañón',
        description:
          'Una caminata aventurera con cruces de río y paisajes de cañón. Nuestros guías conocen la ruta y te ayudan a recorrerla con seguridad.',
        image: IMAGES.vueltaCard,
        imageAlt: 'Catarata Vuelta del Cañón rodeada por el cañón en Bajos del Toro',
        tourSlug: 'vuelta-del-canon-waterfall-hike-bajos-del-toro',
        href: '/tours/vuelta-del-canon-waterfall-hike-bajos-del-toro',
        priceKey: 'vuelta',
        meta: 'Senderismo · Cruces de río',
      },
      {
        title: 'Catarata Tesoro Escondido',
        description:
          'Una catarata azul escondida en Bajos del Toro, a la que se llega por senderos de bosque y puentes de madera, con pozas naturales y un entorno de reserva privada.',
        image: IMAGES.tesoro,
        imageAlt: 'Catarata Tesoro Escondido en Bajos del Toro, Costa Rica',
        tourSlug: 'tesoro-escondido-waterfall-tour-bajos-del-toro',
        href: '/tours/tesoro-escondido-waterfall-tour-bajos-del-toro',
        priceKey: 'tesoro',
        meta: 'Catarata · Pozas naturales',
      },
      {
        title: 'Río Agrio y Dino Land',
        description:
          'Un lado distinto de Bajos del Toro, que combina ríos, senderos y detalles sorprendentes de la historia natural de la región.',
        image: IMAGES.rioAgrio,
        imageAlt: 'Vida silvestre junto a un río en la zona de Bajos del Toro',
        tourSlug: 'rio-agrio-dino-land-tour-bajos-del-toro',
        href: '/tours/rio-agrio-dino-land-tour-bajos-del-toro',
        meta: 'Naturaleza · Historia local',
        priceKey: 'rioAgrio',
      },
      {
        title: 'Caminata nocturna en Bajos del Toro',
        description:
          'Cuando cae el sol, el bosque cambia. Camina con linternas y un guía naturalista para encontrar ranas, insectos, reptiles y otras especies nocturnas.',
        image: NIGHT_WALK_IMAGES[0],
        imageAlt: 'Rana encontrada durante una caminata nocturna guiada en el bosque nublado de Bajos del Toro',
        images: NIGHT_WALK_IMAGES,
        imageAlts: [
          'Rana encontrada durante una caminata nocturna guiada en el bosque nublado de Bajos del Toro',
          'Rana sobre una hoja durante una caminata nocturna guiada en Bajos del Toro',
          'Insecto observado durante una caminata nocturna en el bosque nublado de Bajos del Toro',
          'Araña en el bosque nublado de noche en Bajos del Toro',
        ],
        imageSrcSets: NIGHT_WALK_SRCSETS,
        tourSlug: 'night-walk-tour-bajos-del-toro',
        href: '/tours/night-walk-tour-bajos-del-toro',
        meta: 'Caminata nocturna · 2 horas',
        priceKey: 'nocturnal',
      },
      {
        title: 'Avistamiento de aves',
        description:
          'Bajos del Toro se encuentra entre el bosque nublado y hábitats de media altitud, lo que lo convierte en un destino birding subestimado. Acompaña a un guía que conoce los senderos y la mejor luz.',
        image: IMAGES.birds,
        imageAlt: 'Ave silvestre observada durante un tour de avistamiento en Costa Rica',
        tourSlug: 'birdwatching-tour-bajos-del-toro',
        href: '/tours/birdwatching-tour-bajos-del-toro',
        meta: 'Avistamiento de aves · Medio/día completo',
        priceKey: 'birds',
      },
      {
        title: 'Senderismo y vida silvestre',
        description:
          'Recorre senderos de bosque maduro con un naturalista que te señalará aves, ranas, plantas y las relaciones ecológicas que las conectan.',
        image: IMAGES.hiking,
        imageAlt: 'Sendero de senderismo en el bosque nublado de Bajos del Toro',
        tourSlug: 'nature-wildlife-hiking-tour-bajos-del-toro',
        href: '/tours/nature-wildlife-hiking-tour-bajos-del-toro',
        meta: 'Senderismo · 4-6 horas',
        priceKey: 'forest',
      },
    ],
  },
  why: {
    eyebrow: 'POR QUÉ WILD PATH',
    h2: 'Una catarata es solo parte de la experiencia',
    paragraphs: [
      'Visitar una catarata es inolvidable. Comprender el bosque que la rodea hace la experiencia aún más rica.',
      'Nuestros guías naturalistas te ayudan a descubrir la biodiversidad, las relaciones ecológicas, los rasgos geológicos y la historia natural de Bajos del Toro. En el sendero puedes encontrar aves, ranas, reptiles, insectos y plantas, mientras aprendes cómo funcionan estos ecosistemas.',
      'No solo te llevamos del punto A al punto B. Te ayudamos a entender lo que estás experimentando.',
    ],
    points: [
      {
        title: 'Conocimiento local',
        description:
          'Vivimos y guiamos en Bajos del Toro. Conocemos los senderos, el clima de montaña, la fauna y la gente que hace especial esta región.',
      },
      {
        title: 'Interpretación naturalista',
        description:
          'Nuestros guías tienen formación en ecoturismo e historia natural. Explican lo que ves, desde el comportamiento de las aves hasta la ecología del bosque y la geología volcánica.',
      },
      {
        title: 'Grupos pequeños y atención personal',
        description:
          'Mantenemos grupos pequeños y adaptamos el ritmo y el enfoque de cada caminata a tus intereses y condición física.',
      },
      {
        title: 'Observación de vida silvestre',
        description:
          'Te ayudamos a notar las ranas, insectos, aves y plantas que muchos visitantes pasan por alto.',
      },
      {
        title: 'Turismo responsable y comunidad',
        description:
          'Nuestro trabajo nace del turismo rural y las comunidades locales, con experiencias diseñadas con respeto por los ecosistemas que visitamos.',
      },
    ],
    image: IMAGES.why,
    imageAlt: 'Guía naturalista de Wild Path interpretando el bosque en Bajos del Toro',
  },
  waterfalls: {
    eyebrow: 'CATARATAS DE BAJOS DEL TORO',
    h2: 'Explora las cataratas de Bajos del Toro',
    paragraphs: [
      'Bajos del Toro alberga cataratas extraordinarias escondidas entre paisajes volcánicos, ríos y bosques de montaña. Cada sendero ofrece una perspectiva distinta de la belleza natural de la región.',
      'Desde el agua turquesa de las Cataratas Celestes hasta el paisaje dramático de la Catarata del Toro y los senderos aventureros de Vuelta del Cañón, te ayudamos a encontrar la experiencia que mejor se adapta a tus intereses, condición física y tiempo disponible.',
      'Explora cada catarata con un guía local y descubre mucho más durante el camino.',
    ],
    priceLabel: 'CAMINATA GUIADA A CATARATAS',
    cards: [
      {
        title: 'Cataratas Celestes / Blue Falls',
        description:
          'Agua turquesa, varias cascadas y una caminata por el bosque. Ideal para fotografía y para quienes buscan una introducción más suave a la zona.',
        image: IMAGES.blueFalls,
        imageAlt: 'Cascadas turquesas de Blue Falls en Costa Rica',
        tourSlug: 'blue-falls-waterfall-tour-bajos-del-toro',
        href: '/tours/blue-falls-waterfall-tour-bajos-del-toro',
        priceKey: 'blueFalls',
      },
      {
        title: 'Catarata del Toro',
        description:
          'Una catarata imponente dentro de un cráter volcánico antiguo, con miradores y senderos que revelan la historia geológica de la región.',
        image: IMAGES.catarata,
        imageAlt: 'Catarata del Toro en su cráter volcánico',
        tourSlug: 'catarata-del-toro-waterfall-tour',
        href: '/tours/catarata-del-toro-waterfall-tour',
        priceKey: 'catarata',
      },
      {
        title: 'Vuelta del Cañón',
        description:
          'Una ruta más exigente con cruces de río y vistas al cañón, ideal para viajeros que buscan una caminata guiada activa.',
        image: IMAGES.vueltaCard,
        imageAlt: 'Catarata Vuelta del Cañón rodeada por el cañón en Bajos del Toro',
        tourSlug: 'vuelta-del-canon-waterfall-hike-bajos-del-toro',
        href: '/tours/vuelta-del-canon-waterfall-hike-bajos-del-toro',
        priceKey: 'vuelta',
      },
    ],
  },
  wildlife: {
    eyebrow: 'VIDA SILVESTRE Y AVES',
    h2: 'Descubre la biodiversidad del bosque nublado',
    paragraphs: [
      'Los bosques nublados de Bajos del Toro albergan una variedad extraordinaria de aves, anfibios, reptiles, mamíferos, insectos y plantas.',
      'Con guías naturalistas locales experimentados, la observación de vida silvestre va más allá de ver animales. Aprende sobre su comportamiento, hábitats, roles ecológicos y las relaciones que sostienen estos bosques.',
      'Ya seas un observador de aves experimentado o simplemente tengas curiosidad por la fauna, podemos ayudarte a descubrir el bosque desde otra perspectiva.',
    ],
    primaryCta: 'EXPLORA EL AVISTAMIENTO DE AVES',
    secondaryCta: 'DESCUBRE CAMINATAS DE NATURALEZA',
    image: IMAGES.wildlife,
    imageAlt: 'Quetzal resplandeciente, una de las aves del bosque nublado costarricense',
  },
  night: {
    eyebrow: 'CAMINATAS NOCTURNAS',
    h2: 'Experimenta el bosque nublado de noche',
    paragraphs: [
      'Cuando cae la noche, el bosque nublado revela un mundo diferente.',
      'Únete a una caminata nocturna guiada en los bosques de Bajos del Toro para descubrir fauna nocturna, ranas, insectos, reptiles y otras criaturas que se activan después del atardecer.',
      'Acompañado por un guía naturalista local experimentado y con linternas, explorarás el bosque con seguridad mientras aprendes sobre la ecología y el comportamiento de las especies nocturnas.',
    ],
    cta: 'EXPLORA NUESTRA CAMINATA NOCTURNA',
    image: IMAGES.night,
    imageAlt: 'Caminata nocturna en el bosque nublado con linternas y un guía naturalista',
  },
  about: {
    eyebrow: 'SOBRE WILD PATH',
    h2: 'Guías locales. Naturalistas. Amantes de la naturaleza.',
    paragraphs: [
      'Wild Path Costa Rica es un proyecto local de turismo de naturaleza y aventura con base en Bajos del Toro, Alajuela.',
      'Fue fundado por Daniel Sibaja e Isaac Sánchez, quienes se conocieron en 2014 mientras estudiaban ecoturismo en la Universidad de Costa Rica y comenzaron a imaginar un proyecto turístico con impacto positivo en las comunidades rurales.',
      'Nuestro trabajo nace de una conexión genuina con las montañas, los bosques, las cataratas y las comunidades de esta región. Somos guías naturalistas y creemos que viajar puede ser una oportunidad para aprender, apreciar la biodiversidad y apoyar a las personas y lugares que hacen único cada destino.',
      'Nuestras experiencias combinan conocimiento local, historia natural, aventura y atención personal, para que los visitantes descubran Costa Rica más allá de las rutas turísticas habituales.',
    ],
    proof: 'Fundado en 2014 · Con base en Bajos del Toro · Formación en ecoturismo',
    cta: 'CONOCE WILD PATH',
    image: IMAGES.team,
    imageAlt: 'Los guías de Wild Path en Bajos del Toro, Costa Rica',
  },
  social: {
    eyebrow: 'OPINIONES DE VIAJEROS',
    h2: 'Lo que dicen los viajeros sobre explorar con Wild Path',
    description:
      'Lee comentarios reales de viajeros que exploraron Bajos del Toro con nuestros guías, publicados en Google y TripAdvisor.',
    trust: 'Las reseñas se muestran tal como aparecen en las plataformas originales.',
    cta: 'MÁS HISTORIAS DE VIAJEROS',
  },
  planning: {
    eyebrow: 'PLANIFICA TU VISITA',
    h2: '¿Planificas tu visita a Bajos del Toro, Costa Rica?',
    intro:
      'Una buena preparación marca la diferencia en un destino de montaña. Aquí tienes la información práctica que más nos suelen pedir los viajeros antes de reservar una experiencia guiada.',
    topics: [
      {
        title: '¿Dónde está Bajos del Toro?',
        body: 'Bajos del Toro es un distrito de montaña en la provincia de Alajuela, en el centro de Costa Rica, rodeado de bosque nublado, ríos y cataratas.',
      },
      {
        title: '¿Cómo llegar?',
        body: 'La mayoría de los visitantes llega en carro o con chofer privado. Desde San José, el viaje suele tomar entre 2 y 3 horas, según el tráfico y el clima.',
      },
      {
        title: '¿Cómo es el clima?',
        body: 'Es una zona de montaña fresca y húmeda. Las mañanas despejadas son comunes en la temporada seca, aproximadamente de diciembre a abril, mientras que la temporada lluviosa trae vegetación exuberante y cataratas más caudalosas. Un impermeable es útil todo el año.',
      },
      {
        title: '¿Qué debo llevar?',
        body: 'Zapatos cómodos para caminar, impermeable, repelente de insectos, agua y cámara. Las linternas se proporcionan en las caminatas nocturnas.',
      },
      {
        title: '¿Qué tan exigentes son las caminatas?',
        body: 'Tenemos desde caminatas cortas de naturaleza hasta recorridos más largos a cataratas con cruces de río. Cuéntanos tu condición física y te sugeriremos una ruta adecuada.',
      },
      {
        title: '¿Debo reservar con anticipación?',
        body: 'Recomendamos reservar con tiempo, especialmente para itinerarios personalizados y experiencias en grupos pequeños. Escríbenos con tus fechas e intereses.',
      },
    ],
    faqs: [
      {
        q: '¿Vale la pena visitar Bajos del Toro?',
        a: 'Sí. Combina cataratas, bosque nublado, aves y vida silvestre con una atmósfera mucho más tranquila que los destinos más conocidos de Costa Rica.',
      },
      {
        q: '¿Qué tan lejos está Bajos del Toro de San José?',
        a: 'El viaje suele tomar unas 2 a 3 horas, según el tráfico y las condiciones del clima.',
      },
      {
        q: '¿Puedo visitar Bajos del Toro en un día?',
        a: 'Sí. Muchos visitantes vienen por el día desde San José, Alajuela y Heredia, o combinan Bajos del Toro con otros destinos.',
      },
      {
        q: '¿Necesito guía en Bajos del Toro?',
        a: 'Puedes visitar por tu cuenta, pero un guía naturalista local te ayuda a encontrar fauna, entender los ecosistemas y acceder a senderos que no siempre son evidentes.',
      },
      {
        q: '¿Cuál es la mejor época para visitar?',
        a: 'Se puede visitar durante todo el año. De diciembre a abril suele haber mañanas más despejadas; en la temporada lluviosa las cataratas están más llenas y el bosque más verde.',
      },
      {
        q: '¿Los tours son adecuados para familias?',
        a: 'Muchas de nuestras caminatas se pueden adaptar para familias. Cuéntanos las edades y los intereses de tu grupo y te sugeriremos una experiencia apropiada.',
      },
    ],
    cta: 'ESCRÍBENOS UNA PREGUNTA',
  },
  final: {
    eyebrow: 'TU PRÓXIMA AVENTURA',
    h2: 'Descubre más que el sendero. Descubre Bajos del Toro.',
    paragraphs: [
      'Cataratas, bosques nublados, vida silvestre y conocimiento local.',
      'Explora Bajos del Toro con guías naturalistas que conocen esta región y les apasiona compartirla.',
      'Déjanos ayudarte a aprovechar al máximo tu visita.',
    ],
    primaryCta: 'RESERVA TU EXPERIENCIA',
    secondaryCta: 'CONTÁCTANOS',
  },
}

const fr: HomeContent = {
  seo: {
    title: 'Que faire à Bajos del Toro, Costa Rica | Wild Path',
    description:
      'Découvrez cascades, forêt de nuage, observation des oiseaux, marches nocturnes et faune à Bajos del Toro, Costa Rica avec des guides naturalistes locaux.',
    imageAlt: 'Forêt de nuage à Bajos del Toro, Costa Rica',
  },
  hero: {
    eyebrow: 'BAJOS DEL TORO, ALAJUELA · COSTA RICA',
    h1: 'Tours nature à Bajos del Toro, Costa Rica',
    headline: 'Cascades, forêt de nuage et faune avec des guides naturalistes locaux',
    activities: [
      { key: 'birdwatching', label: 'Observation des oiseaux' },
      { key: 'waterfalls', label: 'Randonnées aux cascades' },
      { key: 'night', label: 'Marches nocturnes' },
      { key: 'volunteering', label: 'Bénévolat dans le parc national' },
    ],
    interpretationNote:
      'Chaque expérience est guidée avec une interprétation naturaliste locale.',
    primaryCta: 'DÉCOUVRIR NOS TOURS',
    secondaryCta: 'RÉSERVER UN TOUR',
    imageAlt: 'Forêt de nuage dans les montagnes de Bajos del Toro, Costa Rica',
    trust: 'Guides locaux · Petits groupes · Expériences nature',
  },
  things: {
    eyebrow: 'QUE FAIRE À BAJOS DEL TORO',
    h2: 'Les meilleures activités à Bajos del Toro',
    paragraphs: [
      "Bajos del Toro est l'une des destinations de montagne les plus remarquables du Costa Rica, entourée de forêts de nuage, de rivières, de cascades et d'une riche biodiversité.",
      'Que vous cherchiez des cascades spectaculaires, de la randonnée, de l’observation des oiseaux ou un lien plus profond avec la nature, il y a bien plus à découvrir qu’il n’y paraît.',
      'Explorez la région grâce à des expériences guidées par des naturalistes locaux.',
    ],
    cta: 'VOIR TOUTES LES EXPÉRIENCES',
    cardCta: 'DÉCOUVRIR L’EXPÉRIENCE',
    guideCta: 'LIRE LE GUIDE COMPLET DE BAJOS DEL TORO',
    guideHref: '/blog/things-to-do-in-bajos-del-toro',
    cards: [
      {
        title: 'Cataratas Celestes / Blue Falls',
        description:
          'Suivez des sentiers forestiers jusqu’à des cascades turquoise cachées dans la montagne. Un guide local vous aide à lire le paysage, la forêt et la faune en chemin.',
        image: IMAGES.blueFalls,
        imageAlt: 'Cascade turquoise près de Bajos del Toro, Costa Rica',
        tourSlug: 'blue-falls-waterfall-tour-bajos-del-toro',
        href: '/tours/blue-falls-waterfall-tour-bajos-del-toro',
        priceKey: 'blueFalls',
        meta: 'Cascades · Randonnée guidée',
      },
      {
        title: 'Catarata del Toro',
        description:
          "L'une des cascades les plus impressionnantes du Costa Rica, qui plonge dans un ancien cratère volcanique. Nous combinons points de vue, sentiers et explications sur la forêt.",
        image: IMAGES.catarata,
        imageAlt: 'Catarata del Toro dans son cratère volcanique au Costa Rica',
        tourSlug: 'catarata-del-toro-waterfall-tour',
        href: '/tours/catarata-del-toro-waterfall-tour',
        priceKey: 'catarata',
        meta: 'Cascades · Points de vue',
      },
      {
        title: 'Vuelta del Cañón',
        description:
          'Une randonnée aventureuse avec traversées de rivière et paysages de canyon. Nos guides connaissent l’itinéraire et vous aident à le parcourir en sécurité.',
        image: IMAGES.vueltaCard,
        imageAlt: 'Cascade Vuelta del Cañón entourée du canyon à Bajos del Toro',
        tourSlug: 'vuelta-del-canon-waterfall-hike-bajos-del-toro',
        href: '/tours/vuelta-del-canon-waterfall-hike-bajos-del-toro',
        priceKey: 'vuelta',
        meta: 'Randonnée · Traversées de rivière',
      },
      {
        title: 'Catarata Tesoro Escondido',
        description:
          'Une cascade bleue cachée à Bajos del Toro, accessible par des sentiers forestiers et des ponts en bois, avec des piscines naturelles et une réserve privée.',
        image: IMAGES.tesoro,
        imageAlt: 'Cascade Catarata Tesoro Escondido à Bajos del Toro, Costa Rica',
        tourSlug: 'tesoro-escondido-waterfall-tour-bajos-del-toro',
        href: '/tours/tesoro-escondido-waterfall-tour-bajos-del-toro',
        priceKey: 'tesoro',
        meta: 'Cascade · Piscines naturelles',
      },
      {
        title: 'Río Agrio & Dino Land',
        description:
          'Un autre visage de Bajos del Toro, entre rivières, sentiers forestiers et détails surprenants de l’histoire naturelle de la région.',
        image: IMAGES.rioAgrio,
        imageAlt: 'Faune au bord d’une rivière dans la région de Bajos del Toro',
        tourSlug: 'rio-agrio-dino-land-tour-bajos-del-toro',
        href: '/tours/rio-agrio-dino-land-tour-bajos-del-toro',
        meta: 'Nature · Histoire locale',
        priceKey: 'rioAgrio',
      },
      {
        title: 'Marche nocturne à Bajos del Toro',
        description:
          'Quand le soleil se couche, la forêt change. Marchez avec des lampes torches et un guide naturaliste pour observer grenouilles, insectes, reptiles et autres espèces nocturnes.',
        image: NIGHT_WALK_IMAGES[0],
        imageAlt: 'Grenouille observée lors d’une marche nocturne guidée à Bajos del Toro',
        images: NIGHT_WALK_IMAGES,
        imageAlts: [
          'Grenouille observée lors d’une marche nocturne guidée à Bajos del Toro',
          'Grenouille sur une feuille lors d’une marche nocturne à Bajos del Toro',
          'Insecte repéré lors d’une marche nocturne en forêt de nuage à Bajos del Toro',
          'Araignée dans la forêt de nuage la nuit à Bajos del Toro',
        ],
        imageSrcSets: NIGHT_WALK_SRCSETS,
        tourSlug: 'night-walk-tour-bajos-del-toro',
        href: '/tours/night-walk-tour-bajos-del-toro',
        meta: 'Marche nocturne · 2 heures',
        priceKey: 'nocturnal',
      },
      {
        title: 'Observation des oiseaux',
        description:
          'Bajos del Toro se situe entre forêt de nuage et habitats d’altitude moyenne, ce qui en fait une destination ornithologique sous-estimée. Rejoignez un guide qui connaît les sentiers et la meilleure lumière.',
        image: IMAGES.birds,
        imageAlt: 'Oiseau sauvage observé lors d’une excursion ornithologique au Costa Rica',
        tourSlug: 'birdwatching-tour-bajos-del-toro',
        href: '/tours/birdwatching-tour-bajos-del-toro',
        meta: 'Ornithologie · Demi/journée',
        priceKey: 'birds',
      },
      {
        title: 'Randonnée nature et faune',
        description:
          'Parcourez des sentiers en forêt mature avec un naturaliste qui vous montrera oiseaux, grenouilles, plantes et les relations écologiques qui les relient.',
        image: IMAGES.hiking,
        imageAlt: 'Sentier de randonnée dans la forêt de nuage de Bajos del Toro',
        tourSlug: 'nature-wildlife-hiking-tour-bajos-del-toro',
        href: '/tours/nature-wildlife-hiking-tour-bajos-del-toro',
        meta: 'Randonnée · 4 à 6 heures',
        priceKey: 'forest',
      },
    ],
  },
  why: {
    eyebrow: 'POURQUOI WILD PATH',
    h2: 'Une cascade n’est qu’une partie de l’expérience',
    paragraphs: [
      'Visiter une cascade est inoubliable. Comprendre la forêt qui l’entoure rend l’expérience encore plus riche.',
      'Nos guides naturalistes vous aident à découvrir la biodiversité, les relations écologiques, les particularités géologiques et l’histoire naturelle de Bajos del Toro. Sur le sentier, vous pourrez observer oiseaux, grenouilles, reptiles, insectes et plantes tout en comprenant le fonctionnement de ces écosystèmes.',
      'Nous ne nous contentons pas de vous emmener du point A au point B. Nous vous aidons à comprendre ce que vous vivez.',
    ],
    points: [
      {
        title: 'Connaissance locale',
        description:
          'Nous vivons et guidons à Bajos del Toro. Nous connaissons les sentiers, le climat de montagne, la faune et les habitants qui rendent cette région unique.',
      },
      {
        title: 'Interprétation naturaliste',
        description:
          'Nos guides ont une formation en écotourisme et en histoire naturelle. Ils expliquent ce que vous voyez, du comportement des oiseaux à l’écologie de la forêt et à la géologie volcanique.',
      },
      {
        title: 'Petits groupes et attention personnelle',
        description:
          'Nous limitons la taille des groupes et adaptons le rythme et le thème de chaque marche à vos centres d’intérêt et à votre condition physique.',
      },
      {
        title: 'Observation de la faune',
        description:
          'Nous vous aidons à remarquer les grenouilles, insectes, oiseaux et plantes que beaucoup de visiteurs ne voient pas.',
      },
      {
        title: 'Tourisme responsable et communauté',
        description:
          'Notre travail est ancré dans le tourisme rural et les communautés locales, avec des expériences conçues dans le respect des écosystèmes que nous visitons.',
      },
    ],
    image: IMAGES.why,
    imageAlt: 'Guide naturaliste de Wild Path expliquant la forêt à Bajos del Toro',
  },
  waterfalls: {
    eyebrow: 'CASCADES DE BAJOS DEL TORO',
    h2: 'Explorez les cascades de Bajos del Toro',
    paragraphs: [
      'Bajos del Toro abrite des cascades extraordinaires, cachées parmi les paysages volcaniques, les rivières et les forêts de montagne. Chaque sentier offre une perspective différente de la beauté naturelle de la région.',
      'Des eaux turquoise des Cataratas Celestes au paysage spectaculaire de la Catarata del Toro et aux sentiers aventureux de Vuelta del Cañón, nous vous aidons à choisir l’expérience qui correspond à vos envies, votre condition et votre temps disponible.',
      'Explorez chaque cascade avec un guide local et découvrez bien plus en chemin.',
    ],
    priceLabel: 'RANDONNÉE GUIDÉE VERS LES CASCADES',
    cards: [
      {
        title: 'Cataratas Celestes / Blue Falls',
        description:
          'Eau turquoise, plusieurs cascades et marche en forêt. Un favori pour la photographie et pour une introduction plus douce à la région.',
        image: IMAGES.blueFalls,
        imageAlt: 'Cascades turquoise des Blue Falls au Costa Rica',
        tourSlug: 'blue-falls-waterfall-tour-bajos-del-toro',
        href: '/tours/blue-falls-waterfall-tour-bajos-del-toro',
        priceKey: 'blueFalls',
      },
      {
        title: 'Catarata del Toro',
        description:
          'Une haute cascade à l’intérieur d’un ancien cratère volcanique, avec des points de vue et des sentiers qui racontent l’histoire géologique de la région.',
        image: IMAGES.catarata,
        imageAlt: 'Catarata del Toro dans son cratère volcanique',
        tourSlug: 'catarata-del-toro-waterfall-tour',
        href: '/tours/catarata-del-toro-waterfall-tour',
        priceKey: 'catarata',
      },
      {
        title: 'Vuelta del Cañón',
        description:
          'Un itinéraire plus exigeant avec traversées de rivière et vues sur le canyon, idéal pour les voyageurs cherchant une randonnée guidée active.',
        image: IMAGES.vueltaCard,
        imageAlt: 'Cascade Vuelta del Cañón entourée du canyon à Bajos del Toro',
        tourSlug: 'vuelta-del-canon-waterfall-hike-bajos-del-toro',
        href: '/tours/vuelta-del-canon-waterfall-hike-bajos-del-toro',
        priceKey: 'vuelta',
      },
    ],
  },
  wildlife: {
    eyebrow: 'FAUNE ET OBSERVATION DES OISEAUX',
    h2: 'Découvrez la biodiversité de la forêt de nuage',
    paragraphs: [
      'Les forêts de nuage de Bajos del Toro abritent une variété extraordinaire d’oiseaux, d’amphibiens, de reptiles, de mammifères, d’insectes et de plantes.',
      'Avec des guides naturalistes locaux expérimentés, l’observation de la faune va bien au-delà de l’aperçu d’un animal. Apprenez-en plus sur leur comportement, leurs habitats, leur rôle écologique et les relations qui maintiennent ces forêts.',
      'Que vous soyez un ornithologue chevronné ou simplement curieux de la faune, nous pouvons vous faire découvrir la forêt sous un autre angle.',
    ],
    primaryCta: 'DÉCOUVRIR L’ORNITHOLOGIE',
    secondaryCta: 'DÉCOUVRIR NOS MARCHES NATURE',
    image: IMAGES.wildlife,
    imageAlt: 'Quetzal resplendissant, l’un des oiseaux des forêts de nuage du Costa Rica',
  },
  night: {
    eyebrow: 'MARCHES NOCTURNES',
    h2: 'Vivez la forêt de nuage après la tombée du jour',
    paragraphs: [
      'Quand la nuit tombe, la forêt de nuage révèle un autre monde.',
      'Rejoignez une marche nocturne guidée dans les forêts de Bajos del Toro pour découvrir la faune nocturne, grenouilles, insectes, reptiles et autres créatures actives après le coucher du soleil.',
      'Accompagné d’un guide naturaliste local expérimenté et équipé de lampes torches, vous explorerez la forêt en sécurité tout en apprenant l’écologie et le comportement des espèces nocturnes.',
    ],
    cta: 'DÉCOUVRIR NOTRE MARCHE NOCTURNE',
    image: IMAGES.night,
    imageAlt: 'Marche nocturne en forêt de nuage avec lampes torches et un guide naturaliste',
  },
  about: {
    eyebrow: 'À PROPOS DE WILD PATH',
    h2: 'Guides locaux. Naturalistes. Amoureux de la nature.',
    paragraphs: [
      'Wild Path Costa Rica est un projet local de tourisme nature et aventure basé à Bajos del Toro, Alajuela.',
      'Il a été fondé par Daniel Sibaja et Isaac Sánchez, qui se sont rencontrés en 2014 alors qu’ils étudiaient l’écotourisme à l’Université du Costa Rica, et ont commencé à imaginer un projet touristique ayant un impact positif sur les communautés rurales.',
      'Notre travail est ancré dans un lien authentique avec les montagnes, les forêts, les cascades et les communautés de cette région. Nous sommes des guides naturalistes et nous croyons que voyager peut être l’occasion d’apprendre, d’apprécier la biodiversité et de soutenir les personnes et les lieux qui rendent chaque destination unique.',
      'Nos expériences combinent connaissance locale, histoire naturelle, aventure et attention personnelle, pour aider les voyageurs à découvrir le Costa Rica au-delà des itinéraires habituels.',
    ],
    proof: 'Fondé en 2014 · Basé à Bajos del Toro · Formation en écotourisme',
    cta: 'RENCONTRER WILD PATH',
    image: IMAGES.team,
    imageAlt: 'Les guides de Wild Path à Bajos del Toro, Costa Rica',
  },
  social: {
    eyebrow: 'AVIS DES VOYAGEURS',
    h2: 'Ce que les voyageurs disent d’une exploration avec Wild Path',
    description:
      'Découvrez des avis authentiques de voyageurs qui ont exploré Bajos del Toro avec nos guides, publiés sur Google et TripAdvisor.',
    trust: 'Les avis sont présentés tels qu’ils apparaissent sur les plateformes d’origine.',
    cta: 'PLUS D’HISTOIRES DE VOYAGEURS',
  },
  planning: {
    eyebrow: 'PRÉPARER VOTRE VISITE',
    h2: 'Vous préparez votre visite à Bajos del Toro, Costa Rica ?',
    intro:
      'Une bonne préparation change tout dans une destination de montagne. Voici les informations pratiques que les voyageurs nous demandent le plus souvent avant de réserver une expérience guidée.',
    topics: [
      {
        title: 'Où se trouve Bajos del Toro ?',
        body: 'Bajos del Toro est un district de montagne de la province d’Alajuela, au centre du Costa Rica, entouré de forêt de nuage, de rivières et de cascades.',
      },
      {
        title: 'Comment s’y rendre ?',
        body: 'La plupart des voyageurs arrivent en voiture ou avec un chauffeur privé. Depuis San José, le trajet prend généralement 2 à 3 heures selon la circulation et la météo.',
      },
      {
        title: 'Quel temps y fait-il ?',
        body: 'C’est une région de montagne fraîche et humide. Les matins dégagés sont fréquents en saison sèche, environ de décembre à avril, tandis que la saison des pluies offre une végétation luxuriante et des cascades plus puissantes. Un coupe-vent imperméable est utile toute l’année.',
      },
      {
        title: 'Que faut-il apporter ?',
        body: 'Des chaussures de marche confortables, un imperméable, un répulsif contre les insectes, de l’eau et un appareil photo. Des lampes torches sont fournies pour les marches nocturnes.',
      },
      {
        title: 'Quelle est la difficulté des randonnées ?',
        body: 'Nos expériences vont de courtes marches nature à de plus longues randonnées vers les cascades avec traversées de rivière. Indiquez-nous votre condition physique et nous vous suggérerons un itinéraire adapté.',
      },
      {
        title: 'Faut-il réserver à l’avance ?',
        body: 'Nous recommandons de réserver à l’avance, notamment pour les itinéraires personnalisés et les expériences en petits groupes. Contactez-nous avec vos dates et vos centres d’intérêt.',
      },
    ],
    faqs: [
      {
        q: 'Bajos del Toro vaut-il le détour ?',
        a: 'Oui. Il combine cascades, forêt de nuage, oiseaux et faune dans une atmosphère beaucoup plus calme que les destinations les plus connues du Costa Rica.',
      },
      {
        q: 'À quelle distance de San José se trouve Bajos del Toro ?',
        a: 'Le trajet prend généralement 2 à 3 heures, selon la circulation et les conditions météorologiques.',
      },
      {
        q: 'Peut-on visiter Bajos del Toro en une journée ?',
        a: 'Oui. De nombreux voyageurs viennent en excursion d’une journée depuis San José, Alajuela et Heredia, ou combinent Bajos del Toro avec d’autres destinations.',
      },
      {
        q: 'Ai-je besoin d’un guide à Bajos del Toro ?',
        a: 'Vous pouvez visiter seul, mais un guide naturaliste local vous aide à repérer la faune, à comprendre les écosystèmes et à trouver des sentiers qui ne sont pas toujours évidents.',
      },
      {
        q: 'Quelle est la meilleure période pour visiter ?',
        a: 'La région se visite toute l’année. De décembre à avril, les matins sont généralement plus dégagés ; en saison des pluies, les cascades sont plus pleines et la forêt plus verte.',
      },
      {
        q: 'Les excursions conviennent-elles aux familles ?',
        a: 'Beaucoup de nos marches peuvent être adaptées aux familles. Indiquez-nous l’âge et les centres d’intérêt de votre groupe et nous vous proposerons une expérience adaptée.',
      },
    ],
    cta: 'POSEZ-NOUS UNE QUESTION',
  },
  final: {
    eyebrow: 'VOTRE PROCHAINE AVENTURE',
    h2: 'Découvrez plus que le sentier. Découvrez Bajos del Toro.',
    paragraphs: [
      'Cascades, forêts de nuage, faune et connaissance locale.',
      'Explorez Bajos del Toro avec des guides naturalistes qui connaissent cette région et aiment la partager.',
      'Laissez-nous vous aider à profiter pleinement de votre visite.',
    ],
    primaryCta: 'RÉSERVER VOTRE EXPÉRIENCE',
    secondaryCta: 'NOUS CONTACTER',
  },
}

const de: HomeContent = {
  seo: {
    title: 'Aktivitäten in Bajos del Toro, Costa Rica | Wild Path',
    description:
      'Entdecken Sie Wasserfälle, Nebelwaldwanderungen, Vogelbeobachtung, Nachtwanderungen und Tierwelt in Bajos del Toro, Costa Rica mit lokalen Naturführern.',
    imageAlt: 'Nebelwald in Bajos del Toro, Costa Rica',
  },
  hero: {
    eyebrow: 'BAJOS DEL TORO, ALAJUELA · COSTA RICA',
    h1: 'Naturtouren in Bajos del Toro, Costa Rica',
    headline: 'Wasserfälle, Nebelwald und Tierwelt mit lokalen Naturführern',
    activities: [
      { key: 'birdwatching', label: 'Vogelbeobachtung' },
      { key: 'waterfalls', label: 'Wasserfallwanderungen' },
      { key: 'night', label: 'Nachtwanderungen' },
      { key: 'volunteering', label: 'Freiwilligenarbeit im Nationalpark' },
    ],
    interpretationNote:
      'Jedes Erlebnis wird mit lokaler naturkundlicher Interpretation begleitet.',
    primaryCta: 'UNSERE TOURS ENTDECKEN',
    secondaryCta: 'TOUR BUCHEN',
    imageAlt: 'Nebelwald in den Bergen von Bajos del Toro, Costa Rica',
    trust: 'Lokale Führer · Kleine Gruppen · Naturerlebnisse',
  },
  things: {
    eyebrow: 'DINGE, DIE MAN IN BAJOS DEL TORO TUN KANN',
    h2: 'Die schönsten Aktivitäten in Bajos del Toro',
    paragraphs: [
      'Bajos del Toro ist eines der beeindruckendsten Bergziele Costa Ricas, umgeben von Nebelwäldern, Flüssen, Wasserfällen und großer Biodiversität.',
      'Ob Sie spektakuläre Wasserfälle, Wandern, Vogelbeobachtung oder eine intensivere Verbindung mit der Natur suchen – es gibt mehr zu entdecken, als man auf den ersten Blick sieht.',
      'Entdecken Sie die Region mit geführten Erlebnissen unter Leitung lokaler Naturforscher.',
    ],
    cta: 'ALLE ERLEBNISSE ANSEHEN',
    cardCta: 'ERLEBNIS ENTDECKEN',
    guideCta: 'DEN VOLLSTÄNDIGEN BAJOS-DEL-TORO-REISEFÜHRER LESEN',
    guideHref: '/blog/things-to-do-in-bajos-del-toro',
    cards: [
      {
        title: 'Cataratas Celestes (Blue Falls)',
        description:
          'Folgen Sie Waldpfaden zu türkisblauen Kaskaden in den Bergen. Ein lokaler Führer hilft Ihnen, Landschaft, Wald und Tierwelt unterwegs zu verstehen.',
        image: IMAGES.blueFalls,
        imageAlt: 'Türkisblauer Wasserfall in der Nähe von Bajos del Toro, Costa Rica',
        tourSlug: 'blue-falls-waterfall-tour-bajos-del-toro',
        href: '/tours/blue-falls-waterfall-tour-bajos-del-toro',
        priceKey: 'blueFalls',
        meta: 'Wasserfälle · Geführte Wanderung',
      },
      {
        title: 'Catarata del Toro',
        description:
          'Einer der beeindruckendsten Wasserfälle Costa Ricas, der in einen alten Vulkankrater stürzt. Wir verbinden Aussichtspunkte und Pfade mit Erklärungen zum Regenwald.',
        image: IMAGES.catarata,
        imageAlt: 'Catarata del Toro in einem Vulkankrater in Costa Rica',
        tourSlug: 'catarata-del-toro-waterfall-tour',
        href: '/tours/catarata-del-toro-waterfall-tour',
        priceKey: 'catarata',
        meta: 'Wasserfälle · Aussichtspunkte',
      },
      {
        title: 'Vuelta del Cañón',
        description:
          'Eine abenteuerliche Wanderung mit Flussüberquerungen und Canyonlandschaft. Unsere Führer kennen die Route und helfen Ihnen, sie sicher zu bewältigen.',
        image: IMAGES.vueltaCard,
        imageAlt: 'Vuelta-del-Cañón-Wasserfall im Canyon in Bajos del Toro',
        tourSlug: 'vuelta-del-canon-waterfall-hike-bajos-del-toro',
        href: '/tours/vuelta-del-canon-waterfall-hike-bajos-del-toro',
        priceKey: 'vuelta',
        meta: 'Wandern · Flussüberquerungen',
      },
      {
        title: 'Catarata Tesoro Escondido',
        description:
          'Ein versteckter blauer Wasserfall in Bajos del Toro, erreichbar über Waldwege und Holzbrücken, mit natürlichen Becken und einem privaten Schutzgebiet.',
        image: IMAGES.tesoro,
        imageAlt: 'Wasserfall Catarata Tesoro Escondido in Bajos del Toro, Costa Rica',
        tourSlug: 'tesoro-escondido-waterfall-tour-bajos-del-toro',
        href: '/tours/tesoro-escondido-waterfall-tour-bajos-del-toro',
        priceKey: 'tesoro',
        meta: 'Wasserfall · Naturbecken',
      },
      {
        title: 'Río Agrio & Dino Land',
        description:
          'Eine andere Seite von Bajos del Toro: Flüsse, Waldpfade und überraschende Details zur Naturgeschichte der Region.',
        image: IMAGES.rioAgrio,
        imageAlt: 'Tierwelt am Fluss in der Region Bajos del Toro',
        tourSlug: 'rio-agrio-dino-land-tour-bajos-del-toro',
        href: '/tours/rio-agrio-dino-land-tour-bajos-del-toro',
        meta: 'Natur · Lokale Geschichte',
        priceKey: 'rioAgrio',
      },
      {
        title: 'Nachtwanderung in Bajos del Toro',
        description:
          'Wenn die Sonne untergeht, verändert sich der Wald. Gehen Sie mit Taschenlampen und einem Naturführer auf die Suche nach Fröschen, Insekten, Reptilien und anderen Nachttieren.',
        image: NIGHT_WALK_IMAGES[0],
        imageAlt: 'Frosch bei einer geführten Nachtwanderung im Nebelwald von Bajos del Toro',
        images: NIGHT_WALK_IMAGES,
        imageAlts: [
          'Frosch bei einer geführten Nachtwanderung im Nebelwald von Bajos del Toro',
          'Frosch auf einem Blatt bei einer Nachtwanderung in Bajos del Toro',
          'Insekt bei einer Nachtwanderung im Nebelwald von Bajos del Toro',
          'Spinne im Nebelwald bei Nacht in Bajos del Toro',
        ],
        imageSrcSets: NIGHT_WALK_SRCSETS,
        tourSlug: 'night-walk-tour-bajos-del-toro',
        href: '/tours/night-walk-tour-bajos-del-toro',
        meta: 'Nachtwanderung · 2 Stunden',
        priceKey: 'nocturnal',
      },
      {
        title: 'Vogelbeobachtung',
        description:
          'Bajos del Toro liegt zwischen Nebelwald und mittleren Höhenlagen und ist damit ein unterschätztes Ziel für Vogelbeobachter. Begleiten Sie einen Führer, der Pfade und gutes Licht kennt.',
        image: IMAGES.birds,
        imageAlt: 'Wildvogel bei einer Vogelbeobachtungstour in Costa Rica',
        tourSlug: 'birdwatching-tour-bajos-del-toro',
        href: '/tours/birdwatching-tour-bajos-del-toro',
        meta: 'Vogelbeobachtung · Halb-/Ganztag',
        priceKey: 'birds',
      },
      {
        title: 'Natur- und Tierwanderungen',
        description:
          'Wandern Sie auf Pfaden durch alten Wald mit einem Naturforscher, der Vögel, Frösche, Pflanzen und die ökologischen Zusammenhänge zeigt.',
        image: IMAGES.hiking,
        imageAlt: 'Wanderpfad im Nebelwald von Bajos del Toro',
        tourSlug: 'nature-wildlife-hiking-tour-bajos-del-toro',
        href: '/tours/nature-wildlife-hiking-tour-bajos-del-toro',
        meta: 'Wandern · 4–6 Stunden',
        priceKey: 'forest',
      },
    ],
  },
  why: {
    eyebrow: 'WARUM WILD PATH',
    h2: 'Ein Wasserfall ist nur ein Teil des Erlebnisses',
    paragraphs: [
      'Ein Wasserfall zu besuchen ist unvergesslich. Den umgebenden Wald zu verstehen, macht das Erlebnis noch reicher.',
      'Unsere Naturführer helfen Ihnen, Biodiversität, ökologische Zusammenhänge, geologische Besonderheiten und Naturgeschichte von Bajos del Toro zu entdecken. Unterwegs begegnen Sie Vögeln, Fröschen, Reptilien, Insekten und Pflanzen und erfahren, wie diese Ökosysteme funktionieren.',
      'Wir führen Sie nicht einfach von A nach B. Wir helfen Ihnen zu verstehen, was Sie erleben.',
    ],
    points: [
      {
        title: 'Lokales Wissen',
        description:
          'Wir leben und führen in Bajos del Toro. Wir kennen die Pfade, das Bergwetter, die Tierwelt und die Menschen, die diese Region besonders machen.',
      },
      {
        title: 'Naturkundliche Deutung',
        description:
          'Unsere Führer haben eine Ausbildung in Ökotourismus und Naturgeschichte. Sie erklären, was Sie sehen – vom Verhalten der Vögel bis zur Waldökologie und Vulkanologie.',
      },
      {
        title: 'Kleine Gruppen, persönliche Betreuung',
        description:
          'Wir halten die Gruppen klein und passen Tempo und Schwerpunkt jeder Wanderung an Ihre Interessen und Fitness an.',
      },
      {
        title: 'Tierbeobachtung',
        description:
          'Wir helfen Ihnen, Frösche, Insekten, Vögel und Pflanzen zu bemerken, die viele Besucher einfach übersehen.',
      },
      {
        title: 'Verantwortungsvoller Tourismus und Gemeinschaft',
        description:
          'Unsere Arbeit ist im ländlichen Tourismus und in lokalen Gemeinschaften verwurzelt, mit Erlebnissen, die die Ökosysteme respektieren, die wir besuchen.',
      },
    ],
    image: IMAGES.why,
    imageAlt: 'Wild Path Naturführer erklärt den Wald in Bajos del Toro',
  },
  waterfalls: {
    eyebrow: 'WASSERFÄLLE IN BAJOS DEL TORO',
    h2: 'Entdecken Sie die Wasserfälle von Bajos del Toro',
    paragraphs: [
      'Bajos del Toro beherbergt außergewöhnliche Wasserfälle, verborgen zwischen Vulkanlandschaften, Flüssen und üppigen Bergwäldern. Jeder Pfad bietet eine andere Perspektive auf die natürliche Schönheit der Region.',
      'Vom türkisblauen Wasser der Cataratas Celestes über die dramatische Kulisse der Catarata del Toro bis zu den abenteuerlichen Pfaden der Vuelta del Cañón helfen wir Ihnen, das passende Wasserfallerlebnis für Ihre Interessen, Ihre Fitness und Ihre Zeit zu finden.',
      'Entdecken Sie jeden Wasserfall mit einem lokalen Führer und erfahren Sie unterwegs mehr.',
    ],
    priceLabel: 'GEFÜHRTE WASSERFALLWANDERUNG',
    cards: [
      {
        title: 'Cataratas Celestes / Blue Falls',
        description:
          'Türkisblaues Wasser, mehrere Kaskaden und ein Waldspaziergang. Ideal für Fotos und einen sanften Einstieg in die Region.',
        image: IMAGES.blueFalls,
        imageAlt: 'Türkisblaue Kaskaden der Blue Falls in Costa Rica',
        tourSlug: 'blue-falls-waterfall-tour-bajos-del-toro',
        href: '/tours/blue-falls-waterfall-tour-bajos-del-toro',
        priceKey: 'blueFalls',
      },
      {
        title: 'Catarata del Toro',
        description:
          'Ein hoher Wasserfall in einem alten Vulkankrater, mit Aussichtspunkten und Pfaden, die die geologische Geschichte der Region zeigen.',
        image: IMAGES.catarata,
        imageAlt: 'Catarata del Toro in ihrem Vulkankrater',
        tourSlug: 'catarata-del-toro-waterfall-tour',
        href: '/tours/catarata-del-toro-waterfall-tour',
        priceKey: 'catarata',
      },
      {
        title: 'Vuelta del Cañón',
        description:
          'Eine anspruchsvollere Route mit Flussüberquerungen und Canyonblicken, ideal für aktive Reisende auf einer geführten Wanderung.',
        image: IMAGES.vueltaCard,
        imageAlt: 'Vuelta-del-Cañón-Wasserfall im Canyon in Bajos del Toro',
        tourSlug: 'vuelta-del-canon-waterfall-hike-bajos-del-toro',
        href: '/tours/vuelta-del-canon-waterfall-hike-bajos-del-toro',
        priceKey: 'vuelta',
      },
    ],
  },
  wildlife: {
    eyebrow: 'TIERWELT UND VOGELBEOBACHTUNG',
    h2: 'Entdecken Sie die Biodiversität des Nebelwaldes',
    paragraphs: [
      'Die Nebelwälder von Bajos del Toro sind Heimat einer außergewöhnlichen Vielfalt an Vögeln, Amphibien, Reptilien, Säugetieren, Insekten und Pflanzen.',
      'Mit erfahrenen lokalen Naturführern wird Tierbeobachtung mehr als nur das Sichten von Tieren. Erfahren Sie mehr über Verhalten, Lebensräume, ökologische Rollen und die bemerkenswerten Beziehungen, die diese Wälder erhalten.',
      'Ob erfahrener Vogelbeobachter oder einfach neugierig auf Tierwelt – wir helfen Ihnen, den Wald aus einer anderen Perspektive zu entdecken.',
    ],
    primaryCta: 'VOGELBEOBACHTUNG ENTDECKEN',
    secondaryCta: 'NATURWANDERUNGEN ENTDECKEN',
    image: IMAGES.wildlife,
    imageAlt: 'Prachtquetzal, einer der Vögel in den Nebelwäldern Costa Ricas',
  },
  night: {
    eyebrow: 'NACHTWANDERUNGEN',
    h2: 'Erleben Sie den Nebelwald nach Einbruch der Dunkelheit',
    paragraphs: [
      'Wenn die Nacht hereinbricht, zeigt sich der Nebelwald von einer anderen Seite.',
      'Nehmen Sie an einer geführten Nachtwanderung in den Wäldern von Bajos del Toro teil und entdecken Sie nachtaktive Tiere, Frösche, Insekten, Reptilien und andere Lebewesen.',
      'Mit einem erfahrenen lokalen Naturführer und Taschenlampen erkunden Sie den Wald sicher und lernen gleichzeitig Ökologie und Verhalten der Nachttiere kennen.',
    ],
    cta: 'UNSERE NACHTWANDERUNG ENTDECKEN',
    image: IMAGES.night,
    imageAlt: 'Nachtwanderung im Nebelwald mit Taschenlampen und einem Naturführer',
  },
  about: {
    eyebrow: 'ÜBER WILD PATH',
    h2: 'Lokale Führer. Naturforscher. Naturliebhaber.',
    paragraphs: [
      'Wild Path Costa Rica ist ein lokales Projekt für Natur- und Abenteuertourismus mit Sitz in Bajos del Toro, Alajuela.',
      'Gegründet wurde es von Daniel Sibaja und Isaac Sánchez, die sich 2014 während ihres Ökotourismusstudiums an der Universität Costa Rica kennenlernten und begannen, ein Tourismusprojekt mit positiver Wirkung auf ländliche Gemeinden zu entwerfen.',
      'Unsere Arbeit ist in einer echten Verbindung zu den Bergen, Wäldern, Wasserfällen und Gemeinschaften dieser Region verwurzelt. Wir sind Naturführer und glauben, dass Reisen eine Gelegenheit sein kann, zu lernen, Biodiversität zu schätzen und die Menschen und Orte zu unterstützen, die jeden Ort einzigartig machen.',
      'Unsere Erlebnisse verbinden lokales Wissen, Naturgeschichte, Abenteuer und persönliche Betreuung und helfen Besuchern, Costa Rica jenseits der üblichen Touristenrouten zu entdecken.',
    ],
    proof: 'Gegründet 2014 · In Bajos del Toro ansässig · Ökotourismus-Hintergrund',
    cta: 'WILD PATH KENNENLERNEN',
    image: IMAGES.team,
    imageAlt: 'Die Wild Path Führer in Bajos del Toro, Costa Rica',
  },
  social: {
    eyebrow: 'BEWERTUNGEN VON REISENDEN',
    h2: 'Was Reisende über das Erkunden mit Wild Path sagen',
    description:
      'Lesen Sie echte Rückmeldungen von Reisenden, die Bajos del Toro mit unseren Führern erkundet haben – veröffentlicht auf Google und TripAdvisor.',
    trust: 'Die Bewertungen werden so dargestellt, wie sie auf den Originalplattformen erscheinen.',
    cta: 'WEITERE REISEGESCHICHTEN',
  },
  planning: {
    eyebrow: 'REISEPLANUNG',
    h2: 'Sie planen einen Besuch in Bajos del Toro, Costa Rica?',
    intro:
      'Ein wenig Vorbereitung macht in einem Bergziel einen großen Unterschied. Hier finden Sie die praktischen Informationen, die Reisende uns vor der Buchung eines geführten Erlebnisses am häufigsten fragen.',
    topics: [
      {
        title: 'Wo liegt Bajos del Toro?',
        body: 'Bajos del Toro ist ein Bergbezirk in der Provinz Alajuela im Zentrum Costa Ricas, umgeben von Nebelwald, Flüssen und Wasserfällen.',
      },
      {
        title: 'Wie komme ich dorthin?',
        body: 'Die meisten Besucher reisen mit dem Auto oder einem privaten Fahrer an. Von San José aus dauert die Fahrt je nach Verkehr und Wetter etwa 2 bis 3 Stunden.',
      },
      {
        title: 'Wie ist das Wetter?',
        body: 'Es ist eine kühle, feuchte Bergregion. Klare Morgen sind in der Trockenzeit, etwa von Dezember bis April, häufig; die Regenzeit bringt üppige Vegetation und wasserreichere Fälle. Eine Regenjacke ist das ganze Jahr nützlich.',
      },
      {
        title: 'Was sollte ich mitbringen?',
        body: 'Bequeme Wanderschuhe, eine Regenjacke, Insektenschutz, Wasser und eine Kamera. Taschenlampen werden für Nachtwanderungen gestellt.',
      },
      {
        title: 'Wie anspruchsvoll sind die Wanderungen?',
        body: 'Unsere Erlebnisse reichen von kurzen Naturspaziergängen bis zu längeren Wasserfallwanderungen mit Flussüberquerungen. Sagen Sie uns Ihre Fitnessstufe, und wir empfehlen eine passende Route.',
      },
      {
        title: 'Muss ich im Voraus buchen?',
        body: 'Wir empfehlen eine frühzeitige Buchung, insbesondere für individuelle Routen und Erlebnisse in kleinen Gruppen. Kontaktieren Sie uns mit Ihren Daten und Interessen.',
      },
    ],
    faqs: [
      {
        q: 'Lohnt sich ein Besuch in Bajos del Toro?',
        a: 'Ja. Es verbindet Wasserfälle, Nebelwald, Vögel und Tierwelt mit einer deutlich ruhigeren Atmosphäre als die bekanntesten Reiseziele Costa Ricas.',
      },
      {
        q: 'Wie weit ist Bajos del Toro von San José entfernt?',
        a: 'Die Fahrt dauert in der Regel etwa 2 bis 3 Stunden, abhängig von Verkehr und Wetterbedingungen.',
      },
      {
        q: 'Kann ich Bajos del Toro an einem Tag besuchen?',
        a: 'Ja. Viele Besucher kommen für einen Tagesausflug aus San José, Alajuela und Heredia oder kombinieren Bajos del Toro mit anderen Zielen.',
      },
      {
        q: 'Brauche ich einen Führer in Bajos del Toro?',
        a: 'Sie können allein kommen, aber ein lokaler Naturführer hilft Ihnen, Tiere zu finden, Ökosysteme zu verstehen und Pfade zu erreichen, die nicht immer offensichtlich sind.',
      },
      {
        q: 'Was ist die beste Reisezeit?',
        a: 'Die Region ist ganzjährig besuchbar. Von Dezember bis April gibt es meist klarere Morgen, in der Regenzeit sind die Wasserfälle voller und der Wald grüner.',
      },
      {
        q: 'Sind die Touren für Familien geeignet?',
        a: 'Viele unserer Wanderungen können an Familien angepasst werden. Teilen Sie uns Alter und Interessen Ihrer Gruppe mit, und wir empfehlen ein passendes Erlebnis.',
      },
    ],
    cta: 'STELLEN SIE UNS EINE FRAGE',
  },
  final: {
    eyebrow: 'IHR NÄCHSTES ABENTEUER',
    h2: 'Entdecken Sie mehr als den Pfad. Entdecken Sie Bajos del Toro.',
    paragraphs: [
      'Wasserfälle, Nebelwälder, Tierwelt und lokales Wissen.',
      'Entdecken Sie Bajos del Toro mit Naturführern, die diese Region kennen und leidenschaftlich gerne teilen.',
      'Lassen Sie uns Ihnen helfen, Ihren Besuch optimal zu nutzen.',
    ],
    primaryCta: 'ERLEBNIS BUCHEN',
    secondaryCta: 'KONTAKT AUFNEHMEN',
  },
}

export const HOME_CONTENT: Record<HomeLang, HomeContent> = { en, es, fr, de }

export function resolveHomeLang(language: string): HomeLang {
  const base = language.split('-')[0].toLowerCase()
  return base === 'en' || base === 'es' || base === 'fr' || base === 'de' ? base : 'en'
}
