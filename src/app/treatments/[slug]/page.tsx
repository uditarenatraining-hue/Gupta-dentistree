import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Info,
  Stethoscope,
} from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookAppointmentTrigger } from "@/components/booking-modal";
import { Card } from "@/components/ui/card";
import { TreatmentCard } from "@/components/treatment-card";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaSection } from "@/components/cta-section";
import { LocationContactSection } from "@/components/location-contact-section";
import { ClinicalPointsList } from "@/components/clinical-points-list";
import { CLINIC_CONFIG } from "@/data/clinic";
import { getDoctorBySlug } from "@/data/doctors";
import { TREATMENTS, getTreatmentBySlug } from "@/data/treatments";
import { BLOG_ARTICLES } from "@/data/blog";
import { DENTIST_SCHEMA_ID, SITE_URL, buildPageMetadata } from "@/lib/seo";

const SURGICAL_PROCEDURE_SLUGS = new Set([
  "dental-implants-jaipur",
  "tooth-extraction-jaipur",
  "root-canal-treatment-jaipur",
]);

export function generateStaticParams() {
  return TREATMENTS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) return {};
  return buildPageMetadata({
    title: treatment.seoTitle,
    description: treatment.seoDescription,
    path: `/treatments/${treatment.slug}/`,
    image: {
      url: treatment.image,
      width: 1200,
      height: 750,
      alt: treatment.imageAlt,
    },
  });
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const treatment = getTreatmentBySlug(slug);
  if (!treatment) notFound();

  const doctor = getDoctorBySlug(treatment.doctorSlug);
  const related = treatment.relatedSlugs
    .map((s) => getTreatmentBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const relatedGuides = BLOG_ARTICLES.filter((a) =>
    a.relatedTreatmentSlugs.includes(treatment.slug)
  );
  const pageUrl = `${SITE_URL}/treatments/${treatment.slug}/`;

  const procedureSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    "@id": `${pageUrl}#procedure`,
    name: treatment.name,
    description: treatment.whatIs,
    procedureType: SURGICAL_PROCEDURE_SLUGS.has(treatment.slug)
      ? "https://schema.org/SurgicalProcedure"
      : "https://schema.org/NoninvasiveProcedure",
    relevantSpecialty: treatment.category,
    howPerformed:
      treatment.steps.length > 0
        ? `${treatment.procedureOverview} Steps: ${treatment.steps.map((s, idx) => `${idx + 1}. ${s.title}`).join("; ")}.`
        : treatment.procedureOverview,
    ...(treatment.aftercareTips?.length
      ? { followup: treatment.aftercareTips.join(" ") }
      : {}),
    image: `${SITE_URL}${treatment.image}`,
    url: pageUrl,
    provider: {
      "@id": DENTIST_SCHEMA_ID,
    },
    ...(doctor
      ? {
          performer: {
            "@type": "Physician",
            "@id": `${SITE_URL}/doctors/${doctor.slug}/#physician`,
            name: doctor.name,
          },
        }
      : {}),
  };

  const faqSchema =
    treatment.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: treatment.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: treatment.seoTitle,
    description: treatment.seoDescription,
    inLanguage: "en-IN",
    dateModified: "2026-12-08",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": DENTIST_SCHEMA_ID },
    mainEntity: { "@id": `${pageUrl}#procedure` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".aeo-summary", "h1", "[data-speakable='true']"],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(procedureSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* 1 & 2. Breadcrumb + Treatment Hero */}
      <section className="bg-[#FAF8F3] py-12 sm:py-16 border-b border-[#DCE5E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Treatments", href: "/treatments/" },
              { label: treatment.name },
            ]}
          />

          {!treatment.confirmedByClinic && treatment.confirmationNote && (
            <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-[#E5C57B] bg-[#FEF7E6] p-4 text-sm text-[#7A5412]">
              <Info className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
              <p>{treatment.confirmationNote}</p>
            </div>
          )}

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap gap-2">
                <Badge variant="mint">{treatment.category}</Badge>
                <Badge variant="gold">Pratap Nagar, Jaipur</Badge>
              </div>
              <h1 className="font-serif text-4xl font-semibold text-[#123B40] sm:text-5xl">
                {treatment.name} in Jaipur
              </h1>
              <p className="text-base leading-relaxed text-[#526168] sm:text-lg">
                {treatment.heroSummary}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <BookAppointmentTrigger
                  size="lg"
                  source={`treatment_hero_${treatment.slug}`}
                >
                  <CalendarCheck className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
                  Book Consultation
                </BookAppointmentTrigger>
                <Button asChild variant="outline" size="lg">
                  <Link href="#procedure-steps">See Step-by-Step Procedure</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#DCE5E2] bg-[#E9F2EF] shadow-md">
                <Image
                  src={treatment.image}
                  alt={treatment.imageAlt}
                  fill
                  priority
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {treatment.quickAnswer && (
            <div
              data-speakable="true"
              className="aeo-summary mt-8 rounded-2xl border border-[#DCE5E2] bg-white p-5 sm:p-6 shadow-2xs space-y-3"
            >
              <h2 className="font-serif text-xl font-semibold text-[#123B40]">
                {`What Is the Quick Clinical Answer for ${treatment.name}?`}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#243238]">
                {treatment.name} at Gupta&apos;s Dentistree in Pratap Nagar, Jaipur is a specialist-led dental procedure planned for lasting function and patient comfort. {treatment.quickAnswer} First, care typically spans {treatment.visitsAndRecovery.typicalVisits} under {doctor ? `${doctor.name} (${doctor.qualifications})` : "Dr. Ajay Gupta and Dr. Nikita Gupta"}. Second, in practice, appointments follow American Dental Association and World Health Organization 2026 clinical safety norms across three transparent protocols:
              </p>
              <ClinicalPointsList
                variant="grid"
                items={[
                  "Oral diagnosis through Digital RVG radiography",
                  "Stepwise care aligned with Dental Council of India Class-B sterilization",
                  "Written aftercare instructions before discharge since 2017",
                ]}
              />
            </div>
          )}
        </div>
      </section>

      {/* 3, 4, 5, 6. Intro, What Is, Reasons & Symptoms */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl border border-[#DCE5E2] bg-[#FAF8F3] p-6 space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-[#123B40] sm:text-3xl">
                  {`What Is ${treatment.name} and How Does Gupta's Dentistree Plan Treatment?`}
                </h2>
                <p className="text-base leading-relaxed text-[#526168]">
                  {treatment.name} at Gupta&apos;s Dentistree in Sector 3, Pratap Nagar, Jaipur is an evidence-based dental service customized for each patient. {treatment.introduction} {treatment.whatIs} First, consultations follow World Health Organization preventive principles in 2026 across three transparent steps:
                </p>
                <ClinicalPointsList
                  items={[
                    "Digital RVG radiograph review",
                    "Conservative planning aligned with Dental Council of India rules",
                    "Class-B steam autoclave sterilization in practice since 2017",
                  ]}
                />
                <div className="overflow-x-auto pt-1">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-[#DCE5E2] text-[#123B40]">
                        <th className="py-2 pr-3 font-semibold">Clinical Detail</th>
                        <th className="py-2 font-semibold">Gupta&apos;s Dentistree Summary</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E0D5] text-[#526168]">
                      <tr>
                        <td className="py-2 pr-3 font-medium text-[#243238]">Category</td>
                        <td className="py-2">{treatment.category}</td>
                      </tr>
                      <tr>
                        <td className="py-2 pr-3 font-medium text-[#243238]">Typical Visits</td>
                        <td className="py-2">{treatment.visitsAndRecovery.typicalVisits}</td>
                      </tr>
                      {doctor && (
                        <tr>
                          <td className="py-2 pr-3 font-medium text-[#243238]">Treating Lead</td>
                          <td className="py-2">{doctor.name} ({doctor.qualifications})</td>
                        </tr>
                      )}
                      <tr>
                        <td className="py-2 pr-3 font-medium text-[#243238]">Clinic Location</td>
                        <td className="py-2">Sector 3, Pratap Nagar, Jaipur 302033</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <Card className="p-6 bg-[#E9F2EF]/60">
                <h2 className="font-serif text-xl font-semibold text-[#123B40]">
                  {`When Is ${treatment.name} Recommended in Jaipur?`}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#526168]">
                  {treatment.name} is clinically indicated at Gupta&apos;s Dentistree in Pratap Nagar, Jaipur when diagnostic evaluation confirms structural or oral health needs. First, Digital RVG imaging clarifies anatomy cleanly. Second, {doctor ? doctor.name : "our specialist"} follows American Dental Association and Dental Council of India 2026 norms since 2017. Key clinical reasons include:
                </p>
                <ol className="mt-4 space-y-2.5 text-sm text-[#243238]">
                  {treatment.reasons.map((reason, idx) => (
                    <li key={reason} className="flex items-start gap-2">
                      <span className="font-semibold text-[#123B40] shrink-0">{idx + 1}.</span>
                      <span>{reason}</span>
                    </li>
                  ))}
                </ol>
              </Card>

              <Card className="p-6 bg-white">
                <h2 className="font-serif text-xl font-semibold text-[#123B40]">
                  {`What Symptoms Show Patients May Need ${treatment.name}?`}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#526168]">
                  Early dental screening is vital whenever localized symptoms disturb comfortable biting or oral confidence at Gupta&apos;s Dentistree in Sector 3, Pratap Nagar, Jaipur. First, painless checkups identify concerns early via Digital RVG X-rays. Second, in practice, World Health Organization and Dental Council of India 2026 guidelines highlight these warning signs:
                </p>
                <ol className="mt-4 space-y-2.5 text-sm text-[#526168]">
                  {treatment.symptoms.map((sym, idx) => (
                    <li key={sym} className="flex items-start gap-2">
                      <span className="font-semibold text-[#8A6B3F] shrink-0">{idx + 1}.</span>
                      <span>{sym}</span>
                    </li>
                  ))}
                </ol>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 7 & 8. Treatment Procedure & Step-by-Step Explanation */}
      <section id="procedure-steps" className="bg-[#E9F2EF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10">
            <h2 className="font-serif text-3xl font-semibold text-[#123B40]">
              {`How Is ${treatment.name} Performed Step by Step?`}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#526168]">
              {treatment.name} is performed through a calm, sequential protocol at Gupta&apos;s Dentistree in Pratap Nagar, Jaipur since 2017. First, {doctor ? doctor.name : "our clinician"} verifies clinical anatomy through Digital RVG radiography. Second, in practice, instruments follow Dental Council of India and World Health Organization Class-B sterilization protocols across these four 2026 steps:
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {treatment.steps.map((s) => (
              <Card key={s.step} className="p-6 bg-white">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#123B40] font-serif text-xs font-semibold text-[#C6A77A]">
                  {s.step}
                </span>
                <p className="mt-4 font-serif text-lg font-semibold text-[#123B40]">
                  {s.step}. {s.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#526168]">
                  {s.description}
                </p>
              </Card>
            ))}
          </div>

          {treatment.gallery.length > 0 && (
            <div className="mt-12">
              <p className="font-serif text-2xl font-semibold text-[#123B40] mb-6">
                Clinical Visuals &amp; Diagnostic Workflow
              </p>
              <div className="grid gap-6 md:grid-cols-3">
                {treatment.gallery.map((photo) => (
                  <Card key={photo.caption} className="overflow-hidden bg-white">
                    <div className="relative aspect-[4/3] w-full bg-[#FAF8F3]">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        quality={95}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-sm font-medium text-[#123B40]">
                        {photo.caption}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 9, 10, 11. Options, Benefits & Limitations, Visits & Recovery */}
      <section className="bg-[#FAF8F3] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#123B40]">
              {`What Treatment Options Are Available for ${treatment.name} in Jaipur?`}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#526168]">
              {treatment.name} options at Gupta&apos;s Dentistree in Sector 3, Pratap Nagar, Jaipur are tailored individually by {doctor ? doctor.name : "our specialist team"} since 2017. Digital bite and radiograph records clarify structural support before material selection, guided by American Dental Association 2026 standards across biocompatible strength, natural shade matching, and long-term hygiene:
            </p>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {treatment.options.map((opt, idx) => (
                <Card key={opt.name} className="p-6 bg-white">
                  <p className="font-serif text-xl font-semibold text-[#123B40]">
                    {idx + 1}. {opt.name}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#526168]">
                    {opt.summary}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="p-6 bg-white">
              <h2 className="font-serif text-xl font-semibold text-[#123B40]">
                {`What Are the Key Clinical Benefits of ${treatment.name}?`}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#526168]">
                {treatment.name} at Gupta&apos;s Dentistree in Pratap Nagar, Jaipur is a tooth-preserving dental solution designed for lasting bite comfort since 2017. First, Digital RVG X-rays evaluate enamel and bone support clearly. Second, in practice, according to World Health Organization oral health standards for 2026, key benefits include:
              </p>
              <ol className="mt-4 space-y-2.5 text-sm text-[#526168]">
                {treatment.benefits.map((b, idx) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="font-semibold text-[#123B40] shrink-0">{idx + 1}.</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ol>
            </Card>

            <Card className="p-6 bg-white">
              <h2 className="font-serif text-xl font-semibold text-[#123B40]">
                {`What Limitations Should Patients Consider Before ${treatment.name}?`}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#526168]">
                Ethical case planning at Gupta&apos;s Dentistree in Pratap Nagar, Jaipur is a transparent clinical evaluation led by {doctor ? doctor.name : "our specialist"} since 2017. First, Digital RVG scans assess root and gum readiness accurately. Second, in practice, according to Dental Council of India 2026 standards, important limitations include:
              </p>
              <ol className="mt-4 space-y-2.5 text-sm text-[#526168]">
                {treatment.limitations.map((lim, idx) => (
                  <li key={lim} className="flex items-start gap-2">
                    <span className="font-semibold text-[#8A6B3F] shrink-0">{idx + 1}.</span>
                    <span>{lim}</span>
                  </li>
                ))}
              </ol>
            </Card>

            <Card className="p-6 bg-[#E9F2EF]/60 space-y-3">
              <div className="flex items-center gap-2 text-[#123B40]">
                <Clock className="h-5 w-5 text-[#C6A77A]" aria-hidden="true" />
                <h2 className="font-serif text-xl font-semibold text-[#123B40]">
                  {`How Many Visits Does ${treatment.name} Take in Jaipur?`}
                </h2>
              </div>
              <p className="text-sm text-[#243238]">
                <strong>Typical Visits:</strong> {treatment.visitsAndRecovery.typicalVisits}
              </p>
              <p className="text-sm leading-relaxed text-[#526168]">
                <strong>Recovery &amp; Care:</strong> {treatment.visitsAndRecovery.recoveryNotes} Visit scheduling at Gupta&apos;s Dentistree in Sector 3, Pratap Nagar, Jaipur is a flexible Monday–Saturday routine (09:30 AM – 01:30 PM &amp; 05:00 PM – 09:00 PM) since 2017. First, morning and evening slots simplify follow-ups. Second, in practice, according to Dental Council of India 2026 rules, patients complete three clear milestones:
              </p>
              <ClinicalPointsList
                items={[
                  "Diagnostic consultation and Digital RVG scan",
                  "Active clinical procedure visit",
                  "Final occlusal and healing checkup",
                ]}
              />
            </Card>
          </div>

          {treatment.aftercareTips && treatment.aftercareTips.length > 0 && (
            <Card className="p-6 sm:p-8 bg-white border-[#DCE5E2]">
              <h2 className="font-serif text-xl font-semibold text-[#123B40]">
                {`How Should Patients Care for Teeth After ${treatment.name}?`}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#526168]">
                Long-term oral durability at Gupta&apos;s Dentistree in Pratap Nagar, Jaipur follows gentle daily brushing, interdental hygiene, and six-month recalls aligned with World Health Organization and American Dental Association 2026 guidance:
              </p>
              <ol className="mt-4 grid gap-3 sm:grid-cols-2 text-sm text-[#526168]">
                {treatment.aftercareTips.map((tip, idx) => (
                  <li key={tip} className="flex items-start gap-2">
                    <span className="font-semibold text-[#123B40] shrink-0">{idx + 1}.</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ol>
            </Card>
          )}
        </div>
      </section>

      {/* 12. Doctor Responsible for Treatment */}
      {doctor && (
        <section className="bg-white py-14 border-y border-[#DCE5E2]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Card className="p-6 sm:p-8 bg-[#FAF8F3]">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#DCE5E2] bg-[#E9F2EF]">
                  <Image
                    src={doctor.portrait}
                    alt={doctor.portraitAlt}
                    fill
                    quality={95}
                    sizes="256px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex-1 space-y-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8A6B3F]">
                    <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
                    Treating Clinician
                  </span>
                  <h2 className="font-serif text-2xl font-semibold text-[#123B40]">
                    {`Who Performs ${treatment.name} at Gupta's Dentistree in Jaipur?`}
                  </h2>
                  <p className="text-sm font-medium text-[#123B40]">
                    {doctor.name} ({doctor.qualifications}) — {doctor.role}
                  </p>
                  <p className="text-sm leading-relaxed text-[#526168]">
                    {doctor.name} leads {treatment.name} care at Gupta&apos;s Dentistree in Sector 3, Pratap Nagar, Jaipur since 2017. {doctor.shortIntro} In practice, every appointment maintains Dental Council of India 2026 standards across three commitments:
                  </p>
                  <ClinicalPointsList
                    variant="grid"
                    items={[
                      "Gentle pain management and Digital RVG verification",
                      "Written treatment transparency before care starts",
                      "Class-B steam autoclave sterilization between patients",
                    ]}
                  />
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <Button asChild variant="outline">
                    <Link href={`/doctors/${doctor.slug}/`}>View Full Profile</Link>
                  </Button>
                  <Button asChild variant="ghost" size="sm">
                    <Link href="/smile-gallery/">Clinic Sterilization Tour →</Link>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* 13. Related Treatments & Clinical Patient Guides */}
      {related.length > 0 && (
        <section className="bg-[#FAF8F3] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#123B40] mb-8">
                Related Dental Treatments
              </h2>
              <div className="grid gap-6 md:grid-cols-3">
                {related.map((rel) => (
                  <TreatmentCard key={rel.slug} treatment={rel} />
                ))}
              </div>
            </div>

            {relatedGuides.length > 0 && (
              <Card className="p-6 sm:p-8 bg-white border-[#DCE5E2]">
                <h2 className="font-serif text-2xl font-semibold text-[#123B40]">
                  Related Patient Education Guides
                </h2>
                <p className="mt-2 text-sm text-[#526168]">
                  Read our doctor-reviewed articles to understand preparation, aftercare, and clinical comparisons for {treatment.name.toLowerCase()}.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {relatedGuides.map((guide) => (
                    <Link
                      key={guide.slug}
                      href={`/blog/${guide.slug}/`}
                      className="rounded-xl border border-[#DCE5E2] bg-[#FAF8F3] px-4 py-2.5 text-sm font-medium text-[#123B40] hover:border-[#123B40] hover:bg-[#E9F2EF] transition-colors"
                    >
                      {guide.title} →
                    </Link>
                  ))}
                </div>
              </Card>
            )}
          </div>
        </section>
      )}

      {/* 14. Treatment FAQs */}
      <section className="bg-white py-16 border-t border-[#DCE5E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-3 lg:sticky lg:top-24">
              <h2 className="font-serif text-3xl font-semibold text-[#123B40]">
                {`What Frequently Asked Questions Do Patients Ask About ${treatment.name}?`}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#526168]">
                {treatment.name} FAQs at Gupta&apos;s Dentistree in Pratap Nagar, Jaipur are patient-friendly answers prepared by specialist doctors since 2017. First, families confirm comfortable anesthesia and scheduling. Second, in practice, according to World Health Organization and Dental Council of India 2026 guidelines, consultations cover three core areas:
              </p>
              <ClinicalPointsList
                items={[
                  "Step-by-step clinical procedures and Digital RVG assessments",
                  "Realistic healing timelines and comfort care",
                  "Long-term aftercare and preventive maintenance",
                ]}
              />
            </div>
            <div className="lg:col-span-7">
              <FaqAccordion items={treatment.faqs} />
            </div>
          </div>
        </div>
      </section>

      {/* 15. Appointment CTA */}
      <CtaSection
        headline={`Have Questions About ${treatment.name}?`}
        subheading="Schedule a consultation at Gupta's Dentistree in Pratap Nagar, Jaipur to receive an individualized oral examination."
        source={`treatment_${treatment.slug}`}
      />

      {/* 16. Contact & Location */}
      <LocationContactSection compact source={`treatment_${treatment.slug}_location`} />
    </>
  );
}
