"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const announcements = [
  "🚚 Free shipping on orders over ₹1499",
  "🔥 New Drop: Compression Series is live",
  "⚡ Use code FLEX15 for 15% off your first order",
  "🏋️ Made for India's Climate — Shop Now",
];

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!visible) return null;

  return (
    <div className="relative bg-accent text-accent-foreground text-center py-2.5 px-10 text-xs font-semibold tracking-wide z-50">
      <div className="overflow-hidden">
        <div
          className="transition-opacity duration-300"
          key={currentIndex}
        >
          {announcements[currentIndex]}
        </div>
      </div>

      {/* Navigation dots */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0.5 flex gap-1 pb-0.5">
        {announcements.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            aria-label={`Announcement ${i + 1}`}
            className={cn(
              "w-1 h-1 rounded-full transition-all",
              i === currentIndex ? "bg-accent-foreground" : "bg-accent-foreground/30"
            )}
          />
        ))}
      </div>

      <button
        onClick={() => setVisible(false)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity p-1"
      >
        <X className="h-3 w-3" />
      </button>
    </div>
  );
}
