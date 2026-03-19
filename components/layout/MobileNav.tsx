"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingBag, Heart, Menu, Shirt } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import { useUIStore, useWishlistStore } from "@/store/uiStore";

const navItems = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/collections", icon: Shirt, label: "Shop" },
  { href: "/wishlist", icon: Heart, label: "Wishlist" },
  { href: "#", icon: ShoppingBag, label: "Cart", isCart: true },
  { href: "#", icon: Menu, label: "Menu", isMenu: true },
];

export function MobileNav() {
  const pathname = usePathname();
  const { toggleCart } = useUIStore();
  const { setMobileMenuOpen, isMobileMenuOpen } = useUIStore();
  const itemCount = useCartStore((s) => s.itemCount());
  const wishlistCount = useWishlistStore((s) => s.items.length);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border md:hidden safe-bottom">
      <div className="grid grid-cols-5 h-16">
        {navItems.map(({ href, icon: Icon, label, isCart, isMenu }) => {
          const isActive = !isCart && !isMenu && pathname === href;
          const badgeCount = isCart ? itemCount : label === "Wishlist" ? wishlistCount : 0;

          if (isCart) {
            return (
              <button
                key="cart"
                onClick={toggleCart}
                className="flex flex-col items-center justify-center gap-1 relative"
                aria-label="Open cart"
              >
                <span className="relative">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                  {itemCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 bg-accent text-accent-foreground text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                      {itemCount > 9 ? "9+" : itemCount}
                    </span>
                  )}
                </span>
                <span className="text-[10px] text-muted-foreground">{label}</span>
              </button>
            );
          }

          if (isMenu) {
            return (
              <button
                key="menu"
                onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
                className="flex flex-col items-center justify-center gap-1"
                aria-label="Open menu"
              >
                <Icon
                  className={cn(
                    "h-5 w-5",
                    isMobileMenuOpen ? "text-accent" : "text-muted-foreground"
                  )}
                />
                <span className="text-[10px] text-muted-foreground">{label}</span>
              </button>
            );
          }

          return (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-center justify-center gap-1 relative"
              aria-label={label}
            >
              <span className="relative">
                <Icon
                  className={cn(
                    "h-5 w-5 transition-colors",
                    isActive ? "text-accent" : "text-muted-foreground"
                  )}
                />
                {badgeCount > 0 && label === "Wishlist" && (
                  <span className="absolute -top-1.5 -right-1.5 bg-accent text-accent-foreground text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                    {badgeCount > 9 ? "9+" : badgeCount}
                  </span>
                )}
              </span>
              <span
                className={cn(
                  "text-[10px] transition-colors",
                  isActive ? "text-accent font-semibold" : "text-muted-foreground"
                )}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
