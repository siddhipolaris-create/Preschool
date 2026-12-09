export interface ContactPerson {
  id: string;
  name: string;
  role: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
}

export interface ProgramItem {
  id: string;
  name: string;
  marathiName: string;
  badge: string;
  ageGroup: string;
  scheduleNote: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  accentColor: 'blue' | 'sky' | 'yellow' | 'green' | 'amber';
  image: string;
  photoStatus: string;
}

export interface LearningArea {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  items: string[];
  color: 'blue' | 'sky' | 'yellow' | 'green' | 'indigo' | 'orange';
  iconName:
    | 'book'
    | 'palette'
    | 'activity'
    | 'brain'
    | 'heart'
    | 'sparkles'
    | 'calculator'
    | 'scissors'
    | 'users'
    | 'sun';
}

export interface SchoolEvent {
  id: string;
  title: string;
  month:
    | 'June'
    | 'July'
    | 'August'
    | 'September'
    | 'October'
    | 'November'
    | 'December'
    | 'January'
    | 'February'
    | 'March';
  category: 'Cultural & Festival' | 'National Day' | 'School Tradition' | 'Creative & Annual';
  seasonOrTiming: string;
  description: string;
  learningOutcome: string;
  accent: 'yellow' | 'blue' | 'green' | 'sky';
  photos?: string[];
  videos?: { src: string; title: string }[];
}

export interface TeamMemberPlaceholder {
  id: string;
  title: string;
  role: string;
  category: 'Teacher' | 'Helper';
  bioPlaceholder: string;
  contactPhone?: string;
  initials: string;
  color: string;
  photoPlaceholderNote: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'First Day & Yoga Day'
    | 'Ashadhi Ekadashi'
    | 'Nag Panchami'
    | 'Independence Day'
    | 'Rakhi'
    | 'Diwali'
    | 'Shiv Jayanti';
  caption: string;
  image: string;
  isPlaceholderPhoto: boolean;
  aspect?: 'wide' | 'square';
}

export interface SchoolVideoItem {
  id: string;
  title: string;
  month: string;
  desc: string;
  src: string;
  poster: string;
}

/**
 * Central school configuration and content store.
 * Update school photographs, timings, admission steps, documents, fees,
 * Google Maps embed URL, and enquiry email here without redesigning any pages.
 */
