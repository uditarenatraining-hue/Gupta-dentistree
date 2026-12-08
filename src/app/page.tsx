import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  HeartHandshake,
  MapPin,
  Microscope,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookAppointmentTrigger } from "@/components/booking-modal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TreatmentCard } from "@/components/treatment-card";
import { DoctorCard } from "@/components/doctor-card";
import { BlogCard } from "@/components/blog-card";
import { SmileGalleryClient } from "@/components/smile-gallery-client";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { CtaSection } from "@/components/cta-section";
import { LocationContactSection } from "@/components/location-contact-section";
import { ClinicalPointsList } from "@/components/clinical-points-list";
import { FaqAccordion } from "@/components/faq-accordion";
import { CLINIC_CONFIG } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import { HOME_FEATURED_TREATMENTS } from "@/data/treatments";
import { BLOG_ARTICLES } from "@/data/blog";
import { EQUIPMENT_ITEMS } from "@/data/equipment";
import { HOME_FAQS } from "@/data/faqs";
import { readClinicDb } from "@/lib/storage";
import { DENTIST_SCHEMA_ID, SITE_URL, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Gupta's Dentistree | Dentist in Pratap Nagar, Jaipur",
  description:
    "Dental implants, painless root canal, crowns & cosmetic dentistry in Pratap Nagar, Jaipur since 2017. Book with Dr. Ajay & Dr. Nikita Gupta.",
  path: "/",
});

const WHY_CHOOSE = [
  {
    icon: UserCheck,
    title: "Experienced Dental Professionals",
    description:
      "Prosthodontist Dr. Ajay Gupta (BDS, MDS) and Dr. Nikita Gupta (BDS) lead every consultation.",
  },
  {
    icon: ClipboardCheck,
    title: "Personalized Treatment Planning",
    description:
      "Digital X-rays and transparent options help patients choose comfortably without pressure.",
  },
  {
    icon: Microscope,
    title: "Modern Dental Technology",
    description:
      "Digital RVG radiography and rotary endodontics ensure accurate fit and diagnostic clarity.",
  },
  {
    icon: HeartHandshake,
    title: "Patient-Friendly Environment",
    description:
      "Gentle local anesthesia and clear step-by-step chairside explanations keep visits calm.",
  },
  {
    icon: ShieldCheck,
    title: "Focus on Hygiene and Sterilization",
    description:
      "Reusable instruments follow ultrasonic cleaning and Class-B steam autoclave sterilization.",
  },
  {
    icon: Stethoscope,
    title: "Comprehensive Dental Services",
    description:
      "Routine scaling, fillings, root canals, braces, dentures, and implants under one roof.",
  },
];

const PATIENT_JOURNEY = [
  {
    step: "01",
    title: "Book Your Consultation",
    description:
      "Schedule morning or evening visits online, by phone, or via WhatsApp quickly.",
  },
  {
    step: "02",
    title: "Meet Your Dentist",
    description:
      "Discuss dental concerns openly with Dr. Ajay Gupta or Dr. Nikita Gupta chairside.",
  },
  {
    step: "03",
    title: "Understand Your Treatment Options",
    description:
      "Review X-ray findings, conservative choices, realistic timelines, and expected clinic visits clearly.",
  },
  {
    step: "04",
    title: "Begin Your Personalized Dental Care",
    description:
      "Proceed comfortably with attentive chairside care and structured post-treatment guidance.",
  },
];

