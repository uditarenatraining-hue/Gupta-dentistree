"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, MapPin, Phone, X } from "lucide-react";
import { AppointmentForm } from "@/components/appointment-form";
import { Button, type ButtonProps } from "@/components/ui/button";
import { CLINIC_CONFIG } from "@/data/clinic";

export interface BookingOptions {
  source?: string;
}

interface BookingModalContextValue {
  openBooking: (opts?: BookingOptions) => void;
  closeBooking: () => void;
}

const BookingModalContext = createContext<BookingModalContextValue | null>(null);

export function useBookingModal(): BookingModalContextValue {
  const ctx = useContext(BookingModalContext);
  if (!ctx) {
    return {
      openBooking: () => {},
      closeBooking: () => {},
    };
  }
  return ctx;
}

export function BookingModalProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<BookingOptions>({});

  const openBooking = useCallback((opts: BookingOptions = {}) => {
    setOptions(opts);
    setOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setOpen(false);
  }, []);

  // Close if route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Escape key & scroll lock when modal is open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <BookingModalContext.Provider value={{ openBooking, closeBooking }}>
      {children}

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#123B40]/60 p-3 sm:p-5 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gd-booking-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeBooking();
          }}
        >
          <div className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#DCE5E2] bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#DCE5E2] bg-[#123B40] px-5 py-4 text-white sm:px-7 sm:py-5">
              <div>
                <span className="inline-block rounded-full border border-[#C6A77A]/40 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#C6A77A]">
                  Gupta&apos;s Dentistree · Pratap Nagar, Jaipur
                </span>
                <h2
                  id="gd-booking-modal-title"
                  className="mt-1.5 font-serif text-xl font-semibold !text-white sm:text-2xl"
                >
                  Book a Dental Consultation
                </h2>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/80">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#C6A77A]" aria-hidden="true" />
                    Mon–Sat: {CLINIC_CONFIG.hours[0].morning} · {CLINIC_CONFIG.hours[0].evening}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5 text-[#C6A77A]" aria-hidden="true" />
                    {CLINIC_CONFIG.contact.phoneDisplay}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#C6A77A]" aria-hidden="true" />
                    Sector 3, Pratap Nagar
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#E8DCC9]">
                  Doctors are scheduled and assigned according to clinic availability.
                </p>
              </div>

              <button
                type="button"
                onClick={closeBooking}
                aria-label="Close appointment popup"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              <AppointmentForm
                sourcePage={options.source || pathname || "/"}
                compact
              />
            </div>
          </div>
        </div>
      )}
    </BookingModalContext.Provider>
  );
}

interface BookAppointmentTriggerProps {
  children: ReactNode;
  source?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
  plainLink?: boolean;
  onBeforeOpen?: () => void;
}

export function BookAppointmentTrigger({
  children,
  source,
  variant = "default",
  size = "default",
  className,
  plainLink = false,
  onBeforeOpen,
}: BookAppointmentTriggerProps) {
  const { openBooking } = useBookingModal();

  const href = "/book-appointment/";

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onBeforeOpen?.();
    openBooking({ source });
  };

  if (plainLink) {
    return (
      <Link href={href} prefetch={false} onClick={handleClick} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <Button asChild variant={variant} size={size} className={className}>
      <Link href={href} prefetch={false} onClick={handleClick}>
        {children}
      </Link>
    </Button>
  );
}
