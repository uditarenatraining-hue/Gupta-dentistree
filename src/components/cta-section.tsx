"use client";

import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookAppointmentTrigger } from "@/components/booking-modal";
import { CLINIC_CONFIG, getWhatsAppUrl } from "@/data/clinic";
import { trackEvent } from "@/lib/analytics";

interface CtaSectionProps {
  headline?: string;
  subheading?: string;
  source?: string;
}

export function CtaSection({
  headline = "Ready to Take the Next Step Towards a Healthier Smile?",
  subheading = "Connect with Gupta's Dentistree and schedule your dental consultation in Pratap Nagar, Jaipur.",
  source = "cta_banner",
}: CtaSectionProps) {
  return (
    <section className="bg-[#123B40] py-12 sm:py-14 text-white">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <span className="inline-block rounded-full border border-[#C6A77A]/40 bg-white/5 px-3.5 py-1 text-xs font-medium uppercase tracking-wider text-[#C6A77A]">
          Pratap Nagar · Jaipur
        </span>
        <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-4xl">
          {headline}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-white/80">
          {subheading}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <BookAppointmentTrigger variant="gold" size="lg" source={source}>
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Book Appointment
          </BookAppointmentTrigger>
          <Button asChild variant="outlineLight" size="lg">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: source })}
            >
              <MessageCircle className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
              WhatsApp Us
            </a>
          </Button>
          <Button asChild variant="outlineLight" size="lg">
            <a
              href={CLINIC_CONFIG.contact.phoneHref}
              onClick={() => trackEvent("phone_click", { location: source })}
            >
              <Phone className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
              Call Now
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
