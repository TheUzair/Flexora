import type { Collection } from "@/types";

export const collections: Collection[] = [
  {
    id: "col_001",
    slug: "mens-training",
    title: "Men's Training",
    description: "Engineered for the grind. Performance wear built for men who train hard.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    productCount: 5,
    gender: "men",
  },
  {
    id: "col_002",
    slug: "womens-training",
    title: "Women's Training",
    description: "Designed for strength, built for movement. Training wear that performs as hard as you do.",
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=800&q=80",
    productCount: 4,
    gender: "women",
  },
  {
    id: "col_003",
    slug: "compression-wear",
    title: "Compression Wear",
    description: "Recovery starts during training. FLEXORA compression supports muscles and accelerates recovery.",
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80",
    productCount: 1,
    gender: "unisex",
  },
  {
    id: "col_004",
    slug: "accessories",
    title: "Accessories",
    description: "The details matter. Complete your kit with FLEXORA performance accessories.",
    image: "https://images.unsplash.com/photo-1620188467120-5042ed1eb5da?w=800&q=80",
    productCount: 1,
    gender: "unisex",
  },
];

export const getCollectionBySlug = (slug: string) =>
  collections.find((c) => c.slug === slug);
