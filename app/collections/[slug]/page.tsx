"use client";

import { use } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { notFound } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product, Collection } from "@/types";
import { ArrowLeft, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { products as allProducts } from "@/data/products";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

export default function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = use(params);

  return <CollectionContent slug={slug} />;
}

function CollectionContent({ slug }: { slug: string }) {
  const [sort, setSort] = useState("featured");

  // For "all" slug — show everything
  const isAll = slug === "all";

  const { data, isLoading, isError } = useQuery<{
    collection: Collection;
    products: Product[];
  }>({
    queryKey: ["collection", slug],
    queryFn: async () => {
      if (isAll) {
        return {
          collection: {
            id: "all",
            slug: "all",
            title: "All Products",
            description: "Browse the full FLEXORA range.",
            image: "",
            productCount: allProducts.length,
            gender: "unisex" as const,
          },
          products: allProducts,
        };
      }
      const { data } = await axios.get(`/api/collections/${slug}`);
      return data;
    },
    staleTime: 1000 * 60 * 5,
  });

  if (isError) return notFound();

  const sortedProducts = [...(data?.products ?? [])].sort((a, b) => {
    switch (sort) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "newest":
        return a.label === "New Drop" ? -1 : 1;
      case "best-seller":
        return a.label === "Best Seller" ? -1 : 1;
      default:
        return 0;
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 md:py-14">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-8 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link
          href="/collections"
          className="hover:text-foreground transition-colors"
        >
          Collections
        </Link>
        <span>/</span>
        <span className="text-foreground font-medium">
          {isLoading ? "..." : data?.collection.title}
        </span>
      </div>

      {/* Collection header */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-3">
          <span className="h-px w-10 bg-accent" />
          <span className="text-accent text-xs font-bold uppercase tracking-widest">
            Collection
          </span>
        </div>
        {isLoading ? (
          <>
            <Skeleton className="h-12 w-64 mb-3" />
            <Skeleton className="h-5 w-96" />
          </>
        ) : (
          <>
            <h1 className="font-heading font-black text-4xl md:text-5xl tracking-tight mb-3">
              {data?.collection.title}
            </h1>
            {data?.collection.description && (
              <p className="text-muted-foreground text-lg max-w-xl">
                {data.collection.description}
              </p>
            )}
          </>
        )}
      </div>

      {/* Sort toolbar */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
        <span className="text-sm text-muted-foreground">
          {isLoading ? (
            <Skeleton className="h-4 w-24 inline-block" />
          ) : (
            <>
              <span className="font-semibold text-foreground">
                {sortedProducts.length}
              </span>{" "}
              {sortedProducts.length === 1 ? "product" : "products"}
            </>
          )}
        </span>
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="text-sm bg-transparent border border-border rounded-md px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-accent cursor-pointer"
            aria-label="Sort products"
          >
            <option value="featured">Featured</option>
            <option value="newest">New Arrivals</option>
            <option value="best-seller">Best Sellers</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product grid */}
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-3/4 w-full rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      ) : sortedProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-20 h-20 rounded-full bg-muted/30 border border-border flex items-center justify-center mb-6">
            <SlidersHorizontal className="h-10 w-10 text-muted-foreground/40" />
          </div>
          <h2 className="font-heading font-bold text-2xl mb-3">
            No products found
          </h2>
          <p className="text-muted-foreground max-w-sm mb-8">
            We couldn&apos;t find any products in this collection right now.
          </p>
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-accent hover:underline font-semibold text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Collections
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {sortedProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} priority={i < 4} />
          ))}
        </div>
      )}
    </div>
  );
}
