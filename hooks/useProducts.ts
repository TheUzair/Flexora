"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { Product } from "@/types";

interface ProductsResponse {
  products: Product[];
  total: number;
}

export function useProducts(params?: {
  collection?: string;
  label?: string;
  sort?: string;
  limit?: number;
}) {
  const searchParams = new URLSearchParams();
  if (params?.collection) searchParams.set("collection", params.collection);
  if (params?.label) searchParams.set("label", params.label);
  if (params?.sort) searchParams.set("sort", params.sort);
  if (params?.limit) searchParams.set("limit", String(params.limit));

  return useQuery<ProductsResponse>({
    queryKey: ["products", params],
    queryFn: async () => {
      const { data } = await axios.get<ProductsResponse>(
        `/api/products?${searchParams.toString()}`
      );
      return data;
    },
    staleTime: 1000 * 60 * 5, // 5 min
  });
}

export function useProduct(slug: string) {
  return useQuery<{ product: Product }>({
    queryKey: ["product", slug],
    queryFn: async () => {
      const { data } = await axios.get<{ product: Product }>(
        `/api/products/${slug}`
      );
      return data;
    },
    enabled: !!slug,
    staleTime: 1000 * 60 * 5,
  });
}