export default async function HomePage() {
  const db = await readClinicDb();
  const baseUrl = SITE_URL.replace(/\/$/, "");

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${baseUrl}/#webpage`,
    url: `${baseUrl}/`,
    name: "Gupta's Dentistree | Dentist in Pratap Nagar, Jaipur",
    description:
      "Dental implants, painless root canal, crowns & cosmetic dentistry in Pratap Nagar, Jaipur since 2017. Book with Dr. Ajay & Dr. Nikita Gupta.",
    inLanguage: "en-IN",
    dateModified: "2026-12-08",
    isPartOf: { "@id": `${baseUrl}/#website` },
    about: { "@id": DENTIST_SCHEMA_ID },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${baseUrl}/images/clinic/doctors-emblem-standing.jpg`,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".aeo-summary", "h1", "[data-speakable='true']"],
    },
  };

  const serviceListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Featured Dental Treatments in Jaipur",
    itemListElement: HOME_FEATURED_TREATMENTS.map((t, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: t.name,
      url: `${baseUrl}/treatments/${t.slug}/`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceListSchema) }}
      />
      {/* SECTION 2: HERO SECTION */}
      <section className="relative overflow-hidden bg-[#FAF8F3] pt-6 pb-10 sm:pt-8 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE5E2] bg-white px-4 py-1.5 text-xs font-medium text-[#123B40] shadow-2xs">
                <MapPin className="h-3.5 w-3.5 text-[#C6A77A]" aria-hidden="true" />
                <span>Pratap Nagar, Jaipur · Sector 3, Sanganer</span>
              </div>

              <h1 className="font-serif text-4xl font-semibold leading-[1.12] text-[#123B40] sm:text-5xl lg:text-[3.25rem]">
                Expert Dental Care for Healthier, Confident Smiles in Jaipur.
              </h1>

              <p
                data-speakable="true"
                className="aeo-summary text-base leading-relaxed text-[#526168] sm:text-lg"
              >
                Gupta&apos;s Dentistree is a multi-specialty dental clinic in Pratap Nagar, Jaipur led by MDS Prosthodontist Dr. Ajay Gupta and Cosmetic &amp; RCT Specialist Dr. Nikita Gupta since 2017.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <BookAppointmentTrigger size="lg" source="hero">
                  <CalendarCheck className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
                  Book an Appointment
                </BookAppointmentTrigger>
                <Button asChild variant="outline" size="lg">
                  <Link href="/treatments/">
                    Explore Treatments
                    <ArrowRight className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
                  </Link>
                </Button>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#526168]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#123B40]" aria-hidden="true" />
                  Led by MDS Prosthodontist &amp; Cosmetic Dentist
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#123B40]" aria-hidden="true" />
                  Strict Autoclave Sterilization
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                <div className="rounded-xl border border-[#DCE5E2] bg-white px-3.5 py-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8A6B3F]">
                    Established
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#123B40]">
                    Since {CLINIC_CONFIG.establishedYear}
                  </p>
                </div>
                <div className="rounded-xl border border-[#DCE5E2] bg-white px-3.5 py-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8A6B3F]">
                    Morning OPD
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#123B40]">
                    {CLINIC_CONFIG.hours[0].morning}
                  </p>
                </div>
                <div className="rounded-xl border border-[#DCE5E2] bg-white px-3.5 py-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8A6B3F]">
                    Evening OPD
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#123B40]">
                    {CLINIC_CONFIG.hours[0].evening}
                  </p>
                </div>
                <div className="rounded-xl border border-[#DCE5E2] bg-white px-3.5 py-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8A6B3F]">
                    Specialties
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#123B40]">
                    13 Treatments
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative aspect-[4/4.2] overflow-hidden rounded-3xl border border-[#DCE5E2] bg-[#E9F2EF] shadow-[0_20px_50px_rgba(18,59,64,0.12)]">
                  <Image
                    src="/images/clinic/doctors-emblem-standing.jpg"
                    alt="Dr. Nikita Gupta and Dr. Ajay Gupta standing in front of the Gupta's Dentistree clinic wall emblem in Jaipur"
                    fill
                    priority
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="mt-3 rounded-2xl border border-[#DCE5E2] bg-white/95 backdrop-blur-xs p-3.5 shadow-sm sm:absolute sm:bottom-3 sm:-left-4 sm:mt-0 sm:max-w-xs">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6B3F]">
                    Serving Jaipur Since {CLINIC_CONFIG.establishedYear}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#123B40]">
                    Dr. Ajay Gupta (BDS, MDS) &amp; Dr. Nikita Gupta (BDS)
                  </p>
                  <p className="mt-0.5 text-xs text-[#526168]">
                    Mon–Sat · 09:30 AM – 01:30 PM &amp; 05:00 PM – 09:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: TRUST INDICATORS */}
      <section aria-label="Clinic Trust Indicators" className="border-y border-[#DCE5E2] bg-white py-7">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLINIC_CONFIG.trustIndicators.map((item) => {
              const displayValue =
                item.id === "patients"
                  ? db.settings.patientsTreatedLabel
                  : item.id === "rating"
                  ? db.settings.verifiedRatingLabel
                  : item.value;

              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#DCE5E2] bg-[#FAF8F3] p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6B3F]">
                    {item.label}
                  </p>
                  <p className="mt-2 font-serif text-2xl font-semibold text-[#123B40]">
                    {displayValue}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#526168]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: ABOUT THE CLINIC */}
      <section className="bg-[#FAF8F3] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#DCE5E2] bg-[#E9F2EF] shadow-md">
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
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                About Gupta&apos;s Dentistree
              </span>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-[#123B40] sm:text-4xl">
                What Is Gupta&apos;s Dentistree Dental Clinic?
              </h2>
              <p
                data-speakable="true"
                className="aeo-summary text-base leading-relaxed text-[#526168]"
              >
                Gupta&apos;s Dentistree is a multi-specialty dental clinic located in Sector 3, Pratap Nagar, Jaipur 302033. Established in 2017, Gupta&apos;s Dentistree delivers evidence-based care across{" "}
                <Link href="/treatments/" className="font-medium text-[#123B40] underline decoration-[#C6A77A] underline-offset-2 hover:text-[#0D2D31]">
                  13 dental treatments
                </Link>{" "}
                under{" "}
                <Link href="/doctors/dr-ajay-gupta/" className="font-medium text-[#123B40] underline decoration-[#C6A77A] underline-offset-2 hover:text-[#0D2D31]">
                  Dr. Ajay Gupta (BDS, MDS)
                </Link>{" "}
                and{" "}
                <Link href="/doctors/dr-nikita-gupta/" className="font-medium text-[#123B40] underline decoration-[#C6A77A] underline-offset-2 hover:text-[#0D2D31]">
                  Dr. Nikita Gupta (BDS)
                </Link>
                .
              </p>
              <p className="text-base leading-relaxed text-[#526168]">
                First, consultations follow three transparent steps before any clinical work begins. Second, in practice, infection control follows Dental Council of India and World Health Organization hygiene norms using Class-B Autoclave cycles inside a dedicated{" "}
                <Link href="/smile-gallery/" className="font-medium text-[#123B40] underline decoration-[#C6A77A] underline-offset-2 hover:text-[#0D2D31]">
                  sterilization bay
                </Link>
                , protecting children, adults, and seniors reliably during 2026 visits:
              </p>
              <ClinicalPointsList
                items={[
                  "Oral examination through Digital RVG radiography",
                  "Written restorative or preventive options before treatment starts",
                  "Chairside follow-up across Pratap Nagar, Sanganer, Jagatpura, Sitapura, and Tonk Road",
                ]}
              />

              <ul className="grid gap-3 pt-2 sm:grid-cols-2 text-sm text-[#243238]">
                {[
                  "Patient-first, transparent consultation",
                  "Conservative & tooth-preserving approach",
                  "Pressurized steam autoclave sterilization",
                  "Comprehensive care for all age groups",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C6A77A] mt-0.5" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3">
                <Button asChild variant="outline" size="lg">
                  <Link href="/about-us/">
                    Learn More About Us
                    <ArrowRight className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR DENTAL TREATMENTS */}
      <section className="bg-[#E9F2EF] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-7 space-y-3">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                  Specialized Dental Care
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
                  Comprehensive Dental Treatments Under One Roof.
                </h2>
              </div>
              <Button asChild variant="outline" className="shrink-0">
                <Link href="/treatments/">
                  View All 13 Treatments
                  <ArrowRight className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <p className="text-base leading-relaxed text-[#526168]">
              Explore our core restorative, endodontic, cosmetic, orthodontic, and preventive dental services in Pratap Nagar, Jaipur.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_FEATURED_TREATMENTS.map((treatment) => (
              <TreatmentCard key={treatment.slug} treatment={treatment} />
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#DCE5E2] bg-white p-6 shadow-2xs space-y-5">
            <div className="space-y-2">
              <h3 className="font-serif text-2xl font-semibold text-[#123B40]">
                What Dental Services and Consultation Hours Does Gupta&apos;s Dentistree Offer?
              </h3>
              <p
                data-speakable="true"
                className="aeo-summary text-sm leading-relaxed text-[#526168]"
              >
                Dental care at Gupta&apos;s Dentistree is a comprehensive 13-specialty clinical program serving children, adults, and seniors in Sector 3, Pratap Nagar, Jaipur since 2017. First, treatments cover three coordinated areas outlined below. Second, in practice, patients visit Monday to Saturday during morning OPD (09:30 AM – 01:30 PM) or evening OPD (05:00 PM – 09:00 PM), with Sunday visits on +91 98286 25984 per Dental Council of India 2026 preventive guidelines:
              </p>
              <ClinicalPointsList
                variant="grid"
                items={[
                  "Restorative root canals and tooth-colored fillings",
                  "Prosthodontic implants, crowns, and dentures led by Dr. Ajay Gupta",
                  "Preventive scaling, orthodontics, and cosmetic smile design led by Dr. Nikita Gupta",
                ]}
              />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#DCE5E2] text-[#123B40]">
                    <th className="py-2.5 pr-4 font-semibold">Clinical Specialty</th>
                    <th className="py-2.5 pr-4 font-semibold">Core Procedures in Jaipur</th>
                    <th className="py-2.5 pr-4 font-semibold">Lead Dentist</th>
                    <th className="py-2.5 font-semibold">Treatment Guide</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9F2EF] text-[#526168]">
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-[#243238]">Implants &amp; Prosthodontics</td>
                    <td className="py-2.5 pr-4">Single &amp; full-arch implants, zirconia crowns, complete dentures</td>
                    <td className="py-2.5 pr-4">Dr. Ajay Gupta (BDS, MDS)</td>
                    <td className="py-2.5">
                      <Link href="/treatments/dental-implants-jaipur/" className="font-medium text-[#123B40] hover:underline">
                        Dental Implants →
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-[#243238]">Endodontics (Root Canal)</td>
                    <td className="py-2.5 pr-4">Painless rotary RCT, tooth-colored composite &amp; GIC fillings</td>
                    <td className="py-2.5 pr-4">Dr. Nikita Gupta (BDS)</td>
                    <td className="py-2.5">
                      <Link href="/treatments/root-canal-treatment-jaipur/" className="font-medium text-[#123B40] hover:underline">
                        Root Canal Care →
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-[#243238]">Cosmetic &amp; Smile Design</td>
                    <td className="py-2.5 pr-4">Porcelain veneers, teeth whitening, full smile makeovers</td>
                    <td className="py-2.5 pr-4">Dr. Nikita Gupta (BDS)</td>
                    <td className="py-2.5">
                      <Link href="/treatments/cosmetic-dentistry-jaipur/" className="font-medium text-[#123B40] hover:underline">
                        Cosmetic Dentistry →
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-[#243238]">Preventive &amp; Orthodontics</td>
                    <td className="py-2.5 pr-4">Ultrasonic scaling &amp; polishing, braces alignment, extractions</td>
                    <td className="py-2.5 pr-4">Dr. Ajay &amp; Dr. Nikita Gupta</td>
                    <td className="py-2.5">
                      <Link href="/treatments/" className="font-medium text-[#123B40] hover:underline">
                        All 13 Treatments →
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: MEET OUR DOCTORS */}
      <section className="bg-[#FAF8F3] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-7 space-y-3">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                  Clinical Leadership
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
                  Who Leads Dental Care at Gupta&apos;s Dentistree in Jaipur?
                </h2>
              </div>
              <Button asChild variant="outline" className="shrink-0">
                <Link href="/doctors/">
                  View Doctor Profiles
                  <ArrowRight className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <p className="text-base leading-relaxed text-[#526168]">
              Dental care at Gupta&apos;s Dentistree in Sector 3, Pratap Nagar, Jaipur is led personally by Dr. Ajay Gupta (BDS, MDS) and Dr. Nikita Gupta (BDS) since 2017. First, Dr. Ajay Gupta brings 10+ years of prosthodontic and implantology expertise. Second, in practice, Dr. Nikita Gupta manages painless rotary root canals and cosmetic smile care, guided by Dental Council of India 2026 standards:
            </p>
            <ClinicalPointsList
              variant="grid"
              items={[
                "Digital RVG radiograph diagnosis",
                "Written restorative care comparisons",
                "Direct specialist execution chairside",
              ]}
            />
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {DOCTORS.map((doc) => (
              <DoctorCard key={doc.slug} doctor={doc} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: WHY CHOOSE GUPTA'S DENTISTREE? */}
      <section className="bg-white py-12 border-y border-[#DCE5E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-7 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
              Our Clinical Standards
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
              Why Do Families Choose Gupta&apos;s Dentistree in Pratap Nagar?
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#526168]">
              Gupta&apos;s Dentistree is a trusted multi-specialty dental clinic serving Pratap Nagar, Sanganer, Jagatpura, and South Jaipur since 2017. First, every patient consults directly with Prosthodontist Dr. Ajay Gupta (BDS, MDS) or Dr. Nikita Gupta (BDS) from initial examination through final crown or restoration. Second, in practice, appointments follow World Health Organization and Dental Council of India 2026 standards across three transparent protocols:
            </p>
            <ClinicalPointsList
              variant="grid"
              items={[
                "Digital RVG radiographs reviewed clearly chairside",
                "Written conservative versus restorative plans with realistic visit counts",
                "Ultrasonic pre-cleaning and Class-B steam autoclave sterilization between visits",
              ]}
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="p-6 sm:p-7 bg-[#FAF8F3]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123B40] text-[#C6A77A]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-[#123B40]">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#526168]">
                    {feature.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: TECHNOLOGY AND STERILIZATION */}
      <section className="bg-[#FAF8F3] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-7 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
              Technology &amp; Infection Control
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
              How Does Gupta&apos;s Dentistree Ensure Diagnostic Precision and Sterilization Hygiene?
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#526168]">
              Modern dental safety at Gupta&apos;s Dentistree in Pratap Nagar, Jaipur is a digital diagnostic and sterilization workflow established in 2017. First, Digital RVG imaging lowers radiation exposure before care begins. Second, in practice, according to Dental Council of India and World Health Organization 2026 hygiene rules, infection control follows three strict stages:
            </p>
            <ClinicalPointsList
              variant="grid"
              items={[
                "Ultrasonic cleaning of reusable dental instruments",
                "Class-B pressurized steam autoclave sterilization cycles",
                "Glass bead sterilization alongside single-use sealed consumables",
              ]}
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {EQUIPMENT_ITEMS.map((item) => (
              <Card key={item.id} className="overflow-hidden flex flex-col">
                {item.image && (
                  <div className="relative aspect-[4/3] w-full bg-[#E9F2EF]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt || item.title}
                      fill
                      quality={95}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <Badge variant={item.confirmed ? "mint" : "warning"}>
                      {item.category}
                    </Badge>
                    <p className="mt-3 font-serif text-xl font-semibold text-[#123B40]">
                      {item.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#526168]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: SMILE GALLERY */}
      <section className="bg-[#E9F2EF] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-7 space-y-3">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                  Clinic Tour &amp; Case Gallery
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
                  What Clinical Rooms and Sterilization Environment Does Gupta&apos;s Dentistree Maintain?
                </h2>
              </div>
              <Button asChild variant="outline" className="shrink-0">
                <Link href="/smile-gallery/">
                  Open Full Gallery
                  <ArrowRight className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-[#526168]">
              Gupta&apos;s Dentistree in Sector 3, Pratap Nagar, Jaipur is a multi-bay clinical facility equipped since 2017. First, patients view genuine clinic photos before visiting. Second, in practice, according to Dental Council of India and World Health Organization 2026 standards, every operatory enforces three hygiene protocols:
            </p>
            <ClinicalPointsList
              variant="grid"
              items={[
                "Ultrasonic pre-cleaning of instruments",
                "Pressurized Class-B steam autoclaving",
                "Wrapped storage using single-use sterile barriers",
              ]}
            />
          </div>

          <SmileGalleryClient compact />
        </div>
      </section>

      {/* SECTION 10: PATIENT TESTIMONIALS */}
      <section className="bg-[#FAF8F3] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4 space-y-4">
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                  Patient Feedback
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
                  How Does Gupta&apos;s Dentistree Verify Authentic Patient Experiences in Jaipur?
                </h2>
                <p className="text-sm leading-relaxed text-[#526168]">
                  Verified patient feedback at Gupta&apos;s Dentistree is an authentic record from families treated across Pratap Nagar, Sanganer, and South Jaipur since 2017. First, Digital RVG records clarify options openly. Second, in practice, according to World Health Organization and Dental Council of India 2026 ethics, transparency covers three safeguards:
                </p>
                <ClinicalPointsList
                  items={[
                    "Zero fabricated testimonials",
                    "Direct links to Google Business Profile reviews",
                    "Clear chairside expectations explained before care",
                  ]}
                />
              </div>
              <div className="rounded-2xl border border-[#DCE5E2] bg-white p-4 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6B3F]">
                  Clinic Review Standard
                </p>
                <p className="text-xs leading-relaxed text-[#526168]">
                  Only authentic patient feedback verified via clinic visits is published.
                </p>
              </div>
              <Button asChild variant="outline">
                <Link href="/patient-reviews/">
                  Read Patient Reviews Page
                  <ArrowRight className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div className="lg:col-span-8">
              <TestimonialCarousel reviews={db.reviews} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: PATIENT JOURNEY */}
      <section className="bg-white py-12 border-y border-[#DCE5E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-7 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
              Your Visit Step by Step
            </span>
            <h2 className="font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
              How Does a Dental Visit Work Step by Step at Gupta&apos;s Dentistree?
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#526168]">
              A dental visit at Gupta&apos;s Dentistree in Pratap Nagar, Jaipur is organized into four transparent steps focused on clarity and comfort. First, patients discuss concerns calmly with Dr. Ajay Gupta or Dr. Nikita Gupta before clinical care. Second, in practice, every step follows Dental Council of India hygiene protocols established in 2017. According to World Health Organization preventive principles, structured 2026 visits through Digital RVG X-rays follow these four stages:
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PATIENT_JOURNEY.map((step, idx) => (
              <div
                key={step.step}
                className="relative rounded-2xl border border-[#DCE5E2] bg-[#FAF8F3] p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#123B40] font-serif text-sm font-semibold text-[#C6A77A]">
                  {step.step}
                </span>
                <p className="mt-4 font-serif text-xl font-semibold text-[#123B40]">
                  {idx + 1}. {step.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#526168]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11B: PATIENT EDUCATION GUIDES */}
      <section className="bg-[#FAF8F3] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-7 space-y-3">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                  Patient Education Library
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
                  What Doctor-Reviewed Dental Health Guides Can Patients Read?
                </h2>
              </div>
              <Button asChild variant="outline" className="shrink-0">
                <Link href="/blog/">
                  Read All {BLOG_ARTICLES.length} Articles
                  <ArrowRight className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-[#526168]">
              Dental health education at Gupta&apos;s Dentistree in Pratap Nagar, Jaipur is reviewed clinically by Dr. Ajay Gupta and Dr. Nikita Gupta per World Health Organization 2026 preventive principles across three core patient topics:
            </p>
            <ClinicalPointsList
              variant="grid"
              items={[
                "Early root canal warning signs and painless rotary care",
                "Dental implants compared with tooth-supported bridges",
                "Six-month preventive dental checkups and gum hygiene",
              ]}
            />
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {BLOG_ARTICLES.slice(0, 3).map((article) => (
              <BlogCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: APPOINTMENT CTA */}
      <CtaSection source="home_cta" />

      {/* SECTION 13: LOCATION AND CONTACT */}
      <LocationContactSection source="home_location" />

      {/* SECTION 14: FAQ */}
      <section className="bg-white py-12 border-t border-[#DCE5E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                  Patient Questions Answered
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
                  What Frequently Asked Dental Questions Do Jaipur Patients Ask?
                </h2>
                <p className="text-sm leading-relaxed text-[#526168]">
                  Gupta&apos;s Dentistree in Sector 3, Pratap Nagar, Jaipur is a family dental clinic answering Monday–Saturday timing (09:30 AM – 01:30 PM &amp; 05:00 PM – 09:00 PM) and treatment questions since 2017. First, painless checkups explain options openly. Second, in practice, according to Dental Council of India and World Health Organization 2026 standards, every visit follows three steps:
                </p>
                <ClinicalPointsList
                  items={[
                    "Oral screening via Digital RVG X-rays",
                    "Written conservative option comparisons",
                    "Dedicated follow-up with Dr. Ajay & Dr. Nikita Gupta",
                  ]}
                />
              </div>
              <div className="rounded-2xl border border-[#DCE5E2] bg-[#FAF8F3] p-5 space-y-3">
                <p className="font-serif text-lg font-semibold text-[#123B40]">
                  Still have a specific dental concern?
                </p>
                <p className="text-xs leading-relaxed text-[#526168]">
                  Speak directly with our Pratap Nagar clinic team or schedule a clinical evaluation.
                </p>
                <BookAppointmentTrigger size="sm" source="home_faq" className="w-full justify-center">
                  <CalendarCheck className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
                  Book a Consultation
                </BookAppointmentTrigger>
              </div>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={HOME_FAQS} defaultValue="faq-0" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
