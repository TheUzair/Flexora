import { NextResponse } from "next/server";
import { products } from "@/data/products";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  // Related: same collection, not the same product
  const related = products
    .filter(
      (p) =>
        p.id !== product.id &&
        p.collections.some((c) => product.collections.includes(c))
    )
    .slice(0, 4);

  return NextResponse.json({ product, related });
}
