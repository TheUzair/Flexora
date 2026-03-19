"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#0A0A0A]">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            #F0EDE8 0px,
            #F0EDE8 1px,
            transparent 1px,
            transparent 60px
          )`,
        }}
      />

      {/* Background overlay with gradient */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-[#0A0A0A]/80" />
      <div className="absolute inset-0 bg-linear-to-r from-[#0A0A0A]/60 to-transparent" />

      {/* Hero image placeholder */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1920&q=80)`,
          filter: "brightness(0.35)",
        }}
      />

      <div className="relative z-10 container mx-auto px-4 py-24">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-6"
          >
            <span className="h-px w-12 bg-accent" />
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">
              Premium Athleisure
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading font-black text-[#F0EDE8] leading-[0.92] tracking-[-0.04em]"
            style={{ fontSize: "clamp(3.5rem, 10vw, 8rem)" }}
          >
            BUILT
            <br />
            <span className="text-accent">FOR THE</span>
            <br />
            GRIND.
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 text-[#F0EDE8]/70 text-lg sm:text-xl max-w-xl leading-relaxed"
          >
            Premium performance wear for athletes who don&apos;t settle.
            Moisture-wicking. 4-way stretch. Made for India&apos;s climate.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-3 mt-8"
          >
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-heading font-bold uppercase tracking-wider text-sm px-8 group"
              asChild
            >
              <Link href="/collections/mens-training">
                Shop Men
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#F0EDE8]/40 text-[#F0EDE8] hover:bg-[#F0EDE8] hover:text-[#0A0A0A] font-heading font-bold uppercase tracking-wider text-sm px-8 group"
              asChild
            >
              <Link href="/collections/womens-training">
                Shop Women
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex items-center gap-8 mt-12 pt-8 border-t border-[#F0EDE8]/10"
          >
            {[
              { value: "10K+", label: "Athletes" },
              { value: "4.8★", label: "Avg. Rating" },
              { value: "Free Returns", label: "Always" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-accent font-heading font-black text-xl sm:text-2xl">
                  {value}
                </div>
                <div className="text-[#F0EDE8]/50 text-xs uppercase tracking-wider mt-0.5">
                  {label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-[#F0EDE8]/30 text-[10px] uppercase tracking-widest">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8 bg-linear-to-b from-[#F0EDE8]/30 to-transparent"
        />
      </motion.div>
    </section>
  );
}
