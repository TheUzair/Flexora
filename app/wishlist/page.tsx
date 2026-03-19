"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWishlistStore } from "@/store/uiStore";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

export default function WishlistPage() {
  const { items } = useWishlistStore();

  const wishlistProducts = useMemo(
    () => items.map((id) => products.find((p) => p.id === id)).filter(Boolean),
    [items]
  ) as typeof products;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 md:py-14">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="font-heading font-black text-4xl md:text-5xl">
            My Wishlist
          </h1>
          <p className="text-muted-foreground mt-2">
            {wishlistProducts.length}{" "}
            {wishlistProducts.length === 1 ? "item" : "items"} saved
          </p>
        </div>
        {wishlistProducts.length > 0 && (
          <Link
            href="/collections"
            className="text-sm text-accent hover:underline font-semibold"
          >
            Continue Shopping →
          </Link>
        )}
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-20 h-20 rounded-full bg-muted/30 border border-border flex items-center justify-center mb-6">
            <Heart className="h-10 w-10 text-muted-foreground/40" />
          </div>
          <h2 className="font-heading font-bold text-2xl mb-3">
            Your wishlist is empty
          </h2>
          <p className="text-muted-foreground max-w-sm mb-8">
            Save your favourite FLEXORA styles here for later. Tap the{" "}
            <Heart className="inline h-4 w-4 text-accent mx-0.5" /> on any
            product to add it.
          </p>
          <Button
            asChild
            className="bg-accent text-black hover:bg-accent/90 font-bold"
          >
            <Link href="/collections">
              Shop All Products
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {wishlistProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
