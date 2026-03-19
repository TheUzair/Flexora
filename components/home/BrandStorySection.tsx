"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const stats = [
  { value: "10,000+", label: "Athletes Worldwide" },
  { value: "4.8/5", label: "Average Rating" },
  { value: "₹50L+", label: "in Gear Sold" },
  { value: "100%", label: "Quality Guaranteed" },
];

export function BrandStorySection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 md:py-24 overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map(({ value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="p-6 bg-card border border-border rounded-lg hover:border-accent/30 transition-colors"
              >
                <div className="font-heading font-black text-3xl md:text-4xl text-accent">
                  {value}
                </div>
                <div className="text-sm text-muted-foreground mt-1 font-medium">
                  {label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">
                Our Mission
              </span>
              <h2 className="font-heading font-black text-3xl md:text-4xl lg:text-5xl tracking-tight mt-3 leading-tight">
                10,000+ Athletes.
                <br />
                One Mission.
                <br />
                <span className="text-accent">Move Without Limits.</span>
              </h2>
            </div>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                FLEXORA was born in the weight room. We were tired of gear that
                looked premium but failed on the gym floor — tights that rolled
                down, tees that soaked up sweat, and sports bras that weren&apos;t
                actually designed for high-impact training.
              </p>
              <p>
                We spent 18 months engineering fabric systems specifically for
                India&apos;s climate — 35°C+ gyms, high humidity, back-to-back training
                sessions. Every material decision was made in the gym, not a
                boardroom.
              </p>
              <p>
                The result: performance wear that works as hard as you do, looks
                sharp doing it, and doesn&apos;t cost a month&apos;s gym membership.
              </p>
            </div>
            <Button
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-heading font-bold uppercase tracking-wider group"
              asChild
            >
              <Link href="/collections">
                Shop the Collection
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
