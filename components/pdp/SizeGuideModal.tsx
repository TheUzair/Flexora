"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { sizeGuide } from "@/lib/utils";
import { Ruler } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

export function SizeGuideModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-colors underline underline-offset-2 decoration-dotted focus-ring rounded">
          <Ruler className="h-3.5 w-3.5" />
          Size Guide
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] p-0">
        <DialogHeader className="px-6 pt-6 pb-2">
          <DialogTitle className="font-heading font-bold text-xl">
            Size Guide
          </DialogTitle>
          <p className="text-sm text-muted-foreground mt-1">
            All measurements are in centimetres (cm) and inches (in). Measure
            your body, not your clothes.
          </p>
        </DialogHeader>
        <ScrollArea className="px-6 pb-6" style={{ maxHeight: "calc(90vh - 120px)" }}>
          <div className="mt-4">
            <h3 className="font-heading font-semibold text-sm uppercase tracking-widest mb-3">
              How to Measure
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-sm text-muted-foreground">
              <div className="flex gap-2">
                <span className="text-accent font-bold shrink-0">→</span>
                <span><strong className="text-foreground">Chest:</strong> Measure around the fullest part of your chest, keeping the tape horizontal.</span>
              </div>
              <div className="flex gap-2">
                <span className="text-accent font-bold shrink-0">→</span>
                <span><strong className="text-foreground">Waist:</strong> Measure around your natural waistline, the narrowest part of your torso.</span>
              </div>
              <div className="flex gap-2">
                <span className="text-accent font-bold shrink-0">→</span>
                <span><strong className="text-foreground">Hip:</strong> Measure around the fullest part of your hips and buttocks.</span>
              </div>
              <div className="flex gap-2">
                <span className="text-accent font-bold shrink-0">→</span>
                <span><strong className="text-foreground">Inseam:</strong> Measure from your crotch to the bottom of your ankle.</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    {sizeGuide.headers.map((header) => (
                      <th
                        key={header}
                        className="py-2 px-3 text-left font-semibold text-xs uppercase tracking-wider text-muted-foreground whitespace-nowrap"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sizeGuide.rows.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-muted/20" : ""}>
                      {row.map((cell, j) => (
                        <td
                          key={j}
                          className={`py-2.5 px-3 whitespace-nowrap ${j === 0
                            ? "font-heading font-bold text-accent"
                            : "text-muted-foreground"
                            }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 p-4 bg-accent/10 border border-accent/20 rounded-lg">
              <p className="text-sm font-medium text-accent mb-1">Fit Tip</p>
              <p className="text-sm text-muted-foreground">
                For compression wear, we recommend sizing down for a performance fit. For
                joggers and hoodies, size up for a relaxed fit or stay true to size for
                athletic cut.
              </p>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
