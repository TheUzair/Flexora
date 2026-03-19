"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import type { Product } from "@/types";

interface UIState {
  isCartOpen: boolean;
  isMobileMenuOpen: boolean;
  recentlyViewed: string[]; // product slugs

  setCartOpen: (open: boolean) => void;
  toggleCart: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  addRecentlyViewed: (slug: string) => void;
}

export const useUIStore = create<UIState>()((set, get) => ({
  isCartOpen: false,
  isMobileMenuOpen: false,
  recentlyViewed: [],

  setCartOpen: (open) => set({ isCartOpen: open }),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  addRecentlyViewed: (slug) => {
    const current = get().recentlyViewed;
    const filtered = current.filter((s) => s !== slug);
    set({ recentlyViewed: [slug, ...filtered].slice(0, 8) });
  },
}));

interface WishlistState {
  items: string[]; // product IDs
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  toggleItem: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (productId) => {
        set((state) => ({
          items: state.items.includes(productId)
            ? state.items
            : [...state.items, productId],
        }));
      },
      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((id) => id !== productId),
        }));
      },
      toggleItem: (productId) => {
        const { items } = get();
        if (items.includes(productId)) {
          set({ items: items.filter((id) => id !== productId) });
        } else {
          set({ items: [...items, productId] });
        }
      },
      isWishlisted: (productId) => {
        return get().items.includes(productId);
      },
    }),
    {
      name: "flexora-wishlist",
    }
  )
);

interface RecentlyViewedState {
  slugs: string[];
  addSlug: (slug: string) => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set, get) => ({
      slugs: [],
      addSlug: (slug) => {
        const current = get().slugs;
        const filtered = current.filter((s) => s !== slug);
        set({ slugs: [slug, ...filtered].slice(0, 6) });
      },
    }),
    {
      name: "flexora-recently-viewed",
    }
  )
);
