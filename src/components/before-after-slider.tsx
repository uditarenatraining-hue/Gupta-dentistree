"use client";

import { useState } from "react";
import Image from "next/image";
import { ShieldCheck, SlidersHorizontal } from "lucide-react";
import type { SmileCase } from "@/data/gallery";

export function BeforeAfterSlider({ item }: { item: SmileCase }) {
  const [position, setPosition] = useState(50);

  if (!item.consentDocumented || !item.beforeImage || !item.afterImage) {
    return (
      <div className="rounded-2xl border border-dashed border-[#C6A77A]/70 bg-[#FAF8F3] p-6 flex flex-col justify-between min-h-[280px]">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-[#E9F2EF] px-3 py-1 text-xs font-medium text-[#123B40]">
              {item.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#8A6B3F]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Consent Verified Slot
            </span>
          </div>
          <h3 className="mt-4 font-serif text-lg font-semibold text-[#123B40]">
            {item.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-[#526168]">
            Treatment: {item.treatmentUsed}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#526168]">
            {item.summary}
          </p>
        </div>

        <div className="mt-5 rounded-xl border border-[#DCE5E2] bg-white p-3.5 text-xs text-[#526168]">
          <div className="flex items-center gap-2 font-medium text-[#123B40]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#C6A77A]" aria-hidden="true" />
            Before / After Comparison Ready
          </div>
          <p className="mt-1 leading-relaxed">{item.statusNote}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#DCE5E2] bg-white overflow-hidden shadow-xs">
      <div className="relative aspect-[4/3] w-full select-none overflow-hidden bg-[#E9F2EF]">
        <Image
          src={item.afterImage}
          alt={`${item.title} after treatment`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={item.beforeImage}
            alt={`${item.title} before treatment`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow"
          style={{ left: `${position}%` }}
        >
          <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-[#123B40] bg-white text-xs font-semibold text-[#123B40] shadow">
            ⇄
          </span>
        </div>
        <span className="absolute left-3 top-3 rounded bg-[#123B40]/85 px-2 py-0.5 text-[11px] font-medium text-white">
          Before
        </span>
        <span className="absolute right-3 top-3 rounded bg-[#123B40]/85 px-2 py-0.5 text-[11px] font-medium text-white">
          After
        </span>
      </div>
      <div className="p-5">
        <label className="block text-xs font-medium text-[#526168]">
          Drag slider to compare ({position}%)
          <input
            type="range"
            min={0}
            max={100}
            value={position}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label={`Before and after comparison for ${item.title}`}
            className="mt-2 w-full accent-[#123B40] cursor-pointer"
          />
        </label>
        <h3 className="mt-3 font-serif text-lg font-semibold text-[#123B40]">{item.title}</h3>
        <p className="mt-1 text-xs font-medium text-[#8A6B3F]">{item.treatmentUsed}</p>
        <p className="mt-2 text-sm text-[#526168]">{item.summary}</p>
      </div>
    </div>
  );
}