export const SCHOOL_INFO = {
  name: 'Little Stars',
  fullName: 'Little Stars Preschool',
  tagline: 'Learn with Fun',
  coreMessage: 'Learn with Fun. Grow with Love. Shine Like a Star.',
  philosophyQuote: 'Every child is special. Every little star deserves to shine.',
  heroHeadline: 'Where Little Minds Grow and Little Stars Shine!',
  heroSupportingText:
    'At Little Stars, we believe learning should be joyful, meaningful, and full of discovery. With personal attention, nurturing care, and playful learning experiences, we help every child grow with confidence.',
  address: '596/597, Kasba Peth, Near Gundacha Ganpati, Pune – 11',
  shortLocation: 'Kasba Peth, Pune – 11',
  preschoolAgeRange: '2 – 6 Years',
  activityCentreAgeRange: '2 – 4 Years',
  boardNote: 'CBSE-aligned Early Foundation (Play-way & Holistic Learning)',
  youtubeUrl: 'https://youtube.com/@littlestarspre-primary-school',
  youtubeHandle: '@littlestarspre-primary-school',
  // Placeholder configuration — update once the school shares its official email & Maps pin
  enquiryEmail: 'admissions@littlestarspune.example.com',
  enquiryEmailConfigured: false,
  googleMapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=596%2F597+Kasba+Peth+Near+Gundacha+Ganpati+Pune+411011',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Kasba%20Peth%20Gundacha%20Ganpati%20Pune%20411011&t=&z=16&ie=UTF8&iwloc=&output=embed',
  timings: {
    status: 'Placeholder — exact batch timings to be updated by the school',
    preschoolBatches: 'Morning & Pre-noon batches (Exact timings will be shared during enquiry / updated soon)',
    activityCentre: 'Monthly flexible activity slots (Timings to be updated soon)',
    officeHours: 'Monday to Saturday — Please call before visiting so a teacher can welcome you personally',
  },
  staffSummary: {
    teachersCount: 4,
    helpersCount: 2,
    description: '4 Dedicated Teachers & 2 Caring Helpers ensuring close personal attention for every child.',
  },
  mission:
    'To nurture every child with love, care, patience, and personal attention while building strong foundations in learning, creativity, confidence, discipline, values, and life skills. We strive to make every learning experience joyful, meaningful, and memorable.',
  vision:
    'To create a nurturing environment where every child feels valued, encouraged, and inspired to explore, learn, and grow at their own pace—developing into confident, compassionate, curious, and responsible individuals.',
  contacts: [
    {
      id: 'mugdha',
      name: 'Mugdha Teacher',
      role: 'Admissions & Preschool Coordination',
      phoneDisplay: '83908 33330',
      phoneHref: 'tel:+918390833330',
      whatsappNumber: '918390833330',
    },
    {
      id: 'prajakta',
      name: 'Prajakta Teacher',
      role: 'Programs & Activity Centre Coordination',
      phoneDisplay: '90497 47442',
      phoneHref: 'tel:+919049747442',
      whatsappNumber: '919049747442',
    },
  ] as ContactPerson[],
};

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'play-group',
    name: 'Play Group',
    marathiName: 'शिशुगट',
    badge: 'First Steps of Joy',
    ageGroup: '2 – 3 Years',
    scheduleNote: 'Gentle settling-in & playful mornings (Exact timings to be updated)',
    shortDesc:
      'An introduction to learning through play, interaction, exploration, sensory experiences, and social development.',
    fullDesc:
      'Designed as a warm, comforting bridge from home to school. Toddlers explore colors, sounds, textures, rhymes, and joyful group play while teachers gently nurture comfort, trust, and early communication.',
    highlights: [
      'Sensory & tactile play corners',
      'Action songs, stories & rhymes',
      'Gentle settling-in with personal teacher care',
      'Early sharing, greeting & social habits',
    ],
    accentColor: 'sky',
    image: '/images/activity-centre.jpg',
    photoStatus: 'Illustrated scene — replace with real Play Group classroom photo when provided',
  },
  {
    id: 'mini-kg',
    name: 'Mini KG',
    marathiName: 'बालवाडी',
    badge: 'Curious Explorers',
    ageGroup: '3 – 4 Years',
    scheduleNote: 'Structured play & early discovery (Exact timings to be updated)',
    shortDesc:
      'Early learning, language development, basic concepts, creativity, independence, and interactive activities.',
    fullDesc:
      'Children build curiosity and confidence through interactive storytelling, pre-writing strokes, sorting, colour & shape recognition, art and craft, and cheerful classroom routines.',
    highlights: [
      'Phonics readiness & picture vocabulary',
      'Pre-math sorting, matching & counting fun',
      'Scribbling, colouring & fine motor play',
      'Independent eating & neat daily habits',
    ],
    accentColor: 'yellow',
    image: '/images/creative-activities.jpg',
    photoStatus: 'Illustrated scene — replace with real Mini KG classroom photo when provided',
  },
  {
    id: 'junior-kg',
    name: 'Junior KG',
    marathiName: 'छोटा गट',
    badge: 'Growing Foundations',
    ageGroup: '4 – 5 Years',
    scheduleNote: 'Interactive academics & creative growth (Exact timings to be updated)',
    shortDesc:
      'Developing foundational literacy, numeracy, communication, creativity, and cognitive skills.',
    fullDesc:
      'A joyful balance of guided learning and hands-on discovery. Children grow comfortable with English, Hindi, and Marathi basics, number concepts, logical puzzles, drawing, and expressing themselves clearly.',
    highlights: [
      'Foundational English, Hindi & Marathi literacy',
      'Number sense, patterns & logical games',
      'Art, craft & imaginative expression',
      'Show-and-tell confidence & teamwork',
    ],
    accentColor: 'blue',
    image: '/images/hero-learning.jpg',
    photoStatus: 'Illustrated scene — replace with real Junior KG classroom photo when provided',
  },
  {
    id: 'senior-kg',
    name: 'Senior KG',
    marathiName: 'मोठा गट',
    badge: 'Ready to Shine',
    ageGroup: '5 – 6 Years',
    scheduleNote: 'School-readiness & holistic confidence (Exact timings to be updated)',
    shortDesc:
      'Strengthening academic foundations, confidence, independent thinking, school readiness, and overall development.',
    fullDesc:
      'Prepares children smoothly and happily for primary school without pressure. Focuses on reading fluency, foundational mathematics, independent problem-solving, stage confidence, values, and responsibility.',
    highlights: [
      'Strong reading, writing & numeracy foundations',
      'Independent thinking & curiosity-driven tasks',
      'Stage participation, prayers & cultural values',
      'Smooth, confident primary school readiness',
    ],
    accentColor: 'green',
    image: '/images/festival-celebration.jpg',
    photoStatus: 'Illustrated scene — replace with real Senior KG classroom photo when provided',
  },
  {
    id: 'activity-centre',
    name: 'Activity Centre',
    marathiName: 'मासिक उपक्रम केंद्र (Monthly Basis)',
    badge: 'Monthly Basis Program',
    ageGroup: '1 Year 9 Months – 4 Years',
    scheduleNote: 'Flexible monthly enrollment (Batch timings to be updated)',
    shortDesc:
      'Monthly activity-based program for children aged 1 year 9 months to 4 years, with interactive and developmental experiences.',
    fullDesc:
      'Ideal for little ones who are ready for guided social interaction, sensory play, creative crafts, music, movement, and joyful stimulation on a convenient monthly basis—before or alongside formal preschool.',
    highlights: [
      'Flexible monthly-basis enrolment',
      'Sensory, motor & coordination games',
      'Music, movement & storytelling circles',
      'Safe, loving first-step social environment',
    ],
    accentColor: 'amber',
    image: '/images/activity-centre.jpg',
    photoStatus: 'Illustrated scene — replace with real Activity Centre photo when provided',
  },
];

