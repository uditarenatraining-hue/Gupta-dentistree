"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, Expand } from "lucide-react";
import { CLINIC_PHOTOS, type ClinicPhoto } from "@/data/gallery";
import { cn } from "@/lib/utils";

const PHOTO_CATEGORIES = [
  "All",
  "Clinic & Reception",
  "Consultation & Diagnostics",
  "Sterilization & Hygiene",
] as const;

export function SmileGalleryClient({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxPhoto, setLightboxPhoto] = useState<ClinicPhoto | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxPhoto(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filteredPhotos =
    selectedCategory === "All"
      ? CLINIC_PHOTOS
      : CLINIC_PHOTOS.filter((p) => p.category === selectedCategory);

  const visiblePhotos = compact ? CLINIC_PHOTOS.slice(0, 4) : filteredPhotos;

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-[#123B40]">
            Inside Gupta&apos;s Dentistree, Pratap Nagar
          </h3>
          <p className="mt-1 text-sm text-[#526168]">
            Genuine photographs from our clinic exterior, reception, diagnostic desk, and sterilization bay. Click any photo to enlarge.
          </p>
        </div>

        {!compact && (
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter clinic gallery by category"
          >
            {PHOTO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                  selectedCategory === cat
                    ? "border-[#123B40] bg-[#123B40] text-white"
                    : "border-[#DCE5E2] bg-white text-[#526168] hover:border-[#123B40] hover:text-[#123B40]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visiblePhotos.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setLightboxPhoto(photo)}
            className="group relative overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#123B40]"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E9F2EF]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                quality={95}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#123B40] opacity-0 transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <div className="p-4">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#8A6B3F]">
                {photo.category}
              </span>
              <p className="mt-1 font-serif text-base font-medium text-[#123B40]">
                {photo.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Dialog */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#123B40]/85 p-4 backdrop-blur-xs"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close enlarged photo"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#123B40] shadow cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="relative aspect-[4/3] w-full bg-[#123B40]">
              <Image
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                fill
                quality={95}
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <div className="p-5">
              <span className="text-xs font-medium uppercase tracking-wider text-[#8A6B3F]">
                {lightboxPhoto.category}
              </span>
              <h4 className="mt-1 font-serif text-xl font-semibold text-[#123B40]">
                {lightboxPhoto.title}
              </h4>
              <p className="mt-1 text-sm text-[#526168]">{lightboxPhoto.alt}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
