"use client";

import { useState, useMemo } from "react";
import { useProducts } from "@/hooks/useProducts";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductGridSkeleton } from "./ProductCardSkeleton";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SortOption } from "@/types";

interface CollectionGridProps {
  collectionSlug?: string;
  title?: string;
  description?: string;
}

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const LABELS = ["Best Seller", "New Drop", "Sale"];

export function CollectionGrid({ collectionSlug, title, description }: CollectionGridProps) {
  const [sort, setSort] = useState<SortOption>("featured");
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedLabels, setSelectedLabels] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const { data, isLoading } = useProducts({
    collection: collectionSlug,
    sort,
  });

  const filtered = useMemo(() => {
    let products = data?.products ?? [];
    if (selectedSizes.length) {
      products = products.filter((p) =>
        p.sizes.some((s) => selectedSizes.includes(s))
      );
    }
    if (selectedLabels.length) {
      products = products.filter((p) => p.label && selectedLabels.includes(p.label));
    }
    return products;
  }, [data, selectedSizes, selectedLabels]);

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleLabel = (label: string) => {
    setSelectedLabels((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
    );
  };

  const hasFilters = selectedSizes.length > 0 || selectedLabels.length > 0;

  const clearFilters = () => {
    setSelectedSizes([]);
    setSelectedLabels([]);
  };

  return (
    <div>
      {/* Header */}
      {(title || description) && (
        <div className="mb-8">
          {title && (
            <h1 className="font-heading font-black text-3xl md:text-4xl lg:text-5xl tracking-tight">
              {title}
            </h1>
          )}
          {description && (
            <p className="text-muted-foreground mt-2 max-w-2xl">{description}</p>
          )}
          {data && (
            <p className="text-sm text-muted-foreground mt-1">
              {filtered.length} {filtered.length === 1 ? "product" : "products"}
            </p>
          )}
        </div>
      )}

      {/* Filter / Sort bar */}
      <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant={showFilters ? "default" : "outline"}
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="h-8"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 mr-1.5" />
            Filter
          </Button>
          {hasFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="h-8 text-muted-foreground"
            >
              <X className="h-3.5 w-3.5 mr-1" />
              Clear
            </Button>
          )}
          {/* Active filter badges */}
          {selectedSizes.map((s) => (
            <Badge
              key={s}
              variant="secondary"
              className="cursor-pointer"
              onClick={() => toggleSize(s)}
            >
              Size: {s} <X className="h-2.5 w-2.5 ml-1" />
            </Badge>
          ))}
          {selectedLabels.map((l) => (
            <Badge
              key={l}
              variant="secondary"
              className="cursor-pointer"
              onClick={() => toggleLabel(l)}
            >
              {l} <X className="h-2.5 w-2.5 ml-1" />
            </Badge>
          ))}
        </div>
        <Select value={sort} onValueChange={(v) => setSort(v as SortOption)}>
          <SelectTrigger className="w-40 h-8 text-sm">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="featured">Featured</SelectItem>
            <SelectItem value="best-seller">Best Sellers</SelectItem>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="price-asc">Price: Low to High</SelectItem>
            <SelectItem value="price-desc">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div className="mb-6 p-4 bg-card border border-border rounded-lg space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Size</p>
            <div className="flex flex-wrap gap-2">
              {SIZES.map((size) => (
                <button
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={cn(
                    "px-3 py-1.5 text-xs font-medium border rounded-md transition-colors",
                    selectedSizes.includes(size)
                      ? "bg-accent text-accent-foreground border-accent"
                      : "border-border hover:border-accent"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Label</p>
            <div className="flex flex-wrap gap-2">
              {LABELS.map((label) => (
                <button
                  key={label}
                  onClick={() => toggleLabel(label)}
                  className={cn(
                    "px-3 py-1.5 text-xs font-medium border rounded-md transition-colors",
                    selectedLabels.includes(label)
                      ? "bg-accent text-accent-foreground border-accent"
                      : "border-border hover:border-accent"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Products grid */}
      {isLoading ? (
        <ProductGridSkeleton count={8} />
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="font-heading font-semibold text-xl text-muted-foreground">
            No products found
          </p>
          <p className="text-muted-foreground/60 text-sm mt-2">
            Try adjusting your filters
          </p>
          {hasFilters && (
            <Button variant="outline" onClick={clearFilters} className="mt-4">
              Clear Filters
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} priority={i < 4} />
          ))}
        </div>
      )}
    </div>
  );
}
