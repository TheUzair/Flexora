"use client";

import { motion } from "framer-motion";
import { Droplets, Move, Shield, RefreshCw, Thermometer } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef } from "react";

const usps = [
  {
    icon: Droplets,
    title: "Moisture-Wicking Fabric",
    description: "Pulls sweat away from skin 3x faster than cotton",
  },
  {
    icon: Move,
    title: "4-Way Stretch",
    description: "Moves in every direction your body does",
  },
  {
    icon: Shield,
    title: "Anti-Odor Tech",
    description: "Silver-ion treatment fights post-workout odor",
  },
  {
    icon: RefreshCw,
    title: "Free Returns",
    description: "Not happy? Return it, no questions asked",
  },
  {
    icon: Thermometer,
    title: "Made for India's Climate",
    description: "Engineered for 35°C+ training temperatures",
  },
];

export function USPRow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-12 border-b border-border" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
          {usps.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center border border-accent/20">
                <Icon className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="font-heading font-semibold text-sm">{title}</p>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  {description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
