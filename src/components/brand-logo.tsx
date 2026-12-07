import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function BrandLogo({ variant = "dark", className }: BrandLogoProps) {
  const isLight = variant === "light";

  if (isLight) {
    return (
      <Link
        href="/"
        className={cn(
          "inline-flex items-center rounded-2xl border border-[#C6A77A]/40 bg-white px-4 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.16)] transition-transform duration-200 hover:scale-[1.01]",
          className
        )}
        aria-label="Gupta's Dentistree – Home"
      >
        <Image
          src="/images/brand/logo.jpg"
          alt="Gupta's Dentistree – Experience The Advanced And Painless Dentistry Since 2017"
          width={185}
          height={84}
          quality={95}
          className="h-14 w-auto object-contain"
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center shrink-0 transition-opacity duration-200 hover:opacity-90",
        className
      )}
      aria-label="Gupta's Dentistree – Home"
    >
      <Image
        src="/images/brand/logo.jpg"
        alt="Gupta's Dentistree – Experience The Advanced And Painless Dentistry Since 2017"
        width={176}
        height={80}
        priority
        quality={95}
        className="h-12 w-auto object-contain mix-blend-multiply sm:h-14"
      />
    </Link>
  );
}