export const CORE_LEARNING_PILLARS: LearningArea[] = [
  {
    id: 'academic',
    title: 'Academic Learning',
    subtitle: 'Strong, joyful early foundations',
    description:
      'Warm, interactive introductions to languages and numbers through stories, rhymes, flashcards, and hands-on play so every child understands happily.',
    items: ['English', 'Hindi', 'Marathi', 'Mathematics'],
    color: 'blue',
    iconName: 'book',
  },
  {
    id: 'creative',
    title: 'Creative Development',
    subtitle: 'Imagination without limits',
    description:
      'Colourful, expressive activities that let little hands experiment with shapes, colours, paper craft, and storytelling from their own imagination.',
    items: ['Drawing', 'Art & Craft', 'Creative Activities', 'Imagination & Expression'],
    color: 'yellow',
    iconName: 'palette',
  },
  {
    id: 'physical',
    title: 'Physical Development',
    subtitle: 'Active bodies, steady hands',
    description:
      'Purposeful movement games, balance activities, finger exercises, and playful coordination tasks that build both gross and fine motor strength.',
    items: [
      'Physical Education',
      'Movement-Based Activities',
      'Fine Motor Skill Development',
      'Coordination & Motor Skills',
    ],
    color: 'green',
    iconName: 'activity',
  },
  {
    id: 'cognitive',
    title: 'Cognitive Development',
    subtitle: 'Curious minds at work',
    description:
      'Puzzles, matching games, nature observation, and open-ended questions that nurture logical thinking and natural curiosity.',
    items: ['Logical Thinking', 'Problem-Solving', 'Exploration', 'Curiosity & Observation'],
    color: 'sky',
    iconName: 'brain',
  },
  {
    id: 'social-emotional',
    title: 'Social & Emotional Development',
    subtitle: 'Kind hearts & confident voices',
    description:
      'A small, caring circle where teachers know every child personally—helping little ones share, make friends, express feelings, and build daily manners.',
    items: [
      'Sharing & Caring',
      'Friendship & Communication',
      'Confidence Building',
      'Emotional Expression & Good Habits',
    ],
    color: 'indigo',
    iconName: 'heart',
  },
  {
    id: 'cultural-spiritual',
    title: 'Cultural & Spiritual Development',
    subtitle: 'Rooted in values & traditions',
    description:
      'Daily prayers, Indian festival celebrations, respectful habits, and cultural stories that instill gratitude, discipline, and joy in traditions.',
    items: [
      'Daily Prayers',
      'Rituals & Traditions',
      'Cultural Awareness',
      'Values, Discipline & Indian Festivals',
    ],
    color: 'orange',
    iconName: 'sparkles',
  },
];

export const LEARNING_PAGE_MODULES: LearningArea[] = [
  {
    id: 'language-learning',
    title: 'Language Learning',
    subtitle: 'English • Hindi • Marathi',
    description:
      'Children listen to stories, sing rhymes, and converse naturally across English, Hindi, and Marathi—building clear speech and joyful reading readiness.',
    items: ['Phonics & letter sounds', 'Picture story conversations', 'Multilingual rhymes & greetings'],
    color: 'blue',
    iconName: 'book',
  },
  {
    id: 'mathematics',
    title: 'Mathematics',
    subtitle: 'Numbers Through Play',
    description:
      'Counting blocks, sorting beads, comparing sizes, and recognizing shapes turn early mathematics into an exciting hands-on game.',
    items: ['Counting & number sense', 'Shapes, sizes & patterns', 'Everyday math concepts'],
    color: 'sky',
    iconName: 'calculator',
  },
  {
    id: 'art-drawing',
    title: 'Art & Drawing',
    subtitle: 'Colourful Self-Expression',
    description:
      'From crayon strokes and finger painting to guided theme drawing, children build hand control and pride in their own artwork.',
    items: ['Freehand drawing & colouring', 'Paper folding & collage', 'Seasonal craft creations'],
    color: 'yellow',
    iconName: 'palette',
  },
  {
    id: 'fine-motor',
    title: 'Fine Motor Activities',
    subtitle: 'Little Fingers, Big Readiness',
    description:
      'Clay moulding, lacing, pegboards, tearing-and-pasting, and tweezers play strengthen finger muscles naturally before formal writing.',
    items: ['Clay & play-dough sculpting', 'Beading & pegboard work', 'Pre-writing grip practice'],
    color: 'green',
    iconName: 'scissors',
  },
  {
    id: 'physical-education',
    title: 'Physical Education',
    subtitle: 'Energy, Balance & Joy',
    description:
      'Stretching, rhythmic action games, obstacle fun, and group movement keep children energetic, healthy, and well-coordinated.',
    items: ['Action songs & rhythmic movement', 'Balance & coordination games', 'Playful group exercises'],
    color: 'indigo',
    iconName: 'activity',
  },
  {
    id: 'creativity',
    title: 'Creativity',
    subtitle: 'Imagine, Pretend & Create',
    description:
      'Role-play corners, puppet stories, and open-ended craft projects encourage original thinking and joyful imagination.',
    items: ['Story enactment & role play', 'Craft with everyday textures', 'Expressive music & dance'],
    color: 'orange',
    iconName: 'sparkles',
  },
  {
    id: 'logical-thinking',
    title: 'Logical Thinking',
    subtitle: 'Curiosity & Problem-Solving',
    description:
      'Matching games, sequencing cards, observation walks, and simple "why & how" questions spark sharp young thinkers.',
    items: ['Picture sequencing & puzzles', 'Sorting & classification', 'Observation & discovery'],
    color: 'sky',
    iconName: 'brain',
  },
  {
    id: 'social-skills',
    title: 'Social Skills',
    subtitle: 'Kindness, Manners & Confidence',
    description:
      'Small class sizes allow teachers to gently coach turn-taking, polite words, friendship, and confident classroom participation.',
    items: ['Sharing & helping friends', 'Polite greetings & good habits', 'Expressing feelings calmly'],
    color: 'blue',
    iconName: 'users',
  },
  {
    id: 'prayers-values',
    title: 'Prayers & Values',
    subtitle: 'Calm Starts & Good Character',
    description:
      'Each day begins with gentle prayers, gratitude, respect for elders, honesty, and caring behaviour toward everyone around.',
    items: ['Morning prayers & shlokas', 'Respect, gratitude & discipline', 'Caring for belongings & nature'],
    color: 'yellow',
    iconName: 'sun',
  },
  {
    id: 'cultural-learning',
    title: 'Cultural Learning',
    subtitle: 'Proud Roots & Living Traditions',
    description:
      'Children experience the joy and meaning behind Indian festivals, traditional attire, folk songs like Bhondla, and community celebrations.',
    items: ['Traditional festival stories', 'Eco-friendly festival crafts', 'Community songs & rituals'],
    color: 'green',
    iconName: 'heart',
  },
];

