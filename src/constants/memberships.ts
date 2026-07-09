export type MembershipTier = {
  id: string;
  name: string;
  description: string;
  price: string;
  billingPeriod: string;
  isPopular?: boolean;
  benefits: string[];
};

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: "digital",
    name: "Digital Sanctuary",
    description: "For those who practice from home, or on the road. Full access to our global library of on-demand classes.",
    price: "$30",
    billingPeriod: "per month",
    benefits: [
      "Unlimited access to the Digital Library",
      "New classes added weekly",
      "Goal-based programs & series",
      "Offline viewing in the mobile app",
      "Monthly digital community gatherings",
    ],
  },
  {
    id: "studio",
    name: "The Studio Experience",
    description: "Our signature membership. Unlimited access to our physical spaces and the community that fills them.",
    price: "$180",
    billingPeriod: "per month",
    isPopular: true,
    benefits: [
      "Unlimited in-person classes",
      "Complimentary mat and towel service",
      "Priority booking (14 days in advance)",
      "Access to the Member Tea Lounge",
      "1 guest pass per month",
      "Full access to the Digital Sanctuary",
    ],
  },
  {
    id: "all-access",
    name: "All-Access Passport",
    description: "The ultimate commitment to your practice. Complete access to the studio, digital library, and exclusive events.",
    price: "$240",
    billingPeriod: "per month",
    benefits: [
      "Everything in The Studio Experience",
      "Unlimited guest passes (1 per visit)",
      "Complimentary access to all workshops",
      "1 private 60-minute session per quarter",
      "Early access to Retreat bookings",
      "Dedicated personal mat storage",
    ],
  },
];

export const MEMBERSHIP_BENEFITS = [
  {
    title: "Priority Booking",
    description: "Never miss your favorite class. Members can book up to 14 days in advance.",
    icon: "calendar",
  },
  {
    title: "Complimentary Setup",
    description: "Premium Manduka mats and fresh towels are waiting for you every time.",
    icon: "mat",
  },
  {
    title: "The Tea Lounge",
    description: "A silent space for reflection before and after class, with complimentary herbal blends.",
    icon: "coffee",
  },
  {
    title: "Guest Privileges",
    description: "Share the practice. Bring a friend to any regular class, on us.",
    icon: "users",
  },
  {
    title: "Digital Access",
    description: "Take the practice anywhere with unlimited access to our beautifully filmed on-demand library.",
    icon: "play",
  },
  {
    title: "Member Events",
    description: "Exclusive invitations to our monthly sound baths, full moon gatherings, and workshops.",
    icon: "moon",
  },
];

export const MEMBERSHIP_FAQS = [
  {
    id: "pause",
    question: "Can I pause my membership if I travel?",
    answer: "Yes. All members can pause their membership for up to 60 days per calendar year. We require 7 days' notice before your next billing cycle.",
  },
  {
    id: "cancel",
    question: "How do I cancel my membership?",
    answer: "We believe in making things easy. You can cancel your membership at any time directly through your Member Portal. No phone calls required.",
  },
  {
    id: "guests",
    question: "How do guest passes work?",
    answer: "Studio Experience members receive 1 guest pass per month. All-Access members can bring 1 guest to every class they attend. Your guest can be someone new each time, or the same practice partner.",
  },
  {
    id: "booking",
    question: "Do I need to book classes in advance?",
    answer: "We highly recommend it. Our classes frequently waitlist. Members receive priority booking 14 days in advance, while non-members can book 7 days out.",
  },
  {
    id: "app",
    question: "How do I access the Digital Sanctuary?",
    answer: "Upon joining, you will receive an invitation to download our iOS or Android app, and credentials to log in via web. The digital library is included with both Studio and All-Access tiers.",
  },
];
