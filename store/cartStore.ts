"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Discount } from "@/types";
import {
  validateDiscount,
  calculateDiscountAmount,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  discounts as allDiscounts,
} from "@/data/discounts";
import { getShippingCost } from "@/lib/utils";

interface CartState {
  items: CartItem[];
  discountCode: string | undefined;
  appliedDiscount: Discount | undefined;
  discountAmount: number;
  isFreeShipping: boolean;

  // Actions
  addItem: (item: CartItem) => void;
  removeItem: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  clearCart: () => void;
  applyDiscount: (
    code: string
  ) => { success: boolean; message: string };
  removeDiscount: () => void;

  // Computed
  subtotal: () => number;
  shippingCost: () => number;
  total: () => number;
  itemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      discountCode: undefined,
      appliedDiscount: undefined,
      discountAmount: 0,
      isFreeShipping: false,

      addItem: (newItem) => {
        set((state) => {
          const existing = state.items.find(
            (i) => i.variantId === newItem.variantId
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.variantId === newItem.variantId
                  ? { ...i, quantity: i.quantity + newItem.quantity }
                  : i
              ),
            };
          }
          return { items: [...state.items, newItem] };
        });
        // Recalculate discount after adding item
        const state = get();
        if (state.appliedDiscount) {
          const newItems = get().items;
          const newSubtotal = newItems.reduce(
            (sum, i) => sum + i.price * i.quantity,
            0
          );
          const amount = calculateDiscountAmount(
            state.appliedDiscount,
            newItems,
            newSubtotal
          );
          set({ discountAmount: amount });
        }
      },

      removeItem: (variantId) => {
        set((state) => ({
          items: state.items.filter((i) => i.variantId !== variantId),
        }));
      },

      updateQuantity: (variantId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(variantId);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.variantId === variantId ? { ...i, quantity } : i
          ),
        }));
      },

      clearCart: () => {
        set({
          items: [],
          discountCode: undefined,
          appliedDiscount: undefined,
          discountAmount: 0,
          isFreeShipping: false,
        });
      },

      applyDiscount: (code) => {
        const { items } = get();
        const subtotal = items.reduce(
          (sum, i) => sum + i.price * i.quantity,
          0
        );
        const result = validateDiscount(code, items, subtotal);

        if (!result.valid || !result.discount) {
          return { success: false, message: result.error || "Invalid code" };
        }

        const discount = result.discount;
        const amount = calculateDiscountAmount(discount, items, subtotal);
        const isFreeShipping = discount.type === "shipping";

        set({
          discountCode: discount.code,
          appliedDiscount: discount,
          discountAmount: amount,
          isFreeShipping,
        });

        return { success: true, message: discount.description };
      },

      removeDiscount: () => {
        set({
          discountCode: undefined,
          appliedDiscount: undefined,
          discountAmount: 0,
          isFreeShipping: false,
        });
      },

      subtotal: () => {
        return get().items.reduce(
          (sum, i) => sum + i.price * i.quantity,
          0
        );
      },

      shippingCost: () => {
        return getShippingCost(get().subtotal(), get().isFreeShipping);
      },

      total: () => {
        const state = get();
        return state.subtotal() - state.discountAmount + state.shippingCost();
      },

      itemCount: () => {
        return get().items.reduce((sum, i) => sum + i.quantity, 0);
      },
    }),
    {
      name: "flexora-cart",
      partialize: (state) => ({
        items: state.items,
        discountCode: state.discountCode,
        appliedDiscount: state.appliedDiscount,
        discountAmount: state.discountAmount,
        isFreeShipping: state.isFreeShipping,
      }),
    }
  )
);
