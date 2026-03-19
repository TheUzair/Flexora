"use client";

import { useState } from "react";
import { Bell, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface NotifyMeProps {
  productId: string;
  productName: string;
  size: string;
}

export function NotifyMe({ productId, productName, size }: NotifyMeProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/notify-me", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, productId, size }),
      });
      if (res.ok) {
        setSubmitted(true);
        toast.success("You're on the list! We'll notify you when it's back.");
      } else {
        toast.error("Something went wrong. Try again.");
      }
    } catch {
      toast.error("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex items-start gap-3 p-4 bg-accent/10 border border-accent/20 rounded-xl">
        <CheckCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-sm">You&apos;re on the list!</p>
          <p className="text-sm text-muted-foreground mt-0.5">
            We&apos;ll email you at <strong>{email}</strong> when {productName} (Size {size}) is back in stock.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 border border-border rounded-xl bg-muted/10">
      <div className="flex items-center gap-2 mb-3">
        <Bell className="h-4 w-4 text-accent" />
        <span className="font-semibold text-sm">Notify me when available</span>
      </div>
      <p className="text-xs text-muted-foreground mb-3">
        Size <strong>{size}</strong> is currently out of stock. Enter your email to be notified when it&apos;s restocked.
      </p>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 h-9 text-sm"
          required
        />
        <Button
          type="submit"
          size="sm"
          disabled={loading}
          className="bg-accent text-black hover:bg-accent/90 font-bold shrink-0"
        >
          {loading ? "..." : "Notify Me"}
        </Button>
      </form>
    </div>
  );
}
