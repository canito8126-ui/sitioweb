export type QuickAnswer = {
  question: string
  answer: string
}

export type QuickAnswerStage = {
  id: string
  number: string
  title: string
  intro: string
  questions: QuickAnswer[]
}

export const QUICK_ANSWER_STAGES: QuickAnswerStage[] = [
  {
    id: 'getting-inspired',
    number: '1',
    title: 'Getting Inspired: Why Choose Bajos del Toro?',
    intro:
      'Start here if you are deciding whether Bajos del Toro deserves a place on your Costa Rica itinerary—and how it compares with the better-known stops.',
    questions: [
      {
        question: 'Why visit Bajos del Toro instead of La Fortuna or Manuel Antonio?',
        answer:
          'Bajos del Toro offers dramatic volcanic waterfalls, primary cloud forest, and authentic rural Costa Rican village life without the tour buses, inflated prices, or crowded trails of La Fortuna and Manuel Antonio. Located in a high-altitude valley between Poás Volcano and Juan Castro Blanco National Park, it remains a quiet, off-the-beaten-path sanctuary for nature lovers.',
      },
      {
        question: 'What makes Bajos del Toro unique in Costa Rica?',
        answer:
          "Bajos del Toro is known as Costa Rica's waterfall capital, featuring towering cascades, hidden canyon waterfalls like Vuelta del Cañón, mineral-rich turquoise rivers, and untouched mature cloud forest. Unlike coastal tourist hubs, this rural valley preserves traditional dairy farming culture alongside world-class birdwatching and private forest reserves.",
      },
      {
        question: 'How many days do you need in Bajos del Toro?',
        answer:
          'Plan to spend 2 to 3 days in Bajos del Toro to hike hidden canyon waterfalls, explore the mature cloud forest of Juan Castro Blanco National Park, take a nocturnal wildlife walk, and experience the slow pace of the village. It also works seamlessly as a 1-day detour or overnight stop between San José Airport (SJO) and La Fortuna.',
      },
    ],
  },
  {
    id: 'planning-travel',
    number: '2',
    title: 'Planning & Getting There from SJO Airport or La Fortuna',
    intro:
      'Distances, drive times, road conditions, and packing advice for fitting Bajos del Toro into a San José–La Fortuna route.',
    questions: [
      {
        question: 'How far is Bajos del Toro from San José Airport (SJO) in Alajuela?',
        answer:
          'Bajos del Toro is located approximately 45 to 55 kilometers (28–34 miles) north of Juan Santamaría International Airport (SJO) in Alajuela, taking 1 hour and 15 minutes to 1 hour and 45 minutes by car. The scenic mountain drive passes through Sarchí or Poás, making it one of the closest pristine cloud forest destinations to the airport.',
      },
      {
        question: 'Can you visit Bajos del Toro on the way from SJO Airport to La Fortuna?',
        answer:
          'Yes, Bajos del Toro sits directly along a scenic mountain route connecting SJO Airport in Alajuela to La Fortuna. Driving from SJO to Bajos del Toro takes about 1.5 hours, and continuing from Bajos del Toro to La Fortuna takes another 1.5 to 1.75 hours via Venecia and Aguas Zarcas.',
      },
      {
        question: 'How do you get from La Fortuna to Bajos del Toro?',
        answer:
          'Driving from La Fortuna to Bajos del Toro takes approximately 1 hour and 30 minutes to 1 hour and 45 minutes (about 78 km via Route 4 and Route 708). Because direct public buses into the valley are limited, renting a 4x4 vehicle or arranging private transport and guided logistics with a local operator like Wild Path Costa Rica is recommended.',
      },
      {
        question: 'Do you need a 4x4 vehicle to visit Bajos del Toro?',
        answer:
          'While the main paved road through Bajos del Toro is accessible by standard SUVs, a 4x4 or high-clearance vehicle is strongly recommended. Steep mountain grades, sudden cloud forest rain, and rugged gravel access roads leading to hidden waterfall trailheads and private reserves make 4WD much safer and more reliable.',
      },
      {
        question: 'What is the weather like in Bajos del Toro and what should I pack?',
        answer:
          'At an elevation around 1,400 meters (4,600 feet), Bajos del Toro has a cool, misty cloud forest climate with daytime temperatures averaging 18°C to 24°C (65°F to 75°F) and crisp nights. Pack a waterproof rain jacket, sturdy hiking shoes with strong grip, moisture-wicking layers, a light fleece, and a dry bag for cameras and phones.',
      },
    ],
  },
  {
    id: 'hikes-guides',
    number: '3',
    title: 'Hiking, Juan Castro Blanco National Park & Booking Local Guides',
    intro:
      'The best trails, hidden waterfalls, wildlife, and when a certified local naturalist guide makes the difference between a walk and a story.',
    questions: [
      {
        question: 'What are the best hikes and waterfalls in Bajos del Toro?',
        answer:
          'Top hikes in Bajos del Toro include rugged canyon treks to hidden waterfalls like Vuelta del Cañón, primary cloud forest trails and night walks inside Juan Castro Blanco National Park, and towering crater cascades like Catarata del Toro. Private guided hikes with Wild Path Costa Rica give you access to secluded farmland birding routes and off-trail waterfalls away from crowds.',
      },
      {
        question: 'Do I need a guide for Juan Castro Blanco National Park and Bajos del Toro?',
        answer:
          'Hiring a certified bilingual naturalist guide is essential for Juan Castro Blanco National Park, night walks, and rugged canyon waterfall hikes in Bajos del Toro. Primary forest trails are lightly marked, and local guides like Wild Path Costa Rica spot camouflaged wildlife—such as the Resplendent Quetzal and nocturnal glass frogs—while safely navigating river canyons.',
      },
      {
        question: 'Is Bajos del Toro good for birdwatching and wildlife?',
        answer:
          'Yes, Bajos del Toro is a premier destination for birdwatching and wildlife photography without tourist crowds. Its mature cloud forests and rural farmlands harbor over 300 bird species, including the Resplendent Quetzal, Three-wattled Bellbird, Black Guan, and dozens of hummingbirds, alongside nocturnal frogs, reptiles, and mammals.',
      },
    ],
  },
]

export const QUICK_ANSWERS = QUICK_ANSWER_STAGES.flatMap((stage) => stage.questions)

export const QUICK_ANSWERS_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: QUICK_ANSWERS.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: answer,
    },
  })),
}

export const QUICK_ANSWERS_SEO = {
  title:
    'Bajos del Toro Quick Answers: Planning Your Off-the-Beaten-Path Escape | Wild Path',
  description:
    'Local naturalist answers to the most common questions about visiting Bajos del Toro, Costa Rica: why choose it over La Fortuna, distances from SJO, 4x4 advice, weather, the best waterfalls and guides.',
  image: 'https://wildpath.lat/images/catarata-del-toro-waterfall-hero-1440.jpg',
  imageAlt:
    'Catarata del Toro, one of the best waterfalls of Costa Rica hidden gems in Bajos del Toro',
  canonical: 'https://wildpath.lat/quick-answers',
}
