import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "mint" | "gold" | "teal" | "outline" | "warning";
}

export function Badge({
  className,
  variant = "mint",
  ...props
}: BadgeProps) {
  const styles = {
    mint: "bg-[#E9F2EF] text-[#123B40] border-[#DCE5E2]",
    gold: "bg-[#FAF8F3] text-[#8A6B3F] border-[#C6A77A]/50",
    teal: "bg-[#123B40] text-white border-[#123B40]",
    outline: "bg-white text-[#526168] border-[#DCE5E2]",
    warning: "bg-[#FEF7E6] text-[#7A5412] border-[#E5C57B]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        styles[variant],
        className
      )}
      {...props}
    />
  );
}
