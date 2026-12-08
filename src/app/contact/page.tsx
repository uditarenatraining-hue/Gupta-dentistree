import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactForm } from "@/components/contact-form";
import { InternalLinksBand } from "@/components/internal-links-band";
import { LocationContactSection } from "@/components/location-contact-section";
import { CLINIC_CONFIG } from "@/data/clinic";
import { DENTIST_SCHEMA_ID, buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Gupta's Dentistree | Pratap Nagar, Jaipur",
  description:
    "Contact Gupta's Dentistree Dental Clinic at 34/27, 34/25, Sector 3, Pratap Nagar, Sanganer, Jaipur. Call +91 98286 25984 or message us online.",
  path: "/contact/",
  image: {
    url: "/images/clinic/clinic-exterior-wide.jpg",
    width: 1200,
    height: 900,
    alt: "Gupta's Dentistree Clinic address in Pratap Nagar, Jaipur",
  },
});

export default function ContactPage() {
  const contactPageSchema = buildWebPageSchema({
    type: "ContactPage",
    name: "Contact Gupta's Dentistree | Pratap Nagar, Jaipur",
    description:
      "Contact Gupta's Dentistree Dental Clinic at 34/27, 34/25, Sector 3, Pratap Nagar, Sanganer, Jaipur. Call +91 98286 25984 or message us online.",
    path: "/contact/",
    primaryImageUrl: "/images/clinic/clinic-exterior-wide.jpg",
    mainEntity: { "@id": DENTIST_SCHEMA_ID },
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <section className="bg-[#FAF8F3] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Contact Us" }]} />

          <div className="grid gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                  Get in Touch
                </span>
                <h1 className="mt-2 font-serif text-4xl font-semibold text-[#123B40] sm:text-5xl">
                  Contact Gupta&apos;s Dentistree
                </h1>
                <p data-speakable="true" className="aeo-summary mt-3 text-base leading-relaxed text-[#526168]">
                  Have a question about dental timings, directions in Pratap Nagar, or an upcoming treatment? Send us a message or connect directly by phone or WhatsApp.
                </p>
              </div>

              <div className="rounded-2xl border border-[#DCE5E2] bg-white p-5 space-y-4 shadow-2xs">
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#C6A77A] mt-1" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6B3F]">
                      Clinic Helpline
                    </p>
                    <a
                      href={CLINIC_CONFIG.contact.phoneHref}
                      className="text-base font-semibold text-[#123B40] hover:underline"
                    >
                      {CLINIC_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#C6A77A] mt-1" aria-hidden="true" />
                  <div className="text-xs leading-relaxed text-[#526168]">
                    <p className="font-semibold text-[#123B40]">OPD Consultation Hours</p>
                    <p>Mon–Sat Morning: {CLINIC_CONFIG.hours[0].morning}</p>
                    <p>Mon–Sat Evening: {CLINIC_CONFIG.hours[0].evening}</p>
                    <p>Sunday: By Prior Appointment</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-[#C6A77A] mt-1" aria-hidden="true" />
                  <div className="text-xs leading-relaxed text-[#526168]">
                    <p className="font-semibold text-[#123B40]">Pratap Nagar Clinic</p>
                    <p>{CLINIC_CONFIG.address.full}</p>
                  </div>
                </div>

                <div className="pt-1">
                  <a
                    href={`https://wa.me/${CLINIC_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(CLINIC_CONFIG.contact.whatsappPrefillMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E9F2EF] px-4 py-2.5 text-sm font-semibold text-[#123B40] hover:bg-[#DCE5E2] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-[#123B40]" aria-hidden="true" />
                    Message on WhatsApp
                  </a>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <ContactForm />

              <div className="rounded-2xl border border-[#DCE5E2] bg-white px-5 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8A6B3F]">
                  South Jaipur Localities Served
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {CLINIC_CONFIG.nearbyLocalities.map((loc) => (
                    <span
                      key={loc}
                      className="rounded-full bg-[#FAF8F3] border border-[#DCE5E2] px-2.5 py-0.5 text-xs text-[#526168]"
                    >
                      {loc}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LocationContactSection source="contact_page_location" />

      <InternalLinksBand excludeHref="/contact/" bgClassName="bg-white" />
    </>
  );
}
