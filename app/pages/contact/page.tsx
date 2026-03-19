"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [subject, setSubject] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1200));
    toast.success("Message sent! We'll get back to you within 24 hours.");
    (e.target as HTMLFormElement).reset();
    setSubject("");
    setSubmitting(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 md:py-16">
      <h1 className="font-heading font-black text-4xl md:text-5xl mb-4">
        Contact Us
      </h1>
      <p className="text-muted-foreground text-lg mb-12 max-w-xl">
        Got a question, feedback, or just want to talk gear? We&apos;re here for you. Expect a reply within 24 hours on business days.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12">
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Your Name *</Label>
              <Input id="name" name="name" placeholder="Arjun Sharma" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email Address *</Label>
              <Input id="email" name="email" type="email" placeholder="arjun@example.com" required />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="subject">Subject *</Label>
            <Select onValueChange={(value) => setSubject((value as string) ?? "")} required>
              <SelectTrigger id="subject">
                <SelectValue placeholder="What is this about?" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="order">Order Issue</SelectItem>
                <SelectItem value="return">Return / Exchange</SelectItem>
                <SelectItem value="product">Product Question</SelectItem>
                <SelectItem value="shipping">Shipping Query</SelectItem>
                <SelectItem value="partnership">Partnership / Wholesale</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {subject === "order" && (
            <div className="space-y-1.5">
              <Label htmlFor="orderNumber">Order Number</Label>
              <Input id="orderNumber" name="orderNumber" placeholder="FLEX-XXXXXX" />
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="message">Message *</Label>
            <Textarea
              id="message"
              name="message"
              placeholder="Tell us how we can help..."
              rows={5}
              required
              className="resize-none"
            />
          </div>

          <Button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto bg-accent text-black hover:bg-accent/90 font-bold"
          >
            <Send className="h-4 w-4 mr-2" />
            {submitting ? "Sending…" : "Send Message"}
          </Button>
        </form>

        {/* Contact Info */}
        <aside className="space-y-6">
          <div className="border border-border rounded-2xl p-6 space-y-5">
            <h2 className="font-heading font-bold text-xl">Get in Touch</h2>
            {[
              { icon: Mail, label: "Email", value: "support@flexora.in", href: "mailto:support@flexora.in" },
              { icon: Phone, label: "Phone / WhatsApp", value: "+91 9876 543 210", href: "tel:+919876543210" },
              { icon: MapPin, label: "Address", value: "FLEXORA HQ, 42 Industrial Area, Phase 2, Bengaluru – 560058, India", href: null },
            ].map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex gap-3">
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <Icon className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{label}</p>
                  {href ? (
                    <a href={href} className="text-sm font-medium hover:text-accent transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="border border-border rounded-2xl p-6">
            <h3 className="font-heading font-bold text-base mb-3">Support Hours</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex justify-between">
                <span>Monday – Friday</span>
                <span className="font-medium text-foreground">9 AM – 7 PM IST</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday</span>
                <span className="font-medium text-foreground">10 AM – 5 PM IST</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="font-medium text-foreground">Closed</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
