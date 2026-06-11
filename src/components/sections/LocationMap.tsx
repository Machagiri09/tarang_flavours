"use client";

import { MapPin, Clock, Navigation } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import { motion } from "framer-motion";

export function LocationMap() {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(siteConfig.address)}`;

  return (
    <section id="location" className="section-pad">
      <div className="max-w-md mx-auto px-4">
        <FadeIn className="text-center mb-6">
          <span className="inline-block px-3 py-1 rounded-full bg-green/10 text-green text-xs font-bold mb-3">
            Find Us
          </span>
          <h2 className="text-2xl font-bold mb-2">Visit Our Store</h2>
          <p className="text-sm text-muted-foreground">
            {siteConfig.address}
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="relative rounded-2xl overflow-hidden h-56 shadow-lg border-2 border-green/20 mb-4">
            <iframe
              src={siteConfig.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, position: "absolute", inset: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="TARANG Flavours store location"
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="bg-gradient-to-r from-green to-green-700 text-white rounded-2xl p-4 mb-3">
            <div className="flex items-start gap-2.5 mb-3">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="text-sm">{siteConfig.address}</p>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 shrink-0" />
              <p className="text-sm">{siteConfig.hours}</p>
            </div>
            <motion.a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.97 }}
              className="mt-4 flex items-center justify-center gap-2 w-full py-3 rounded-full bg-white text-green font-bold text-sm shadow"
            >
              <Navigation className="w-4 h-4" />
              Get Directions
            </motion.a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
