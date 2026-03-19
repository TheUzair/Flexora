import { NextResponse } from "next/server";
import { collections } from "@/data/collections";
import { products } from "@/data/products";

export async function GET() {
  const collectionsWithCount = collections.map((col) => ({
    ...col,
    productCount: products.filter((p) => p.collections.includes(col.slug))
      .length,
  }));

  return NextResponse.json({ collections: collectionsWithCount });
}
