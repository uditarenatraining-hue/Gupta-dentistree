import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DoctorCard } from "@/components/doctor-card";
import { InternalLinksBand } from "@/components/internal-links-band";
import { CtaSection } from "@/components/cta-section";
import { CLINIC_CONFIG } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import { DENTIST_SCHEMA_ID, SITE_URL, buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Dentists in Jaipur | Dr. Ajay & Dr. Nikita Gupta",
  description:
    "Meet Dr. Ajay Gupta (BDS, MDS Implantologist) and Dr. Nikita Gupta (BDS Cosmetic & RCT Specialist) at Gupta's Dentistree in Pratap Nagar, Jaipur.",
  path: "/doctors/",
  image: {
    url: "/images/clinic/doctors-emblem-standing.jpg",
    width: 1200,
    height: 900,
    alt: "Dr. Ajay Gupta and Dr. Nikita Gupta at Gupta's Dentistree, Jaipur",
  },
});

export default function DoctorsPage() {
  const doctorsCollectionSchema = buildWebPageSchema({
    type: "CollectionPage",
    name: "Our Dentists in Jaipur | Dr. Ajay & Dr. Nikita Gupta",
    description:
      "Meet Dr. Ajay Gupta (BDS, MDS Implantologist) and Dr. Nikita Gupta (BDS Cosmetic & RCT Specialist) at Gupta's Dentistree in Pratap Nagar, Jaipur.",
    path: "/doctors/",
    primaryImageUrl: "/images/clinic/doctors-emblem-standing.jpg",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: DOCTORS.map((doc, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Physician",
          "@id": `${SITE_URL}/doctors/${doc.slug}/#physician`,
          name: doc.name,
          url: `${SITE_URL}/doctors/${doc.slug}/`,
          jobTitle: doc.role,
          medicalSpecialty: doc.speciality,
          worksFor: { "@id": DENTIST_SCHEMA_ID },
        },
      })),
    },
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(doctorsCollectionSchema) }}
      />
      <section className="bg-[#FAF8F3] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Our Doctors" }]} />

          <div className="mb-8 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                Dental Specialists in Pratap Nagar, Jaipur
              </span>
              <h1 className="mt-2 font-serif text-4xl font-semibold text-[#123B40] sm:text-5xl">
                Our Dental Team
              </h1>
              <p data-speakable="true" className="aeo-summary mt-3 text-base leading-relaxed text-[#526168]">
                At Gupta&apos;s Dentistree, your treatment is guided directly by our founding dentists—combining prosthodontic implant expertise with gentle root canal and aesthetic care. Every patient receives unhurried diagnosis, transparent options, and direct specialist follow-up.
              </p>
            </div>
            <div className="lg:col-span-4 rounded-2xl border border-[#DCE5E2] bg-white p-5 shadow-2xs space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6B3F]">
                Direct Specialist Care Since {CLINIC_CONFIG.establishedYear}
              </p>
              <p className="text-sm font-medium text-[#123B40]">
                MDS Prosthodontics · Endodontics · Cosmetic Dentistry
              </p>
              <p className="text-xs text-[#526168]">
                Mon–Sat: {CLINIC_CONFIG.hours[0].morning} &amp; {CLINIC_CONFIG.hours[0].evening}
              </p>
            </div>
          </div>

          <h2 className="sr-only">Clinic Directors and Specialists</h2>
          <div className="grid gap-8 lg:grid-cols-2">
            {DOCTORS.map((doc) => (
              <DoctorCard key={doc.slug} doctor={doc} />
            ))}
          </div>
        </div>
      </section>

      <InternalLinksBand excludeHref="/doctors/" bgClassName="bg-white" />

      <CtaSection source="doctors_listing_cta" />
    </>
  );
}
