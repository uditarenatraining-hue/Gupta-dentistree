import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { CLINIC_CONFIG } from "@/data/clinic";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  light = false,
}: {
  items: BreadcrumbItem[];
  light?: boolean;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${CLINIC_CONFIG.siteUrl}/`,
      },
      ...items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 2,
        name: item.label,
        ...(item.href ? { item: `${CLINIC_CONFIG.siteUrl}${item.href}` } : {}),
      })),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <nav aria-label="Breadcrumb" className="mb-4">
        <ol
          className={`flex flex-wrap items-center gap-1.5 text-xs sm:text-sm ${
            light ? "text-white/80" : "text-[#526168]"
          }`}
        >
          <li>
            <Link
              href="/"
              className={`transition-colors ${
                light ? "hover:text-white" : "hover:text-[#123B40]"
              }`}
            >
              Home
            </Link>
          </li>
          {items.map((item) => (
            <li key={item.label} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              {item.href ? (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    light ? "hover:text-white" : "hover:text-[#123B40]"
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current="page"
                  className={light ? "font-medium text-white" : "font-medium text-[#123B40]"}
                >
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
