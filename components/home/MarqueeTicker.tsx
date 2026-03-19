"use client";

import { Zap } from "lucide-react";

const marqueeItems = [
  "COMPRESSION SERIES — NEW DROP",
  "FREE SHIPPING ABOVE ₹1499",
  "PROFLEX TIGHTS",
  "ANTI-ODOR TECH",
  "4-WAY STRETCH FABRIC",
  "AEROFIT SHORTS — NEW DROP",
  "BUILT FOR THE GRIND",
  "MOISTURE-WICKING MICROFIBER",
  "MADE FOR INDIA'S CLIMATE",
  "CORELIFT SPORTS BRA — BEST SELLER",
  "FREE RETURNS",
  "FLEXMOVE LEGGINGS",
  "ELITECORE HOODIE",
];

export function MarqueeTicker() {
  const items = [...marqueeItems, ...marqueeItems]; // double for seamless loop

  return (
    <div className="bg-[#111111] border-y border-border/50 py-3 overflow-hidden group">
      <div className="flex animate-marquee group-hover:animate-marquee-pause whitespace-nowrap">
        {items.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 px-6 text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground"
          >
            <Zap className="h-3 w-3 text-accent shrink-0" aria-hidden />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
