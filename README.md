# FLEXORA — Premium Athleisure & Fitness Wear

> **Built for the Grind.** Premium performance wear for athletes who don't settle.

**Live Demo → [https://flexora-two.vercel.app](https://flexora-two.vercel.app)**

FLEXORA is a production-ready, Shopify-inspired e-commerce storefront for a premium athleisure brand targeting urban gym-goers across India and internationally. Built with a dark-mode-first aesthetic, kinetic typography, and a performance-obsessed brand identity.

---

## Tech Stack

| Layer           | Technology                                        |
| --------------- | ------------------------------------------------- |
| Framework       | Next.js 15 (App Router)                           |
| Language        | TypeScript                                        |
| Styling         | Tailwind CSS v4 + ShadCN UI (Radix primitives)    |
| State           | Zustand (cart + UI) with localStorage persistence |
| Server State    | TanStack React Query + Axios                      |
| Forms           | React Hook Form + Zod                             |
| Animations      | Framer Motion                                     |
| Toast           | Sonner                                            |
| Icons           | Lucide React                                      |
| Variant Styling | class-variance-authority + clsx + tailwind-merge  |

---

## Brand Identity

| Token        | Value                   | Usage                          |
| ------------ | ----------------------- | ------------------------------ |
| Primary      | `#0A0A0A` Matte Black   | 60% — backgrounds, cards       |
| Secondary    | `#F0EDE8` Chalk White   | 30% — text, surfaces           |
| Accent       | `#E8FF00` Electric Lime | 10% — CTAs, badges, highlights |
| Heading font | Space Grotesk           | All headings                   |
| Body font    | Inter                   | Body copy, UI                  |

---

## Features

### Storefront

- Dark-mode-first with light mode toggle
- Framer Motion page transitions and scroll-triggered reveals
- Sticky responsive navbar with cart badge
- Announcement bar with promotional messaging
- Scrolling marquee ticker
- Full homepage with 12 structured sections

### Product Catalogue (8 Products)

- ProFlex Compression Tights Men — ₹1,299
- AeroFit Training Shorts Men — ₹899
- CoreLift Sports Bra Women — ₹799
- FlexMove Leggings Women — ₹1,099
- PowerDry Performance Tee Men — ₹649
- StretchForm Joggers Unisex — ₹1,199
- GripMax Gym Gloves — ₹499
- EliteCore Full Zip Hoodie Unisex — ₹1,799

Each product includes: size variants (XS–XXL), colour variants (2–3), product labels (Best Seller / New Drop / Sale), benefit-led descriptions, and collection mapping.

### Cart & Checkout

- Slide-out cart drawer with item list, subtotal, and upsell row
- Full Zustand cart state (add / remove / update qty / clear) persisted to localStorage
- Discount code validation (FLEX15, FREESHIP, BUNDLE20, NEWDROP10)
- Free shipping above ₹1,499
- Mock checkout with address form (name, email, phone, address, pincode, state)
- Order confirmation screen with order number

### PDP (Product Detail Page)

- Image gallery with hero / detail / on-body / lifestyle slots
- Size selector with size guide modal (XS–XXL, cm + inches)
- Colour picker
- Sticky Add-to-Cart bar on scroll
- "Notify Me" out-of-stock CTA (captured via API route)
- Recently viewed products strip
- Fabric technology accordion

### Other Pages

- `/collections` — all collections grid
- `/collections/[slug]` — filtered + sortable product grid with skeleton loaders
- `/wishlist` — heart-icon wishlist, persisted to localStorage
- `/pages/contact`, `/pages/privacy`, `/pages/terms`, `/pages/shipping`, `/pages/size-guide`

### Discount Codes

| Code        | Type          | Details                   |
| ----------- | ------------- | ------------------------- |
| `FLEX15`    | 15% off       | Min order ₹999            |
| `FREESHIP`  | Free shipping | Waives shipping fee       |
| `BUNDLE20`  | 20% off       | Requires 2+ items         |
| `NEWDROP10` | 10% off       | On New Drop products only |

---

## Project Structure

```
flexora/
├── app/                    # Next.js App Router routes + layouts
│   ├── api/                # API routes (products, collections, orders, discount, newsletter, notify-me)
│   ├── checkout/           # Checkout + confirmation pages
│   ├── collections/        # Collections listing + [slug] page
│   ├── products/[slug]/    # Product detail page
│   ├── wishlist/           # Wishlist page
│   └── pages/              # Static info pages
├── components/
│   ├── cart/               # CartDrawer
│   ├── home/               # All 12 homepage section components
│   ├── layout/             # Navbar, Footer, AnnouncementBar, MobileNav
│   ├── pdp/                # ProductDetailClient, SizeGuideModal, NotifyMe, StickyATC, RecentlyViewed
│   ├── product/            # ProductCard, CollectionGrid, ProductCardSkeleton
│   └── ui/                 # ShadCN UI primitives
├── data/                   # Mock product, collection, testimonial JSON
├── hooks/                  # React Query hooks (useProducts, useProduct, useDiscount)
├── lib/                    # utils (formatPrice, cn, validateDiscount, indiaStates)
├── store/                  # Zustand slices (cartStore, uiStore)
├── types/                  # All TypeScript interfaces
└── public/                 # Static assets
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm / yarn / pnpm

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## Environment Variables

No external API keys are required — all product data is mocked. For production you would add:

```env
NEXT_PUBLIC_SITE_URL=https://flexora-two.vercel.app
```

---

## Deployment

### Live URL

**[https://flexora-two.vercel.app](https://flexora-two.vercel.app)**

### Vercel (Recommended)

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the GitHub repo
4. Framework preset: **Next.js** (auto-detected)
5. Click **Deploy** — no environment variables needed for the mock version

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

---

## License

This project is licensed under the [MIT License](LICENSE).

---

_Made with sweat in India 🇮🇳_