/**
 * Academic Year Celebrations — strictly ordered June to March as per school calendar.
 */
export const SCHOOL_EVENTS: SchoolEvent[] = [
  // JUNE
  {
    id: 'first-day-of-school',
    title: 'First Day of School',
    month: 'June',
    category: 'School Tradition',
    seasonOrTiming: 'June',
    description:
      'Warm, smiling welcomes with aarti, tilak, balloon photo frame, finger-print tree art, and joyful classroom activities to help every child feel at home.',
    learningOutcome: 'Emotional comfort, trust & joyful belonging',
    accent: 'sky',
    photos: ['/media/events/first-day-1.jpeg'],
    videos: [{ src: '/media/events/first-day-video.mp4', title: 'First Day of School Welcome Video' }],
  },
  {
    id: 'yoga-day',
    title: 'Yoga Day',
    month: 'June',
    category: 'Creative & Annual',
    seasonOrTiming: 'June',
    description:
      'Little stars practising simple yoga postures, tree pose, stretching, and calm relaxation together on mats for healthy bodies and happy minds.',
    learningOutcome: 'Balance, flexibility & mindful breathing',
    accent: 'green',
    photos: [
      '/media/events/yoga-day-1.jpeg',
      '/media/events/yoga-day-2.jpeg',
      '/media/events/yoga-day-3.jpeg',
    ],
  },

  // JULY
  {
    id: 'ashadhi-ekadashi',
    title: 'Ashadhi Ekadashi Celebration',
    month: 'July',
    category: 'Cultural & Festival',
    seasonOrTiming: 'July',
    description:
      'A vibrant Palkhi Sohala inside Little Stars with young Varkaris in traditional attire, saffron flags, taal, abhangs, and joyful group ringan.',
    learningOutcome: 'Devotion, rhythm & Maharashtra cultural heritage',
    accent: 'yellow',
    photos: [
      '/media/events/ashadhi-ekadashi-1.jpeg',
      '/media/events/ashadhi-ekadashi-2.jpeg',
    ],
    videos: [
      {
        src: '/media/events/ashadhi-ekadashi-video.mp4',
        title: 'Ashadhi Ekadashi Palkhi Sohala Video',
      },
    ],
  },

  // AUGUST
  {
    id: 'nag-panchami',
    title: 'Nag Panchami',
    month: 'August',
    category: 'Cultural & Festival',
    seasonOrTiming: 'August',
    description:
      'Traditional puja with flowers and diya alongside hands-on clay modelling where teachers guide children in shaping cute clay snakes.',
    learningOutcome: 'Fine motor clay skills, reverence for nature & tradition',
    accent: 'blue',
    photos: ['/media/events/nag-panchami-1.jpeg', '/media/events/nag-panchami-2.jpeg'],
    videos: [
      { src: '/media/events/nag-panchami-video.mp4', title: 'Nag Panchami Clay Activity Video' },
    ],
  },
  {
    id: 'independence-day',
    title: 'Independence Day',
    month: 'August',
    category: 'National Day',
    seasonOrTiming: 'August',
    description:
      'Children dressed in tricolour hues wearing Jai Hind badges, creating 15th August posters, and dancing together to "Nanha Munna Rahi Hoon".',
    learningOutcome: 'Patriotism, unity & confident participation',
    accent: 'green',
    photos: [
      '/media/events/independence-day-1.jpeg',
      '/media/events/independence-day-2.jpeg',
    ],
    videos: [
      {
        src: '/media/events/independence-day-video.mp4',
        title: 'Independence Day Celebration Dance',
      },
    ],
  },
  {
    id: 'gurupournima',
    title: 'Gurupournima',
    month: 'August',
    category: 'Cultural & Festival',
    seasonOrTiming: 'August',
    description:
      'Honouring teachers and elders with gratitude, prayers, flowers, and warm stories about respect and lifelong learning.',
    learningOutcome: 'Gratitude, respect & good values',
    accent: 'yellow',
  },

  // SEPTEMBER
  {
    id: 'rakhi',
    title: 'Rakhi',
    month: 'September',
    category: 'Cultural & Festival',
    seasonOrTiming: 'September',
    description:
      'Joyful Raksha Bandhan celebration where classmates tie rakhis to one another with traditional aarti thali, kumkum, and sweet treats.',
    learningOutcome: 'Affection, sharing & bond of care',
    accent: 'blue',
    photos: ['/media/events/rakhi-1.jpeg', '/media/events/rakhi-2.jpeg'],
  },
  {
    id: 'janmashtami',
    title: 'Janmashtami',
    month: 'September',
    category: 'Cultural & Festival',
    seasonOrTiming: 'September',
    description:
      'Playful Dahi Handi celebrations, flute crafts, and joyful stories of little Krishna that fill the classrooms with smiles.',
    learningOutcome: 'Joyful storytelling & cultural rhythm',
    accent: 'sky',
  },
  {
    id: 'teachers-day',
    title: 'Teachers Day',
    month: 'September',
    category: 'School Tradition',
    seasonOrTiming: 'September',
    description:
      'A heartwarming day celebrating the love, patience, and personal care shared between our teachers and every little star.',
    learningOutcome: 'Appreciation, warmth & teacher-child bond',
    accent: 'yellow',
  },
  {
    id: 'ganpati',
    title: 'Ganpati',
    month: 'September',
    category: 'Cultural & Festival',
    seasonOrTiming: 'September',
    description:
      'Right near Gundacha Ganpati in Kasba Peth, children celebrate Bappa with eco-friendly clay fun, aarti, modak stories, and devotion.',
    learningOutcome: 'Devotion, creativity & community spirit',
    accent: 'green',
  },

  // OCTOBER
  {
    id: 'navratri-kanyapujan-bhondla',
    title: 'Navratri, Kanyapujan, Bhondla',
    month: 'October',
    category: 'Cultural & Festival',
    seasonOrTiming: 'October',
    description:
      'Nine days of festive colour, Kanyapujan blessings, and traditional Bhondla circles with rhythmic Marathi folk songs and khirapat.',
    learningOutcome: 'Folk rhythm, respect & festive togetherness',
    accent: 'sky',
  },
  {
    id: 'dasra',
    title: 'Dasra',
    month: 'October',
    category: 'Cultural & Festival',
    seasonOrTiming: 'October',
    description:
      'Celebrating Dussehra with Saraswati Puja, apta leaves exchange, and stories of goodness prevailing over negativity.',
    learningOutcome: 'Reverence for learning & positive values',
    accent: 'yellow',
  },

  // NOVEMBER
  {
    id: 'diwali',
    title: 'Diwali',
    month: 'November',
    category: 'Cultural & Festival',
    seasonOrTiming: 'November',
    description:
      'Vibrant paper-fan diyas, Saraswati-Laxmi puja, miniature killa fort display, rangoli, and supervised sparkler smiles with teachers.',
    learningOutcome: 'Creativity, cultural pride & safe festival joy',
    accent: 'yellow',
    photos: ['/media/events/diwali-1.jpeg', '/media/events/diwali-2.jpeg'],
  },

  // DECEMBER
  {
    id: 'fancy-dress',
    title: 'Fancy Dress',
    month: 'December',
    category: 'Creative & Annual',
    seasonOrTiming: 'December',
    description:
      'Children step onto the classroom stage dressed as favourite characters, helpers, animals, and leaders—speaking a few proud lines.',
    learningOutcome: 'Stage confidence, imagination & speaking skills',
    accent: 'blue',
  },
  {
    id: 'sports-day',
    title: 'Sports Day',
    month: 'December',
    category: 'Creative & Annual',
    seasonOrTiming: 'December',
    description:
      'Cheerful races, obstacle fun, balancing games, and team cheering that celebrate participation and active movement.',
    learningOutcome: 'Gross motor agility, sportsmanship & joy',
    accent: 'green',
  },
  {
    id: 'christmas',
    title: 'Christmas',
    month: 'December',
    category: 'Cultural & Festival',
    seasonOrTiming: 'December',
    description:
      'Star and Christmas tree crafts, cheerful jingles, festive dress-up, and lessons on kindness and spreading cheer.',
    learningOutcome: 'Inclusion, generosity & festive fun',
    accent: 'sky',
  },

  // JANUARY
  {
    id: 'annual-concert',
    title: 'Annual Concert',
    month: 'January',
    category: 'Creative & Annual',
    seasonOrTiming: 'January',
    description:
      'Our joyful annual stage celebration where every child gets an encouraging moment to sing, dance, and shine in front of proud families.',
    learningOutcome: 'Stage confidence, teamwork & lasting memories',
    accent: 'yellow',
  },
  {
    id: 'makar-sankrant',
    title: 'Makar Sankrant',
    month: 'January',
    category: 'Cultural & Festival',
    seasonOrTiming: 'January',
    description:
      'Colourful kite crafts, traditional dress-up, and sweet greetings ("Tilgul ghya, god god bola") shared warmly with friends.',
    learningOutcome: 'Sweet speech, sharing & seasonal culture',
    accent: 'blue',
  },
  {
    id: 'republic-day',
    title: 'Republic Day',
    month: 'January',
    category: 'National Day',
    seasonOrTiming: 'January',
    description:
      'Tri-colour crafts, patriotic songs, flag respect, and age-appropriate stories nurturing early love and pride for India.',
    learningOutcome: 'National pride, unity & civic respect',
    accent: 'green',
  },

  // FEBRUARY
  {
    id: 'field-trip',
    title: 'Field Trip',
    month: 'February',
    category: 'Creative & Annual',
    seasonOrTiming: 'February',
    description:
      'Exciting guided outdoor observation visits where children explore nature, community helpers, and the world beyond the classroom.',
    learningOutcome: 'Curiosity, observation & real-world discovery',
    accent: 'sky',
  },
  {
    id: 'shiv-jayanti',
    title: 'Shiv Jayanti',
    month: 'February',
    category: 'Cultural & Festival',
    seasonOrTiming: 'February',
    description:
      'Celebrating Chhatrapati Shivaji Maharaj with children dressed in white & saffron, traditional attire, saffron flags, and inspiring stories of courage.',
    learningOutcome: 'Bravery, leadership values & Maharashtra heritage',
    accent: 'yellow',
    photos: ['/media/events/shiv-jayanti-1.jpeg', '/media/events/shiv-jayanti-2.jpeg'],
    videos: [
      { src: '/media/events/shiv-jayanti-video.mp4', title: 'Shiv Jayanti Celebration Video' },
    ],
  },
  {
    id: 'fun-week',
    title: 'Fun Week',
    month: 'February',
    category: 'Creative & Annual',
    seasonOrTiming: 'February',
    description:
      'A joyful themed week packed with colour days, playful games, music, crafts, and cheerful surprises for every classroom.',
    learningOutcome: 'Creativity, friendship & joyful learning',
    accent: 'blue',
  },
  {
    id: 'puppet-show',
    title: 'Puppet Show',
    month: 'February',
    category: 'Creative & Annual',
    seasonOrTiming: 'February',
    description:
      'Interactive storytelling with colourful puppets that spark listening skills, laughter, imagination, and moral values.',
    learningOutcome: 'Listening, imagination & language delight',
    accent: 'green',
  },

  // MARCH
  {
    id: 'holi',
    title: 'Holi',
    month: 'March',
    category: 'Cultural & Festival',
    seasonOrTiming: 'March',
    description:
      'Welcoming spring with joyful stories, safe flower-petal celebrations, and festive songs together.',
    learningOutcome: 'Seasonal awareness & joyful togetherness',
    accent: 'sky',
  },
  {
    id: 'rangpanchami',
    title: 'Rangpanchami',
    month: 'March',
    category: 'Cultural & Festival',
    seasonOrTiming: 'March',
    description:
      'Safe, child-friendly colour play and vibrant spring activities filled with laughter and friendship.',
    learningOutcome: 'Colour recognition & safe group play',
    accent: 'yellow',
  },
  {
    id: 'gudhi-padwa',
    title: 'Gudhi Padwa',
    month: 'March',
    category: 'Cultural & Festival',
    seasonOrTiming: 'March',
    description:
      'Welcoming the Marathi New Year with miniature decorative Gudhis, mango-leaf crafts, and traditional festive attire.',
    learningOutcome: 'New beginnings & Marathi traditions',
    accent: 'green',
  },
];

