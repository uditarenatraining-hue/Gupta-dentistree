import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CLINIC_CONFIG } from "@/data/clinic";
import { buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions | Gupta's Dentistree – Jaipur",
  description:
    "Review the Terms & Conditions, medical education disclaimer, DCI compliance standards, and appointment policies for Gupta's Dentistree in Jaipur.",
  path: "/terms-and-conditions/",
});

export default function TermsAndConditionsPage() {
  const termsSchema = buildWebPageSchema({
    type: "WebPage",
    name: "Terms & Conditions | Gupta's Dentistree – Jaipur",
    description:
      "Review the Terms & Conditions, medical education disclaimer, DCI compliance standards, and appointment policies for Gupta's Dentistree in Jaipur.",
    path: "/terms-and-conditions/",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(termsSchema) }}
      />
      <section className="bg-[#FAF8F3] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-6">
          <Breadcrumbs items={[{ label: "Terms and Conditions" }]} />
          <h1 className="font-serif text-4xl font-semibold text-[#123B40]">Terms &amp; Conditions</h1>
          <div className="rounded-2xl border border-[#DCE5E2] bg-white p-6 sm:p-10 space-y-5 text-sm leading-relaxed text-[#526168]">
            <h2 className="font-serif text-xl font-semibold text-[#123B40]">1. Educational Purpose Only</h2>
            <p data-speakable="true" className="aeo-summary">
              All treatment descriptions, FAQs, and blog articles on this website are provided for general patient education and informational purposes only. They do not constitute a clinical diagnosis or guarantee specific outcomes. Individual dental treatment suitability is determined solely after an in-person examination by a qualified dentist.
            </p>
            <h2 className="font-serif text-xl font-semibold text-[#123B40]">2. Appointment Enquiries</h2>
            <p>
              Submitting an online appointment form requests a consultation slot and is subject to confirmation by Gupta&apos;s Dentistree staff via phone or WhatsApp.
            </p>
            <h2 className="font-serif text-xl font-semibold text-[#123B40]">3. Professional Ethics</h2>
            <p>
              Clinical care and public communications adhere to applicable Dental Council of India (DCI) guidelines and ethical standards.
            </p>
            <h2 className="font-serif text-xl font-semibold text-[#123B40]">4. Clinic Jurisdiction</h2>
            <p>
              Any disputes arising out of website use are subject to the applicable laws of India and courts in Jaipur, Rajasthan. Please also see our{" "}
              <Link href="/privacy-policy/" className="font-medium text-[#123B40] underline">
                Privacy Policy
              </Link>
              .
            </p>
            <div className="border-t border-[#DCE5E2] pt-4 flex flex-wrap gap-4 text-xs font-medium text-[#123B40]">
              <Link href="/" className="hover:underline">Home →</Link>
              <Link href="/about-us/" className="hover:underline">About Clinic →</Link>
              <Link href="/doctors/" className="hover:underline">Our Doctors →</Link>
              <Link href="/treatments/" className="hover:underline">Dental Treatments →</Link>
              <Link href="/book-appointment/" className="hover:underline">Book Appointment →</Link>
              <Link href="/contact/" className="hover:underline">Contact Us →</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
