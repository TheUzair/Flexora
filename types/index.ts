export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  type: "hero" | "detail" | "on-body" | "lifestyle";
}

export interface ProductVariant {
  id: string;
  size: string;
  color: string;
  colorHex: string;
  inventory: number;
  sku: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  images: ProductImage[];
  variants: ProductVariant[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  collections: string[];
  tags: string[];
  vendor: string;
  label?: "Best Seller" | "New Drop" | "Sale";
  inStock: boolean;
  totalInventory: number;
  metaTitle: string;
  metaDescription: string;
  rating: number;
  reviewCount: number;
  features: string[];
  fabricTech: string[];
}

export interface Collection {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  productCount: number;
  gender: "men" | "women" | "unisex";
}

export interface CartItem {
  productId: string;
  variantId: string;
  title: string;
  image: string;
  size: string;
  color: string;
  price: number;
  compareAtPrice?: number;
  quantity: number;
  slug: string;
  tags: string[];
  label?: string;
}

export interface Cart {
  items: CartItem[];
  discountCode?: string;
  discountAmount: number;
  discountType?: "percentage" | "fixed" | "shipping";
}

export interface Discount {
  code: string;
  type: "percentage" | "fixed" | "shipping";
  value: number;
  minOrderValue?: number;
  minItems?: number;
  applicableTags?: string[];
  description: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  subtotal: number;
  discountAmount: number;
  shippingCost: number;
  total: number;
  customerName: string;
  customerEmail: string;
  address: string;
  pincode: string;
  phone: string;
  status: "confirmed" | "processing" | "shipped" | "delivered";
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  rating: number;
  review: string;
  productTitle: string;
  verified: boolean;
  date: string;
}

export interface Influencer {
  id: string;
  name: string;
  handle: string;
  followers: string;
  image: string;
  sport: string;
}

export interface NewsletterSubscriber {
  email: string;
  subscribedAt: string;
}

export interface NotifyMeRequest {
  email: string;
  productId: string;
  variantId: string;
}

export interface CheckoutFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

export type SortOption = "featured" | "price-asc" | "price-desc" | "newest" | "best-seller";

export interface FilterState {
  collections: string[];
  sizes: string[];
  colors: string[];
  priceRange: [number, number];
  label?: string;
  inStock: boolean;
}
