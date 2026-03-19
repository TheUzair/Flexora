"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import axios from "axios";
import { ArrowRight, Zap } from "lucide-react";

export function NewsletterSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    try {
      const { data } = await axios.post("/api/newsletter", { email });
      toast.success(data.message || "Subscribed! Check your email for your discount code.");
      setSubscribed(true);
      setEmail("");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="relative py-16 md:py-24 overflow-hidden bg-[#0A0A0A]"
      ref={ref}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, #E8FF00 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, #E8FF00 0%, transparent 50%)
          `,
        }}
      />

      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="h-5 w-5 text-accent" />
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">
              Exclusive Offer
            </span>
          </div>

          <h2 className="font-heading font-black text-[#F0EDE8] text-3xl md:text-5xl tracking-tight leading-tight mb-4">
            Get 15% Off
            <br />
            Your First Order
          </h2>
          <p className="text-[#F0EDE8]/60 text-base mb-8">
            Join 10,000+ athletes getting early access to new drops, exclusive
            deals, and training tips. Unsubscribe anytime.
          </p>

          {subscribed ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-accent/10 border border-accent/30 rounded-xl p-6"
            >
              <p className="font-heading font-bold text-accent text-xl mb-1">
                You&apos;re in! 🎉
              </p>
              <p className="text-[#F0EDE8]/70 text-sm">
                Your 15% off code{" "}
                <span className="font-bold text-accent">FLEX15</span> is on its
                way to your inbox.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-[#F0EDE8]/10 border-[#F0EDE8]/20 text-[#F0EDE8] placeholder:text-[#F0EDE8]/30 focus:border-accent h-12"
                aria-label="Email address for newsletter"
              />
              <Button
                type="submit"
                disabled={loading}
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-heading font-bold uppercase tracking-wider h-12 px-6 group shrink-0"
              >
                {loading ? "Joining..." : (
                  <>
                    Get 15% Off
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>
            </form>
          )}

          <p className="text-[#F0EDE8]/30 text-xs mt-4">
            No spam. Unsubscribe anytime. By signing up you agree to our Privacy Policy.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
