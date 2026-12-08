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
import { SmileGalleryClient } from "@/components/smile-gallery-client";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { CtaSection } from "@/components/cta-section";
import { LocationContactSection } from "@/components/location-contact-section";
import { FaqAccordion } from "@/components/faq-accordion";
import { CLINIC_CONFIG } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import { HOME_FEATURED_TREATMENTS } from "@/data/treatments";
import { EQUIPMENT_ITEMS } from "@/data/equipment";
import { HOME_FAQS } from "@/data/faqs";
import { readClinicDb } from "@/lib/storage";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Gupta's Dentistree | Dentist in Pratap Nagar, Jaipur",
  description:
    "Visit Gupta's Dentistree in Pratap Nagar, Jaipur for dental implants, painless root canal treatment, crowns & bridges, cosmetic dentistry, and family care.",
  path: "/",
});

const WHY_CHOOSE = [
  {
    icon: UserCheck,
    title: "Experienced Dental Professionals",
    description:
      "Care is led directly by Prosthodontist & Implantologist Dr. Ajay Gupta (BDS, MDS) and Cosmetic & Root Canal Specialist Dr. Nikita Gupta (BDS). You meet the same dedicated doctors from diagnosis through completion.",
  },
  {
    icon: ClipboardCheck,
    title: "Personalized Treatment Planning",
    description:
      "Every appointment begins by listening to your symptoms, goals, and medical history. We walk through digital X-rays and realistic options clearly so you can decide comfortably without pressure.",
  },
  {
    icon: Microscope,
    title: "Modern Dental Technology",
    description:
      "From digital radiograph assessment and 3D study models to tooth-colored composites and zirconia restorations, our clinical workflow prioritizes diagnostic clarity and accurate fit.",
  },
  {
    icon: HeartHandshake,
    title: "Patient-Friendly Environment",
    description:
      "Dental visits should feel calm and unhurried. Our Pratap Nagar clinic focuses on gentle local anesthesia techniques, clear step-by-step explanations, and attentive follow-up.",
  },
  {
    icon: ShieldCheck,
    title: "Focus on Hygiene and Sterilization",
    description:
      "Reusable instruments undergo thorough cleaning and pressurized steam autoclave sterilization between visits, alongside strict barrier and disposable protocols.",
  },
  {
    icon: Stethoscope,
    title: "Comprehensive Dental Services",
    description:
      "From routine scaling and tooth-colored fillings to root canal therapy, braces, dentures, and dental implants, families across South Jaipur receive coordinated care under one roof.",
  },
];

const PATIENT_JOURNEY = [
  {
    step: "01",
    title: "Book Your Consultation",
    description:
      "Schedule your preferred morning or evening slot online, by phone, or via WhatsApp in under a minute.",
  },
  {
    step: "02",
    title: "Meet Your Dentist",
    description:
      "Discuss your concerns openly with Dr. Ajay Gupta or Dr. Nikita Gupta during an unhurried oral examination.",
  },
  {
    step: "03",
    title: "Understand Your Treatment Options",
    description:
      "Review diagnostic findings, conservative vs. restorative choices, timelines, and expected visits clearly.",
  },
  {
    step: "04",
    title: "Begin Your Personalized Dental Care",
    description:
      "Proceed at a comfortable pace with attentive chairside care and clear post-treatment guidance.",
  },
];

