import type { Discount } from "@/types";
import type { CartItem } from "@/types";

export const discounts: Discount[] = [
  {
    code: "FLEX15",
    type: "percentage",
    value: 15,
    minOrderValue: 999,
    description: "15% off your order (min ₹999)",
  },
  {
    code: "FREESHIP",
    type: "shipping",
    value: 100,
    description: "Free shipping on your order",
  },
  {
    code: "BUNDLE20",
    type: "percentage",
    value: 20,
    minItems: 2,
    description: "20% off when you buy 2+ items",
  },
  {
    code: "NEWDROP10",
    type: "percentage",
    value: 10,
    applicableTags: ["new-drop"],
    description: "10% off on New Drop products",
  },
];

export function validateDiscount(
  code: string,
  items: CartItem[],
  subtotal: number
): { valid: boolean; discount?: Discount; error?: string } {
  const discount = discounts.find(
    (d) => d.code.toUpperCase() === code.toUpperCase()
  );

  if (!discount) {
    return { valid: false, error: "Invalid discount code. Please try again." };
  }

  if (discount.minOrderValue && subtotal < discount.minOrderValue) {
    return {
      valid: false,
      error: `This code requires a minimum order of ₹${discount.minOrderValue}.`,
    };
  }

  if (discount.minItems) {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    if (totalItems < discount.minItems) {
      return {
        valid: false,
        error: `Add ${discount.minItems - totalItems} more item(s) to use this code.`,
      };
    }
  }

  if (discount.applicableTags && discount.applicableTags.length > 0) {
    const hasApplicableItem = items.some((item) =>
      item.tags?.some((tag) => discount.applicableTags!.includes(tag))
    );
    if (!hasApplicableItem) {
      return {
        valid: false,
        error: "This code applies only to New Drop products. Add a New Drop item to your cart.",
      };
    }
  }

  return { valid: true, discount };
}

export function calculateDiscountAmount(
  discount: Discount,
  items: CartItem[],
  subtotal: number
): number {
  if (discount.type === "shipping") {
    return 0; // handled separately
  }

  if (discount.applicableTags && discount.applicableTags.length > 0) {
    const applicableSubtotal = items
      .filter((item) => item.tags?.some((tag) => discount.applicableTags!.includes(tag)))
      .reduce((sum, item) => sum + item.price * item.quantity, 0);
    return Math.round((applicableSubtotal * discount.value) / 100);
  }

  if (discount.type === "percentage") {
    return Math.round((subtotal * discount.value) / 100);
  }

  return discount.value;
}
