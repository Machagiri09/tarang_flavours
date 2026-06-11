"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { googleReviews, siteConfig } from "@/lib/data";
import { SafeImage } from "@/components/ui/SafeImage";
import { FadeIn } from "@/components/ui/FadeIn";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${
            i < rating ? "text-yellow fill-yellow" : "text-gray-300 fill-gray-300"
          }`}
        />
      ))}
    </div>
  );
}

function GoogleLogo() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="section-pad bg-muted">
      <div className="max-w-md mx-auto px-4">
        <FadeIn className="text-center mb-6">
          <span className="inline-block px-3 py-1 rounded-full bg-yellow/30 text-orange text-xs font-bold mb-3">
            Google Reviews
          </span>
          <h2 className="text-2xl font-bold mb-3">Loved by Our Community</h2>
          <div className="inline-flex items-center gap-3 bg-white rounded-2xl px-4 py-3 shadow-sm border border-green/10">
            <GoogleLogo />
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-bold">{siteConfig.googleRating}</span>
                <StarRating rating={5} />
              </div>
              <p className="text-xs text-muted-foreground">
                {siteConfig.googleReviewCount} Google reviews
              </p>
            </div>
          </div>
        </FadeIn>

        <div className="flex flex-col gap-3">
          {googleReviews.map((review, i) => (
            <FadeIn key={review.id} delay={i * 0.07}>
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-green/10">
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="relative w-9 h-9 rounded-full overflow-hidden shrink-0">
                    <SafeImage
                      src={review.avatar}
                      alt={review.name}
                      fill
                      sizes="36px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate">{review.name}</p>
                    <p className="text-xs text-muted-foreground">{review.date}</p>
                  </div>
                  <GoogleLogo />
                </div>
                <StarRating rating={review.rating} />
                <p className="text-xs text-muted-foreground leading-relaxed mt-2">
                  {review.text}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
