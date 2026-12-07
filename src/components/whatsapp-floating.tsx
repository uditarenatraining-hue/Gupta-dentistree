"use client";

import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { BookAppointmentTrigger } from "@/components/booking-modal";
import { CLINIC_CONFIG, getWhatsAppUrl } from "@/data/clinic";
import { trackEvent } from "@/lib/analytics";

export function WhatsAppFloating() {
  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("whatsapp_click", { location: "floating_desktop" })}
        aria-label="Chat with Gupta's Dentistree on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden lg:inline-flex items-center gap-2.5 rounded-full bg-[#123B40] px-5 py-3.5 text-sm font-medium text-white shadow-xl border border-[#C6A77A]/40 transition-transform hover:scale-[1.02] hover:bg-[#0D2D31]"
      >
        <MessageCircle className="h-5 w-5 text-[#C6A77A]" aria-hidden="true" />
        <span>WhatsApp Clinic</span>
      </a>

      {/* Sticky Mobile Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DCE5E2] bg-white/95 backdrop-blur-md px-3 py-2 shadow-[0_-6px_24px_rgba(18,59,64,0.1)] lg:hidden">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={CLINIC_CONFIG.contact.phoneHref}
            onClick={() => trackEvent("phone_click", { location: "sticky_mobile_bar" })}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-[#DCE5E2] bg-[#FAF8F3] py-2.5 text-xs font-semibold text-[#123B40]"
          >
            <Phone className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
            Call Now
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "sticky_mobile_bar" })}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-[#DCE5E2] bg-[#E9F2EF] py-2.5 text-xs font-semibold text-[#123B40]"
          >
            <MessageCircle className="h-4 w-4 text-[#123B40]" aria-hidden="true" />
            WhatsApp
          </a>
          <BookAppointmentTrigger
            plainLink
            source="sticky_mobile_bar"
            className="flex items-center justify-center gap-1.5 rounded-lg bg-[#123B40] py-2.5 text-xs font-semibold text-white"
          >
            <CalendarCheck className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
            Book Visit
          </BookAppointmentTrigger>
        </div>
      </div>
    </>
  );
}
