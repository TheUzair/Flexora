"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice, formatDiscount } from "@/lib/utils";
import { useWishlistStore } from "@/store/uiStore";
import { useCartStore } from "@/store/cartStore";
import { useUIStore } from "@/store/uiStore";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

const labelVariants = {
  "Best Seller": "bg-foreground text-background",
  "New Drop": "bg-accent text-accent-foreground",
  "Sale": "bg-destructive text-white",
};

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { toggleItem, isWishlisted } = useWishlistStore();
  const addItem = useCartStore((s) => s.addItem);
  const { setCartOpen } = useUIStore();
  const wishlisted = isWishlisted(product.id);
  const [hoveredSize, setHoveredSize] = useState<string | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [imageIndex, setImageIndex] = useState(0);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Use first available variant
    const variant = product.variants.find((v) => v.inventory > 0);
    if (!variant) {
      toast.error("Out of stock");
      return;
    }

    addItem({
      productId: product.id,
      variantId: variant.id,
      title: product.title,
      image: product.images[0].url,
      size: variant.size,
      color: variant.color,
      price: product.price,
      compareAtPrice: product.compareAtPrice,
      quantity: 1,
      slug: product.slug,
      tags: product.tags,
      label: product.label,
    });

    toast.success(`${product.title} added to cart`, {
      action: {
        label: "View Cart",
        onClick: () => setCartOpen(true),
      },
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product.id);
    if (!wishlisted) {
      toast.success("Added to wishlist");
    }
  };

  const discount = product.compareAtPrice
    ? formatDiscount(product.compareAtPrice, product.price)
    : 0;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block focus-ring rounded-lg overflow-hidden"
    >
      <div className="relative aspect-3/4 overflow-hidden bg-muted rounded-lg">
        <Image
          src={product.images[imageIndex]?.url ?? product.images[0].url}
          alt={product.images[imageIndex]?.alt ?? product.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority={priority}
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAABAAEDASIAAhEBAxEB/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAUAQEAAAAAAAAAAAAAAAAAAAAA/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8AJQAB/9k="
        />

        {/* Labels */}
        {product.label && (
          <div className="absolute top-2.5 left-2.5">
            <Badge className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5", labelVariants[product.label])}>
              {product.label}
            </Badge>
          </div>
        )}

        {/* Discount badge */}
        {discount > 0 && (
          <div className="absolute top-2.5 right-2.5">
            <Badge variant="destructive" className="text-[10px] font-bold">
              -{discount}%
            </Badge>
          </div>
        )}

        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          className={cn(
            "absolute top-2.5 right-2.5 p-2 rounded-full transition-all duration-200 focus-ring",
            discount > 0 ? "top-10" : "top-2.5",
            wishlisted
              ? "bg-foreground text-background"
              : "bg-background/80 backdrop-blur-sm text-foreground opacity-0 group-hover:opacity-100"
          )}
          aria-label={wishlisted ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
        >
          <Heart className={cn("h-3.5 w-3.5", wishlisted && "fill-current")} />
        </button>

        {/* Second image on hover – for on-body shot */}
        {product.images[1] && (
          <Image
            src={product.images[1].url}
            alt={product.images[1].alt}
            fill
            className="object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        )}

        {/* Size hover preview */}
        <div className="absolute bottom-0 left-0 right-0 bg-background/90 backdrop-blur-sm translate-y-full group-hover:translate-y-0 transition-transform duration-300 p-3">
          <div className="flex items-center gap-1.5 flex-wrap justify-center mb-2">
            {product.sizes.slice(0, 6).map((size) => {
              const hasInventory = product.variants.some(
                (v) => v.size === size && v.inventory > 0
              );
              return (
                <button
                  key={size}
                  onMouseEnter={() => setHoveredSize(size)}
                  onMouseLeave={() => setHoveredSize(null)}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    if (!hasInventory) return;
                    const variant = product.variants.find(
                      (v) => v.size === size && v.inventory > 0
                    );
                    if (!variant) return;
                    addItem({
                      productId: product.id,
                      variantId: variant.id,
                      title: product.title,
                      image: product.images[0].url,
                      size: variant.size,
                      color: variant.color,
                      price: product.price,
                      compareAtPrice: product.compareAtPrice,
                      quantity: 1,
                      slug: product.slug,
                      tags: product.tags,
                      label: product.label,
                    });
                    toast.success(`Size ${size} added to cart`);
                    setCartOpen(true);
                  }}
                  className={cn(
                    "text-[10px] font-semibold px-2 py-1 border rounded transition-colors",
                    !hasInventory
                      ? "opacity-30 cursor-not-allowed border-border"
                      : hoveredSize === size
                        ? "bg-accent text-accent-foreground border-accent"
                        : "border-border hover:border-accent"
                  )}
                  disabled={!hasInventory}
                >
                  {size}
                </button>
              );
            })}
          </div>
          <button
            onClick={handleQuickAdd}
            className="w-full flex items-center justify-center gap-1.5 bg-accent text-accent-foreground text-xs font-semibold py-2 rounded-md hover:bg-accent/90 transition-colors uppercase tracking-wide"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Quick Add
          </button>
        </div>
      </div>

      {/* Product info */}
      <div className="mt-3 space-y-1">
        <h3 className="font-medium text-sm leading-tight group-hover:text-accent transition-colors">
          {product.title}
        </h3>
        <p className="text-xs text-muted-foreground">{product.subtitle}</p>
        <div className="flex items-center gap-2">
          <span className="font-heading font-semibold text-sm">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
        {/* Colors */}
        <div className="flex items-center gap-1 mt-1">
          {product.colors.map((color) => (
            <div
              key={color.name}
              className="w-3 h-3 rounded-full border border-border/50"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
          <span className="text-[10px] text-muted-foreground ml-1">
            {product.colors.length} color{product.colors.length > 1 ? "s" : ""}
          </span>
        </div>
        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "h-2.5 w-2.5",
                  i < Math.floor(product.rating)
                    ? "fill-accent text-accent"
                    : "text-muted-foreground/30"
                )}
              />
            ))}
          </div>
          <span className="text-[10px] text-muted-foreground">
            ({product.reviewCount})
          </span>
        </div>
      </div>
    </Link>
  );
}
