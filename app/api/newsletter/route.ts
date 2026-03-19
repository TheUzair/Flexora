import { NextRequest, NextResponse } from "next/server";

// In production, store to DB. For now, we'll just validate and acknowledge.
const subscribers = new Set<string>();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body as { email: string };

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email address is required" },
        { status: 400 }
      );
    }

    const sanitizedEmail = email.toLowerCase().trim();

    if (subscribers.has(sanitizedEmail)) {
      return NextResponse.json(
        { message: "You're already subscribed! Check your inbox for your 15% off code." },
        { status: 200 }
      );
    }

    subscribers.add(sanitizedEmail);

    // In production: send welcome email with FLEX15 code
    return NextResponse.json({
      success: true,
      message: "Welcome to FLEXORA! Your 15% off code FLEX15 has been sent to your email.",
      code: "FLEX15",
    });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