export default async function HomePage() {
  const db = await readClinicDb();

  return (
    <>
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

              <p className="max-w-2xl text-base leading-relaxed text-[#526168] sm:text-lg">
                At Gupta&apos;s Dentistree, we believe every smile deserves personalized attention. Experience comprehensive dental care with a focus on comfort, precision and long-term oral health.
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
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                About Gupta&apos;s Dentistree
              </span>
              <h2 className="font-serif text-3xl font-semibold leading-tight text-[#123B40] sm:text-4xl">
                Personalized Dental Care with a Commitment to Healthy Smiles.
              </h2>
              <p className="text-base leading-relaxed text-[#526168]">
                Established in 2017 in Pratap Nagar, Jaipur, Gupta&apos;s Dentistree was founded with a straightforward philosophy: dental care works best when clinical expertise is paired with honest communication and genuine patient comfort.
              </p>
              <p className="text-base leading-relaxed text-[#526168]">
                Whether you visit us for preventive scaling, gentle root canal therapy, cosmetic restorations, or complex prosthodontic implants and dentures, every treatment plan is explained clearly beforehand—supported by strict autoclave sterilization protocols and unhurried chairside care.
              </p>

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
          <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                Specialized Dental Care
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
                Comprehensive Dental Treatments Under One Roof.
              </h2>
              <p className="mt-2.5 text-base text-[#526168]">
                Explore our core restorative, endodontic, cosmetic, orthodontic, and preventive dental services in Pratap Nagar, Jaipur.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/treatments/">
                View All 13 Treatments
                <ArrowRight className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_FEATURED_TREATMENTS.map((treatment) => (
              <TreatmentCard key={treatment.slug} treatment={treatment} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: MEET OUR DOCTORS */}
      <section className="bg-[#FAF8F3] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                Clinical Leadership
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
                Meet Our Doctors
              </h2>
              <p className="mt-2.5 text-base text-[#526168]">
                Your dental care is personally overseen by our clinic directors combining prosthodontic specialization and gentle cosmetic &amp; endodontic expertise.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/doctors/">
                View Doctor Profiles
                <ArrowRight className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
              </Link>
            </Button>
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
          <div className="mb-7 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                Our Clinical Standards
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
                Why Choose Gupta&apos;s Dentistree?
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#526168]">
              Every appointment follows documented diagnostic protocols, sterilized instruments, and honest chairside explanations.
            </p>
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
          <div className="mb-7 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                Technology &amp; Infection Control
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
                Modern Dental Care with a Focus on Precision and Hygiene.
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#526168]">
              Genuine clinical diagnostics and dedicated steam sterilization units inside our Pratap Nagar facility.
            </p>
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
                    <h3 className="mt-3 font-serif text-xl font-semibold text-[#123B40]">
                      {item.title}
                    </h3>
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
          <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                Clinic Tour &amp; Case Gallery
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
                Smile Gallery &amp; Clinical Environment
              </h2>
            </div>
            <Button asChild variant="outline">
              <Link href="/smile-gallery/">
                Open Full Gallery
                <ArrowRight className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <SmileGalleryClient compact />
        </div>
      </section>

      {/* SECTION 10: PATIENT TESTIMONIALS */}
      <section className="bg-[#FAF8F3] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4 space-y-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                  Patient Feedback
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
                  Verified Patient Experiences
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#526168]">
                  Genuine patient reviews and treatment impressions from families across Pratap Nagar, Sanganer, and South Jaipur.
                </p>
              </div>
              <div className="rounded-2xl border border-[#DCE5E2] bg-white p-4 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8A6B3F]">
                  Clinic Review Standard
                </p>
                <p className="text-xs leading-relaxed text-[#526168]">
                  Only authentic patient feedback submitted directly or via verified clinic visits is published—never fabricated quotes.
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
          <div className="mb-7 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                Your Visit Step by Step
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
                A Calm, Transparent Patient Journey
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#526168]">
              Four clear stages from appointment scheduling through digital diagnosis, unhurried care, and post-treatment guidance.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PATIENT_JOURNEY.map((step) => (
              <div
                key={step.step}
                className="relative rounded-2xl border border-[#DCE5E2] bg-[#FAF8F3] p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#123B40] font-serif text-sm font-semibold text-[#C6A77A]">
                  {step.step}
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-[#123B40]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#526168]">
                  {step.description}
                </p>
              </div>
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
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                  Patient Questions Answered
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
                  Frequently Asked Dental Questions
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#526168]">
                  Educational answers reviewed for patient clarity. Individual clinical advice is provided during in-clinic consultation.
                </p>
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
              <FaqAccordion items={HOME_FAQS} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
