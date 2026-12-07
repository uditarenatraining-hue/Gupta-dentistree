import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, GraduationCap, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookAppointmentTrigger } from "@/components/booking-modal";
import type { DoctorProfile } from "@/data/doctors";

export function DoctorCard({ doctor }: { doctor: DoctorProfile }) {
  return (
    <Card className="h-full overflow-hidden border-[#DCE5E2] bg-white">
      <div className="grid h-full md:grid-cols-12">
        <div className="relative aspect-[4/5] md:aspect-auto md:h-full md:min-h-[420px] md:col-span-5 bg-[#E9F2EF]">
          <Image
            src={doctor.portrait}
            alt={doctor.portraitAlt}
            fill
            quality={95}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top"
          />
        </div>
        <div className="flex h-full flex-col justify-between p-6 sm:p-7 md:col-span-7">
          <div>
            <div className="flex flex-col items-start gap-2">
              <Badge variant="gold">{doctor.clinicRole}</Badge>
              <Badge variant="mint">{doctor.qualifications}</Badge>
            </div>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-[#123B40] sm:text-3xl">
              {doctor.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#8A6B3F]">{doctor.role}</p>

            <p className="mt-4 text-sm leading-relaxed text-[#526168]">
              {doctor.shortIntro}
            </p>

            <dl className="mt-5 space-y-2 border-y border-[#E9F2EF] py-4 text-xs text-[#526168]">
              <div className="flex items-start gap-2">
                <Award className="h-4 w-4 shrink-0 text-[#C6A77A] mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Experience</dt>
                  <dd><strong className="text-[#243238]">Experience:</strong> {doctor.experience}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <GraduationCap className="h-4 w-4 shrink-0 text-[#C6A77A] mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Academic Background</dt>
                  <dd><strong className="text-[#243238]">Academic / Training:</strong> {doctor.university}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#C6A77A] mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Registration</dt>
                  <dd><strong className="text-[#243238]">Registration:</strong> {doctor.registrationNumber}</dd>
                </div>
              </div>
            </dl>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {doctor.expertise.slice(0, 3).map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-[#FAF8F3] border border-[#DCE5E2] px-2.5 py-1 text-xs text-[#243238]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Button asChild size="default" className="w-full px-3 text-xs sm:text-sm">
              <Link href={`/doctors/${doctor.slug}/`}>
                View Full Profile
                <ArrowRight className="h-4 w-4 shrink-0 text-[#C6A77A]" aria-hidden="true" />
              </Link>
            </Button>
            <BookAppointmentTrigger
              variant="outline"
              size="default"
              className="w-full px-3 text-xs sm:text-sm"
              source={`doctor_card_${doctor.slug}`}
            >
              Book Consultation
            </BookAppointmentTrigger>
          </div>
        </div>
      </div>
    </Card>
  );
}
