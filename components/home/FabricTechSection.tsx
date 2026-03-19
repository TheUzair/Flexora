"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Droplets, Move, Layers } from "lucide-react";

const technologies = [
  {
    icon: Droplets,
    name: "FLEXORA DryTech™",
    headline: "Moisture-Wicking",
    description:
      "Our proprietary microfiber construction pulls moisture from the skin and disperses it across the fabric surface — evaporating 3x faster than cotton. Stays dry through the heaviest sessions.",
    stat: "3x",
    statLabel: "Faster than cotton",
    color: "from-blue-500/20 to-transparent",
    iconColor: "text-blue-400",
  },
  {
    icon: Move,
    name: "360° Flex System",
    headline: "4-Way Stretch",
    description:
      "A specialized Nylon-Elastane blend with directional knit structure allows unrestricted movement in every plane — horizontal, vertical, diagonal. Full range of motion, zero restriction.",
    stat: "360°",
    statLabel: "Range of motion",
    color: "from-accent/20 to-transparent",
    iconColor: "text-accent",
  },
  {
    icon: Layers,
    name: "CompreZone™",
    headline: "Compression Zones",
    description:
      "Graduated compression panels strategically placed at quads, hamstrings, and calves improve circulation during training and accelerate recovery post-workout. Science-backed at 15–20 mmHg.",
    stat: "20%",
    statLabel: "Faster recovery",
    color: "from-purple-500/20 to-transparent",
    iconColor: "text-purple-400",
  },
];

export function FabricTechSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-16 md:py-24 bg-card/50" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">
            Engineered Performance
          </span>
          <h2 className="font-heading font-black text-3xl md:text-4xl lg:text-5xl tracking-tight mt-3">
            The Technology Inside
          </h2>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
            Every piece of FLEXORA gear is built around three core technologies
            designed for India&apos;s training environment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {technologies.map(({ icon: Icon, name, headline, description, stat, statLabel, color, iconColor }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 hover:border-accent/40 transition-all duration-300"
            >
              <div className={`absolute inset-0 bg-linear-to-br ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg bg-muted ${iconColor}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="text-right">
                    <div className={`font-heading font-black text-2xl ${iconColor}`}>
                      {stat}
                    </div>
                    <div className="text-[10px] text-muted-foreground uppercase tracking-wider">
                      {statLabel}
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  {name}
                </span>
                <h3 className="font-heading font-bold text-xl mt-1 mb-3">
                  {headline}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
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
