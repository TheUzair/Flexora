"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ProductCard } from "../product/ProductCard";
import { ProductGridSkeleton } from "../product/ProductCardSkeleton";
import { useProducts } from "@/hooks/useProducts";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BestSellersSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const { data, isLoading } = useProducts({ label: "Best Seller", limit: 4 });

  // fallback to all limited products if no best sellers match
  const { data: allData, isLoading: allLoading } = useProducts({ limit: 4 });
  const products = data?.products?.length ? data.products : allData?.products ?? [];
  const loading = isLoading || allLoading;

  return (
    <section className="py-16 md:py-24 bg-card/30" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <h2 className="font-heading font-black text-3xl md:text-4xl lg:text-5xl tracking-tight">
              Best Sellers
            </h2>
            <p className="text-muted-foreground mt-2">
              The gear athletes keep coming back for
            </p>
          </div>
          <Button
            variant="ghost"
            className="hidden sm:flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
            asChild
          >
            <Link href="/collections">
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>

        {loading ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <ProductCard product={product} priority={i < 2} />
              </motion.div>
            ))}
          </div>
        )}

        <div className="mt-8 text-center sm:hidden">
          <Button variant="outline" asChild>
            <Link href="/collections">View All Products</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
