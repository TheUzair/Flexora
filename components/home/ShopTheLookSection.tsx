"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { products } from "@/data/products";

const outfits = [
  {
    id: "look_1",
    title: "Gym Day",
    description: "ProFlex Tights + PowerDry Tee",
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&q=80",
    products: [products[0], products[4]],
    totalPrice: products[0].price + products[4].price,
  },
  {
    id: "look_2",
    title: "Training Ready",
    description: "CoreLift Bra + FlexMove Leggings",
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600&q=80",
    products: [products[2], products[3]],
    totalPrice: products[2].price + products[3].price,
  },
  {
    id: "look_3",
    title: "Street to Gym",
    description: "AeroFit Shorts + EliteCore Hoodie",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    products: [products[1], products[7]],
    totalPrice: products[1].price + products[7].price,
  },
];

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(price);
}

export function ShopTheLookSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="py-16 md:py-24" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">
            Complete the Look
          </span>
          <h2 className="font-heading font-black text-3xl md:text-4xl lg:text-5xl tracking-tight mt-3">
            Shop the Look
          </h2>
          <p className="text-muted-foreground mt-2">
            Outfit combinations built for performance and style
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {outfits.map(({ id, title, description, image, products: outfitProducts, totalPrice }, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group"
            >
              <div className="relative aspect-3/4 rounded-xl overflow-hidden bg-muted mb-4">
                <Image
                  src={image}
                  alt={title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0A0A0A]/80 via-transparent to-transparent" />

                {/* Product dots */}
                <div className="absolute inset-0 p-4 flex flex-col justify-end">
                  <div className="flex gap-2 mb-3">
                    {outfitProducts.map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.slug}`}
                        className="flex items-center gap-1.5 bg-background/90 backdrop-blur-sm rounded-full px-3 py-1.5 text-xs font-medium hover:bg-accent hover:text-accent-foreground transition-colors opacity-0 group-hover:opacity-100"
                        style={{ transitionDelay: "0.1s" }}
                      >
                        <Plus className="h-2.5 w-2.5" />
                        {product.title.split(" ").slice(0, 2).join(" ")}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-heading font-bold text-lg">{title}</h3>
                <p className="text-sm text-muted-foreground">{description}</p>
                <div className="flex items-center justify-between mt-3">
                  <p className="text-sm font-semibold">
                    Complete Look: {formatPrice(totalPrice)}
                  </p>
                  <Link
                    href="/collections"
                    className="text-xs text-accent font-semibold flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    Shop <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
