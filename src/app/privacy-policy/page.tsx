import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CLINIC_CONFIG } from "@/data/clinic";
import { SITE_URL, buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Gupta's Dentistree – Jaipur",
  description:
    "Read the Privacy Policy for Gupta's Dentistree Dental Clinic in Pratap Nagar, Jaipur covering appointment enquiries, consent, cookies, and patient privacy.",
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  const privacySchema = buildWebPageSchema({
    type: "WebPage",
    name: "Privacy Policy | Gupta's Dentistree – Jaipur",
    description:
      "Read the Privacy Policy for Gupta's Dentistree Dental Clinic in Pratap Nagar, Jaipur covering appointment enquiries, consent, cookies, and patient privacy.",
    path: "/privacy-policy/",
    additionalProperties: {
      publishingPrinciples: `${SITE_URL}/privacy-policy/`,
    },
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(privacySchema) }}
      />
      <section className="bg-[#FAF8F3] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-6">
          <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
          <h1 className="font-serif text-4xl font-semibold text-[#123B40]">Privacy Policy</h1>
          <div className="rounded-2xl border border-[#DCE5E2] bg-white p-6 sm:p-10 space-y-5 text-sm leading-relaxed text-[#526168]">
            <p data-speakable="true" className="aeo-summary">
              Gupta&apos;s Dentistree (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;the clinic&rdquo;) respects your privacy. This Privacy Policy explains how personal details submitted through {CLINIC_CONFIG.siteUrl} are collected and used.
            </p>
            <h2 className="font-serif text-xl font-semibold text-[#123B40]">1. Information We Collect</h2>
            <p>
              When you submit an appointment enquiry or contact form, we collect your name, mobile number, optional email address, preferred date/time, and brief dental concern so our coordinator can schedule or confirm your visit.
            </p>
            <h2 className="font-serif text-xl font-semibold text-[#123B40]">2. How Information Is Used</h2>
            <p>
              Your information is used strictly to respond to consultation enquiries, coordinate appointments via phone call or WhatsApp, and improve clinic communication. We do not sell, rent, or trade patient contact information to third parties.
            </p>
            <h2 className="font-serif text-xl font-semibold text-[#123B40]">3. Clinical Photographs &amp; Consent</h2>
            <p>
              No patient before-and-after clinical photographs are published on this website without explicit documented patient consent.
            </p>
            <h2 className="font-serif text-xl font-semibold text-[#123B40]">4. Analytics &amp; Cookies</h2>
            <p>
              Optional website analytics (such as Google Analytics 4, Google Tag Manager, or Meta Pixel when configured) load only after your consent via our cookie preference banner. You may decline optional analytics at any time.
            </p>
            <h2 className="font-serif text-xl font-semibold text-[#123B40]">5. Contact for Privacy Requests</h2>
            <p>
              To update or delete your submitted enquiry details, contact {CLINIC_CONFIG.contact.email} or call {CLINIC_CONFIG.contact.phoneDisplay}. Also review our{" "}
              <Link href="/terms-and-conditions/" className="font-medium text-[#123B40] underline">
                Terms &amp; Conditions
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
