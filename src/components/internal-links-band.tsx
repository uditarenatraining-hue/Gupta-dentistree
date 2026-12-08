import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface InternalLinkItem {
  href: string;
  label: string;
  description: string;
}

const DEFAULT_HUB_LINKS: InternalLinkItem[] = [
  {
    href: "/treatments/",
    label: "All 13 Dental Treatments",
    description: "Explore implants, root canal care, crowns, veneers, braces, and cleaning guides.",
  },
  {
    href: "/doctors/",
    label: "Meet Our Dental Specialists",
    description: "Consult Dr. Ajay Gupta (MDS Prosthodontist) & Dr. Nikita Gupta (Cosmetic & RCT).",
  },
  {
    href: "/smile-gallery/",
    label: "Clinic & Sterilization Tour",
    description: "Inspect our Pratap Nagar reception, digital diagnostics, and Class-B autoclave bay.",
  },
  {
    href: "/patient-reviews/",
    label: "Verified Patient Reviews",
    description: "Read clinic feedback guidelines and open our verified Google Business Profile.",
  },
  {
    href: "/blog/",
    label: "Doctor-Reviewed Dental Blog",
    description: "Step-by-step patient education articles on oral hygiene, RCT, and implants.",
  },
  {
    href: "/book-appointment/",
    label: "Book Consultation Online",
    description: "Request morning or evening OPD slots in Sector 3, Pratap Nagar, Jaipur.",
  },
];

export function InternalLinksBand({
  heading = "Explore Related Clinic Guides & Pages",
  subheading = "Navigate directly to treatments, specialist profiles, sterilization standards, and patient education resources.",
  excludeHref,
  links = DEFAULT_HUB_LINKS,
  bgClassName = "bg-white",
}: {
  heading?: string;
  subheading?: string;
  excludeHref?: string;
  links?: InternalLinkItem[];
  bgClassName?: string;
}) {
  const visible = excludeHref
    ? links.filter((l) => l.href !== excludeHref).slice(0, 6)
    : links.slice(0, 6);

  return (
    <section className={`${bgClassName} py-10 border-t border-[#DCE5E2]`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
              Helpful Clinic Resources
            </span>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#123B40] sm:text-3xl">
              {heading}
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-[#526168]">{subheading}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between rounded-2xl border border-[#DCE5E2] bg-[#FAF8F3] p-5 transition-colors hover:border-[#123B40]/40 hover:bg-[#E9F2EF]/50"
            >
              <div>
                <p className="font-serif text-lg font-semibold text-[#123B40] group-hover:underline">
                  {item.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#526168]">
                  {item.description}
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#123B40]">
                Visit Page
                <ArrowRight className="h-3.5 w-3.5 text-[#C6A77A]" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
