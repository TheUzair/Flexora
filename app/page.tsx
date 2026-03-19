import { HeroSection } from "@/components/home/HeroSection";
import { MarqueeTicker } from "@/components/home/MarqueeTicker";
import { USPRow } from "@/components/home/USPRow";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { BestSellersSection } from "@/components/home/BestSellersSection";
import { BrandStorySection } from "@/components/home/BrandStorySection";
import { FabricTechSection } from "@/components/home/FabricTechSection";
import { ShopTheLookSection } from "@/components/home/ShopTheLookSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { InfluencerSection } from "@/components/home/InfluencerSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FLEXORA — Built for the Grind",
  description:
    "Premium performance wear for athletes who don't settle. Moisture-wicking, 4-way stretch, anti-odor tech. Made for India's climate.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MarqueeTicker />
      <USPRow />
      <FeaturedCollections />
      <BestSellersSection />
      <BrandStorySection />
      <FabricTechSection />
      <ShopTheLookSection />
      <TestimonialsSection />
      <InfluencerSection />
      <NewsletterSection />
    </>
  );
}
