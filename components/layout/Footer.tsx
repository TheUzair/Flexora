import Link from "next/link";
import { Instagram, Youtube, Twitter } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const collections = [
  { href: "/collections/mens-training", label: "Men's Training" },
  { href: "/collections/womens-training", label: "Women's Training" },
  { href: "/collections/compression-wear", label: "Compression Wear" },
  { href: "/collections/accessories", label: "Accessories" },
  { href: "/collections", label: "All Products" },
];

const policies = [
  { href: "/pages/size-guide", label: "Size Guide" },
  { href: "/pages/shipping", label: "Shipping & Returns" },
  { href: "/pages/privacy", label: "Privacy Policy" },
  { href: "/pages/terms", label: "Terms of Service" },
  { href: "/pages/contact", label: "Contact Us" },
];

const socialLinks = [
  { href: "https://instagram.com/flexora_in", icon: Instagram, label: "Instagram" },
  { href: "https://youtube.com/@flexora_in", icon: Youtube, label: "YouTube" },
  { href: "https://twitter.com/flexora_in", icon: Twitter, label: "Twitter" },
];

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link
              href="/"
              className="font-heading font-black text-2xl tracking-[-0.04em] block hover:opacity-80 transition-opacity"
            >
              FLEXORA
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium performance wear for athletes who don&apos;t settle. Built for India&apos;s climate. Made for the grind.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ href, icon: Icon, label }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-muted-foreground hover:text-accent transition-colors rounded-md focus-ring"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Collections */}
          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-sm uppercase tracking-widest">
              Collections
            </h3>
            <ul className="space-y-2">
              {collections.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-sm uppercase tracking-widest">
              Help
            </h3>
            <ul className="space-y-2">
              {policies.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors focus-ring rounded"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-sm uppercase tracking-widest">
              Contact
            </h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>support@flexora.in</p>
              <p>+91 98765 43210</p>
              <p>Mon–Sat, 10AM–7PM IST</p>
            </div>
            <div className="mt-4">
              <p className="text-xs text-muted-foreground mb-2">We accept</p>
              <div className="flex items-center gap-2 flex-wrap">
                {["Visa", "MC", "PayTM", "UPI", "RazorPay"].map((method) => (
                  <span
                    key={method}
                    className="text-[10px] font-medium border border-border/50 rounded px-2 py-1 text-muted-foreground"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} FLEXORA. All rights reserved.</p>
          <p className="font-medium">Made with sweat in India 🇮🇳</p>
        </div>
      </div>
    </footer>
  );
}
