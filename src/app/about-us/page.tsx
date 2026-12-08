import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, HeartHandshake, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Button } from "@/components/ui/button";
import { BookAppointmentTrigger } from "@/components/booking-modal";
import { Card } from "@/components/ui/card";
import { DoctorCard } from "@/components/doctor-card";
import { InternalLinksBand } from "@/components/internal-links-band";
import { CtaSection } from "@/components/cta-section";
import { CLINIC_CONFIG } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import { DENTIST_SCHEMA_ID, buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Gupta's Dentistree | Dental Clinic in Jaipur",
  description:
    "Founded in 2017 in Pratap Nagar, Jaipur, Gupta's Dentistree combines Dr. Ajay Gupta's prosthodontic expertise with Dr. Nikita Gupta's gentle care.",
  path: "/about-us/",
  image: {
    url: "/images/clinic/clinic-exterior-wide.jpg",
    width: 1200,
    height: 900,
    alt: "Gupta's Dentistree Dental Clinic exterior storefront in Sector 3, Pratap Nagar, Jaipur",
  },
});

export default function AboutUsPage() {
  const aboutPageSchema = buildWebPageSchema({
    type: "AboutPage",
    name: "About Gupta's Dentistree Dental Clinic | Pratap Nagar, Jaipur",
    description:
      "Founded in 2017 in Pratap Nagar, Jaipur, Gupta's Dentistree combines Dr. Ajay Gupta's prosthodontic expertise with Dr. Nikita Gupta's gentle care.",
    path: "/about-us/",
    primaryImageUrl: "/images/clinic/clinic-exterior-wide.jpg",
    mainEntity: { "@id": DENTIST_SCHEMA_ID },
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />
      <section className="bg-[#FAF8F3] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "About Us" }]} />

          <div className="grid items-center gap-8 lg:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                Established 2017 · Pratap Nagar, Jaipur
              </span>
              <h1 className="font-serif text-4xl font-semibold text-[#123B40] sm:text-5xl">
                Personalized Dental Care Built on Trust, Precision &amp; Comfort
              </h1>
              <p data-speakable="true" className="aeo-summary text-base leading-relaxed text-[#526168]">
                Gupta&apos;s Dentistree serves families across Pratap Nagar, Sanganer, Jagatpura, Sitapura, and greater Jaipur with comprehensive general, cosmetic, endodontic, and prosthodontic dental care.
              </p>
              <p className="text-base leading-relaxed text-[#526168]">
                Since 2017, our clinic has focused on clear clinical communication. We explain what your X-rays and oral exam show in plain language, discuss gentle tooth-saving options first, and maintain Class-B autoclave sterilization between every appointment.
              </p>
              <p className="text-base leading-relaxed text-[#526168]">
                Whether you visit for routine tooth cleaning, a single filling, root canal therapy, or full-mouth dental implants, Dr. Ajay Gupta and Dr. Nikita Gupta supervise your care directly from consultation through recovery. Located conveniently in Sector 3, Pratap Nagar with morning and evening consultation hours six days a week, the clinic welcomes children, adults, and seniors from across South Jaipur.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <BookAppointmentTrigger size="lg" source="about_us_hero">
                  Schedule a Visit
                </BookAppointmentTrigger>
                <Button asChild variant="outline" size="lg">
                  <Link href="/treatments/">
                    View Our Treatments
                    <ArrowRight className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#DCE5E2] bg-[#E9F2EF] shadow-lg">
                <Image
                  src="/images/clinic/clinic-exterior-wide.jpg"
                  alt="Gupta's Dentistree Dental Clinic exterior storefront in Sector 3, Pratap Nagar, Jaipur"
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 border-y border-[#DCE5E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="p-7 bg-[#FAF8F3]">
              <HeartHandshake className="h-6 w-6 text-[#C6A77A]" aria-hidden="true" />
              <h2 className="mt-4 font-serif text-xl font-semibold text-[#123B40]">
                Patient-First Consultation
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#526168]">
                Every visit begins by listening carefully to your symptoms, timeline, and comfort preferences—never rushing into procedures without clear explanation.
              </p>
            </Card>
            <Card className="p-7 bg-[#FAF8F3]">
              <ShieldCheck className="h-6 w-6 text-[#C6A77A]" aria-hidden="true" />
              <h2 className="mt-4 font-serif text-xl font-semibold text-[#123B40]">
                Hygiene &amp; Autoclave Protocols
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#526168]">
                Dedicated steam autoclave sterilization units, surface disinfection between appointments, and single-use disposables ensure consistent clinical hygiene.
              </p>
            </Card>
            <Card className="p-7 bg-[#FAF8F3]">
              <CheckCircle2 className="h-6 w-6 text-[#C6A77A]" aria-hidden="true" />
              <h2 className="mt-4 font-serif text-xl font-semibold text-[#123B40]">
                Ethical Clinical Guidance
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#526168]">
                We prioritize preserving natural teeth wherever possible and follow Dental Council of India ethical standards in both clinical care and patient communication.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-[#FAF8F3] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-7 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 className="font-serif text-3xl font-semibold text-[#123B40]">
              Meet Our Clinic Directors
            </h2>
            <p className="max-w-md text-sm text-[#526168]">
              Combined MDS prosthodontic, implant, endodontic, and cosmetic dental expertise under one roof.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {DOCTORS.map((doc) => (
              <DoctorCard key={doc.slug} doctor={doc} />
            ))}
          </div>
        </div>
      </section>

      <InternalLinksBand excludeHref="/about-us/" bgClassName="bg-white" />

      <CtaSection source="about_cta" />
    </>
  );
}
