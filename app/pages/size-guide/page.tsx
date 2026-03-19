import type { Metadata } from "next";
import { sizeGuide } from "@/lib/utils";
import { Ruler } from "lucide-react";

export const metadata: Metadata = {
  title: "Size Guide | FLEXORA",
  description: "Find your perfect fit with the FLEXORA Size Guide. Detailed measurements for all products.",
};

export default function SizeGuidePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-16">
      <div className="flex items-center gap-3 mb-8">
        <Ruler className="h-8 w-8 text-accent" />
        <h1 className="font-heading font-black text-4xl md:text-5xl">Size Guide</h1>
      </div>

      <p className="text-muted-foreground text-lg mb-10 max-w-2xl">
        All FLEXORA products are designed for a performance fit. Use the measurements below to find your perfect size. When in doubt, size up for a relaxed fit or size down for compression.
      </p>

      {/* How to Measure */}
      <section className="mb-10">
        <h2 className="font-heading font-bold text-2xl mb-5">How to Measure</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: "Chest", desc: "Measure around the fullest part of your chest, keeping the tape parallel to the ground." },
            { label: "Waist", desc: "Measure around your natural waistline, the narrowest part of your torso." },
            { label: "Hip", desc: "Stand with feet together and measure around the fullest part of your hips and seat." },
            { label: "Inseam", desc: "Measure from your crotch to the bottom of your ankle along the inside leg." },
          ].map(({ label, desc }) => (
            <div key={label} className="flex gap-3 p-4 border border-border rounded-xl">
              <span className="text-accent font-black font-heading text-xl shrink-0">→</span>
              <div>
                <p className="font-bold mb-1">{label}</p>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Size Table */}
      <section className="mb-10">
        <h2 className="font-heading font-bold text-2xl mb-5">Size Chart</h2>
        <p className="text-sm text-muted-foreground mb-4">All measurements in centimetres (cm) and inches (in).</p>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                {sizeGuide.headers.map((h) => (
                  <th key={h} className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sizeGuide.rows.map((row, i) => (
                <tr key={i} className={`border-b border-border last:border-0 ${i % 2 === 0 ? "" : "bg-muted/10"}`}>
                  {row.map((cell, j) => (
                    <td key={j} className={`py-3 px-4 whitespace-nowrap ${j === 0 ? "font-heading font-bold text-accent" : "text-muted-foreground"}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Fit Tips */}
      <section className="bg-accent/5 border border-accent/20 rounded-2xl p-6">
        <h2 className="font-heading font-bold text-xl mb-4 text-accent">Fit Tips</h2>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li><strong className="text-foreground">Compression Tights & Shorts:</strong> For therapeutic compression, size down. For athletic wear, true to size.</li>
          <li><strong className="text-foreground">Joggers & Hoodies:</strong> Size up for a relaxed streetwear fit. True to size for an athletic cut.</li>
          <li><strong className="text-foreground">Sports Bras:</strong> Size down for maximum support. True to size for light/medium activity.</li>
          <li><strong className="text-foreground">Tees:</strong> True to size gives a fitted athletic look. Size up for a relaxed feel.</li>
        </ul>
      </section>
    </div>
  );
}
