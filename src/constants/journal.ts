export type ArticleCategory = "Meditation" | "Nutrition" | "Wellness" | "Community";

export type Article = {
  id: string;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  author: string;
  authorId?: string;
  date: string;
  readTime: string;
  image: string;
  isFeatured?: boolean;
};

export const ARTICLES: Article[] = [
  {
    id: "the-myth-of-balance",
    title: "The Myth of Balance: Why We Should Strive for Harmony Instead",
    excerpt: "Balance implies a static state, a perfect equilibrium that is impossible to maintain. Harmony, however, allows for movement, for seasons of rest and seasons of intense focus.",
    category: "Wellness",
    author: "Elena Rossi",
    authorId: "elena-rossi",
    date: "August 24, 2026",
    readTime: "6 Min Read",
    image: "/images/unsplash-1544367567-0f2fcb009e0b.jpg",
    isFeatured: true,
  },
  {
    id: "somatic-release",
    title: "Understanding Somatic Release in Deep Stretching",
    excerpt: "Why do we sometimes cry during pigeon pose? An exploration of how the body stores emotional memory in the fascia, and how to safely release it.",
    category: "Meditation",
    author: "Dr. Maya Patel",
    authorId: "maya-patel",
    date: "August 18, 2026",
    readTime: "8 Min Read",
    image: "/images/unsplash-1518611012118-696072aa579a.jpg",
  },
  {
    id: "ayurvedic-autumn",
    title: "Transitioning to Autumn: An Ayurvedic Approach",
    excerpt: "As the air cools and dries, Vata dosha becomes dominant. Learn which warm, grounding foods to incorporate into your diet this season to maintain internal heat.",
    category: "Nutrition",
    author: "Sarah Jenkins",
    authorId: "sarah-jenkins",
    date: "August 12, 2026",
    readTime: "5 Min Read",
    image: "/images/unsplash-1490645935967-10de6ba17061.jpg",
  },
  {
    id: "strength-in-softness",
    title: "Finding Strength in Softness",
    excerpt: "We often equate strength with tension. But true power requires the ability to yield. How slowing down our practice can actually build deeper muscular endurance.",
    category: "Wellness",
    author: "David Kim",
    authorId: "david-kim",
    date: "August 05, 2026",
    readTime: "4 Min Read",
    image: "/images/unsplash-1599901860904-17e6ed7083a0.jpg",
  },
  {
    id: "community-spotlight-james",
    title: "Community Spotlight: James on Consistency",
    excerpt: "After suffering a severe climbing injury, James found his way to our restorative classes. Two years later, he shares his journey back to the wall.",
    category: "Community",
    author: "YogaSattva Editorial",
    date: "July 28, 2026",
    readTime: "7 Min Read",
    image: "/images/unsplash-1517438476312-10d79c077509.jpg",
  },
  {
    id: "ritual-of-tea",
    title: "The Ritual of Tea",
    excerpt: "Why we serve specific herbal blends before and after class. An inside look at the sourcing and intentionality behind the YogaSattva Tea Lounge.",
    category: "Nutrition",
    author: "Amara Singh",
    authorId: "amara-singh",
    date: "July 15, 2026",
    readTime: "4 Min Read",
    image: "/images/unsplash-1563804447971-6e113ab80713.jpg",
  },
];
