import { NextRequest, NextResponse } from "next/server";
import { generateOrderNumber } from "@/lib/utils";
import type { CartItem, CheckoutFormData } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // Checkout page sends fields flattened (spread ...data + items/totals)
    const {
      items,
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      state,
      pincode,
      subtotal,
      discountAmount,
      shippingCost,
      total,
      discountCode,
    } = body as CheckoutFormData & {
      items: CartItem[];
      subtotal: number;
      discountAmount: number;
      shippingCost: number;
      total: number;
      discountCode?: string;
    };

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    if (!email || !firstName || !address) {
      return NextResponse.json({ error: "Required fields missing" }, { status: 400 });
    }

    const orderNumber = generateOrderNumber();
    const order = {
      id: crypto.randomUUID(),
      orderNumber,
      items,
      subtotal,
      discountAmount,
      shippingCost,
      total,
      discountCode: discountCode ?? null,
      customerName: `${firstName} ${lastName}`,
      customerEmail: email,
      address: `${address}, ${city}, ${state} - ${pincode}`,
      pincode,
      phone,
      status: "confirmed" as const,
      createdAt: new Date().toISOString(),
    };

    // In production: save to DB, send confirmation email
    return NextResponse.json({ success: true, orderNumber, order });
  } catch {
    return NextResponse.json(
      { error: "Order processing failed. Please try again." },
      { status: 500 }
    );
  }
}
