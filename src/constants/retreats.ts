export type Accommodation = {
  name: string;
  description: string;
  image: string;
};

export type RetreatScheduleItem = {
  time: string;
  title: string;
  description: string;
};

export type RetreatTestimonial = {
  quote: string;
  author: string;
};

export type Retreat = {
  id: string;
  title: string;
  destination: string;
  dates: string;
  duration: string;
  shortDescription: string;
  fullDescription: string;
  heroImage: string;
  gallery: string[];
  accommodations: Accommodation[];
  schedule: RetreatScheduleItem[];
  testimonials: RetreatTestimonial[];
  price: string;
  status: "Open" | "Waitlist" | "Sold Out";
};

export const RETREATS: Retreat[] = [
  {
    id: "bali-immersion",
    title: "The Winter Immersion",
    destination: "Ubud, Bali",
    dates: "Nov 12 — Nov 19, 2026",
    duration: "7 Days",
    shortDescription: "A deep dive into advanced asana, breathwork, and Balinese water purification rituals.",
    fullDescription: "Set deep in the jungle of Ubud, this 7-day immersion is designed for practitioners looking to move beyond the physical practice. We will explore advanced asana, daily Yoga Nidra, and experience traditional Balinese water purification (Melukat) at a sacred spring. This is not a vacation; it is a profound reset for your nervous system.",
    heroImage: "/images/unsplash-1537996194471-e657df975ab4.jpg",
    gallery: [
      "/images/unsplash-1545389336-cf090694435e.jpg",
      "/images/unsplash-1518548419970-58e3b4079ab2.jpg",
      "/images/unsplash-1520483601560-389dff434fdf.jpg",
    ],
    accommodations: [
      {
        name: "Jungle Villa",
        description: "Private villa with infinity plunge pool overlooking the Ayung River valley.",
        image: "/images/unsplash-1587595431973-160d0d94add1.jpg",
      },
      {
        name: "Sanctuary Suite",
        description: "Minimalist suite crafted from local bamboo and teak, featuring an outdoor stone bath.",
        image: "/images/unsplash-1610641818989-c2051b5e2cfd.jpg",
      }
    ],
    schedule: [
      { time: "07:00", title: "Silent Tea & Meditation", description: "Begin the day in silence with locally sourced herbal infusions." },
      { time: "08:00", title: "Morning Practice", description: "2-hour dynamic Vinyasa overlooking the jungle canopy." },
      { time: "10:30", title: "Organic Brunch", description: "Farm-to-table Balinese cuisine designed for optimal digestion." },
      { time: "12:00", title: "Rest or Excursion", description: "Free time for spa treatments or exploring the local rice terraces." },
      { time: "16:30", title: "Afternoon Workshop", description: "Deep dives into philosophy, anatomy, or breathwork." },
      { time: "18:00", title: "Yin & Sound Healing", description: "Restorative practice to close the energetic body." },
      { time: "19:30", title: "Communal Dinner", description: "Nourishing evening meal shared with the community." },
    ],
    testimonials: [
      { quote: "The most profound week of my life. The jungle changes how you breathe.", author: "Claire M." },
      { quote: "I arrived exhausted and left feeling completely rewired. Every detail was flawless.", author: "James T." },
    ],
    price: "From $3,200",
    status: "Waitlist",
  },
  {
    id: "tuscany-reset",
    title: "The Autumn Reset",
    destination: "Tuscany, Italy",
    dates: "Oct 05 — Oct 11, 2026",
    duration: "6 Days",
    shortDescription: "Nourish the body with slow movement, profound rest, and Italian farm-to-table cuisine.",
    fullDescription: "A luxurious 6-day retreat held in an 11th-century restored monastery. This experience focuses on the art of slowing down. Expect long, grounding morning practices, afternoons spent walking through olive groves, and evenings enjoying private farm-to-table dining. This is a celebration of movement, nourishment, and deep rest.",
    heroImage: "/images/unsplash-1463319611694-4bf9eb5a6e72.jpg",
    gallery: [
      "/images/unsplash-1498307833015-e7b400441eb8.jpg",
      "/images/unsplash-1516483638261-f40af5edaf25.jpg",
      "/images/unsplash-1476514525535-07fb3b4ae5f1.jpg",
    ],
    accommodations: [
      {
        name: "Monastery Room",
        description: "Restored 11th-century quarters featuring exposed stone walls and antique Italian linens.",
        image: "/images/unsplash-1505691938895-1758d7feb511.jpg",
      },
      {
        name: "Olive Grove Suite",
        description: "Spacious suite opening directly into the estate's private olive groves.",
        image: "/images/unsplash-1600596542815-ffad4c1539a9.jpg",
      }
    ],
    schedule: [
      { time: "07:30", title: "Espresso & Journaling", description: "Quiet time on the terrace overlooking the rolling hills." },
      { time: "08:30", title: "Grounding Practice", description: "Hatha yoga focused on stability and foundational alignment." },
      { time: "10:30", title: "Mediterranean Brunch", description: "Fresh, local ingredients harvested from the estate." },
      { time: "12:00", title: "Exploration", description: "Guided walks, cooking classes, or reading by the pool." },
      { time: "17:00", title: "Restorative Yoga", description: "Deep, supported holds to release tension in the connective tissue." },
      { time: "19:00", title: "Private Dining", description: "Multi-course vegetarian Italian dinner paired with local wines (optional)." },
    ],
    testimonials: [
      { quote: "It felt like stepping out of time. The absolute perfect balance of practice and pleasure.", author: "Sarah H." },
    ],
    price: "From $4,500",
    status: "Open",
  },
];
