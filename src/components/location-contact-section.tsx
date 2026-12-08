import { MapPin, Phone, MessageCircle, Clock, Navigation } from "lucide-react";
import { CLINIC_CONFIG, getWhatsAppUrl } from "@/data/clinic";
import { ClinicalPointsList } from "@/components/clinical-points-list";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrackedExternalLink } from "@/components/tracked-link";

export function LocationContactSection({
  compact = false,
  source = "location_section",
}: {
  compact?: boolean;
  source?: string;
}) {
  return (
    <section className={compact ? "py-10 bg-[#FAF8F3]" : "py-12 bg-[#FAF8F3]"}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
            Visit Our Clinic
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#123B40] sm:text-4xl">
            Where Is Gupta&apos;s Dentistree Located and What Are Clinic Hours in Jaipur?
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#526168]">
            Gupta&apos;s Dentistree is located at {CLINIC_CONFIG.address.full} near Kumbha Marg and Tonk Road since 2017. First, families across{" "}
            {CLINIC_CONFIG.nearbyLocalities.join(", ")} visit six days a week during morning and evening consultation slots. Second, in practice, booking involves three quick steps, with Sunday consultations available by prior appointment in 2026:
          </p>
          <ClinicalPointsList
            variant="grid"
            items={[
              `Call or WhatsApp ${CLINIC_CONFIG.contact.phoneDisplay}`,
              "Choose morning OPD (09:30 AM – 01:30 PM) or evening OPD (05:00 PM – 09:00 PM)",
              "Arrive at Pratap Nagar Sector 3 easily via Haldighati Gate",
            ]}
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <Card className="p-6 sm:p-8 lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F2EF] text-[#123B40]">
                  <MapPin className="h-5 w-5 text-[#123B40]" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-sans text-sm font-semibold text-[#123B40]">Clinic Address</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#526168]">
                    {CLINIC_CONFIG.address.full}
                  </p>
                  <p className="mt-1 text-xs text-[#8A6B3F]">
                    {CLINIC_CONFIG.address.landmark}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F2EF] text-[#123B40]">
                  <Phone className="h-5 w-5 text-[#123B40]" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-sans text-sm font-semibold text-[#123B40]">Phone &amp; WhatsApp</p>
                  <p className="mt-1 text-sm text-[#526168]">
                    <TrackedExternalLink
                      href={CLINIC_CONFIG.contact.phoneHref}
                      event="phone_click"
                      location={source}
                      className="font-medium text-[#123B40] hover:underline"
                    >
                      {CLINIC_CONFIG.contact.phoneDisplay}
                    </TrackedExternalLink>
                  </p>
                  <p className="mt-0.5 text-xs text-[#526168]">
                    Email: <a href={`mailto:${CLINIC_CONFIG.contact.email}`} className="underline">{CLINIC_CONFIG.contact.email}</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F2EF] text-[#123B40]">
                  <Clock className="h-5 w-5 text-[#123B40]" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-sans text-sm font-semibold text-[#123B40]">Consultation Hours</p>
                  <div className="mt-1.5 space-y-1.5 text-sm text-[#526168]">
                    {CLINIC_CONFIG.hours.map((row) => (
                      <div key={row.days}>
                        <span className="font-medium text-[#243238]">{row.days}:</span>{" "}
                        <span>
                          {row.morning === row.evening
                            ? row.morning
                            : `${row.morning} & ${row.evening}`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2 border-t border-[#E9F2EF]">
              <Button asChild className="flex-1">
                <TrackedExternalLink
                  href={CLINIC_CONFIG.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  event="directions_click"
                  location={source}
                >
                  <Navigation className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
                  Get Directions
                </TrackedExternalLink>
              </Button>
              <Button asChild variant="outline" className="flex-1">
                <TrackedExternalLink
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  event="whatsapp_click"
                  location={source}
                >
                  <MessageCircle className="h-4 w-4 text-[#123B40]" aria-hidden="true" />
                  WhatsApp Us
                </TrackedExternalLink>
              </Button>
            </div>
          </Card>

          <div className="overflow-hidden rounded-2xl border border-[#DCE5E2] bg-white shadow-xs lg:col-span-7 min-h-[340px]">
            <iframe
              title="Gupta's Dentistree Clinic Location Map – Pratap Nagar, Jaipur"
              src={CLINIC_CONFIG.maps.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[340px] w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
