"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { ChevronRight, Lock, Tag, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/store/cartStore";
import { formatPrice, indiaStates } from "@/lib/utils";

const checkoutSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Enter a valid email address"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  address: z.string().min(5, "Enter your full address"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(1, "State is required"),
  pincode: z.string().regex(/^\d{6}$/, "Enter a valid 6-digit pincode"),
  country: z.string().min(1, "Country is required"),
});

export default function CheckoutPage() {
  const router = useRouter();
  const {
    items,
    appliedDiscount,
    discountCode,
    discountAmount,
    isFreeShipping,
    subtotal,
    shippingCost,
    total,
    clearCart,
    applyDiscount,
    removeDiscount,
    itemCount,
  } = useCartStore();

  const [couponInput, setCouponInput] = useState("");
  const [applyingCoupon, setApplyingCoupon] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  type SchemaData = z.infer<typeof checkoutSchema>;

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SchemaData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { country: "India" },
  });

  const handleApplyCoupon = () => {
    if (!couponInput.trim()) return;
    setApplyingCoupon(true);
    const result = applyDiscount(couponInput.trim().toUpperCase());
    if (result.success) {
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
    setCouponInput("");
    setApplyingCoupon(false);
  };

  const onSubmit = async (data: z.infer<typeof checkoutSchema>) => {
    if (items.length === 0) {
      toast.error("Your cart is empty.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          customerName: `${data.firstName} ${data.lastName}`,
          items,
          subtotal: subtotal(),
          discountAmount,
          shippingCost: shippingCost(),
          total: total(),
          discountCode,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || err.message || "Order placement failed");
      }

      const { orderNumber } = await res.json();
      clearCart();
      router.push(`/checkout/confirmation?order=${orderNumber}`);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h1 className="font-heading font-black text-4xl mb-4">Your cart is empty</h1>
        <p className="text-muted-foreground mb-8">
          Add some products before checking out.
        </p>
        <Button asChild className="bg-accent text-black hover:bg-accent/90 font-bold">
          <Link href="/collections">Shop Now</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/collections" className="hover:text-foreground transition-colors">
          Cart
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-foreground font-medium">Checkout</span>
      </nav>

      <h1 className="font-heading font-black text-3xl md:text-4xl mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10">
        {/* ─── Form ─── */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Contact */}
          <fieldset className="space-y-4">
            <legend className="font-heading font-bold text-xl mb-4">
              Contact Information
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  placeholder="Arjun"
                  {...register("firstName")}
                  className={errors.firstName ? "border-red-500" : ""}
                />
                {errors.firstName && (
                  <p className="text-xs text-red-500">{errors.firstName.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  placeholder="Sharma"
                  {...register("lastName")}
                  className={errors.lastName ? "border-red-500" : ""}
                />
                {errors.lastName && (
                  <p className="text-xs text-red-500">{errors.lastName.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="arjun@example.com"
                  {...register("email")}
                  className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && (
                  <p className="text-xs text-red-500">{errors.email.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="9876543210"
                  maxLength={10}
                  {...register("phone")}
                  className={errors.phone ? "border-red-500" : ""}
                />
                {errors.phone && (
                  <p className="text-xs text-red-500">{errors.phone.message}</p>
                )}
              </div>
            </div>
          </fieldset>

          <Separator />

          {/* Shipping Address */}
          <fieldset className="space-y-4">
            <legend className="font-heading font-bold text-xl mb-4">
              Shipping Address
            </legend>

            <div className="space-y-1.5">
              <Label htmlFor="address">Address (Street, Building, Area) *</Label>
              <Input
                id="address"
                placeholder="123, MG Road, Indiranagar"
                {...register("address")}
                className={errors.address ? "border-red-500" : ""}
              />
              {errors.address && (
                <p className="text-xs text-red-500">{errors.address.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="city">City *</Label>
                <Input
                  id="city"
                  placeholder="Bengaluru"
                  {...register("city")}
                  className={errors.city ? "border-red-500" : ""}
                />
                {errors.city && (
                  <p className="text-xs text-red-500">{errors.city.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="pincode">Pincode *</Label>
                <Input
                  id="pincode"
                  placeholder="560001"
                  maxLength={6}
                  {...register("pincode")}
                  className={errors.pincode ? "border-red-500" : ""}
                />
                {errors.pincode && (
                  <p className="text-xs text-red-500">{errors.pincode.message}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="state">State *</Label>
                <Select
                  onValueChange={(val) => setValue("state", (val as string) ?? "", { shouldValidate: true })}
                >
                  <SelectTrigger
                    id="state"
                    className={errors.state ? "border-red-500" : ""}
                  >
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent>
                    {indiaStates.map((state) => (
                      <SelectItem key={state} value={state}>
                        {state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.state && (
                  <p className="text-xs text-red-500">{errors.state.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="country">Country</Label>
                <Input
                  id="country"
                  value="India"
                  readOnly
                  className="bg-muted/50 cursor-not-allowed"
                  {...register("country")}
                />
              </div>
            </div>
          </fieldset>

          <Button
            type="submit"
            disabled={submitting}
            className="w-full h-12 bg-accent text-black hover:bg-accent/90 font-bold text-base mt-4"
          >
            <Lock className="h-4 w-4 mr-2" />
            {submitting
              ? "Placing Order…"
              : `Place Order · ${formatPrice(total())}`}
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            By placing your order, you agree to our{" "}
            <Link href="/pages/terms" className="text-accent hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/pages/privacy" className="text-accent hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </form>

        {/* ─── Order Summary ─── */}
        <aside className="space-y-5">
          <div className="border border-border rounded-2xl p-5 space-y-4 sticky top-24">
            <h2 className="font-heading font-bold text-lg">
              Order Summary ({itemCount()} {itemCount() === 1 ? "item" : "items"})
            </h2>

            <div className="max-h-75 overflow-y-auto space-y-3 pr-1 scrollbar-hide">
              {items.map((item) => (
                <div key={item.variantId} className="flex gap-3">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-muted shrink-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                    <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-accent text-black text-[10px] font-bold flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{item.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.color} · {item.size}
                    </p>
                    <p className="text-sm font-bold text-accent">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Separator />

            {/* Coupon */}
            {appliedDiscount ? (
              <div className="flex items-center justify-between p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 text-green-500" />
                  <div>
                    <p className="text-sm font-bold text-green-500">{appliedDiscount.code}</p>
                    <p className="text-xs text-muted-foreground">{appliedDiscount.description}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={removeDiscount}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Remove discount"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Input
                  placeholder="Discount code"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
                  className="h-9 text-sm"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={applyingCoupon || !couponInput}
                  onClick={handleApplyCoupon}
                  className="shrink-0 h-9"
                >
                  Apply
                </Button>
              </div>
            )}

            <Separator />

            {/* Totals */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatPrice(subtotal())}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-green-500">
                  <span>
                    Discount{" "}
                    <Badge variant="outline" className="text-xs ml-1 border-green-500/30">
                      {discountCode}
                    </Badge>
                  </span>
                  <span>−{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>
                  {isFreeShipping || shippingCost() === 0 ? (
                    <span className="text-green-500 font-semibold">FREE</span>
                  ) : (
                    formatPrice(shippingCost())
                  )}
                </span>
              </div>
            </div>

            <Separator />

            <div className="flex justify-between font-heading font-black text-lg">
              <span>Total</span>
              <span className="text-accent">{formatPrice(total())}</span>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <Lock className="h-3 w-3" />
              <span>Secure 256-bit SSL encrypted checkout</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
