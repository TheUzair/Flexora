"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, Package, ArrowRight, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function OrderConfirmationPage() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order") ?? "FLEX-XXXXXX";
  const [copied, setCopied] = useState(false);

  const copyOrderNumber = async () => {
    try {
      await navigator.clipboard.writeText(orderNumber);
      setCopied(true);
      toast.success("Order number copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy.");
    }
  };

  const steps = [
    { label: "Order Confirmed", done: true },
    { label: "Processing", done: false },
    { label: "Dispatched", done: false },
    { label: "Delivered", done: false },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      {/* Success icon */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="flex justify-center mb-6"
      >
        <div className="w-24 h-24 rounded-full bg-accent/10 border-2 border-accent/30 flex items-center justify-center">
          <CheckCircle className="w-12 h-12 text-accent" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h1 className="font-heading font-black text-4xl md:text-5xl mb-3">
          Order Placed!
        </h1>
        <p className="text-muted-foreground text-lg mb-6">
          Thank you for shopping with FLEXORA. Your order has been confirmed and is being processed.
        </p>

        {/* Order number */}
        <div className="inline-flex items-center gap-3 bg-muted/30 border border-border rounded-xl px-5 py-3 mb-8">
          <Package className="h-5 w-5 text-accent shrink-0" />
          <div className="text-left">
            <p className="text-xs text-muted-foreground">Order Number</p>
            <p className="font-heading font-bold text-xl tracking-wider">{orderNumber}</p>
          </div>
          <button
            onClick={copyOrderNumber}
            className="ml-2 text-xs text-accent hover:underline font-semibold flex items-center gap-1"
          >
            <Share2 className="h-3 w-3" />
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        <Separator className="mb-8" />

        {/* Order tracking steps */}
        <div className="flex items-start justify-between mb-10">
          {steps.map((step, idx) => (
            <div key={step.label} className="flex flex-col items-center flex-1 relative">
              {idx < steps.length - 1 && (
                <div
                  className={`absolute top-3 left-1/2 w-full h-0.5 ${step.done ? "bg-accent" : "bg-border"
                    }`}
                />
              )}
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center z-10 ${step.done
                  ? "bg-accent border-accent"
                  : "bg-background border-border"
                  }`}
              >
                {step.done && (
                  <CheckCircle className="w-3.5 h-3.5 text-black" />
                )}
              </div>
              <p
                className={`text-xs mt-2 text-center leading-tight ${step.done ? "text-accent font-semibold" : "text-muted-foreground"
                  }`}
              >
                {step.label}
              </p>
            </div>
          ))}
        </div>

        {/* What's next */}
        <div className="space-y-3 text-sm text-muted-foreground mb-10 text-left bg-muted/20 border border-border rounded-xl p-5">
          <h2 className="font-heading font-bold text-base text-foreground mb-3">
            What happens next?
          </h2>
          <p>📧 A confirmation email has been sent to your registered email address.</p>
          <p>📦 Your order will be dispatched within <strong className="text-foreground">24 hours</strong>.</p>
          <p>🚚 Expected delivery in <strong className="text-foreground">4–7 business days</strong> (Express: 1–2 days).</p>
          <p>🔔 You&apos;ll receive tracking information via SMS and email once dispatched.</p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            asChild
            className="bg-accent text-black hover:bg-accent/90 font-bold"
          >
            <Link href="/collections">
              Continue Shopping
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Back to Home</Link>
          </Button>
        </div>

        <Separator className="my-10" />

        <p className="text-xs text-muted-foreground">
          Questions about your order?{" "}
          <Link href="/pages/contact" className="text-accent hover:underline">
            Contact our support team
          </Link>{" "}
          or email{" "}
          <a href="mailto:support@flexora.in" className="text-accent hover:underline">
            support@flexora.in
          </a>
        </p>
      </motion.div>
    </div>
  );
}
