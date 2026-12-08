import type { Metadata } from "next";
import Link from "next/link";
import { Clock, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { AppointmentForm } from "@/components/appointment-form";
import { InternalLinksBand } from "@/components/internal-links-band";
import { Card } from "@/components/ui/card";
import { CLINIC_CONFIG } from "@/data/clinic";
import { TrackedExternalLink } from "@/components/tracked-link";
import { DENTIST_SCHEMA_ID, SITE_URL, buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Book Appointment | Gupta's Dentistree – Pratap Nagar, Jaipur",
  description:
    "Schedule your dental consultation at Gupta's Dentistree in Pratap Nagar, Jaipur. Morning (09:30 AM–01:30 PM) & Evening (05:00 PM–09:00 PM) slots available.",
  path: "/book-appointment/",
});

export default function BookAppointmentPage() {
  const bookingPageSchema = buildWebPageSchema({
    type: "WebPage",
    name: "Book Appointment | Gupta's Dentistree – Pratap Nagar, Jaipur",
    description:
      "Schedule your dental consultation at Gupta's Dentistree in Pratap Nagar, Jaipur. Morning (09:30 AM–01:30 PM) & Evening (05:00 PM–09:00 PM) slots available.",
    path: "/book-appointment/",
    mainEntity: { "@id": DENTIST_SCHEMA_ID },
    additionalProperties: {
      potentialAction: {
        "@type": "ReserveAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/book-appointment/`,
          actionPlatform: [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform",
          ],
        },
        result: {
          "@type": "Reservation",
          name: "Dental Consultation Booking",
        },
      },
    },
  });

  return (
    <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(bookingPageSchema) }}
    />
    <section className="bg-[#FAF8F3] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: "Book Appointment" }]} />

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
              Schedule Your Visit
            </span>
            <h1 className="font-serif text-4xl font-semibold text-[#123B40] sm:text-5xl">
              Book a Dental Consultation
            </h1>
            <p data-speakable="true" className="aeo-summary text-base leading-relaxed text-[#526168]">
              Share your preferred date, time slot, and concern. Our coordinator at Gupta&apos;s Dentistree will assign an available specialist and confirm promptly by phone or WhatsApp.
            </p>

            <Card className="p-6 space-y-4 bg-white">
              <div className="flex items-start gap-3 text-sm text-[#526168]">
                <Clock className="h-4 w-4 shrink-0 text-[#C6A77A] mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#123B40]">Clinic Timings</p>
                  <p className="mt-1">Mon–Sat: {CLINIC_CONFIG.hours[0].morning} &amp; {CLINIC_CONFIG.hours[0].evening}</p>
                  <p>Sunday: By Appointment</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm text-[#526168]">
                <Phone className="h-4 w-4 shrink-0 text-[#C6A77A] mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#123B40]">Direct Helpline</p>
                  <TrackedExternalLink
                    href={CLINIC_CONFIG.contact.phoneHref}
                    event="phone_click"
                    location="book_appointment_sidebar"
                    className="font-medium text-[#123B40] hover:underline"
                  >
                    {CLINIC_CONFIG.contact.phoneDisplay}
                  </TrackedExternalLink>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm text-[#526168]">
                <MapPin className="h-4 w-4 shrink-0 text-[#C6A77A] mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#123B40]">Clinic Address</p>
                  <p className="mt-0.5">{CLINIC_CONFIG.address.full}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-xs text-[#526168] border-t border-[#E9F2EF] pt-3">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#123B40] mt-0.5" aria-hidden="true" />
                <span>
                  Your phone number and enquiry details are used strictly for appointment coordination under our{" "}
                  <Link href="/privacy-policy/" className="font-medium text-[#123B40] underline">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </div>
              <div className="border-t border-[#E9F2EF] pt-3 flex flex-wrap gap-3 text-xs font-medium text-[#123B40]">
                <Link href="/doctors/" className="hover:underline">Our Doctors →</Link>
                <Link href="/treatments/" className="hover:underline">All 13 Treatments →</Link>
                <Link href="/contact/" className="hover:underline">Directions &amp; Map →</Link>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <AppointmentForm />
          </div>
        </div>
      </div>
    </section>

    <InternalLinksBand excludeHref="/book-appointment/" bgClassName="bg-white" />
    </>
  );
}
