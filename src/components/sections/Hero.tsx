"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides, promoSlides, siteConfig, whatsappUrl } from "@/lib/data";
import { SafeImage } from "@/components/ui/SafeImage";

const floatingFruits = [
  { emoji: "🍊", style: { top: "15%", left: "4%" }, delay: 0 },
  { emoji: "🍓", style: { top: "10%", right: "5%" }, delay: 0.4 },
  { emoji: "🥭", style: { bottom: "30%", right: "4%" }, delay: 0.8 },
  { emoji: "🍇", style: { bottom: "35%", left: "3%" }, delay: 1.2 },
  { emoji: "🍋", style: { top: "40%", right: "3%" }, delay: 0.6 },
];

export function Hero() {
  const [slide, setSlide] = useState(0);
  const [promo, setPromo] = useState(0);

  const nextSlide = useCallback(
    () => setSlide((s) => (s + 1) % heroSlides.length),
    []
  );
  const prevSlide = () =>
    setSlide((s) => (s - 1 + heroSlides.length) % heroSlides.length);

  useEffect(() => {
    const t = setInterval(nextSlide, 4500);
    return () => clearInterval(t);
  }, [nextSlide]);

  useEffect(() => {
    const t = setInterval(
      () => setPromo((p) => (p + 1) % promoSlides.length),
      3000
    );
    return () => clearInterval(t);
  }, []);

  const current = heroSlides[slide];
  const currentPromo = promoSlides[promo];

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-end overflow-hidden"
    >
      {/* Vibrant colour blobs — mobile visible */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -left-20 w-56 h-56 rounded-full bg-green/30 blur-3xl" />
        <div className="absolute top-1/3 -right-16 w-48 h-48 rounded-full bg-orange/35 blur-3xl" />
        <div className="absolute bottom-20 left-1/4 w-40 h-40 rounded-full bg-yellow/30 blur-3xl" />
        <div className="absolute bottom-10 right-1/4 w-32 h-32 rounded-full bg-red/25 blur-3xl" />
      </div>

      {/* Background slider — images only (reliable on mobile) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <SafeImage
            src={current.src}
            alt={current.alt}
            fill
            priority={slide === 0}
            sizes="100vw"
            className="object-cover"
          />
          {/* Vibrant layered overlay */}
          <div
            className={`absolute inset-0 bg-gradient-to-t ${current.overlay}`}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/75" />
        </motion.div>
      </AnimatePresence>

      {/* Floating fruits — shown on mobile too */}
      {floatingFruits.map((f, i) => (
        <motion.span
          key={i}
          className="absolute text-2xl sm:text-4xl pointer-events-none select-none z-10"
          style={f.style}
          animate={{ y: [0, -14, 0], rotate: [0, 8, -8, 0] }}
          transition={{
            duration: 3.5 + i * 0.4,
            repeat: Infinity,
            delay: f.delay,
            ease: "easeInOut",
          }}
        >
          {f.emoji}
        </motion.span>
      ))}

      {/* Slider dots — mobile friendly */}
      <div className="absolute bottom-[9.5rem] left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white active:scale-95"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="flex gap-1.5">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === slide
                  ? "w-6 bg-yellow shadow shadow-yellow/50"
                  : "w-2 bg-white/60"
              }`}
            />
          ))}
        </div>
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="w-8 h-8 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white active:scale-95"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Content — mobile-first sizing */}
      <div className="relative z-10 w-full px-4 pt-24 pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block mb-3 px-3 py-1 rounded-full bg-green text-white text-xs font-bold shadow-lg shadow-green/40">
            Since {siteConfig.since} · {siteConfig.location}
          </span>

          <h1 className="text-[1.75rem] leading-tight font-bold text-white mb-3 max-w-[20rem]">
            Fresh Fruit Bowls{" "}
            <span className="text-yellow drop-shadow-sm">Delivered Daily</span>
          </h1>

          <p className="text-sm text-white/90 max-w-[18rem] mb-5 leading-relaxed">
            {siteConfig.tagline}
          </p>

          <div className="flex flex-col gap-2.5 mb-8 max-w-[16rem]">
            <motion.a
              href={whatsappUrl("Hi! I'd like to order a fruit bowl.")}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.96 }}
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-green to-green-700 text-white font-bold text-sm shadow-xl shadow-green/40"
            >
              Order Now <ArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="#products"
              whileTap={{ scale: 0.96 }}
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-orange to-red-500 text-white font-bold text-sm shadow-lg shadow-orange/30"
            >
              View Menu
            </motion.a>
          </div>
        </motion.div>

        {/* Rotating promo — full width on mobile */}
        <AnimatePresence mode="wait">
          <motion.div
            key={promo}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
            className={`rounded-2xl px-4 py-3.5 bg-gradient-to-r ${currentPromo.color} text-white shadow-xl w-full max-w-sm`}
          >
            <p className="text-xs font-bold mb-0.5">{currentPromo.badge}</p>
            <p className="text-base font-bold leading-snug">
              {currentPromo.title}
            </p>
            <p className="text-xs text-white/90 mt-0.5">
              {currentPromo.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
