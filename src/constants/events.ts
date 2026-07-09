export type Event = {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  isMemberExclusive: boolean;
};

export const UPCOMING_EVENTS: Event[] = [
  {
    id: "full-moon-gathering",
    title: "Full Moon Gathering: Release & Restore",
    date: "August 12, 2026",
    time: "19:00 - 21:00",
    location: "Main Sanctuary",
    description: "A two-hour immersion combining gentle restorative yoga, somatic release, and a guided sound bath to honor the lunar cycle. Open to all levels.",
    image: "/images/unsplash-1536623975707-c4b3b2af565d.jpg",
    isMemberExclusive: true,
  },
  {
    id: "inversion-workshop",
    title: "Taking Flight: Inversion Fundamentals",
    date: "August 20, 2026",
    time: "13:00 - 15:30",
    location: "Studio B",
    description: "Break down the mechanics of headstands, forearm balances, and handstands. We will focus on shoulder stability, core engagement, and overcoming fear.",
    image: "/images/unsplash-1544367567-0f2fcb009e0b.jpg",
    isMemberExclusive: false,
  },
  {
    id: "breathwork-journey",
    title: "The Breathwork Journey",
    date: "September 5, 2026",
    time: "18:00 - 19:30",
    location: "Main Sanctuary",
    description: "An active meditation utilizing a specific two-part breathing technique to clear emotional blocks and reset the nervous system.",
    image: "/images/unsplash-1499209974431-9dddcece7f88.jpg",
    isMemberExclusive: true,
  },
  {
    id: "ayurveda-intro",
    title: "Introduction to Ayurveda",
    date: "September 15, 2026",
    time: "14:00 - 16:00",
    location: "The Tea Lounge",
    description: "Discover your dosha (mind-body type) and learn simple, daily practices to align your lifestyle with the rhythms of nature. Tea and light snacks provided.",
    image: "/images/unsplash-1563804447971-6e113ab80713.jpg",
    isMemberExclusive: false,
  },
];
