"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { BookAppointmentTrigger } from "@/components/booking-modal";
import { CLINIC_CONFIG } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import { TREATMENTS } from "@/data/treatments";
import { trackEvent } from "@/lib/analytics";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#123B40] text-white/85 pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-14">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Intro */}
          <div className="lg:col-span-3 space-y-4">
            <BrandLogo variant="light" />
            <p className="text-sm leading-relaxed text-white/75 max-w-sm">
              Gupta&apos;s Dentistree is a patient-focused family and multi-specialty dental clinic in Pratap Nagar, Jaipur, committed to ethical diagnostics, strict sterilization, and comfortable care since 2017.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={CLINIC_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center rounded-lg border border-white/20 px-3 text-xs font-medium text-white hover:border-[#C6A77A] hover:text-[#C6A77A] transition-colors"
              >
                Facebook
              </a>
              <a
                href={CLINIC_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center rounded-lg border border-white/20 px-3 text-xs font-medium text-white hover:border-[#C6A77A] hover:text-[#C6A77A] transition-colors"
              >
                Instagram
              </a>
              <a
                href={CLINIC_CONFIG.maps.googleBusinessProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-white/20 px-3 text-xs font-medium text-white hover:border-[#C6A77A] hover:text-[#C6A77A] transition-colors"
              >
                Google Profile
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links & Doctors */}
          <div className="lg:col-span-2 space-y-4">
            <p className="font-serif text-base font-semibold text-white">Clinic</p>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link href="/" className="hover:text-[#C6A77A] transition-colors">Home</Link></li>
              <li><Link href="/about-us/" className="hover:text-[#C6A77A] transition-colors">About Us</Link></li>
              <li><Link href="/doctors/" className="hover:text-[#C6A77A] transition-colors">Our Doctors</Link></li>
              <li><Link href="/smile-gallery/" className="hover:text-[#C6A77A] transition-colors">Smile Gallery</Link></li>
              <li><Link href="/patient-reviews/" className="hover:text-[#C6A77A] transition-colors">Patient Reviews</Link></li>
              <li><Link href="/blog/" className="hover:text-[#C6A77A] transition-colors">Dental Blog</Link></li>
              <li><Link href="/contact/" className="hover:text-[#C6A77A] transition-colors">Contact Us</Link></li>
              <li>
                <BookAppointmentTrigger
                  plainLink
                  source="footer"
                  className="hover:text-[#C6A77A] transition-colors"
                >
                  Book Appointment
                </BookAppointmentTrigger>
              </li>
            </ul>

            <p className="font-serif text-base font-semibold text-white pt-3">Our Doctors</p>
            <ul className="space-y-2 text-sm text-white/75">
              {DOCTORS.map((doc) => (
                <li key={doc.slug}>
                  <Link href={`/doctors/${doc.slug}/`} className="hover:text-[#C6A77A] transition-colors">
                    {doc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div className="lg:col-span-4 space-y-4">
            <p className="font-serif text-base font-semibold text-white">Dental Treatments</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-white/75">
              {TREATMENTS.map((t) => (
                <li key={t.slug}>
                  <Link href={`/treatments/${t.slug}/`} className="hover:text-[#C6A77A] transition-colors">
                    {t.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/treatments/" className="font-medium text-[#C6A77A] hover:underline">
                  View All Treatments →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-3 space-y-4">
            <p className="font-serif text-base font-semibold text-white">Visit &amp; Contact</p>
            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#C6A77A] mt-0.5" aria-hidden="true" />
                <span>{CLINIC_CONFIG.address.full}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C6A77A]" aria-hidden="true" />
                <a
                  href={CLINIC_CONFIG.contact.phoneHref}
                  onClick={() => trackEvent("phone_click", { location: "footer" })}
                  className="hover:text-[#C6A77A] transition-colors"
                >
                  {CLINIC_CONFIG.contact.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C6A77A]" aria-hidden="true" />
                <a
                  href={`mailto:${CLINIC_CONFIG.contact.email}`}
                  className="hover:text-[#C6A77A] transition-colors break-all"
                >
                  {CLINIC_CONFIG.contact.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5 pt-1">
                <Clock className="h-4 w-4 shrink-0 text-[#C6A77A] mt-0.5" aria-hidden="true" />
                <div className="space-y-1 text-xs leading-relaxed text-white/75">
                  <p className="font-medium text-white">Monday – Saturday</p>
                  <p>Morning: {CLINIC_CONFIG.hours[0].morning}</p>
                  <p>Evening: {CLINIC_CONFIG.hours[0].evening}</p>
                  <p className="pt-1">Sunday: By Appointment</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-6 lg:pr-56 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {CLINIC_CONFIG.legalName}. All rights reserved. Pratap Nagar, Jaipur.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy/" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions/" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
