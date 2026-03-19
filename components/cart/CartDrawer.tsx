"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useUIStore } from "@/store/uiStore";
import { useCartStore } from "@/store/cartStore";
import { formatPrice, FREE_SHIPPING_THRESHOLD } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Minus, Plus, X, ShoppingBag, Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useDiscount } from "@/hooks/useDiscount";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";
import { products } from "@/data/products";

export function CartDrawer() {
  const { isCartOpen, setCartOpen } = useUIStore();
  const {
    items,
    removeItem,
    updateQuantity,
    subtotal,
    shippingCost,
    discountAmount,
    discountCode,
    appliedDiscount,
    removeDiscount,
    total,
    itemCount,
    isFreeShipping,
  } = useCartStore();

  const [discountInput, setDiscountInput] = useState("");
  const discountMutation = useDiscount();

  const sub = subtotal();
  const ship = shippingCost();
  const tot = total();
  const count = itemCount();

  const handleApplyDiscount = () => {
    if (!discountInput.trim()) {
      toast.error("Please enter a discount code");
      return;
    }
    discountMutation.mutate({
      code: discountInput.trim().toUpperCase(),
      items,
      subtotal: sub,
    });
    setDiscountInput("");
  };

  // Upsell: suggest GripMax Gloves if training item in cart
  const hasTrainingItem = items.some((i) => i.tags?.some((t) => ["gym", "performance", "compression"].includes(t)));
  const gripMaxInCart = items.some((i) => i.productId === "prod_007");
  const gripMaxProduct = products.find((p) => p.id === "prod_007");
  const showUpsell = hasTrainingItem && !gripMaxInCart && gripMaxProduct;

  const shippingProgress = Math.min((sub / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const amountToFreeShip = Math.max(FREE_SHIPPING_THRESHOLD - sub, 0);

  return (
    <Sheet open={isCartOpen} onOpenChange={setCartOpen}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md flex flex-col p-0 bg-card border-l border-border"
        aria-label="Shopping cart"
      >
        <SheetHeader className="px-4 py-4 border-b border-border">
          <SheetTitle className="font-heading font-bold flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Your Cart ({count} {count === 1 ? "item" : "items"})
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8 text-center">
            <ShoppingBag className="h-12 w-12 text-muted-foreground/30" />
            <div>
              <p className="font-heading font-semibold text-lg">Your cart is empty</p>
              <p className="text-sm text-muted-foreground mt-1">
                Add some gear to get started.
              </p>
            </div>
            <Button
              variant="default"
              onClick={() => setCartOpen(false)}
              asChild
              className="mt-2"
            >
              <Link href="/collections">Shop Now</Link>
            </Button>
          </div>
        ) : (
          <>
            {/* Free shipping progress */}
            {!isFreeShipping && (
              <div className="px-4 py-3 bg-muted/30">
                {amountToFreeShip > 0 ? (
                  <p className="text-xs text-muted-foreground">
                    Add{" "}
                    <span className="font-semibold text-foreground">
                      {formatPrice(amountToFreeShip)}
                    </span>{" "}
                    more for free shipping
                  </p>
                ) : (
                  <p className="text-xs font-semibold text-accent-foreground">
                    🎉 You qualify for free shipping!
                  </p>
                )}
                <div className="mt-2 h-1.5 bg-border rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent transition-all duration-500"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Cart items */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {items.map((item) => (
                <div key={item.variantId} className="flex gap-3">
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={() => setCartOpen(false)}
                    className="shrink-0 rounded-md overflow-hidden"
                  >
                    <div className="relative w-20 h-24 bg-muted">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={() => setCartOpen(false)}
                          className="font-medium text-sm hover:text-accent transition-colors line-clamp-2"
                        >
                          {item.title}
                        </Link>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {item.size} / {item.color}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.variantId)}
                        className="shrink-0 text-muted-foreground hover:text-destructive transition-colors p-0.5 focus-ring rounded"
                        aria-label={`Remove ${item.title}`}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-border rounded-md">
                        <button
                          onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                          className="p-1.5 hover:text-accent transition-colors focus-ring"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-sm font-medium w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                          className="p-1.5 hover:text-accent transition-colors focus-ring"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                        {item.compareAtPrice && (
                          <p className="text-xs text-muted-foreground line-through">
                            {formatPrice(item.compareAtPrice * item.quantity)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Upsell */}
              {showUpsell && gripMaxProduct && (
                <div className="border border-accent/30 rounded-lg p-3 bg-accent/5">
                  <p className="text-xs font-semibold text-accent mb-2 uppercase tracking-wide">
                    You might also need
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-14 rounded overflow-hidden bg-muted shrink-0">
                      <Image
                        src={gripMaxProduct.images[0].url}
                        alt={gripMaxProduct.title}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium line-clamp-1">{gripMaxProduct.title}</p>
                      <p className="text-xs text-muted-foreground">{formatPrice(gripMaxProduct.price)}</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="shrink-0 text-xs border-accent/50 hover:bg-accent hover:text-accent-foreground"
                      asChild
                    >
                      <Link href={`/products/${gripMaxProduct.slug}`} onClick={() => setCartOpen(false)}>
                        Add
                      </Link>
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Discount code */}
            <div className="px-4 py-3 border-t border-border">
              {appliedDiscount ? (
                <div className="flex items-center justify-between bg-accent/10 border border-accent/30 rounded-md px-3 py-2">
                  <div className="flex items-center gap-2">
                    <Tag className="h-3.5 w-3.5 text-accent" />
                    <span className="text-sm font-medium text-accent">{appliedDiscount.code}</span>
                    <span className="text-xs text-muted-foreground">— {appliedDiscount.description}</span>
                  </div>
                  <button
                    onClick={removeDiscount}
                    className="text-muted-foreground hover:text-destructive transition-colors"
                    aria-label="Remove discount"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Input
                    placeholder="Discount code"
                    value={discountInput}
                    onChange={(e) => setDiscountInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleApplyDiscount()}
                    className="text-sm h-9"
                    aria-label="Discount code"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleApplyDiscount}
                    disabled={discountMutation.isPending}
                    className="h-9 shrink-0"
                  >
                    Apply
                  </Button>
                </div>
              )}
            </div>

            {/* Order summary */}
            <div className="px-4 py-4 border-t border-border space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatPrice(sub)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-accent">Discount ({discountCode})</span>
                  <span className="text-accent">−{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span>
                  {ship === 0 ? (
                    <span className="text-accent font-medium">FREE</span>
                  ) : (
                    formatPrice(ship)
                  )}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between font-heading font-bold text-lg">
                <span>Total</span>
                <span>{formatPrice(tot)}</span>
              </div>
              <Button
                className="w-full mt-2 bg-accent text-accent-foreground hover:bg-accent/90 font-heading font-semibold uppercase tracking-wider"
                size="lg"
                asChild
              >
                <Link href="/checkout" onClick={() => setCartOpen(false)}>
                  Checkout
                </Link>
              </Button>
              <Button
                variant="ghost"
                className="w-full text-muted-foreground text-sm"
                onClick={() => setCartOpen(false)}
                asChild
              >
                <Link href="/collections">Continue Shopping</Link>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