export const TEAM_MEMBERS: TeamMemberPlaceholder[] = [
  {
    id: 'mugdha-teacher',
    title: 'Mugdha Teacher',
    role: 'Lead Teacher & Parent Coordinator',
    category: 'Teacher',
    bioPlaceholder:
      'Placeholder bio — Detailed introduction, qualifications, and experience to be added with school details.',
    contactPhone: '83908 33330',
    initials: 'MT',
    color: 'from-blue-600 to-sky-500',
    photoPlaceholderNote: 'Teacher photograph to be added',
  },
  {
    id: 'prajakta-teacher',
    title: 'Prajakta Teacher',
    role: 'Lead Teacher & Activity Coordinator',
    category: 'Teacher',
    bioPlaceholder:
      'Placeholder bio — Detailed introduction, qualifications, and experience to be added with school details.',
    contactPhone: '90497 47442',
    initials: 'PT',
    color: 'from-amber-400 to-yellow-500',
    photoPlaceholderNote: 'Teacher photograph to be added',
  },
  {
    id: 'teacher-3',
    title: 'Preschool Teacher (3)',
    role: 'Early Childhood Educator',
    category: 'Teacher',
    bioPlaceholder:
      'Placeholder profile for our 3rd caring educator — Name, photo, and personal note to be updated soon.',
    initials: 'T3',
    color: 'from-emerald-500 to-green-600',
    photoPlaceholderNote: 'Teacher photograph to be added',
  },
  {
    id: 'teacher-4',
    title: 'Preschool Teacher (4)',
    role: 'Early Childhood Educator',
    category: 'Teacher',
    bioPlaceholder:
      'Placeholder profile for our 4th caring educator — Name, photo, and personal note to be updated soon.',
    initials: 'T4',
    color: 'from-sky-500 to-blue-600',
    photoPlaceholderNote: 'Teacher photograph to be added',
  },
  {
    id: 'helper-1',
    title: 'Caring Helper (Didi 1)',
    role: 'Child Care & Classroom Support',
    category: 'Helper',
    bioPlaceholder:
      'Assists children lovingly with hygiene, snack time, comfort, and safe movement throughout the day.',
    initials: 'H1',
    color: 'from-sky-400 to-cyan-500',
    photoPlaceholderNote: 'Helper photograph to be added',
  },
  {
    id: 'helper-2',
    title: 'Caring Helper (Didi 2)',
    role: 'Child Care & Classroom Support',
    category: 'Helper',
    bioPlaceholder:
      'Keeps classrooms spotless, welcoming, and safe while supporting little ones with patience and warmth.',
    initials: 'H2',
    color: 'from-amber-400 to-orange-400',
    photoPlaceholderNote: 'Helper photograph to be added',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-first-day-1',
    title: 'My First Day at Little Stars',
    category: 'First Day & Yoga Day',
    caption: 'Warm welcome with colourful balloons and our "My First Day" Little Stars frame (June).',
    image: '/media/events/first-day-1.jpeg',
    isPlaceholderPhoto: false,
  },
  {
    id: 'gal-yoga-1',
    title: 'Yoga Day — Tree Pose Balance',
    category: 'First Day & Yoga Day',
    caption: 'Little stars practising Vrikshasana balance and focus on yoga mats (June).',
    image: '/media/events/yoga-day-1.jpeg',
    isPlaceholderPhoto: false,
  },
  {
    id: 'gal-yoga-2',
    title: 'Yoga Day — Morning Stretch',
    category: 'First Day & Yoga Day',
    caption: 'Guided forward-bend stretches and healthy movement together in class (June).',
    image: '/media/events/yoga-day-2.jpeg',
    isPlaceholderPhoto: false,
  },
  {
    id: 'gal-yoga-3',
    title: 'Yoga Day — Star Circle Relaxation',
    category: 'First Day & Yoga Day',
    caption: 'Calm relaxation in a cheerful star circle after yoga exercises (June).',
    image: '/media/events/yoga-day-3.jpeg',
    isPlaceholderPhoto: false,
  },
  {
    id: 'gal-ashadhi-1',
    title: 'Ashadhi Ekadashi — Little Varkaris',
    category: 'Ashadhi Ekadashi',
    caption: 'Children dressed in traditional Varkari attire singing bhajans with teachers (July).',
    image: '/media/events/ashadhi-ekadashi-1.jpeg',
    isPlaceholderPhoto: false,
  },
  {
    id: 'gal-ashadhi-2',
    title: 'Ashadhi Ekadashi — Palkhi Procession',
    category: 'Ashadhi Ekadashi',
    caption: 'Festive Palkhi celebration with saffron flags and joyful traditional dress (July).',
    image: '/media/events/ashadhi-ekadashi-2.jpeg',
    isPlaceholderPhoto: false,
  },
  {
    id: 'gal-nag-1',
    title: 'Nag Panchami — Traditional Puja',
    category: 'Nag Panchami',
    caption: 'Flower garlands, diya, and traditional Nag Panchami worship in school (August).',
    image: '/media/events/nag-panchami-1.jpeg',
    isPlaceholderPhoto: false,
  },
  {
    id: 'gal-nag-2',
    title: 'Nag Panchami — Jasmine Garland Setup',
    category: 'Nag Panchami',
    caption: 'Close-up of the sacred Nag Panchami puja decorated with fresh mogra flowers (August).',
    image: '/media/events/nag-panchami-2.jpeg',
    isPlaceholderPhoto: false,
  },
  {
    id: 'gal-ind-1',
    title: 'Independence Day — Jai Hind Badges',
    category: 'Independence Day',
    caption: 'Tricolour badges prepared for our proud little stars on 15th August (August).',
    image: '/media/events/independence-day-1.jpeg',
    isPlaceholderPhoto: false,
  },
  {
    id: 'gal-ind-2',
    title: 'Independence Day — Tricolour Poster',
    category: 'Independence Day',
    caption: 'Handmade 15th August Independence Day map and peace dove artwork (August).',
    image: '/media/events/independence-day-2.jpeg',
    isPlaceholderPhoto: false,
  },
  {
    id: 'gal-rakhi-1',
    title: 'Rakhi Celebration in Class',
    category: 'Rakhi',
    caption: 'Students tying rakhis joyfully and celebrating friendship and care (September).',
    image: '/media/events/rakhi-1.jpeg',
    isPlaceholderPhoto: false,
  },
  {
    id: 'gal-rakhi-2',
    title: 'Rakhi Puja Thali & Treats',
    category: 'Rakhi',
    caption: 'Festive aarti thali, colourful rakhis, and sweet treats arranged for children (September).',
    image: '/media/events/rakhi-2.jpeg',
    isPlaceholderPhoto: false,
  },
  {
    id: 'gal-diwali-1',
    title: 'Diwali Puja & Killa Display',
    category: 'Diwali',
    caption: 'Paper-fan diyas, Saraswati-Laxmi puja, rangoli, and miniature killa fort (November).',
    image: '/media/events/diwali-1.jpeg',
    isPlaceholderPhoto: false,
  },
  {
    id: 'gal-diwali-2',
    title: 'Diwali Sparkler Smiles',
    category: 'Diwali',
    caption: 'Safe, joyful Diwali celebration with teachers and smiling little stars (November).',
    image: '/media/events/diwali-2.jpeg',
    isPlaceholderPhoto: false,
  },
  {
    id: 'gal-shiv-1',
    title: 'Shiv Jayanti — Traditional Attire',
    category: 'Shiv Jayanti',
    caption: 'Little stars dressed in royal Shivaji Maharaj and traditional attire (February).',
    image: '/media/events/shiv-jayanti-1.jpeg',
    isPlaceholderPhoto: false,
  },
  {
    id: 'gal-shiv-2',
    title: 'Shiv Jayanti — Group Celebration',
    category: 'Shiv Jayanti',
    caption: 'Children in white & saffron holding flags in honour of Shiv Jayanti (February).',
    image: '/media/events/shiv-jayanti-2.jpeg',
    isPlaceholderPhoto: false,
  },
];

