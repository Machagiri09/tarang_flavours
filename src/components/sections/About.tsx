"use client";

import { motion } from "framer-motion";
import { aboutPoints, siteConfig } from "@/lib/data";
import { images } from "@/lib/images";
import { SafeImage } from "@/components/ui/SafeImage";
import { FadeIn } from "@/components/ui/FadeIn";

export function About() {
  return (
    <section id="about" className="section-pad">
      <div className="max-w-md mx-auto px-4">
        <FadeIn className="mb-6">
          <span className="inline-block px-3 py-1 rounded-full bg-red/10 text-red text-xs font-bold mb-3">
            About Us
          </span>
          <h2 className="text-2xl font-bold mb-3 leading-tight">
            Bringing Nature&apos;s Best to Your Bowl
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            <strong className="text-foreground">{siteConfig.name}</strong> —
            serving Secunderabad since {siteConfig.since} with fresh fruit bowls
            and salads from {siteConfig.address}.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="relative rounded-2xl overflow-hidden h-52 mb-6 shadow-lg border-2 border-green/20">
            <SafeImage
              src={images.about}
              alt="Fresh fruits at TARANG Flavours"
              fill
              sizes="448px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-green/60 to-transparent" />
            <div className="absolute bottom-3 left-3 bg-yellow text-foreground px-3 py-1.5 rounded-xl text-xs font-bold shadow">
              Since {siteConfig.since}
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 gap-3">
          {aboutPoints.map((point, i) => (
            <FadeIn key={point.title} delay={0.15 + i * 0.06}>
              <motion.div
                whileTap={{ scale: 0.98 }}
                className="flex gap-3 p-3.5 rounded-2xl bg-muted border border-green/10"
              >
                <span className="text-xl">{point.emoji}</span>
                <div>
                  <p className="font-bold text-sm">{point.title}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                    {point.text}
                  </p>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
