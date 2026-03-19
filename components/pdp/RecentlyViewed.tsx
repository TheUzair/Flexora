"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo } from "react";
import { useRecentlyViewedStore } from "@/store/uiStore";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { Product } from "@/types";

interface RecentlyViewedProps {
  currentSlug: string;
}

export function RecentlyViewed({ currentSlug }: RecentlyViewedProps) {
  const { slugs } = useRecentlyViewedStore();

  const items: Product[] = useMemo(() => {
    return slugs
      .filter((s) => s !== currentSlug)
      .map((s) => products.find((p) => p.slug === s))
      .filter(Boolean)
      .slice(0, 4) as Product[];
  }, [slugs, currentSlug]);

  if (!items.length) return null;

  return (
    <section className="mt-16 pt-10 border-t border-border">
      <h2 className="font-heading font-bold text-2xl mb-6">
        Recently Viewed
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((product) => {
          const image = product.images[0];
          const hasDiscount =
            product.compareAtPrice &&
            product.compareAtPrice > product.price;

          return (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group block"
            >
              <div className="aspect-3/4 relative rounded-lg overflow-hidden bg-muted mb-2">
                <Image
                  src={image.url}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>

              <p className="text-sm font-semibold truncate">
                {product.title}
              </p>

              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-sm font-bold text-accent">
                  {formatPrice(product.price)}
                </span>

                {hasDiscount && (
                  <span className="text-xs text-muted-foreground line-through">
                    {formatPrice(product.compareAtPrice!)}
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}