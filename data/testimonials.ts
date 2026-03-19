import type { Testimonial, Influencer } from "@/types";

export const testimonials: Testimonial[] = [
  {
    id: "rev_001",
    name: "Arjun Mehta",
    handle: "@arjun_lifts",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
    rating: 5,
    review:
      "Been training for 8 years and I've tried everything from Nike to Gymshark. The ProFlex tights are genuinely the best compression I've worn. They stayed put through a full leg day — squats, leg press, RDLs — zero rolling down. The fabric is thick enough to feel sturdy but not suffocating.",
    productTitle: "ProFlex Compression Tights",
    verified: true,
    date: "2025-02-14",
  },
  {
    id: "rev_002",
    name: "Priya Sharma",
    handle: "@priya_moves",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&q=80",
    rating: 5,
    review:
      "I was skeptical about the squat-proof claim but tested these immediately — genuinely opaque even in light colours. The high waist actually smooths rather than cutting in. Ordered the Chalk White and it's stunning. Already ordered the Sand Grey.",
    productTitle: "FlexMove Leggings",
    verified: true,
    date: "2025-01-28",
  },
  {
    id: "rev_003",
    name: "Vikram Nair",
    handle: "@vikramnair_fit",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    rating: 5,
    review:
      "The AeroFit shorts are EXACTLY what I've wanted for 3 years. Light, ventilated, and the brief liner means I don't need to wear compression under them. Mumbai heat + 2-hour training sessions — stayed completely dry.",
    productTitle: "AeroFit Training Shorts",
    verified: true,
    date: "2025-03-05",
  },
  {
    id: "rev_004",
    name: "Anika Reddy",
    handle: "@anika_active",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    rating: 5,
    review:
      "The CoreLift bra is a revelation. I'm a 34D and medium-high impact support in this price range is usually a myth. This is the real deal. Ran 10km in it, did a HIIT class, zero movement. The Electric Lime colour is absolutely fire.",
    productTitle: "CoreLift Sports Bra",
    verified: true,
    date: "2025-02-20",
  },
  {
    id: "rev_005",
    name: "Rahul Desai",
    handle: "@rahul_strength",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    rating: 4,
    review:
      "PowerDry tee is legit. Super lightweight and it dried within minutes after my chest session. The cut fits well — athletic but not clingy. My only wish is they had more colour options but the Electric Lime looks sick.",
    productTitle: "PowerDry Performance Tee",
    verified: true,
    date: "2025-01-15",
  },
  {
    id: "rev_006",
    name: "Kavya Krishnamurthy",
    handle: "@kavya_training",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80",
    rating: 5,
    review:
      "Ordered the StretchForm Joggers on a whim and they became my most worn piece in my wardrobe. Train in them, wear them to work with a white tee, meet friends at a café. The material is thick without being heavy. Incredible value.",
    productTitle: "StretchForm Joggers",
    verified: true,
    date: "2025-03-10",
  },
];

export const influencers: Influencer[] = [
  {
    id: "inf_001",
    name: "Sahil Kapoor",
    handle: "@sahil.flexes",
    followers: "485K",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&q=80",
    sport: "Powerlifting",
  },
  {
    id: "inf_002",
    name: "Meera Joshi",
    handle: "@meerajoshi_fit",
    followers: "320K",
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=400&q=80",
    sport: "CrossFit",
  },
  {
    id: "inf_003",
    name: "Dev Bhatia",
    handle: "@devtrains",
    followers: "210K",
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&q=80",
    sport: "Functional Fitness",
  },
];
