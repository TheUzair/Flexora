"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Layers } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { Collection } from "@/types";

function CollectionCardSkeleton() {
  return (
    <div className="rounded-xl overflow-hidden bg-card border border-border">
      <Skeleton className="aspect-4/3 w-full" />
      <div className="p-5 space-y-2">
        <Skeleton className="h-6 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-9 w-28 mt-3" />
      </div>
    </div>
  );
}

export default function CollectionsPage() {
  const { data, isLoading } = useQuery<{ collections: Collection[] }>({
    queryKey: ["collections"],
    queryFn: async () => {
      const { data } = await axios.get("/api/collections");
      return data;
    },
    staleTime: 1000 * 60 * 5,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 md:py-14">
      {/* Page header */}
      <div className="mb-10 md:mb-14">
        <div className="flex items-center gap-2 mb-3">
          <span className="h-px w-10 bg-accent" />
          <span className="text-accent text-xs font-bold uppercase tracking-widest">
            Collections
          </span>
        </div>
        <h1 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl tracking-tight mb-4">
          Shop by Category
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl">
          Engineered for the grind. Every collection built around a single
          purpose — performance.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <CollectionCardSkeleton key={i} />
            ))
          : data?.collections.map((col) => (
              <Link
                key={col.id}
                href={`/collections/${col.slug}`}
                className="group block rounded-xl overflow-hidden bg-card border border-border hover:border-accent/40 transition-all duration-300 focus-ring"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-muted">
                  <Image
                    src={col.image}
                    alt={col.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    placeholder="blur"
                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAoHBwgHBgoICAgLCgoLDhgQDg0NDh0VFhEYIx8lJCIfIiEmKzcvJik0KSEiMEExNDk7Pj4+JS5ESUM8SDc9Pjv/2wBDAQoLCw4NDhwQEBw7KCIoOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozv/wAARCAABAAEDASIAAhEBAxEB/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/xAAUAQEAAAAAAAAAAAAAAAAAAAAA/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8AJQAB/9k="
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#0A0A0A]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-white/70">
                      {col.productCount} Products
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h2 className="font-heading font-bold text-xl mb-1.5 group-hover:text-accent transition-colors">
                    {col.title}
                  </h2>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {col.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent group-hover:gap-2.5 transition-all">
                    Shop Now <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
      </div>

      {/* All Products CTA */}
      <div className="rounded-xl border border-border bg-card p-8 md:p-12 text-center">
        <Layers className="h-10 w-10 text-accent mx-auto mb-4" />
        <h2 className="font-heading font-black text-3xl md:text-4xl mb-3">
          Can&apos;t Decide? Shop Everything.
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-6">
          Browse all 8 products across every category. Use filters to find your
          perfect fit.
        </p>
        <Link
          href="/collections/all"
          className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-bold px-6 py-3 rounded-lg hover:bg-accent/90 transition-colors text-sm"
        >
          All Products
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
