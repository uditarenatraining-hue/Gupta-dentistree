"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CLINIC_CONFIG } from "@/data/clinic";
import { VERIFIED_REVIEWS, type PatientReview } from "@/data/reviews";

export function TestimonialCarousel({
  reviews = VERIFIED_REVIEWS,
}: {
  reviews?: PatientReview[];
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reviews.length <= 1 || paused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [reviews.length, paused]);

  if (reviews.length === 0) {
    return (
      <Card className="border-[#DCE5E2] bg-white p-8 sm:p-10 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E9F2EF] text-[#123B40]">
          <Star className="h-5 w-5 text-[#C6A77A]" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-serif text-2xl font-semibold text-[#123B40]">
          Authentic Google Patient Reviews
        </h3>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#526168]">
          To uphold complete transparency and Dental Council of India ethics, Gupta&apos;s Dentistree never displays fabricated testimonials. Verified patient reviews from our Google Business Profile can be read directly on Google or imported via the Clinic Admin panel.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button asChild>
            <a
              href={CLINIC_CONFIG.maps.googleBusinessProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View All Google Reviews
              <ExternalLink className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link href="/patient-reviews/">Patient Review Guidelines</Link>
          </Button>
        </div>
      </Card>
    );
  }

  const current = reviews[index];

  return (
    <div
      className="space-y-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Card className="border-[#DCE5E2] bg-white p-7 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1" aria-label={`${current.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < current.rating
                    ? "fill-[#C6A77A] text-[#C6A77A]"
                    : "text-[#DCE5E2]"
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="rounded-full bg-[#E9F2EF] px-3 py-1 text-xs font-medium text-[#123B40]">
            Verified {current.source} Review
          </span>
        </div>

        <blockquote className="mt-5 font-serif text-xl italic leading-relaxed text-[#243238] sm:text-2xl">
          &ldquo;{current.content}&rdquo;
        </blockquote>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E9F2EF] pt-4 text-sm">
          <div>
            <p className="font-semibold text-[#123B40]">{current.patientName}</p>
            <p className="text-xs text-[#526168]">
              {current.treatment ? `${current.treatment} · ` : ""}
              {current.date}
            </p>
          </div>
          <span className="text-xs text-[#526168]">
            Review {index + 1} of {reviews.length}
          </span>
        </div>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Previous review"
            onClick={() => setIndex((i) => (i - 1 + reviews.length) % reviews.length)}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label={paused ? "Resume review rotation" : "Pause review rotation"}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? (
              <Play className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Pause className="h-4 w-4" aria-hidden="true" />
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Next review"
            onClick={() => setIndex((i) => (i + 1) % reviews.length)}
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <Button asChild variant="outline">
          <a
            href={CLINIC_CONFIG.maps.googleBusinessProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View All Google Reviews
            <ExternalLink className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
          </a>
        </Button>
      </div>
    </div>
  );
}
