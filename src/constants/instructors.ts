export type TeacherReview = {
  name: string;
  duration: string;
  text: string;
};

export type BestForRating = {
  label: string;
  score: 1 | 2 | 3 | 4 | 5;
};

export type Instructor = {
  id: string;
  name: string;
  title: string;
  specialty: string;
  experience: string;
  bio: string;
  image: string;
  heroImage: string;
  quote: string;
  // Extended profile
  philosophy: string;
  approach: string;
  story: string;
  thriveWith: string[];
  bestFor: BestForRating[];
  certifications: string[];
  specializations: string[];
  stats: {
    yearsTeaching: number;
    classesTaught: string;
    studentsGuided: string;
    recommendRate: string;
  };
  reviews: TeacherReview[];
};

export const INSTRUCTORS: Instructor[] = [
  {
    id: "elena-rossi",
    name: "Elena Rossi",
    title: "Lead Foundations Guide",
    specialty: "Hatha & Alignment",
    experience: "15 years",
    bio: "Elena believes yoga should feel like coming home. Her teaching is rooted in precise alignment and the quiet power of breath. She has guided over 3,000 students through their first practice.",
    image:
      "/images/unsplash-1544005313-94ddf0286df2.jpg",
    heroImage:
      "/images/unsplash-1544005313-94ddf0286df2.jpg",
    quote: "The body already knows. We just need to listen.",
    philosophy:
      "Yoga is not about reaching the perfect posture. It is about meeting yourself exactly where you are today — with compassion, curiosity, and courage. Every breath is a fresh start.",
    approach:
      "Elena teaches through precise anatomical cues and poetic metaphor. She believes understanding why a posture works is as important as doing it. Every class ends with a grounding meditation.",
    story:
      "Elena discovered yoga at 22 during a difficult period of anxiety and burnout. What began as a desperate search for calm became a lifelong calling. She trained under B.K.S. Iyengar's senior students in Pune, India, and has since dedicated her life to making yoga accessible to absolute beginners.",
    thriveWith: ["Beginners", "Anxiety", "Office Workers", "Flexibility", "Back Pain"],
    bestFor: [
      { label: "Beginners", score: 5 },
      { label: "Flexibility", score: 5 },
      { label: "Stress Relief", score: 4 },
      { label: "Recovery", score: 4 },
      { label: "Strength", score: 3 },
    ],
    certifications: ["RYT-500", "Yoga Alliance E-RYT", "Iyengar Certified Level II"],
    specializations: ["Foundational Alignment", "Anxiety Reduction", "Beginner Onboarding"],
    stats: { yearsTeaching: 15, classesTaught: "4,800+", studentsGuided: "3,200+", recommendRate: "99%" },
    reviews: [
      { name: "Priya S.", duration: "1 year", text: "Elena made me believe I belonged on the mat. I went from barely touching my toes to completing an advanced program." },
      { name: "Mark T.", duration: "6 months", text: "The way she explains alignment completely changed how I move. My chronic back pain is gone." },
    ],
  },
  {
    id: "marcus-chen",
    name: "Marcus Chen",
    title: "Head of Athletic Programs",
    specialty: "Vinyasa & Power Yoga",
    experience: "12 years",
    bio: "A former competitive athlete, Marcus brings intensity and precision to every class. His sequences are designed to challenge your edges while keeping you safe.",
    image:
      "/images/unsplash-1506794778202-cad84cf45f1d.jpg",
    heroImage:
      "/images/unsplash-1506794778202-cad84cf45f1d.jpg",
    quote: "Discipline on the mat becomes freedom in life.",
    philosophy:
      "The body is the most honest instrument you will ever play. Marcus believes that true strength is not about pushing harder — it is about showing up consistently and letting the practice reveal what you are capable of.",
    approach:
      "High-energy, meticulously sequenced vinyasa flows. Marcus builds classes like a musical composition — a deliberate warm-up, a challenging crescendo, and a restorative cool-down. He never compromises safety for intensity.",
    story:
      "Marcus was a Division I swimmer who turned to yoga after a career-ending shoulder injury. What started as rehabilitation became a revelation. He trained at Dharma Yoga Center in New York and now creates programs that bridge athletic training with yogic wisdom.",
    thriveWith: ["Athletes", "Weight Loss", "Strength", "Endurance", "Men's Health"],
    bestFor: [
      { label: "Strength", score: 5 },
      { label: "Weight Loss", score: 5 },
      { label: "Endurance", score: 5 },
      { label: "Flexibility", score: 3 },
      { label: "Beginners", score: 2 },
    ],
    certifications: ["RYT-500", "NASM Certified Personal Trainer", "Dharma Yoga Certified"],
    specializations: ["Athletic Performance", "Weight Management", "Functional Movement"],
    stats: { yearsTeaching: 12, classesTaught: "3,600+", studentsGuided: "2,100+", recommendRate: "97%" },
    reviews: [
      { name: "Tom L.", duration: "4 months", text: "I came from weightlifting and expected yoga to be easy. Marcus humbled me on day one — and built me back stronger." },
      { name: "Alex R.", duration: "8 months", text: "His classes are the hardest workout I have ever done. But the results speak for themselves. I have never felt this good." },
    ],
  },
  {
    id: "sarah-jenkins",
    name: "Sarah Jenkins",
    title: "Meditation & Breathwork Guide",
    specialty: "Meditation & Yin",
    experience: "18 years",
    bio: "Sarah spent 4 years studying in silent meditation retreats across Asia. She teaches with a rare stillness that transforms the room. Her voice alone is medicine.",
    image:
      "/images/unsplash-1531746020798-e6953c6e8e04.jpg",
    heroImage:
      "/images/unsplash-1531746020798-e6953c6e8e04.jpg",
    quote: "Silence is not empty. It is full of answers.",
    philosophy:
      "Meditation is not about stopping your thoughts. It is about changing your relationship with them. Sarah teaches that the deepest transformations happen not in movement, but in stillness.",
    approach:
      "Sarah creates an environment of profound safety. Her classes are slow, intentional, and deeply nourishing. She weaves guided visualization, body scanning, and pranayama into sequences that leave students feeling reset.",
    story:
      "After a decade in corporate finance, Sarah walked away from a six-figure career to study Vipassana meditation in Myanmar. She spent four years in silence across ashrams in India, Thailand, and Nepal before returning to teach.",
    thriveWith: ["Stress Relief", "Anxiety", "Insomnia", "Meditation", "Burnout"],
    bestFor: [
      { label: "Stress Relief", score: 5 },
      { label: "Sleep Quality", score: 5 },
      { label: "Mental Clarity", score: 5 },
      { label: "Flexibility", score: 4 },
      { label: "Strength", score: 2 },
    ],
    certifications: ["RYT-500", "Vipassana Teacher Training", "iRest Yoga Nidra Level 2"],
    specializations: ["Guided Meditation", "Yoga Nidra", "Burnout Recovery", "Corporate Wellness"],
    stats: { yearsTeaching: 18, classesTaught: "6,200+", studentsGuided: "4,500+", recommendRate: "99%" },
    reviews: [
      { name: "James R.", duration: "6 months", text: "I was sleeping 4 hours a night. The Stillness Project gave me my nights back. Sarah is extraordinary." },
      { name: "Nina K.", duration: "1 year", text: "Her voice rewires your nervous system. I have never left a class without feeling fundamentally different." },
    ],
  },
  {
    id: "maya-patel",
    name: "Dr. Maya Patel",
    title: "Therapeutic Yoga Specialist",
    specialty: "Restorative & Somatic",
    experience: "20 years",
    bio: "With a doctorate in physical therapy and two decades of yoga practice, Maya bridges clinical science and ancient wisdom. She specialises in injury recovery and chronic pain.",
    image:
      "/images/unsplash-1573496359142-b8d87734a5a2.jpg",
    heroImage:
      "/images/unsplash-1573496359142-b8d87734a5a2.jpg",
    quote: "Healing is not about fixing. It is about returning.",
    philosophy:
      "The body holds stories the mind has forgotten. Maya believes that gentle, sustained attention is the most powerful healing tool we have. Her work honours the body's own intelligence.",
    approach:
      "Maya combines evidence-based physical therapy protocols with restorative yoga and somatic experiencing. Her classes use props extensively, holding postures for 5–15 minutes to access deep connective tissue and allow the nervous system to fully release.",
    story:
      "Dr. Maya Patel holds a DPT from Johns Hopkins and completed her yoga training under Judith Hanson Lasater. After witnessing the limitations of clinical rehab alone, she pioneered YogaSattva's Therapeutic Healing program — now one of the most requested programs in the studio.",
    thriveWith: ["Recovery", "Chronic Pain", "Post-Surgery", "Seniors", "Gentle Movement"],
    bestFor: [
      { label: "Recovery", score: 5 },
      { label: "Pain Relief", score: 5 },
      { label: "Stress Relief", score: 5 },
      { label: "Flexibility", score: 4 },
      { label: "Strength", score: 2 },
    ],
    certifications: ["DPT (Doctor of Physical Therapy)", "RYT-500", "C-IAYT (Yoga Therapist)"],
    specializations: ["Injury Rehabilitation", "Chronic Pain", "Post-Surgical Recovery", "Somatic Release"],
    stats: { yearsTeaching: 20, classesTaught: "7,400+", studentsGuided: "3,800+", recommendRate: "98%" },
    reviews: [
      { name: "Aisha K.", duration: "10 months", text: "After my surgery, Dr. Maya's program was the only thing that did not feel like it was pushing too hard. It met me exactly where I was." },
      { name: "David M.", duration: "1 year", text: "Twenty years of back pain. Gone. Maya understands the body at a level I have never encountered before." },
    ],
  },
  {
    id: "david-kim",
    name: "David Kim",
    title: "Advanced Practice Director",
    specialty: "Power & Flexibility",
    experience: "14 years",
    bio: "David's teaching is equal parts physics and poetry. He deconstructs advanced postures into accessible progressions, making the impossible feel inevitable.",
    image:
      "/images/unsplash-1500648767791-00dcc994a43e.jpg",
    heroImage:
      "/images/unsplash-1500648767791-00dcc994a43e.jpg",
    quote: "The pose you avoid is the pose you need.",
    philosophy:
      "David believes that the advanced practice is not about the most complex posture — it is about the deepest awareness. His classes challenge the body while quieting the ego.",
    approach:
      "Methodical progression from accessible entry points to peak postures. David teaches the biomechanics behind every hold, using anatomical language that demystifies complex positions. He never rushes and always offers regressions.",
    story:
      "David was a mechanical engineer before becoming a yoga teacher. He applies engineering principles to body mechanics — analyzing force vectors, leverage points, and structural integrity. He trained at Kripalu Center and has studied under advanced Ashtanga teachers in Mysore.",
    thriveWith: ["Advanced Practitioners", "Athletes", "Flexibility", "Inversions", "Strength"],
    bestFor: [
      { label: "Strength", score: 5 },
      { label: "Flexibility", score: 5 },
      { label: "Advanced Practice", score: 5 },
      { label: "Recovery", score: 3 },
      { label: "Beginners", score: 2 },
    ],
    certifications: ["RYT-500", "Kripalu Certified", "Ashtanga Authorized Level 1"],
    specializations: ["Advanced Asana", "Arm Balances", "Deep Flexibility", "Biomechanics"],
    stats: { yearsTeaching: 14, classesTaught: "4,200+", studentsGuided: "1,800+", recommendRate: "96%" },
    reviews: [
      { name: "Lisa W.", duration: "2 years", text: "David made me believe I could do a handstand. And then he made it happen. His progressions are genius." },
      { name: "Raj P.", duration: "8 months", text: "The way he explains the physics of a posture changes everything. You understand why it works, not just how." },
    ],
  },
  {
    id: "amara-singh",
    name: "Amara Singh",
    title: "Women's Wellness Guide",
    specialty: "Hormonal Health & Prenatal",
    experience: "10 years",
    bio: "Amara's practice is built around honouring the body's natural rhythms. She creates spaces where women feel seen, supported, and powerful.",
    image:
      "/images/unsplash-1438761681033-6461ffad8d80.jpg",
    heroImage:
      "/images/unsplash-1438761681033-6461ffad8d80.jpg",
    quote: "Your body is not a problem to solve. It is a gift to unwrap.",
    philosophy:
      "The female body is cyclical, not linear. Amara teaches that honouring your body's natural rhythms — rather than fighting them — unlocks a deeper, more sustainable practice.",
    approach:
      "Amara tailors every class to the hormonal phase of the cycle. Her sequences incorporate pelvic floor work, gentle inversions, and breathwork specifically designed for female physiology. She offers prenatal modifications in every class.",
    story:
      "Amara trained in women's health physiotherapy before discovering yoga. She studied under Uma Dinsmore-Tuli and has spent a decade developing programs that honour the female experience — from menarche to menopause.",
    thriveWith: ["Pregnancy", "Hormonal Health", "Women's Wellness", "Gentle Movement", "Fertility"],
    bestFor: [
      { label: "Women's Health", score: 5 },
      { label: "Prenatal", score: 5 },
      { label: "Stress Relief", score: 4 },
      { label: "Flexibility", score: 4 },
      { label: "Strength", score: 3 },
    ],
    certifications: ["RYT-500", "Birthlight Prenatal Yoga", "Women's Health Physiotherapy"],
    specializations: ["Prenatal Yoga", "Hormonal Health", "Pelvic Floor", "Menopause Support"],
    stats: { yearsTeaching: 10, classesTaught: "2,800+", studentsGuided: "1,500+", recommendRate: "98%" },
    reviews: [
      { name: "Sophie M.", duration: "9 months", text: "Amara guided me through my entire pregnancy. I have never felt more supported or understood." },
      { name: "Rina L.", duration: "1 year", text: "She taught me to stop fighting my cycle and start working with it. Life-changing does not begin to describe it." },
    ],
  },
  {
    id: "julian-vance",
    name: "Julian Vance",
    title: "Inversions & Flow Guide",
    specialty: "Arm Balances & Inversions",
    experience: "11 years",
    bio: "Julian makes flying look effortless. His methodical, safety-first approach to inversions has produced some of the most confident advanced practitioners in the community.",
    image:
      "/images/unsplash-1507003211169-0a1dd7228f2d.jpg",
    heroImage:
      "/images/unsplash-1507003211169-0a1dd7228f2d.jpg",
    quote: "Courage is just trust with momentum.",
    philosophy:
      "Going upside down is not about defying gravity. It is about trusting it. Julian believes inversions teach us the most important life skill: how to be comfortable with uncertainty.",
    approach:
      "Safety-first progressions that build confidence before they build skill. Julian uses wall drills, partner work, and micro-progressions to make inversions accessible. He never pushes students into postures they are not ready for.",
    story:
      "Julian was a professional dancer who transitioned to yoga after years of performing. His background in movement gave him an intuitive understanding of transitions and flow. He trained under arm balance specialist Dylan Werner and now leads YogaSattva's most advanced programs.",
    thriveWith: ["Advanced Practice", "Inversions", "Athletes", "Strength", "Confidence"],
    bestFor: [
      { label: "Advanced Practice", score: 5 },
      { label: "Strength", score: 5 },
      { label: "Confidence", score: 5 },
      { label: "Flexibility", score: 4 },
      { label: "Beginners", score: 1 },
    ],
    certifications: ["RYT-500", "Dylan Werner Arm Balance Certified", "NASM-CES"],
    specializations: ["Handstands", "Arm Balances", "Advanced Transitions", "Inversion Safety"],
    stats: { yearsTeaching: 11, classesTaught: "3,100+", studentsGuided: "1,200+", recommendRate: "97%" },
    reviews: [
      { name: "Chris N.", duration: "1 year", text: "Julian taught me to fly. Literally. His progressions are so methodical that I held my first handstand within 4 months." },
      { name: "Mia G.", duration: "6 months", text: "I was terrified of going upside down. Julian made me feel safe enough to try. Now I cannot stop." },
    ],
  },
];
