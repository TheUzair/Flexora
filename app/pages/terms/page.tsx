import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | FLEXORA",
  description: "FLEXORA Terms of Service – rules and conditions governing use of our website and purchase of products.",
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 md:py-16">
      <h1 className="font-heading font-black text-4xl md:text-5xl mb-4">Terms of Service</h1>
      <p className="text-muted-foreground mb-2">Effective Date: June 1, 2025</p>
      <p className="text-muted-foreground mb-10">
        By accessing or using the FLEXORA website and purchasing our products, you agree to the following terms and conditions. Please read them carefully.
      </p>

      <div className="space-y-10 text-sm leading-relaxed">
        {[
          {
            heading: "1. General",
            points: [
              "FLEXORA (\"we\", \"our\", \"the Company\") operates the website flexora.in.",
              "These terms apply to all visitors, customers, and users of this site.",
              "We reserve the right to update these terms at any time with notice on the site.",
            ],
          },
          {
            heading: "2. Products & Pricing",
            points: [
              "All prices on the site are in Indian Rupees (INR) and are inclusive of applicable taxes.",
              "We reserve the right to correct pricing errors and cancel orders placed at incorrect prices.",
              "Product colours may slightly vary due to screen calibration differences.",
            ],
          },
          {
            heading: "3. Orders & Payment",
            points: [
              "By placing an order you confirm you are at least 18 years old or have parental consent.",
              "Orders are confirmed only upon payment completion. We reserve the right to cancel orders for any reason.",
              "Payment is processed securely through third-party gateways. FLEXORA does not store card information.",
            ],
          },
          {
            heading: "4. Shipping",
            points: [
              "Delivery timelines are estimates and not guaranteed. See our Shipping Policy for full details.",
              "FLEXORA is not liable for delays caused by courier services, natural events, or force majeure.",
            ],
          },
          {
            heading: "5. Returns & Refunds",
            points: [
              "Our return policy allows returns within 30 days of delivery for eligible items. See our Returns Policy.",
              "Refunds are processed within 5–7 business days of receiving the returned item.",
            ],
          },
          {
            heading: "6. Intellectual Property",
            points: [
              "All content on this website (logos, images, text, designs) is the intellectual property of FLEXORA.",
              "You may not reproduce, distribute, or use our content without explicit written permission.",
            ],
          },
          {
            heading: "7. User Conduct",
            points: [
              "You agree not to misuse our website, attempt unauthorised access, or engage in fraudulent activity.",
              "FLEXORA reserves the right to terminate access for violations.",
            ],
          },
          {
            heading: "8. Limitation of Liability",
            points: [
              "FLEXORA is not liable for indirect, incidental, or consequential damages arising from the use of our products or website.",
              "Our liability is limited to the value of the order in question.",
            ],
          },
          {
            heading: "9. Governing Law",
            points: [
              "These terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts in Bengaluru, Karnataka.",
            ],
          },
          {
            heading: "10. Contact",
            points: [
              "For any questions about these terms, contact us at legal@flexora.in.",
            ],
          },
        ].map(({ heading, points }) => (
          <div key={heading}>
            <h2 className="font-heading font-bold text-xl mb-3">{heading}</h2>
            <ul className="space-y-2 text-muted-foreground">
              {points.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="text-accent shrink-0">•</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-12 pt-8 border-t border-border flex flex-wrap gap-4 text-sm">
        <Link href="/pages/privacy" className="text-accent hover:underline">Privacy Policy</Link>
        <Link href="/pages/shipping" className="text-accent hover:underline">Shipping &amp; Returns</Link>
        <Link href="/pages/contact" className="text-accent hover:underline">Contact Us</Link>
      </div>
    </div>
  );
}
