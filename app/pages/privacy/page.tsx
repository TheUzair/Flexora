import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | FLEXORA",
  description: "FLEXORA Privacy Policy – how we collect, use, and protect your personal data.",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 md:py-16">
      <h1 className="font-heading font-black text-4xl md:text-5xl mb-4">Privacy Policy</h1>
      <p className="text-muted-foreground mb-2">Effective Date: June 1, 2025</p>
      <p className="text-muted-foreground mb-10">
        At FLEXORA (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;), we value your privacy and are committed to protecting your personal data. This Privacy Policy explains how we handle information collected through our website.
      </p>

      <div className="space-y-10 text-sm leading-relaxed">
        {[
          {
            heading: "1. Information We Collect",
            content: [
              "Personal identification: name, email, phone number, billing and shipping address.",
              "Payment information: processed securely via third-party payment gateways. We do not store card details.",
              "Usage data: pages visited, clicks, time spent, device/browser information.",
              "Communications: messages you send us via email or contact forms.",
            ],
          },
          {
            heading: "2. How We Use Your Information",
            content: [
              "Process and fulfil your orders, and send order confirmations and shipping updates.",
              "Provide customer support and respond to inquiries.",
              "Send promotional emails (only with your consent; you can opt out anytime).",
              "Improve our website, products, and customer experience.",
              "Comply with legal obligations.",
            ],
          },
          {
            heading: "3. Data Sharing",
            content: [
              "We do not sell your personal data to third parties.",
              "We share data with trusted service providers (delivery partners, payment processors) only as needed to fulfil orders.",
              "We may disclose data if required by law or to protect the rights of FLEXORA.",
            ],
          },
          {
            heading: "4. Cookies",
            content: [
              "We use cookies to remember your cart, preferences, and improve site performance.",
              "You can disable cookies in your browser settings, but some features may not function correctly.",
            ],
          },
          {
            heading: "5. Data Retention",
            content: [
              "We retain personal data for as long as necessary to fulfil orders and comply with legal obligations, typically up to 3 years after your last transaction.",
            ],
          },
          {
            heading: "6. Your Rights",
            content: [
              "Access, correct, or delete your personal data by emailing support@flexora.in.",
              "Opt out of marketing emails via the unsubscribe link in any email.",
              "Request data portability.",
            ],
          },
          {
            heading: "7. Security",
            content: [
              "We use SSL encryption and industry-standard security practices to protect your data.",
              "Despite our best efforts, no transmission over the internet is 100% secure.",
            ],
          },
          {
            heading: "8. Changes to This Policy",
            content: [
              "We may update this policy periodically. Changes will be notified via email or a notice on our website.",
            ],
          },
          {
            heading: "9. Contact Us",
            content: [
              "For privacy-related queries, email us at privacy@flexora.in or write to: FLEXORA, 42 Industrial Area, Phase 2, Bengaluru – 560058, India.",
            ],
          },
        ].map(({ heading, content }) => (
          <div key={heading}>
            <h2 className="font-heading font-bold text-xl mb-3">{heading}</h2>
            <ul className="space-y-2 text-muted-foreground">
              {content.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-accent shrink-0">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
