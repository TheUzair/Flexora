import { NextResponse } from "next/server";
import { products } from "@/data/products";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const collection = searchParams.get("collection");
  const label = searchParams.get("label");
  const sort = searchParams.get("sort") || "featured";
  const limit = searchParams.get("limit");

  let filtered = [...products];

  if (collection) {
    filtered = filtered.filter((p) => p.collections.includes(collection));
  }

  if (label) {
    filtered = filtered.filter((p) => p.label === label);
  }

  switch (sort) {
    case "price-asc":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "newest":
      filtered = filtered.filter((p) => p.label === "New Drop").concat(
        filtered.filter((p) => p.label !== "New Drop")
      );
      break;
    case "best-seller":
      filtered = filtered.filter((p) => p.label === "Best Seller").concat(
        filtered.filter((p) => p.label !== "Best Seller")
      );
      break;
    default:
      break;
  }

  if (limit) {
    filtered = filtered.slice(0, parseInt(limit));
  }

  return NextResponse.json({ products: filtered, total: filtered.length });
}
