"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  ShoppingCart,
  Star,
  ChevronRight,
  Package,
  RefreshCw,
  Shield,
  Truck,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useCartStore } from "@/store/cartStore";
import { useUIStore, useWishlistStore, useRecentlyViewedStore } from "@/store/uiStore";
import { formatPrice } from "@/lib/utils";
import { SizeGuideModal } from "./SizeGuideModal";
import { NotifyMe } from "./NotifyMe";
import { StickyATC } from "./StickyATC";
import { RecentlyViewed } from "./RecentlyViewed";
import { ProductCard } from "../product/ProductCard";
import type { Product, ProductVariant } from "@/types";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name ?? "");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  const addToCartTriggerRef = useRef<HTMLDivElement>(null);
  const addItem = useCartStore((s) => s.addItem);
  const setCartOpen = useUIStore((s) => s.setCartOpen);
  const { toggleItem, isWishlisted } = useWishlistStore();
  const addSlug = useRecentlyViewedStore((s) => s.addSlug);

  const wishlisted = isWishlisted(product.id);

  useEffect(() => {
    addSlug(product.slug);
  }, [product.slug, addSlug]);

  // Get variant for current color + size combo
  const getVariant = useCallback(
    (color: string, size: string): ProductVariant | undefined =>
      product.variants.find((v) => v.color === color && v.size === size),
    [product.variants]
  );

  // Sizes available for selected color
  const availableSizesForColor = product.sizes.filter((size) => {
    const variant = getVariant(selectedColor, size);
    return variant !== undefined;
  });

  // Check if selected size + color is in stock
  const selectedVariant = selectedSize
    ? getVariant(selectedColor, selectedSize)
    : undefined;
  const isOutOfStock = selectedVariant ? selectedVariant.inventory === 0 : false;

  // Is a size OOS for selected color?
  const isSizeOOS = (size: string) => {
    const v = getVariant(selectedColor, size);
    return v ? v.inventory === 0 : false;
  };

  const isSizeUnavailable = (size: string) =>
    !availableSizesForColor.includes(size);

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Please select a size first.");
      return;
    }
    if (!selectedVariant) {
      toast.error("This variant is not available.");
      return;
    }
    if (isOutOfStock) {
      toast.error("This size is out of stock.");
      return;
    }

    addItem({
      productId: product.id,
      variantId: selectedVariant.id,
      title: product.title,
      image: product.images[0].url,
      size: selectedSize,
      color: selectedColor,
      price: product.price,
      compareAtPrice: product.compareAtPrice,
      quantity,
      slug: product.slug,
      tags: product.tags,
      label: product.label,
    });

    toast.success(`${product.title} (${selectedSize}) added to cart!`);
    setCartOpen(true);
  };

  const discountPercent =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(
        ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
      )
      : null;

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          {product.collections[0] && (
            <>
              <Link
                href={`/collections/${product.collections[0]}`}
                className="hover:text-foreground transition-colors capitalize"
              >
                {product.collections[0].replace(/-/g, " ")}
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
            </>
          )}
          <span className="text-foreground truncate max-w-200px">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-14">
          {/* ─── Image Gallery ─── */}
          <div className="flex flex-col-reverse md:flex-row gap-3">
            {/* Thumbnails */}
            <div className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-y-auto md:max-h-600px shrink-0">
              {product.images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImageIndex(i)}
                  className={`relative w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${selectedImageIndex === i
                    ? "border-accent"
                    : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  aria-label={img.alt}
                >
                  <Image
                    src={img.url}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 relative aspect-3/4 rounded-2xl overflow-hidden bg-muted">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={product.images[selectedImageIndex]?.url ?? product.images[0].url}
                    alt={product.images[selectedImageIndex]?.alt ?? product.title}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </motion.div>
              </AnimatePresence>
              {/* Label badge */}
              {product.label && (
                <div className="absolute top-4 left-4">
                  <Badge
                    className={
                      product.label === "Sale"
                        ? "bg-red-500 text-white"
                        : product.label === "New Drop"
                          ? "bg-accent text-black"
                          : "bg-primary text-primary-foreground"
                    }
                  >
                    {product.label}
                  </Badge>
                </div>
              )}
              {/* Wishlist on image */}
              <button
                onClick={() => toggleItem(product.id)}
                className="absolute top-4 right-4 p-2 rounded-full bg-background/80 backdrop-blur-sm border border-border hover:border-accent transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart
                  className={`h-4 w-4 transition-colors ${wishlisted ? "fill-accent stroke-accent" : "stroke-foreground"
                    }`}
                />
              </button>
            </div>
          </div>

          {/* ─── Product Info ─── */}
          <div className="flex flex-col">
            {/* Title & Rating */}
            <div>
              <p className="text-sm text-accent font-semibold uppercase tracking-widest mb-1">
                {product.vendor}
              </p>
              <h1 className="font-heading font-black text-3xl md:text-4xl leading-tight">
                {product.title}
              </h1>
              <p className="text-muted-foreground mt-1">{product.subtitle}</p>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-3">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < Math.round(product.rating)
                        ? "fill-accent text-accent"
                        : "fill-muted text-muted"
                        }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold">{product.rating.toFixed(1)}</span>
                <span className="text-sm text-muted-foreground">
                  ({product.reviewCount} reviews)
                </span>
              </div>
            </div>

            <Separator className="my-5" />

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="font-heading font-black text-3xl text-accent">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-xl text-muted-foreground line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
              {discountPercent && (
                <Badge className="bg-green-500/15 text-green-500 border-green-500/20">
                  {discountPercent}% OFF
                </Badge>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Inclusive of all taxes · Free shipping on orders over ₹1499
            </p>

            <Separator className="my-5" />

            {/* Color Selector */}
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-semibold">Color:</span>
                <span className="text-sm text-muted-foreground">{selectedColor}</span>
              </div>
              <div className="flex gap-2 flex-wrap">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => {
                      setSelectedColor(color.name);
                      setSelectedSize(""); // reset size on color change
                    }}
                    className={`relative w-8 h-8 rounded-full border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${selectedColor === color.name
                      ? "border-accent scale-110"
                      : "border-transparent hover:border-muted-foreground"
                      }`}
                    style={{ backgroundColor: color.hex }}
                    aria-label={color.name}
                    title={color.name}
                  >
                    {selectedColor === color.name && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <Check
                          className="h-3.5 w-3.5"
                          style={{
                            color:
                              color.hex.toLowerCase() === "#f0ede8" ||
                                color.hex.toLowerCase() === "#ffffff"
                                ? "#000"
                                : "#fff",
                          }}
                        />
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold">
                  Size:{" "}
                  {selectedSize && (
                    <span className="text-muted-foreground font-normal">{selectedSize}</span>
                  )}
                </span>
                <SizeGuideModal />
              </div>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size) => {
                  const unavailable = isSizeUnavailable(size);
                  const oos = !unavailable && isSizeOOS(size);
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      onClick={() => !unavailable && setSelectedSize(size)}
                      disabled={unavailable}
                      className={`relative min-w-12 h-10 px-3 rounded-lg border text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${unavailable
                        ? "border-border text-muted-foreground/40 cursor-not-allowed opacity-40 line-through"
                        : isSelected
                          ? "border-accent bg-accent text-black"
                          : oos
                            ? "border-border text-muted-foreground hover:border-muted-foreground"
                            : "border-border hover:border-accent"
                        }`}
                      aria-label={`Size ${size}${oos ? " - Out of stock" : ""}`}
                    >
                      {size}
                      {oos && !unavailable && (
                        <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-red-500" />
                      )}
                    </button>
                  );
                })}
              </div>
              {selectedSize && !isOutOfStock && selectedVariant && (
                <p className="text-xs text-green-500 mt-2">
                  ✓ {selectedVariant.inventory > 10
                    ? "In stock"
                    : `Only ${selectedVariant.inventory} left`}
                </p>
              )}
            </div>

            {/* Notify Me if OOS */}
            {selectedSize && isOutOfStock && (
              <div className="mb-5">
                <NotifyMe
                  productId={product.id}
                  productName={product.title}
                  size={selectedSize}
                />
              </div>
            )}

            {/* Quantity + Add to Cart */}
            <div ref={addToCartTriggerRef} className="flex gap-3 mb-5">
              <div className="flex items-center border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-12 flex items-center justify-center hover:bg-muted transition-colors"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="w-10 h-12 flex items-center justify-center font-bold text-sm">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="w-10 h-12 flex items-center justify-center hover:bg-muted transition-colors"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <Button
                onClick={handleAddToCart}
                disabled={isOutOfStock && !!selectedSize}
                className="flex-1 h-12 bg-accent text-black hover:bg-accent/90 font-bold text-base transition-all"
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                {isOutOfStock && selectedSize
                  ? "Out of Stock"
                  : "Add to Cart"}
              </Button>
              <button
                onClick={() => toggleItem(product.id)}
                className="w-12 h-12 flex items-center justify-center border border-border rounded-xl hover:border-accent transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart
                  className={`h-5 w-5 transition-colors ${wishlisted ? "fill-accent stroke-accent" : "stroke-foreground"
                    }`}
                />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-2 gap-2 mb-6">
              {[
                { icon: Truck, text: "Free shipping over ₹1499" },
                { icon: RefreshCw, text: "30-day easy returns" },
                { icon: Shield, text: "1-year quality guarantee" },
                { icon: Package, text: "Dispatched in 24h" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Icon className="h-3.5 w-3.5 text-accent shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            {/* Fabric Tech */}
            {product.fabricTech?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {product.fabricTech.map((tech) => (
                  <Badge
                    key={tech}
                    variant="outline"
                    className="text-xs border-accent/30 text-accent"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            )}

            {/* Accordions */}
            <Accordion defaultValue={["description"]}>
              <AccordionItem value="description">
                <AccordionTrigger className="text-sm font-semibold">
                  Description
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                  {product.description}
                </AccordionContent>
              </AccordionItem>

              {product.features?.length > 0 && (
                <AccordionItem value="features">
                  <AccordionTrigger className="text-sm font-semibold">
                    Features
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-2">
                      {product.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="text-accent font-bold shrink-0">✓</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              )}

              <AccordionItem value="shipping">
                <AccordionTrigger className="text-sm font-semibold">
                  Shipping & Returns
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground space-y-2">
                  <p><strong className="text-foreground">Standard Delivery:</strong> 4–7 business days · ₹99</p>
                  <p><strong className="text-foreground">Express Delivery:</strong> 1–2 business days · ₹199</p>
                  <p><strong className="text-foreground">Free Shipping:</strong> On orders above ₹1499</p>
                  <p><strong className="text-foreground">Returns:</strong> 30-day easy returns on unworn items with original tags.</p>
                  <Link href="/pages/shipping" className="text-accent hover:underline text-xs">
                    Full Shipping Policy →
                  </Link>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="care">
                <AccordionTrigger className="text-sm font-semibold">
                  Care Instructions
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground space-y-1">
                  <p>• Machine wash cold (30°C) with similar colours</p>
                  <p>• Do not bleach or dry clean</p>
                  <p>• Tumble dry low or lay flat to dry</p>
                  <p>• Do not iron directly on prints or logos</p>
                  <p>• Wash inside out to preserve colour and fabric technology</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {/* ─── Related Products ─── */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 pt-10 border-t border-border">
            <div className="flex items-end justify-between mb-6">
              <h2 className="font-heading font-bold text-2xl md:text-3xl">
                You May Also Like
              </h2>
              <Link
                href="/collections"
                className="text-sm text-accent hover:underline font-semibold"
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* ─── Recently Viewed ─── */}
        <RecentlyViewed currentSlug={product.slug} />
      </div>

      {/* Sticky ATC */}
      <StickyATC
        productName={product.title}
        price={product.price}
        selectedSize={selectedSize}
        onAddToCart={handleAddToCart}
        triggerRef={addToCartTriggerRef}
      />
    </>
  );
}
