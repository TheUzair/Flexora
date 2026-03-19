import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { MobileNav } from "@/components/layout/MobileNav";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "FLEXORA — Built for the Grind",
    template: "%s | FLEXORA",
  },
  description:
    "Premium performance wear for athletes who don't settle. Moisture-wicking, 4-way stretch, anti-odor tech. Made for India's climate.",
  keywords: [
    "activewear",
    "gym wear",
    "performance wear",
    "compression tights",
    "sports bra",
    "gym shorts",
    "athleisure",
    "FLEXORA",
    "India gym wear",
  ],
  openGraph: {
    type: "website",
    siteName: "FLEXORA",
    title: "FLEXORA — Built for the Grind",
    description: "Premium performance wear for athletes who don't settle.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@flexora_in",
  },
  metadataBase: new URL("https://flexora.in"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-body antialiased min-h-screen flex flex-col`}
      >
        <Providers>
          <AnnouncementBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <MobileNav />
        </Providers>
      </body>
    </html>
  );
}
