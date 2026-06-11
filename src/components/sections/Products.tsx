"use client";

import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { products, whatsappUrl } from "@/lib/data";
import { SafeImage } from "@/components/ui/SafeImage";
import { FadeIn } from "@/components/ui/FadeIn";

export function Products() {
  return (
    <section id="products" className="section-pad bg-muted">
      <div className="w-full max-w-md mx-auto px-4">
        <FadeIn className="text-center mb-8">
          <span className="inline-block px-3 py-1 rounded-full bg-green text-white text-xs font-bold mb-3">
            Our Menu
          </span>
          <h2 className="text-2xl font-bold mb-2">Fresh &amp; Healthy Bowls</h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Handcrafted daily with seasonal fruits and garden-fresh ingredients.
          </p>
        </FadeIn>

        <div className="flex flex-col gap-5">
          {products.map((product, i) => (
            <FadeIn key={product.id} delay={i * 0.08}>
              <motion.article
                whileTap={{ scale: 0.98 }}
                className={`rounded-3xl overflow-hidden border-2 ${product.accent} bg-background shadow-md`}
              >
                <div className={`relative h-48 w-full ${product.bg}`}>
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 448px) 100vw, 448px"
                    className="object-cover"
                    priority={i === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-white/95 text-xs font-bold text-foreground shadow">
                    {product.name}
                  </span>
                  <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-green text-white text-xs font-bold shadow">
                    {product.priceLabel}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {product.description}
                  </p>
                  <motion.a
                    href={whatsappUrl(`I'd like to order ${product.name}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-gradient-to-r from-orange to-red-500 text-white text-sm font-bold shadow-md shadow-orange/25"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Order Now
                  </motion.a>
                </div>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
