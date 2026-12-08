import type { Metadata } from "next";
import { CalendarCheck, CheckCircle2, Phone } from "lucide-react";
import { BookAppointmentTrigger } from "@/components/booking-modal";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { TreatmentCard } from "@/components/treatment-card";
import { InternalLinksBand } from "@/components/internal-links-band";
import { CtaSection } from "@/components/cta-section";
import { CLINIC_CONFIG } from "@/data/clinic";
import { TREATMENTS } from "@/data/treatments";
import { SITE_URL, buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Dental Treatments in Jaipur | Gupta's Dentistree",
  description:
    "Explore dental implants, painless root canal treatment, zirconia crowns, veneers, braces, dentures, and scaling at Gupta's Dentistree in Pratap Nagar, Jaipur.",
  path: "/treatments/",
  image: {
    url: "/images/treatments/dental-implants-model.jpg",
    width: 1200,
    height: 750,
    alt: "Dental implants and restorative dentistry treatments at Gupta's Dentistree, Jaipur",
  },
});

export default function TreatmentsOverviewPage() {
  const treatmentsCatalogSchema = buildWebPageSchema({
    type: "MedicalWebPage",
    name: "Dental Treatments in Jaipur | Gupta's Dentistree",
    description:
      "Explore dental implants, painless root canal treatment, zirconia crowns, veneers, braces, dentures, and scaling at Gupta's Dentistree in Pratap Nagar, Jaipur.",
    path: "/treatments/",
    primaryImageUrl: "/images/treatments/dental-implants-model.jpg",
    mainEntity: {
      "@type": "ItemList",
      name: "Specialized Dental Treatments at Gupta's Dentistree",
      itemListElement: TREATMENTS.map((t, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "MedicalProcedure",
          "@id": `${SITE_URL}/treatments/${t.slug}/#procedure`,
          name: t.name,
          description: t.shortDescription,
          relevantSpecialty: t.category,
          url: `${SITE_URL}/treatments/${t.slug}/`,
        },
      })),
    },
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(treatmentsCatalogSchema) }}
      />
      <section className="bg-[#FAF8F3] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Treatments" }]} />

          <div className="mb-8 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                Comprehensive Dentistry in Jaipur
              </span>
              <h1 className="mt-2 font-serif text-4xl font-semibold text-[#123B40] sm:text-5xl">
                Dental Treatments at Gupta&apos;s Dentistree
              </h1>
              <p data-speakable="true" className="aeo-summary mt-3 text-base leading-relaxed text-[#526168]">
                From preventive oral hygiene and gentle root canal care to dental implants, ceramic crowns, and smile designing, browse each treatment guide to understand indications, step-by-step procedures, and expected recovery.
              </p>
            </div>
            <div className="lg:col-span-4 rounded-2xl border border-[#E5E0D5] bg-white p-5 shadow-2xs">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6B3F]">
                13 Specialized Services
              </p>
              <p className="mt-1.5 text-sm text-[#526168]">
                All procedures follow strict Class-B autoclave sterilization and transparent pre-treatment estimates.
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-[#123B40]">
                <span className="rounded-full bg-[#E9F2EF] px-2.5 py-1">Preventive</span>
                <span className="rounded-full bg-[#E9F2EF] px-2.5 py-1">Restorative</span>
                <span className="rounded-full bg-[#E9F2EF] px-2.5 py-1">Cosmetic</span>
                <span className="rounded-full bg-[#E9F2EF] px-2.5 py-1">Implants</span>
              </div>
            </div>
          </div>

          <h2 className="sr-only">Comprehensive Dental Treatments Directory</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TREATMENTS.map((treatment) => (
              <TreatmentCard key={treatment.slug} treatment={treatment} />
            ))}

            {/* 2-column guided consultation card balancing the 13th treatment card in a 3-column grid */}
            <div className="sm:col-span-2 flex flex-col justify-between rounded-2xl border border-[#123B40] bg-[#123B40] p-6 sm:p-8 text-white shadow-sm">
              <div className="space-y-4">
                <span className="inline-block rounded-full border border-[#C6A77A]/40 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A77A]">
                  Not Sure Which Treatment Fits?
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold !text-white leading-snug">
                  Start With a Clinical Diagnosis &amp; Digital Check-up
                </h3>
                <p className="text-sm leading-relaxed text-white/80 max-w-2xl">
                  Unsure whether a tooth needs a root canal, restorative filling, ceramic crown, or implant replacement? Book a chairside examination with Dr. Ajay Gupta (MDS Prosthodontics) and Dr. Nikita Gupta for clear options and transparent pricing before any procedure begins.
                </p>
                <div className="grid gap-2.5 pt-1 sm:grid-cols-2 text-xs text-white/85">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C6A77A]" aria-hidden="true" />
                    <span>Digital radiograph &amp; intraoral assessment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C6A77A]" aria-hidden="true" />
                    <span>Step-by-step treatment &amp; cost walkthrough</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C6A77A]" aria-hidden="true" />
                    <span>Morning &amp; evening slots (Mon–Sat)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C6A77A]" aria-hidden="true" />
                    <span>Conservative, tooth-preserving approach</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/15 pt-5">
                <BookAppointmentTrigger
                  source="treatments-grid-card"
                  className="bg-[#C6A77A] text-[#123B40] hover:bg-[#d5ba92]"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  Book Consultation
                </BookAppointmentTrigger>
                <a
                  href={CLINIC_CONFIG.contact.phoneHref}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/25 px-4 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
                  Call {CLINIC_CONFIG.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <InternalLinksBand excludeHref="/treatments/" bgClassName="bg-white" />

      <CtaSection source="treatments_overview_cta" />
    </>
  );
}
