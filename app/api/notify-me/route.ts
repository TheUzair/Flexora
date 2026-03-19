import { NextRequest, NextResponse } from "next/server";

// In production, store to DB
const notifyRequests = new Map<string, Set<string>>();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, productId, variantId } = body as {
      email: string;
      productId: string;
      variantId: string;
    };

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email address is required" },
        { status: 400 }
      );
    }

    if (!productId || !variantId) {
      return NextResponse.json(
        { error: "Product and variant information required" },
        { status: 400 }
      );
    }

    const key = `${productId}_${variantId}`;
    if (!notifyRequests.has(key)) {
      notifyRequests.set(key, new Set());
    }
    notifyRequests.get(key)!.add(email.toLowerCase().trim());

    return NextResponse.json({
      success: true,
      message: "Got it! We'll notify you when this item is back in stock.",
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
