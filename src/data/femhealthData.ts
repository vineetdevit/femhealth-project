export interface ProgramOffering {
  id: string;
  title: string;
  category: '1:1 Care' | 'Programmes' | 'Workshops & Community';
  badge: string;
  subtitle: string;
  description: string;
  highlights: string[];
  isSignature?: boolean;
  ctaLabel: string;
}

export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  handle: string;
  instagramUrl: string;
  bio: string;
}

export interface CyclePhase {
  id: string;
  name: string;
  daySpan: string;
  headline: string;
  physiology: string;
  signalsToNotice: string;
  gentleNourishment: string;
  mindBodyNote: string;
}

export interface JournalNote {
  id: string;
  tag: string;
  date: string;
  title: string;
  excerpt: string;
  fullText: string[];
  hashtags: string[];
  postUrl: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const BRAND = {
  name: 'The FemHealth Project',
  handle: '@femhealthproject.in',
  instagramUrl: 'https://www.instagram.com/femhealthproject.in/',
  email: 'femhealthproject@gmail.com',
  bioTagline: 'Holistic health for women, for every season of life',
  pillars: [
    { label: 'Nutrition', sub: 'Clinical & anti-shame' },
    { label: 'Mind', sub: 'Emotional resilience' },
    { label: 'Lifestyle', sub: 'Real-world rhythms' },
    { label: 'Longevity', sub: 'Feel, live & age well' },
  ],
  connectedDimensions: [
    'Hormones',
    'Nutrition',
    'Mental Health',
    'Metabolic Health',
    'Fertility',
    'Movement',
    'Environment',
    'Menarche to Menopause',
  ],
};

export const PHILOSOPHY_CONTRAST = {
  noiseList: [
    'Eat less and shrink yourself to fit a number on the scale',
    'Train harder even when your body is signalling deep fatigue',
    'Buy endless supplements or follow rigid 20-step hormone fixes',
    'Cut carbs or fear everyday foods based on conflicting online advice',
    'Navigate confusing symptoms alone with unanswered questions',
  ],
  femHealthList: [
    'Health without fear — grounded in evidence, not clickbait panic',
    'Information without shame — bridging research and real life',
    'Care beyond the number on the scale — seeing the whole woman',
    'Integrated support uniting clinical nutrition, mental health & lifestyle',
    'Respecting every season of womanhood — from menarche to menopause',
  ],
};

export const PROGRAMS: ProgramOffering[] = [
  {
    id: 'one-on-one-support',
    title: '1:1 Support',
    category: '1:1 Care',
    badge: 'Personalized Care',
    subtitle: 'Nutrition, physical health, mental health & emotional wellbeing',
    description:
      'Individualized guidance designed around your lived routine, lab insights, cycle patterns, and relationship with food—never cookie-cutter rules.',
    highlights: [
      'Deep-dive clinical nutrition & lifestyle assessment',
      'Support for cycle health, metabolic balance, energy & digestion',
      'Compassionate integration of emotional & mental wellbeing',
      'Practical, sustainable habits built around your real schedule',
    ],
    ctaLabel: 'Inquire for 1:1 Care',
  },
  {
    id: 'embodied-reset',
    title: "'The Embodied Reset'",
    category: 'Programmes',
    badge: 'Signature • Waitlist Open',
    subtitle: 'Our signature holistic health programme',
    description:
      'An integrated, multidisciplinary approach to supporting women’s health holistically—combining nutrition, mind-body awareness, and sustainable lifestyle foundations.',
    highlights: [
      'Integrated lens across hormones, metabolism, sleep, stress & nutrition',
      'Evidence-informed education that cuts through diet-culture confusion',
      'Guided reflection tools without rigid perfectionism',
      'Priority cohort access & launch updates via waitlist',
    ],
    isSignature: true,
    ctaLabel: 'Join Programme Waitlist',
  },
  {
    id: 'woman-within',
    title: "'The Woman Within'",
    category: 'Workshops & Community',
    badge: 'Workshop • Upcoming',
    subtitle: 'Self-awareness, nutrition, mental health & wellbeing',
    description:
      'An interactive workshop series exploring body literacy, nourishment, emotional resilience, and everyday wellbeing in a grounded, conversational format.',
    highlights: [
      'Live sessions led across nutrition, psychology & research perspectives',
      'Practical takeaways you can apply immediately without overwhelm',
      'Safe Q&A space for the questions we are often too shy to ask',
    ],
    ctaLabel: 'Reserve Workshop Updates',
  },
  {
    id: 'life-stage-groups',
    title: 'Life Stage & Health Support Groups',
    category: 'Workshops & Community',
    badge: 'Groups • Upcoming',
    subtitle: 'Shared learning for every season women navigate',
    description:
      'Facilitated support groups tailored for specific health experiences and transitions—from cycle literacy and fertility conversations to perimenopause and menopause.',
    highlights: [
      'Guided peer learning backed by reliable health literacy',
      'Normalize transitions across menarche, reproductive years & menopause',
      'Connect with women navigating similar physiological shifts',
    ],
    ctaLabel: 'Register Interest',
  },
  {
    id: 'community-for-women',
    title: 'Community for Women',
    category: 'Workshops & Community',
    badge: 'Ongoing Space',
    subtitle: 'Because knowing you’re not alone makes all the difference',
    description:
      'A non-judgmental wellness space built on curiosity, compassion, and evidence—replacing isolation and fear-mongering with honest conversations.',
    highlights: [
      'Educational series including “Know Your Cycle”',
      'Science-backed breakdowns translated into everyday language',
      'For women, by women — welcoming every life stage',
    ],
    ctaLabel: 'Join the Community List',
  },
];

export const CYCLE_PHASES: CyclePhase[] = [
  {
    id: 'menstrual',
    name: 'Menstrual',
    daySpan: 'Early Cycle • Shedding',
    headline: 'Your cycle is one of your body’s most important health signals.',
    physiology:
      'Estrogen and progesterone rest near their baseline as the uterine lining sheds. Inflammatory prostaglandins and blood loss can influence fatigue, cramps, and iron needs.',
    signalsToNotice:
      'Notice flow volume, pain severity, energy dips, warmth cravings, and digestive shifts—knowing what feels like your personal baseline versus signals worth medical review.',
    gentleNourishment:
      'Prioritize warm, comforting meals, iron-rich foods paired with vitamin C, steady hydration, and gentle protein to support energy without rigid food rules.',
    mindBodyNote:
      'Permission to slow down slightly where life allows—focusing on rest, sleep quality, and compassion rather than forcing peak productivity.',
  },
  {
    id: 'follicular',
    name: 'Follicular',
    daySpan: 'Pre-Ovulatory • Rising Energy',
    headline: 'Curiosity, clarity, and gradual momentum—without rigid rules.',
    physiology:
      'Following menstruation, FSH stimulates follicle growth and estrogen steadily climbs, often supporting brighter mood, insulin sensitivity, and cognitive focus.',
    signalsToNotice:
      'Observe how your morning energy, appetite, workout recovery, and mental clarity respond as estrogen rises over the week.',
    gentleNourishment:
      'Enjoy balanced plates with diverse fiber, colorful produce, fermented foods for gut-hormone clearance, and consistent carbs + protein around movement.',
    mindBodyNote:
      'A supportive window to notice what habits energize you naturally—building sustainable routines instead of restrictive meal plans.',
  },
  {
    id: 'ovulatory',
    name: 'Ovulatory',
    daySpan: 'Mid-Cycle • Peak Signal',
    headline: 'Ovulation is the main event of your menstrual cycle.',
    physiology:
      'A surge in luteinizing hormone (LH) triggers egg release around mid-cycle, accompanied by peak estrogen and a brief bump in testosterone.',
    signalsToNotice:
      'Track subtle cervical fluid changes, basal cues, energy peaks, or mild mid-cycle sensations—far beyond simply marking red days on an app.',
    gentleNourishment:
      'Keep meals anti-inflammatory and colorful with zinc-, B-vitamin-, and antioxidant-rich whole foods, plus steady hydration to support cellular health.',
    mindBodyNote:
      'Channel social connection or heavier physical sessions if they feel good—while staying attuned to stress and sleep.',
  },
  {
    id: 'luteal',
    name: 'Luteal',
    daySpan: 'Post-Ovulatory • Steady & Grounding',
    headline: 'Appetite shifts and sensitivity have a real physiological basis.',
    physiology:
      'After ovulation, progesterone rises to prepare the body, slightly raising resting temperature and metabolic energy demand before tapering if pregnancy does not occur.',
    signalsToNotice:
      'Pay attention to changes in appetite, cravings, mood sensitivity, bloating, or sleep latency—recognizing patterns rather than blaming willpower.',
    gentleNourishment:
      'Honor genuinely higher hunger cues with satisfying complex carbohydrates, magnesium- and B6-rich foods, steady snacks, and regular meal timing to buffer blood sugar dips.',
    mindBodyNote:
      'Protect emotional boundaries, soften self-criticism, and remember: understanding your cycle is about body awareness, never forcing a rigid cycle-syncing routine.',
  },
];

export const CYCLE_SIGNALS = [
  'Track your full cycle rhythm, not just your period dates',
  'Notice shifts in daily energy, mood, and genuine appetite',
  'Understand the four hormonal phases behind your lived experience',
  'Observe how nutrition, sleep, and stress connect to cycle patterns',
  'Recognise sudden or persistent changes that warrant medical attention',
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'kritika',
    initials: 'KK',
    name: 'Kritika Khurana',
    role: 'Founder • Clinical Nutritionist',
    handle: '@nutritionwithkritika',
    instagramUrl: 'https://www.instagram.com/nutritionwithkritika/',
    bio: 'I’m a Clinical Nutritionist, and a full-time believer that wellness should make your life better, not give you 20 new things to worry about. I’m passionate about making women’s health and nutrition less confusing, more holistic, and A LOT more human!',
  },
  {
    id: 'neha',
    initials: 'NK',
    name: 'Neha Khilwani',
    role: 'Mental Health Lead • Counseling Psychologist',
    handle: '@nehakhilwani45',
    instagramUrl: 'https://www.instagram.com/nehakhilwani45/',
    bio: 'Counseling Psychologist with over five years of experience in the mental health field. “Strong body. Resilient mind. Unstoppable woman.” I believe true well-being comes from nurturing both physical and mental health—empowering women to prioritise themselves unapologetically.',
  },
  {
    id: 'rashi',
    initials: 'RN',
    name: 'Rashi Nagpal',
    role: 'Research Lead • Women’s Health Advocate',
    handle: '@rashinagpal_',
    instagramUrl: 'https://www.instagram.com/rashinagpal_/',
    bio: 'Women’s health researcher and holistic well-being advocate. I’m here for the questions we’re often too shy to ask, the conversations we need to have, and the little things we can learn about ourselves to live healthier, happier, and freer.',
  },
];

