import { NextResponse } from "next/server";
import { collections } from "@/data/collections";
import { products } from "@/data/products";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const collection = collections.find((c) => c.slug === slug);

  if (!collection) {
    return NextResponse.json(
      { error: "Collection not found" },
      { status: 404 }
    );
  }

  const collectionProducts = products.filter((p) =>
    p.collections.includes(slug)
  );

  return NextResponse.json({
    collection: { ...collection, productCount: collectionProducts.length },
    products: collectionProducts,
  });
}
