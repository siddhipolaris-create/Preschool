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
  category: 'Cultural & Festival' | 'National Day' | 'School Tradition' | 'Creative & Annual';
  seasonOrTiming: string;
  description: string;
  learningOutcome: string;
  accent: 'yellow' | 'blue' | 'green' | 'sky';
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
    | 'Classroom Activities'
    | 'Art & Craft'
    | 'Festival Celebrations'
    | 'Birthday Celebrations'
    | 'Activity Centre'
    | 'Teachers & Students';
  caption: string;
  image: string;
  isPlaceholderPhoto: boolean;
  aspect?: 'wide' | 'square';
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
  activityCentreAgeRange: '1 Year 9 Months – 4 Years',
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

export const SCHOOL_EVENTS: SchoolEvent[] = [
  {
    id: 'welcoming-students',
    title: 'Welcoming New Students',
    category: 'School Tradition',
    seasonOrTiming: 'Start of Academic Year',
    description:
      'Warm, smiling welcomes with tilak, joyful decorations, and gentle bonding activities to help little stars feel right at home on day one.',
    learningOutcome: 'Emotional comfort, trust & belonging',
    accent: 'sky',
  },
  {
    id: 'birthdays',
    title: 'Birthday Celebrations',
    category: 'School Tradition',
    seasonOrTiming: 'Throughout the Year',
    description:
      'Every child feels cherished on their special day with warm wishes, classroom songs, cheerful memories, and friendly sharing with classmates.',
    learningOutcome: 'Self-worth, friendship & joy of sharing',
    accent: 'yellow',
  },
  {
    id: 'makar-sankranti',
    title: 'Makar Sankranti',
    category: 'Cultural & Festival',
    seasonOrTiming: 'January',
    description:
      'Colourful kite crafts, sweet traditional greetings ("Tilgul ghya, god god bola"), and festive dress-up filled with warmth and smiles.',
    learningOutcome: 'Sweet speech, sharing & seasonal culture',
    accent: 'blue',
  },
  {
    id: 'republic-day',
    title: 'Republic Day',
    category: 'National Day',
    seasonOrTiming: '26th January',
    description:
      'Tri-colour crafts, patriotic songs, flag respect, and age-appropriate stories that nurture early pride and love for India.',
    learningOutcome: 'National pride, unity & civic respect',
    accent: 'green',
  },
  {
    id: 'shiv-jayanti',
    title: 'Shiv Jayanti',
    category: 'Cultural & Festival',
    seasonOrTiming: 'February',
    description:
      'Celebrating Chhatrapati Shivaji Maharaj through inspiring stories of bravery, kindness, leadership, and traditional Maharashtrian pride.',
    learningOutcome: 'Courage, values & Maharashtra heritage',
    accent: 'yellow',
  },
  {
    id: 'holi',
    title: 'Holi Celebration',
    category: 'Cultural & Festival',
    seasonOrTiming: 'March',
    description:
      'Safe, joyful celebration with natural flower petals, colour-recognition games, and festive music celebrating spring.',
    learningOutcome: 'Sensory colour joy & safe celebration',
    accent: 'sky',
  },
  {
    id: 'gudi-padwa',
    title: 'Gudi Padwa',
    category: 'Cultural & Festival',
    seasonOrTiming: 'March / April',
    description:
      'Welcoming the Marathi New Year with miniature decorative Gudis, mango leaf crafts, and traditional festive attire.',
    learningOutcome: 'New beginnings & Marathi traditions',
    accent: 'yellow',
  },
  {
    id: 'independence-day',
    title: 'Independence Day',
    category: 'National Day',
    seasonOrTiming: '15th August',
    description:
      'Little stars dressed in tricolour hues participate in rhymes, flag activities, and cheerful celebrations of freedom.',
    learningOutcome: 'Patriotism, confidence & participation',
    accent: 'green',
  },
  {
    id: 'raksha-bandhan',
    title: 'Raksha Bandhan',
    category: 'Cultural & Festival',
    seasonOrTiming: 'August',
    description:
      'Children craft handmade rakhis and tie them in class, learning about affection, care, and looking out for one another.',
    learningOutcome: 'Fine motor craft & bond of care',
    accent: 'blue',
  },
  {
    id: 'janmashtami',
    title: 'Janmashtami',
    category: 'Cultural & Festival',
    seasonOrTiming: 'August / September',
    description:
      'Playful Dahi Handi celebrations, flute crafts, and joyful stories of little Krishna that delight the whole preschool.',
    learningOutcome: 'Joyful storytelling & cultural rhythm',
    accent: 'sky',
  },
  {
    id: 'ganesh-chaturthi',
    title: 'Ganesh Chaturthi',
    category: 'Cultural & Festival',
    seasonOrTiming: 'August / September',
    description:
      'Right near Gundacha Ganpati in Kasba Peth, children celebrate Bappa with clay activities, aarti, modak stories, and devotion.',
    learningOutcome: 'Devotion, eco-friendly craft & community spirit',
    accent: 'yellow',
  },
  {
    id: 'bhondla',
    title: 'Bhondla',
    category: 'Cultural & Festival',
    seasonOrTiming: 'Navratri Season',
    description:
      'Traditional Bhondla circles around the elephant motif with rhythmic Marathi folk songs, clapping games, and festive khirapat.',
    learningOutcome: 'Rhythm, folk culture & group joy',
    accent: 'green',
  },
  {
    id: 'diwali',
    title: 'Diwali Celebration',
    category: 'Cultural & Festival',
    seasonOrTiming: 'October / November',
    description:
      'Lantern-making, diya painting, colourful rangoli designs, and safe, sparkling festival mornings full of warmth and light.',
    learningOutcome: 'Creativity, light over darkness & togetherness',
    accent: 'yellow',
  },
  {
    id: 'christmas',
    title: 'Christmas',
    category: 'Cultural & Festival',
    seasonOrTiming: 'December',
    description:
      'Star and Christmas tree crafts, cheerful jingles, red-and-white dress-up, and lessons on kindness and spreading cheer.',
    learningOutcome: 'Inclusion, generosity & festive fun',
    accent: 'blue',
  },
  {
    id: 'annual-celebrations',
    title: 'Annual Celebrations',
    category: 'Creative & Annual',
    seasonOrTiming: 'Annual Highlight',
    description:
      'Every child gets an encouraging moment to shine on stage—singing, dancing, reciting, and celebrating their growth with proud parents.',
    learningOutcome: 'Stage confidence, teamwork & proud memories',
    accent: 'sky',
  },
  {
    id: 'seasonal-activities',
    title: 'Cultural & Seasonal Activities',
    category: 'Creative & Annual',
    seasonOrTiming: 'All Year Round',
    description:
      'Colour days, monsoon raincoat fun, fruit & vegetable days, grandparents/family moments, and nature-inspired seasonal themes.',
    learningOutcome: 'Curiosity about seasons, healthy habits & joy',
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
    id: 'gal-1',
    title: 'Joyful Classroom Circle Time',
    category: 'Classroom Activities',
    caption: 'Interactive storytelling and personal teacher guidance in our cozy classroom.',
    image: '/images/hero-learning.jpg',
    isPlaceholderPhoto: true,
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Rainbow Painting & Paper Craft',
    category: 'Art & Craft',
    caption: 'Little hands exploring colours, crayons, and creative expression.',
    image: '/images/creative-activities.jpg',
    isPlaceholderPhoto: true,
  },
  {
    id: 'gal-3',
    title: 'Indian Festival Celebrations',
    category: 'Festival Celebrations',
    caption: 'Celebrating Diwali, Ganesh Chaturthi, Gudi Padwa, and Bhondla with joy.',
    image: '/images/festival-celebration.jpg',
    isPlaceholderPhoto: true,
    aspect: 'wide',
  },
  {
    id: 'gal-4',
    title: 'Activity Centre Sensory Play',
    category: 'Activity Centre',
    caption: 'Age-friendly sensory toys, music, and movement for ages 1 year 9 months to 4 years.',
    image: '/images/activity-centre.jpg',
    isPlaceholderPhoto: true,
  },
  {
    id: 'gal-5',
    title: 'Birthday Smiles & Sharing',
    category: 'Birthday Celebrations',
    caption: 'Making every child feel special on their birthday with warm wishes from friends.',
    image: '/images/festival-celebration.jpg',
    isPlaceholderPhoto: true,
  },
  {
    id: 'gal-6',
    title: 'Teachers Guiding Little Stars',
    category: 'Teachers & Students',
    caption: 'Personal attention from our 4 teachers and 2 helpers in every small batch.',
    image: '/images/hero-learning.jpg',
    isPlaceholderPhoto: true,
  },
  {
    id: 'gal-7',
    title: 'Fine Motor & Puzzle Discovery',
    category: 'Classroom Activities',
    caption: 'Wooden blocks, sorting games, and puzzles for logical thinking.',
    image: '/images/creative-activities.jpg',
    isPlaceholderPhoto: true,
  },
  {
    id: 'gal-8',
    title: 'Music, Rhymes & Movement',
    category: 'Activity Centre',
    caption: 'Happy rhythm and movement sessions building confidence and coordination.',
    image: '/images/activity-centre.jpg',
    isPlaceholderPhoto: true,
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
