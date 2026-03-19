import type { Metadata } from "next";
import { Truck, Package, RefreshCw, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Shipping & Returns | FLEXORA",
  description: "FLEXORA shipping policy, delivery timelines, and hassle-free returns.",
};

export default function ShippingPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 md:py-16">
      <h1 className="font-heading font-black text-4xl md:text-5xl mb-4">
        Shipping &amp; Returns
      </h1>
      <p className="text-muted-foreground text-lg mb-12">
        We&apos;re committed to getting your FLEXORA gear to you fast. Here&apos;s everything you need to know.
      </p>

      {/* Shipping Options */}
      <section className="mb-12">
        <h2 className="font-heading font-bold text-2xl mb-6">Shipping Options</h2>
        <div className="space-y-4">
          {[
            {
              icon: Truck,
              title: "Standard Delivery",
              sub: "4–7 business days · ₹99",
              desc: "Available across all serviceable pin codes in India. Free on orders above ₹1499.",
            },
            {
              icon: Clock,
              title: "Express Delivery",
              sub: "1–2 business days · ₹199",
              desc: "Available in select metro cities — Mumbai, Delhi, Bengaluru, Hyderabad, Chennai, Kolkata, Pune, Ahmedabad.",
            },
            {
              icon: Package,
              title: "Free Shipping",
              sub: "On all orders above ₹1499",
              desc: "No code needed. Free standard shipping is automatically applied at checkout.",
            },
          ].map(({ icon: Icon, title, sub, desc }) => (
            <div key={title} className="flex gap-4 p-5 border border-border rounded-2xl">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <Icon className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="font-bold">{title}</p>
                <p className="text-sm text-accent font-semibold mb-1">{sub}</p>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Returns Policy */}
      <section className="mb-12">
        <h2 className="font-heading font-bold text-2xl mb-6">Returns &amp; Exchanges</h2>
        <div className="flex gap-4 p-5 border border-accent/30 rounded-2xl bg-accent/5 mb-6">
          <RefreshCw className="h-6 w-6 text-accent shrink-0 mt-0.5" />
          <p className="text-sm">
            <strong>30-day hassle-free returns.</strong> Changed your mind? No problem. Return unworn items with original tags within 30 days of delivery for a full refund or exchange.
          </p>
        </div>
        <div className="space-y-4 text-sm text-muted-foreground">
          <div>
            <h3 className="font-semibold text-foreground mb-1">Eligible for Return:</h3>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Unworn, unwashed items with all original tags attached</li>
              <li>Items in original packaging</li>
              <li>Defective or damaged items (report within 48 hours of delivery)</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-1">Not Eligible for Return:</h3>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Items that have been worn, washed, or altered</li>
              <li>Accessories (gloves, socks) for hygiene reasons</li>
              <li>Sale items marked as final sale</li>
              <li>Items returned after 30 days from delivery</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-1">How to Return:</h3>
            <ol className="list-decimal list-inside space-y-1 ml-2">
              <li>Email support@flexora.in with your order number and reason</li>
              <li>Our team will arrange a free pickup within 2 business days</li>
              <li>Once received and inspected, refund is processed in 5–7 business days</li>
            </ol>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section>
        <h2 className="font-heading font-bold text-2xl mb-6">FAQs</h2>
        <div className="space-y-4">
          {[
            {
              q: "When will my order be dispatched?",
              a: "Orders placed before 2 PM IST on weekdays are dispatched same day. Weekend orders are dispatched the next business day.",
            },
            {
              q: "How do I track my order?",
              a: "You'll receive an SMS and email with a tracking link once your order is dispatched. You can also track via our website using your order number.",
            },
            {
              q: "Can I change my delivery address after placing the order?",
              a: "Contact us within 1 hour of placing the order at support@flexora.in. After dispatch, address changes are not possible.",
            },
            {
              q: "Do you ship internationally?",
              a: "Currently we ship only within India. International shipping is coming soon!",
            },
          ].map(({ q, a }) => (
            <div key={q} className="border border-border rounded-xl p-4">
              <p className="font-semibold mb-2">{q}</p>
              <p className="text-sm text-muted-foreground">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
