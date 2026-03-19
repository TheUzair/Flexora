"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Star, CheckCircle } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="py-16 md:py-24 bg-card/30" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">
            Real Athletes. Real Reviews.
          </span>
          <h2 className="font-heading font-black text-3xl md:text-4xl lg:text-5xl tracking-tight mt-3">
            What the Community Says
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-5 w-5 fill-accent text-accent" />
              ))}
            </div>
            <span className="font-heading font-bold text-xl">4.8/5</span>
            <span className="text-muted-foreground text-sm">from 1,200+ reviews</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map(({ id, name, handle, avatar, rating, review, productTitle, verified, date }, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border border-border rounded-xl p-5 hover:border-accent/30 transition-colors"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className={cn(
                      "h-3.5 w-3.5",
                      j < rating ? "fill-accent text-accent" : "text-muted-foreground/30"
                    )}
                  />
                ))}
              </div>

              {/* Review */}
              <p className="text-sm leading-relaxed text-foreground/80 mb-4">
                &quot;{review}&quot;
              </p>

              {/* Product */}
              <p className="text-xs text-accent font-medium mb-3">
                Verified purchase: {productTitle}
              </p>

              {/* Reviewer */}
              <div className="flex items-center gap-3 pt-3 border-t border-border">
                <div className="relative w-8 h-8 rounded-full overflow-hidden bg-muted shrink-0">
                  <Image src={avatar} alt={name} fill className="object-cover" sizes="32px" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <p className="text-sm font-semibold truncate">{name}</p>
                    {verified && (
                      <CheckCircle className="h-3 w-3 text-accent shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{handle}</p>
                </div>
                <p className="text-xs text-muted-foreground ml-auto shrink-0">
                  {new Date(date).toLocaleDateString("en-IN", {
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
