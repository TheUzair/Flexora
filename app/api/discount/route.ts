import { NextResponse } from "next/server";
import { validateDiscount } from "@/data/discounts";
import type { CartItem } from "@/types";

export async function POST(request: Request) {
  try {
    const body = await request.json() as {
      code: string;
      items: CartItem[];
      subtotal: number;
    };

    const { code, items, subtotal } = body;

    if (!code || typeof code !== "string") {
      return NextResponse.json(
        { valid: false, error: "Discount code is required" },
        { status: 400 }
      );
    }

    const result = validateDiscount(code, items ?? [], subtotal ?? 0);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { valid: false, error: "Invalid request body" },
      { status: 400 }
    );
  }
}
