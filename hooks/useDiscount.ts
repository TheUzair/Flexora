"use client";

import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";
import { useCartStore } from "@/store/cartStore";
import type { CartItem } from "@/types";
import type { Discount } from "@/types";

interface DiscountResponse {
  valid: boolean;
  discount?: Discount;
  error?: string;
}

export function useDiscount() {
  const { applyDiscount } = useCartStore();

  return useMutation({
    mutationFn: async ({
      code,
      items,
      subtotal,
    }: {
      code: string;
      items: CartItem[];
      subtotal: number;
    }) => {
      const { data } = await axios.post<DiscountResponse>("/api/discount", {
        code,
        items,
        subtotal,
      });
      return data;
    },
    onSuccess: (data, variables) => {
      if (data.valid && data.discount) {
        const result = applyDiscount(variables.code);
        if (result.success) {
          toast.success(`Code applied! ${result.message}`, {
            description: "Your discount has been applied to this order.",
          });
        }
      } else {
        toast.error(data.error || "Invalid discount code");
      }
    },
    onError: () => {
      toast.error("Failed to apply discount code. Please try again.");
    },
  });
}
