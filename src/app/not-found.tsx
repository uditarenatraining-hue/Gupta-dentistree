import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookAppointmentTrigger } from "@/components/booking-modal";

export default function NotFound() {
  return (
    <section className="bg-[#FAF8F3] py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <span className="inline-block rounded-full border border-[#DCE5E2] bg-white px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#8A6B3F]">
          Page Not Found · 404
        </span>
        <h1 className="mt-5 font-serif text-4xl font-semibold text-[#123B40] sm:text-5xl">
          We Couldn&apos;t Find That Page
        </h1>
        <p className="mt-4 text-base text-[#526168]">
          The link you followed may have moved during our clinic website upgrade. Use the shortcuts below to explore treatments, meet our doctors, or book an appointment.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/">Return Home</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/treatments/">Explore Treatments</Link>
          </Button>
          <BookAppointmentTrigger variant="outline" size="lg" source="404_page">
            Book Appointment
          </BookAppointmentTrigger>
        </div>
      </div>
    </section>
  );
}