export const SCHOOL_VIDEOS: SchoolVideoItem[] = [
  {
    id: 'vid-first-day',
    title: 'First Day of School Welcome',
    month: 'June',
    desc: 'Tilak welcome, finger-print tree art, and joyful classroom moments on Day 1.',
    src: '/media/events/first-day-video.mp4',
    poster: '/media/events/first-day-1.jpeg',
  },
  {
    id: 'vid-ashadhi',
    title: 'Ashadhi Ekadashi Palkhi Sohala',
    month: 'July',
    desc: 'Little Varkaris celebrating Palkhi Sohala with abhangs, taal, and ringan.',
    src: '/media/events/ashadhi-ekadashi-video.mp4',
    poster: '/media/events/ashadhi-ekadashi-2.jpeg',
  },
  {
    id: 'vid-nag-panchami',
    title: 'Nag Panchami Clay Activity',
    month: 'August',
    desc: 'Teachers guiding children to mould clay snakes with excitement and care.',
    src: '/media/events/nag-panchami-video.mp4',
    poster: '/media/events/nag-panchami-1.jpeg',
  },
  {
    id: 'vid-independence',
    title: 'Independence Day Patriotic Dance',
    month: 'August',
    desc: 'Little stars performing "Nanha Munna Rahi Hoon" in tricolour outfits.',
    src: '/media/events/independence-day-video.mp4',
    poster: '/media/events/independence-day-1.jpeg',
  },
  {
    id: 'vid-shiv-jayanti',
    title: 'Shiv Jayanti Celebration',
    month: 'February',
    desc: 'Proud chants and festive celebration of Chhatrapati Shivaji Maharaj.',
    src: '/media/events/shiv-jayanti-video.mp4',
    poster: '/media/events/shiv-jayanti-2.jpeg',
  },
];

