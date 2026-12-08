import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Clock,
  GraduationCap,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookAppointmentTrigger } from "@/components/booking-modal";
import { Card } from "@/components/ui/card";
import { CtaSection } from "@/components/cta-section";
import { CLINIC_CONFIG } from "@/data/clinic";
import { DOCTORS, getDoctorBySlug } from "@/data/doctors";
import { BLOG_ARTICLES } from "@/data/blog";
import { getTreatmentBySlug } from "@/data/treatments";
import { DENTIST_SCHEMA_ID, SITE_URL, buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return DOCTORS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor) return {};
  return buildPageMetadata({
    title: doctor.seoTitle,
    description: doctor.seoDescription,
    path: `/doctors/${doctor.slug}/`,
    image: {
      url: doctor.portrait,
      width: 900,
      height: 1125,
      alt: doctor.portraitAlt,
    },
  });
}

export default async function DoctorProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor) notFound();

  const relatedTreatments = doctor.treatmentSlugs
    .map((s) => getTreatmentBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const authoredArticles = BLOG_ARTICLES.filter(
    (a) => a.authorSlug === doctor.slug
  );
  const otherDoctor = DOCTORS.find((d) => d.slug !== doctor.slug);

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${SITE_URL}/doctors/${doctor.slug}/#physician`,
    name: doctor.name,
    honorificPrefix: "Dr.",
    jobTitle: doctor.role,
    description: doctor.shortIntro,
    medicalSpecialty: doctor.speciality,
    knowsAbout: doctor.expertise,
    image: `${SITE_URL}${doctor.portrait}`,
    url: `${SITE_URL}/doctors/${doctor.slug}/`,
    ...(doctor.university && !doctor.university.toLowerCase().includes("pending")
      ? {
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: doctor.university,
          },
        }
      : {}),
    sameAs: [
      CLINIC_CONFIG.maps.googleBusinessProfileUrl,
      CLINIC_CONFIG.social.facebook,
      CLINIC_CONFIG.social.instagram,
    ],
    worksFor: {
      "@type": "Dentist",
      "@id": DENTIST_SCHEMA_ID,
      name: CLINIC_CONFIG.name,
      url: `${SITE_URL}/`,
    },
  };

  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/doctors/${doctor.slug}/#webpage`,
    url: `${SITE_URL}/doctors/${doctor.slug}/`,
    name: doctor.seoTitle,
    description: doctor.seoDescription,
    inLanguage: "en-IN",
    dateModified: "2026-12-08",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": DENTIST_SCHEMA_ID },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${SITE_URL}${doctor.portrait}`,
    },
    mainEntity: {
      "@id": `${SITE_URL}/doctors/${doctor.slug}/#physician`,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".aeo-summary", "h1", "[data-speakable='true']"],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />

      <section className="bg-[#FAF8F3] py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Our Doctors", href: "/doctors/" },
              { label: doctor.name },
            ]}
          />

          {/* Top Split: Equal-height Portrait + Bio/Quote */}
          <div className="grid gap-8 lg:grid-cols-12 items-stretch">
            {/* Portrait & Credentials Card */}
            <div className="lg:col-span-5">
              <Card className="overflow-hidden h-full flex flex-col">
                <div className="relative aspect-[4/4.2] w-full bg-[#E9F2EF]">
                  <Image
                    src={doctor.portrait}
                    alt={doctor.portraitAlt}
                    fill
                    priority
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-5 sm:p-6 space-y-2.5 text-sm text-[#526168] flex-1 flex flex-col justify-center">
                  <div className="flex items-start gap-2.5">
                    <Award className="h-4 w-4 shrink-0 text-[#C6A77A] mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="text-[#123B40]">Experience:</strong> {doctor.experience}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <GraduationCap className="h-4 w-4 shrink-0 text-[#C6A77A] mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="text-[#123B40]">Education / Academic Role:</strong>{" "}
                      {doctor.university}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#C6A77A] mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="text-[#123B40]">Registration:</strong>{" "}
                      {doctor.registrationNumber}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Stethoscope className="h-4 w-4 shrink-0 text-[#C6A77A] mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="text-[#123B40]">Memberships:</strong>{" "}
                      {doctor.memberships.join(", ")}
                    </span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Bio, Philosophy Quote & Quick Action */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="gold">{doctor.clinicRole}</Badge>
                    <Badge variant="mint">{doctor.qualifications}</Badge>
                  </div>
                  <h1 className="mt-3 font-serif text-4xl font-semibold text-[#123B40] sm:text-5xl">
                    {doctor.name}
                  </h1>
                  <p className="mt-1 text-lg font-medium text-[#8A6B3F]">
                    {doctor.role}
                  </p>
                  <p className="mt-0.5 text-sm text-[#526168]">
                    Speciality: {doctor.speciality}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <BookAppointmentTrigger
                    size="default"
                    source={`doctor_profile_${doctor.slug}`}
                  >
                    <CalendarCheck className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
                    Book Consultation
                  </BookAppointmentTrigger>
                  <Button asChild variant="outline" size="default">
                    <a href={CLINIC_CONFIG.contact.phoneHref}>
                      <Phone className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
                      {CLINIC_CONFIG.contact.phoneDisplay}
                    </a>
                  </Button>
                </div>

                <div
                  data-speakable="true"
                  className="aeo-summary space-y-3 text-base leading-relaxed text-[#526168]"
                >
                  <p>
                    {doctor.name} ({doctor.qualifications}) is {doctor.role} at Gupta&apos;s Dentistree in Sector 3, Pratap Nagar, Jaipur since 2017. {doctor.fullBio[0]}
                  </p>
                  <p>
                    First, consultations combine clear chairside evaluation with Digital RVG X-rays. Second, in practice, care follows three transparent Dental Council of India and World Health Organization steps for 2026:
                  </p>
                  <ol className="space-y-1.5 rounded-xl border border-[#DCE5E2] bg-white px-4 py-3 text-sm text-[#526168]">
                    <li><strong className="text-[#123B40]">1. </strong>Oral screening and symptom review.</li>
                    <li><strong className="text-[#123B40]">2. </strong>Written restorative planning before care begins.</li>
                    <li><strong className="text-[#123B40]">3. </strong>Sterile Class-B autoclave execution.</li>
                  </ol>
                  {doctor.fullBio.slice(1).map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>

              <blockquote className="rounded-2xl border-l-4 border-[#C6A77A] bg-white p-5 sm:p-6 font-serif text-lg italic text-[#123B40] shadow-2xs">
                &ldquo;{doctor.quote}&rdquo;
              </blockquote>
            </div>
          </div>

          <div className="mt-10 space-y-6">
            <div className="space-y-2">
              <h2 className="font-serif text-2xl font-semibold text-[#123B40] sm:text-3xl">
                {`What Are ${doctor.name}'s Qualifications, Expertise, and Consultation Hours?`}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#526168]">
                {doctor.name} ({doctor.qualifications}) is registered with {doctor.registrationNumber} and practices Monday to Saturday in Sector 3, Pratap Nagar, Jaipur (09:30 AM – 01:30 PM &amp; 05:00 PM – 09:00 PM). According to Dental Council of India specialist standards, in practice patients receive direct diagnosis across {doctor.speciality} during 2026 visits using Digital RVG imaging:
              </p>
            </div>

            {/* Full-Width Clinical Details Grid (3 Equal Columns) */}
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="p-6 bg-white flex flex-col justify-between">
                <div>
                  <p className="font-serif text-xl font-semibold text-[#123B40]">
                    1. Clinical Highlights
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#526168]">
                    {doctor.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C6A77A] mt-0.5" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-5 border-t border-[#DCE5E2] pt-3 text-xs text-[#8A6B3F] font-medium">
                  Gupta&apos;s Dentistree · Pratap Nagar, Jaipur
                </p>
              </Card>

              <Card className="p-6 bg-white flex flex-col justify-between">
                <div>
                  <p className="font-serif text-xl font-semibold text-[#123B40]">
                    2. Areas of Expertise
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#526168]">
                    {doctor.expertise.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#123B40] mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-5 border-t border-[#DCE5E2] pt-3 text-xs text-[#526168]">
                  Direct chairside diagnosis &amp; treatment supervision
                </p>
              </Card>

              <Card className="p-6 bg-[#123B40] text-white border-[#123B40] flex flex-col justify-between">
                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6A77A]">
                      In-Clinic OPD Schedule
                    </span>
                    <p className="mt-1.5 font-serif text-xl font-semibold !text-white">
                      3. Consultation Timings &amp; Visit
                    </p>
                  </div>
                <div className="space-y-2.5 text-sm text-white/85">
                  <div className="flex items-start gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-[#C6A77A] mt-0.5" aria-hidden="true" />
                    <div className="text-xs leading-relaxed">
                      <p className="font-semibold text-white">Monday – Saturday</p>
                      <p>Morning: {CLINIC_CONFIG.hours[0].morning}</p>
                      <p>Evening: {CLINIC_CONFIG.hours[0].evening}</p>
                      <p className="mt-1 text-white/75">Sunday: By Prior Appointment</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 shrink-0 text-[#C6A77A] mt-0.5" aria-hidden="true" />
                    <p className="text-xs leading-relaxed text-white/80">
                      {CLINIC_CONFIG.address.full}
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-5 pt-4 border-t border-white/15">
                <BookAppointmentTrigger
                  source={`doctor_schedule_${doctor.slug}`}
                  className="w-full justify-center bg-[#C6A77A] text-[#123B40] hover:bg-[#d5ba92]"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  Schedule Appointment
                </BookAppointmentTrigger>
              </div>
            </Card>
          </div>
        </div>

          {/* Full-Width Education & Related Treatments Row */}
          <div className="mt-8 grid gap-6 lg:grid-cols-12 items-stretch">
            <Card className="lg:col-span-7 p-6 bg-white flex flex-col justify-between">
              <div>
                <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-[#123B40]">
                  <BookOpen className="h-5 w-5 text-[#C6A77A]" aria-hidden="true" />
                  {`How Does ${doctor.name} Guide Patient Education in Jaipur?`}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#526168]">
                  Patient education at Gupta&apos;s Dentistree in Pratap Nagar, Jaipur is led personally by {doctor.name} ({doctor.qualifications}) since 2017. First, every visit explains Digital RVG X-rays before treatment starts. Second, in practice, consultations cover Dental Council of India preventive habits in 2026:
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {doctor.educationalFocus.map((edu, idx) => (
                    <div
                      key={edu.title}
                      className="rounded-xl border border-[#DCE5E2] bg-[#E9F2EF]/60 p-4"
                    >
                      <p className="font-serif text-base font-semibold text-[#123B40]">
                        {idx + 1}. {edu.title}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#526168]">
                        {edu.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              {authoredArticles.length > 0 && (
                <div className="mt-5 border-t border-[#DCE5E2] pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6B3F]">
                    Articles by {doctor.name}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {authoredArticles.map((art) => (
                      <Link
                        key={art.slug}
                        href={`/blog/${art.slug}/`}
                        className="rounded-lg border border-[#DCE5E2] bg-[#FAF8F3] px-3 py-1.5 text-xs font-medium text-[#123B40] hover:border-[#123B40] hover:bg-[#E9F2EF] transition-colors"
                      >
                        {art.title} →
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </Card>

            <Card className="lg:col-span-5 p-6 bg-white flex flex-col justify-between">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#123B40]">
                  Treatments by {doctor.name}
                </h2>
                <p className="mt-1.5 text-xs text-[#526168]">
                  Explore procedure steps, indications, and recovery timelines:
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {relatedTreatments.map((t) => (
                    <Link
                      key={t.slug}
                      href={`/treatments/${t.slug}/`}
                      className="rounded-lg border border-[#DCE5E2] bg-[#FAF8F3] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#123B40] hover:border-[#123B40] hover:bg-[#E9F2EF] transition-colors"
                    >
                      {t.name} →
                    </Link>
                  ))}
                </div>
              </div>
              <div className="mt-5 pt-3 border-t border-[#DCE5E2] flex flex-wrap items-center gap-4">
                <Link
                  href="/treatments/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123B40] hover:text-[#8A6B3F] transition-colors"
                >
                  Browse All 13 Treatments
                  <ArrowRight className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
                </Link>
                <Link
                  href="/smile-gallery/"
                  className="text-sm font-medium text-[#526168] hover:text-[#123B40] hover:underline"
                >
                  Clinic Tour →
                </Link>
                <Link
                  href="/patient-reviews/"
                  className="text-sm font-medium text-[#526168] hover:text-[#123B40] hover:underline"
                >
                  Patient Reviews →
                </Link>
              </div>
            </Card>
          </div>

          {/* Partner Director Cross-Link Strip */}
          {otherDoctor && (
            <Card className="mt-6 p-5 bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#DCE5E2] bg-[#E9F2EF]">
                  <Image
                    src={otherDoctor.portrait}
                    alt={otherDoctor.portraitAlt}
                    fill
                    quality={90}
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6B3F]">
                    Co-Director at Gupta&apos;s Dentistree
                  </p>
                  <p className="font-serif text-lg font-semibold text-[#123B40]">
                    {otherDoctor.name} · <span className="font-sans text-sm font-medium text-[#526168]">{otherDoctor.qualifications}</span>
                  </p>
                  <p className="text-xs text-[#526168]">{otherDoctor.role}</p>
                </div>
              </div>
              <Button asChild variant="outline" className="shrink-0">
                <Link href={`/doctors/${otherDoctor.slug}/`}>
                  View {otherDoctor.name} Profile
                  <ArrowRight className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
                </Link>
              </Button>
            </Card>
          )}
        </div>
      </section>

      <CtaSection source={`doctor_${doctor.slug}`} />
    </>
  );
}
