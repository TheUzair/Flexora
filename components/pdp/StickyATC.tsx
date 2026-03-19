"use client";

import { useEffect, useRef } from "react";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

interface StickyATCProps {
  productName: string;
  price: number;
  selectedSize: string;
  onAddToCart: () => void;
  triggerRef: React.RefObject<HTMLDivElement | null>;
}

export function StickyATC({
  productName,
  price,
  selectedSize,
  onAddToCart,
  triggerRef,
}: StickyATCProps) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (barRef.current) {
          if (entry.isIntersecting) {
            barRef.current.style.transform = "translateY(100%)";
            barRef.current.style.opacity = "0";
          } else {
            barRef.current.style.transform = "translateY(0)";
            barRef.current.style.opacity = "1";
          }
        }
      },
      { threshold: 0 }
    );

    observer.observe(trigger);
    return () => observer.disconnect();
  }, [triggerRef]);

  return (
    <div
      ref={barRef}
      className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-t border-border transition-all duration-300"
      style={{ transform: "translateY(100%)", opacity: 0 }}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="hidden sm:block min-w-0">
          <p className="font-heading font-bold text-sm truncate">{productName}</p>
          <p className="text-accent font-bold text-sm">{formatPrice(price)}</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {selectedSize && (
            <span className="text-sm text-muted-foreground hidden sm:block">
              Size: <strong>{selectedSize}</strong>
            </span>
          )}
          <Button
            onClick={onAddToCart}
            className="w-full sm:w-auto bg-accent text-black hover:bg-accent/90 font-bold"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add to Cart — {formatPrice(price)}
          </Button>
        </div>
      </div>
    </div>
  );
}