export const ADMISSION_PLACEHOLDERS = {
  processSteps: [
    {
      step: 1,
      title: 'Connect & Enquire',
      description:
        'Submit the admission enquiry form online, message us on WhatsApp, or call Mugdha Teacher / Prajakta Teacher.',
    },
    {
      step: 2,
      title: 'Personal School Visit (To Be Scheduled)',
      description:
        'Visit Little Stars at Kasba Peth with your child to see our classrooms, meet our teachers, and understand our nurturing approach.',
    },
    {
      step: 3,
      title: 'Program Guidance & Registration',
      description:
        'Detailed admission formalities, batch selection, and fee schedule will be shared transparently by our teachers in person.',
    },
    {
      step: 4,
      title: 'Warm Welcome to Little Stars',
      description:
        'Complete document submission (list to be finalized by school) and begin a happy settling-in journey!',
    },
  ],
  documentsPlaceholder: [
    'Child’s Birth Certificate copy (Placeholder — final checklist to be confirmed by school)',
    'Passport-size photographs of child & parents (Placeholder)',
    'Address & parent ID proof copy (Placeholder)',
    'Basic medical / immunization note if applicable (Placeholder)',
  ],
  facilitiesPlaceholder: [
    'Child-safe, warm & welcoming classrooms in Kasba Peth',
    'Age-appropriate learning toys, storybooks & craft supplies',
    'Small batch sizes with 4 Teachers & 2 Helpers',
    'Additional facility details to be added by the school',
  ],
  feesNote:
    'Fee structure details are shared personally during your school visit or phone/WhatsApp enquiry (Placeholder — fees section ready to update if required).',
};

export function buildWhatsAppLink(phoneWithCountryCode: string, message: string): string {
  return `https://wa.me/${phoneWithCountryCode}?text=${encodeURIComponent(message)}`;
}
