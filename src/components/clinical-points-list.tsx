import React from "react";

export interface ClinicalPointItem {
  label?: string;
  text: string;
}

interface ClinicalPointsListProps {
  items: (string | ClinicalPointItem)[];
  variant?: "list" | "grid";
  className?: string;
}

/**
 * Renders clinical protocols or care steps as clean scannable numbered points
 * instead of inline prose sequences.
 */
export function ClinicalPointsList({
  items,
  variant = "list",
  className = "",
}: ClinicalPointsListProps) {
  if (variant === "grid") {
    return (
      <ol className={`grid gap-3 sm:grid-cols-3 text-sm text-[#243238] ${className}`}>
        {items.map((raw, idx) => {
          const item = typeof raw === "string" ? { text: raw } : raw;
          const clean = item.text.trim().endsWith(".") ? item.text.trim() : `${item.text.trim()}.`;
          return (
            <li
              key={clean}
              className="rounded-xl border border-[#DCE5E2] bg-white px-4 py-3 leading-relaxed shadow-2xs"
            >
              <span className="font-semibold text-[#123B40]">{idx + 1}. </span>
              {item.label ? <strong className="text-[#123B40]">{item.label}: </strong> : null}
              <span className="text-[#526168]">{clean}</span>
            </li>
          );
        })}
      </ol>
    );
  }

  return (
    <ol
      className={`space-y-1.5 rounded-xl border border-[#DCE5E2] bg-[#FAF8F3] px-4 py-3 text-sm text-[#526168] ${className}`}
    >
      {items.map((raw, idx) => {
        const item = typeof raw === "string" ? { text: raw } : raw;
        const clean = item.text.trim().endsWith(".") ? item.text.trim() : `${item.text.trim()}.`;
        return (
          <li key={clean} className="leading-relaxed">
            <span className="font-semibold text-[#123B40]">{idx + 1}. </span>
            {item.label ? <strong className="text-[#123B40]">{item.label}: </strong> : null}
            <span>{clean}</span>
          </li>
        );
      })}
    </ol>
  );
}