export const JOURNAL_NOTES: JournalNote[] = [
  {
    id: 'beyond-your-period',
    tag: 'BEYOND YOUR PERIOD',
    date: 'December 7, 2026',
    title: 'Your cycle is one of your body’s most important health signals',
    excerpt:
      'Why tracking period dates alone misses the bigger picture—and how noticing energy, mood, appetite, and phase shifts builds true body literacy.',
    fullText: [
      'Your cycle is a reflection of complex processes happening across your endocrine, metabolic, and nervous systems—not an isolated calendar event.',
      'Starting to pay attention means tracking your cycle beyond bleeding dates, noticing how nutrition, sleep, and stress interact with your energy and appetite, and knowing what is normal for YOUR body so you can recognise when medical attention is needed.',
    ],
    hashtags: ['#womenshealth', '#menstrualcycle', '#cycleawareness', '#Nutritionforwomen'],
    postUrl: 'https://www.instagram.com/p/Dgpq_EEPGmR/',
  },
  {
    id: 'know-your-cycle',
    tag: 'EDUCATIONAL SERIES',
    date: 'November 22, 2026',
    title: 'Know Your Cycle: Awareness without rigid cycle-syncing rules',
    excerpt:
      'Understanding your four distinct phases shouldn’t become another stressful wellness rulebook. Here is how we bridge physiology and real life.',
    fullText: [
      'Your menstrual cycle has four distinct phases, each accompanied by its own hormonal shifts and physiological changes.',
      'Understanding your cycle isn’t about forcing yourself into a rigid cycle-syncing checklist. It is about becoming more aware of your body, recognising patterns over time, and gently supporting yourself with nutrition and rest.',
    ],
    hashtags: ['#FemHealth', '#MenstrualHealth', '#HormonalHealth', '#CycleAwareness'],
    postUrl: 'https://www.instagram.com/p/DgDE77aD9NV/',
  },
  {
    id: 'why-building',
    tag: 'OUR MISSION',
    date: 'October 14, 2026',
    title: 'Why are we building The FemHealth Project?',
    excerpt:
      'Making space for health without fear, information without shame, and care beyond the number on the scale.',
    fullText: [
      'Women are constantly told how their bodies should look—eat less, train harder, fix your hormones, cut carbs, buy another supplement—leaving so many navigating symptoms alone with conflicting advice.',
      'Women’s health is the living connection between hormones, nutrition, mental health, metabolic health, fertility, movement, and environment. We are bridging the gap between research and real life across periods, menopause, and everything in between.',
    ],
    hashtags: ['#womenshealthmatters', '#menopausesupport', '#holistichealth'],
    postUrl: 'https://www.instagram.com/p/DefFc_5knwM/',
  },
  {
    id: 'what-to-expect',
    tag: 'UPCOMING LAUNCHES',
    date: 'November 13, 2026',
    title: "What to expect: 1:1 Support, 'The Woman Within' & 'The Embodied Reset'",
    excerpt:
      'Every service is thoughtfully developed around one core belief: women deserve to feel informed, supported, and empowered.',
    fullText: [
      'From personalized 1:1 support across nutrition and emotional wellbeing to our signature holistic programme The Embodied Reset, workshops, and life-stage support groups, our ecosystem meets women wherever they are.',
      'Join our priority list to hear first when cohorts and workshops open.',
    ],
    hashtags: ['#TheFemHealthProject', '#holistichealthforwomen', '#womenswellbeing'],
    postUrl: 'https://www.instagram.com/p/DfsSnBMEgcS/',
  },
  {
    id: 'for-women-by-women',
    tag: 'EVERY SEASON',
    date: 'October 9, 2026',
    title: 'For women, by women: From menarche to menopause',
    excerpt:
      'Helping women feel well, live well, and age well through conversations grounded in curiosity and care.',
    fullText: [
      'Women’s health care shouldn’t disappear after reproductive milestones or reduce your body to quick fixes.',
      'Whether you are navigating your first cycles, metabolic shifts, stress burnout, fertility questions, or menopause transitions, you deserve thoughtful, respectful guidance.',
    ],
    hashtags: ['#menarche', '#menopausewellness', '#womenslongevity'],
    postUrl: 'https://www.instagram.com/p/DeRrTSmPgBP/',
  },
  {
    id: 'something-we-wish-existed',
    tag: 'THE BEGINNING',
    date: 'October 8, 2026',
    title: 'We’re building something we wish existed',
    excerpt:
      'Bringing together clinical nutrition, counseling psychology, and women’s health research under one warm roof.',
    fullText: [
      'Behind The FemHealth Project is a multidisciplinary team brought together by a shared belief: women deserve better conversations, better support, and a calmer, more human approach to wellbeing.',
    ],
    hashtags: ['#proudlyhormonal', '#femhealthproject', '#mindandbodyhealth'],
    postUrl: 'https://www.instagram.com/p/DeOYSEevnt-/',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'Do I have to follow a restrictive diet or rigid cycle-syncing schedule?',
    answer:
      'No. As Founder & Clinical Nutritionist Kritika Khurana shares, wellness should make your life better—not hand you 20 new rules to stress over. We focus on evidence-informed nourishment, pattern awareness, and sustainable habits without fear-mongering, carb-phobia, or shame.',
  },
  {
    question: 'How is The FemHealth Project different from a standard diet clinic?',
    answer:
      'Women’s health cannot be separated into isolated silos. Our multidisciplinary approach connects clinical nutrition with counseling psychology (led by Neha Khilwani) and women’s health research literacy (led by Rashi Nagpal)—supporting hormones, metabolism, mental wellbeing, and life transitions together.',
  },
  {
    question: 'Are your upcoming programmes and 1:1 consultations available online across India?',
    answer:
      'Yes! Built with accessibility in mind (@femhealthproject.in), our 1:1 consultations, workshop series, support groups, and signature holistic health programme are designed for women to access thoughtfully from anywhere.',
  },
  {
    question: "When do 'The Embodied Reset' and 'The Woman Within' open for enrollment?",
    answer:
      'Our programmes and resource library are rolling out soon. You can join the priority waitlist or send a 1:1 consultation inquiry right here on the site, or email femhealthproject@gmail.com directly for early updates.',
  },
];
