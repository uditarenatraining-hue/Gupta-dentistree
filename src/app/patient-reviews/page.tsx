import type { Metadata } from "next";
import { CheckCircle2, ExternalLink, HeartHandshake, ShieldCheck, Stethoscope } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { InternalLinksBand } from "@/components/internal-links-band";
import { CtaSection } from "@/components/cta-section";
import { CLINIC_CONFIG } from "@/data/clinic";
import { readClinicDb } from "@/lib/storage";
import { DENTIST_SCHEMA_ID, buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Patient Reviews & Feedback | Gupta's Dentistree Jaipur",
  description:
    "Read verified patient feedback for Dr. Ajay Gupta and Dr. Nikita Gupta and connect to Gupta's Dentistree Google Business Profile in Pratap Nagar, Jaipur.",
  path: "/patient-reviews/",
});

export default async function PatientReviewsPage() {
  const db = await readClinicDb();

  const reviewsPageSchema = buildWebPageSchema({
    type: "CollectionPage",
    name: "Patient Reviews & Feedback | Gupta's Dentistree Jaipur",
    description:
      "Read verified patient feedback for Dr. Ajay Gupta and Dr. Nikita Gupta and connect to Gupta's Dentistree Google Business Profile in Pratap Nagar, Jaipur.",
    path: "/patient-reviews/",
    mainEntity: { "@id": DENTIST_SCHEMA_ID },
    additionalProperties:
      db.reviews.length > 0
        ? {
            review: db.reviews.map((rev) => ({
              "@type": "Review",
              author: { "@type": "Person", name: rev.patientName },
              reviewBody: rev.content,
              datePublished: rev.date,
              itemReviewed: { "@id": DENTIST_SCHEMA_ID },
              reviewRating: {
                "@type": "Rating",
                ratingValue: rev.rating,
                bestRating: 5,
                worstRating: 1,
              },
            })),
          }
        : undefined,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewsPageSchema) }}
      />
      <section className="bg-[#FAF8F3] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Patient Reviews" }]} />

          <div className="mb-8 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                Google Business Profile &amp; Patient Feedback
              </span>
              <h1 className="mt-2 font-serif text-4xl font-semibold text-[#123B40] sm:text-5xl">
                Patient Reviews
              </h1>
              <p data-speakable="true" className="aeo-summary mt-3 text-base leading-relaxed text-[#526168]">
                Patient trust is earned through honest consultations, clean clinical protocols, and attentive follow-up. View authentic feedback on Google or share your visit experience.
              </p>
            </div>
            <div className="lg:col-span-4 rounded-2xl border border-[#DCE5E2] bg-white p-5 flex items-center justify-between gap-4 shadow-2xs">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6B3F]">
                  Serving Jaipur
                </p>
                <p className="mt-1 font-serif text-2xl font-semibold text-[#123B40]">
                  {db.settings.verifiedRatingLabel}
                </p>
                <p className="mt-0.5 text-xs text-[#526168]">
                  Google Business Profile
                </p>
              </div>
              <Button asChild variant="outline" size="sm" className="shrink-0">
                <a
                  href={db.settings.googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Profile
                  <ExternalLink className="h-3.5 w-3.5 text-[#C6A77A]" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>

          <h2 className="sr-only">Verified Patient Feedback Carousel</h2>
          <TestimonialCarousel reviews={db.reviews} />

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <Card className="p-5 bg-white border-[#DCE5E2]">
              <Stethoscope className="h-5 w-5 text-[#C6A77A]" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-lg font-semibold text-[#123B40]">
                Clear Diagnostic Explanations
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#526168]">
                Radiographs, tooth conditions, and conservative alternatives are walked through clearly before treatment starts.
              </p>
            </Card>
            <Card className="p-5 bg-white border-[#DCE5E2]">
              <HeartHandshake className="h-5 w-5 text-[#C6A77A]" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-lg font-semibold text-[#123B40]">
                Unhurried Chairside Care
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#526168]">
                Both Dr. Ajay Gupta and Dr. Nikita Gupta personally oversee appointments with gentle pain-management protocols.
              </p>
            </Card>
            <Card className="p-5 bg-white border-[#DCE5E2]">
              <CheckCircle2 className="h-5 w-5 text-[#C6A77A]" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-lg font-semibold text-[#123B40]">
                Verified Autoclave Hygiene
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#526168]">
                Dedicated Class-B steam sterilization, ultrasonic cleaning, and sealed instrument pouches for every single patient.
              </p>
            </Card>
          </div>

          <Card className="mt-6 border-[#DCE5E2] bg-white p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#C6A77A] mt-0.5" aria-hidden="true" />
              <div>
                <h2 className="font-serif text-lg font-semibold text-[#123B40]">
                  Ethical Review Policy
                </h2>
                <p className="mt-1 text-sm text-[#526168]">
                  We publish only authentic, verifiable patient reviews and never display fabricated quotes or unverified ratings.
                </p>
              </div>
            </div>
            <Button asChild variant="outline" className="shrink-0">
              <a
                href={db.settings.googleBusinessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Google Profile
                <ExternalLink className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
              </a>
            </Button>
          </Card>
        </div>
      </section>

      <InternalLinksBand excludeHref="/patient-reviews/" bgClassName="bg-white" />

      <CtaSection source="patient_reviews_cta" />
    </>
  );
}
