"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { influencers } from "@/data/testimonials";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function InfluencerSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-16 md:py-24" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">
            The FLEXORA Community
          </span>
          <h2 className="font-heading font-black text-3xl md:text-4xl lg:text-5xl tracking-tight mt-3">
            Athlete Spotlight
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            India&apos;s strongest athletes train in FLEXORA. See who&apos;s repping the gear.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {influencers.map(({ id, name, handle, followers, image, sport }, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative overflow-hidden rounded-xl border border-border hover:border-accent/30 transition-colors"
            >
              <div className="relative aspect-square overflow-hidden bg-muted">
                <Image
                  src={image}
                  alt={name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/20 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="font-heading font-bold text-[#F0EDE8] text-lg">{name}</p>
                <p className="text-[#F0EDE8]/60 text-sm">{handle}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-accent text-xs font-semibold">{sport}</span>
                  <span className="text-[#F0EDE8]/50 text-xs">{followers} followers</span>
                </div>
              </div>
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-background/80 backdrop-blur-sm p-1.5 rounded-full">
                  <ExternalLink className="h-3.5 w-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center"
        >
          <p className="text-muted-foreground mb-4">
            Are you a fitness creator with 10K+ followers? Partner with FLEXORA.
          </p>
          <Button
            variant="outline"
            className="border-accent text-accent hover:bg-accent hover:text-accent-foreground font-heading font-bold uppercase tracking-wider"
            asChild
          >
            <Link href="mailto:collab@flexora.in">
              Join the FLEXORA Community
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
