"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  ChevronDown,
  Menu,
  X,
  Clock,
  CalendarCheck,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { BookAppointmentTrigger } from "@/components/booking-modal";
import { CLINIC_CONFIG } from "@/data/clinic";
import { TREATMENTS } from "@/data/treatments";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Our Doctors", href: "/doctors/" },
  // Treatments dropdown sits here
  { label: "Smile Gallery", href: "/smile-gallery/" },
  { label: "Patient Reviews", href: "/patient-reviews/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact Us", href: "/contact/" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-shadow duration-200",
        scrolled ? "shadow-[0_6px_28px_rgba(18,59,64,0.08)]" : ""
      )}
    >
      {/* Top Info Bar */}
      <div className="hidden bg-[#123B40] text-white/90 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs">
          <div className="flex items-center">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#C6A77A]" aria-hidden="true" />
              Mon–Sat: {CLINIC_CONFIG.hours[0].morning} · {CLINIC_CONFIG.hours[0].evening}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={CLINIC_CONFIG.contact.phoneHref}
              onClick={() => trackEvent("phone_click", { location: "top_bar" })}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#C6A77A] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#C6A77A]" aria-hidden="true" />
              {CLINIC_CONFIG.contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Primary Navbar */}
      <div className="border-b border-[#DCE5E2] bg-[#FAF8F3]/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden xl:flex items-center gap-1">
            {NAV_LINKS.slice(0, 3).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive(link.href)
                    ? "bg-[#E9F2EF] text-[#123B40]"
                    : "text-[#243238] hover:bg-[#E9F2EF]/60 hover:text-[#123B40]"
                )}
              >
                {link.label}
              </Link>
            ))}

            {/* Treatments Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                onClick={() => setDropdownOpen((o) => !o)}
                className={cn(
                  "inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer",
                  pathname?.startsWith("/treatments")
                    ? "bg-[#E9F2EF] text-[#123B40]"
                    : "text-[#243238] hover:bg-[#E9F2EF]/60 hover:text-[#123B40]"
                )}
              >
                Treatments
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    dropdownOpen ? "rotate-180" : ""
                  )}
                  aria-hidden="true"
                />
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full pt-2 w-[540px] z-50">
                  <div className="rounded-2xl border border-[#DCE5E2] bg-white p-4 shadow-xl">
                    <div className="mb-3 flex items-center justify-between border-b border-[#E9F2EF] pb-2.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#526168]">
                        Dental Treatments in Jaipur
                      </span>
                      <Link
                        href="/treatments/"
                        className="text-xs font-semibold text-[#123B40] hover:text-[#C6A77A]"
                      >
                        View All Treatments →
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {TREATMENTS.map((t) => (
                        <Link
                          key={t.slug}
                          href={`/treatments/${t.slug}/`}
                          className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-[#243238] transition-colors hover:bg-[#E9F2EF] hover:text-[#123B40]"
                        >
                          <span>{t.shortTitle}</span>
                          {!t.confirmedByClinic && (
                            <span className="ml-2 rounded bg-[#FEF7E6] px-1.5 py-0.5 text-[10px] font-medium text-[#7A5412]">
                              Verify
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {NAV_LINKS.slice(3).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive(link.href)
                    ? "bg-[#E9F2EF] text-[#123B40]"
                    : "text-[#243238] hover:bg-[#E9F2EF]/60 hover:text-[#123B40]"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-2.5">
            <a
              href={CLINIC_CONFIG.contact.phoneHref}
              onClick={() => trackEvent("phone_click", { location: "header" })}
              className="hidden sm:inline-flex xl:hidden items-center gap-1.5 rounded-lg border border-[#DCE5E2] bg-white px-3 py-2 text-xs font-medium text-[#123B40]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Call
            </a>
            <BookAppointmentTrigger
              size="default"
              className="hidden sm:inline-flex"
              source="header_desktop"
            >
              <CalendarCheck className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
              Book Appointment
            </BookAppointmentTrigger>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE5E2] bg-white text-[#123B40] xl:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#123B40]/40 backdrop-blur-xs xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex h-full w-full max-w-sm flex-col bg-[#FAF8F3] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#DCE5E2] px-5 py-4">
              <BrandLogo />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE5E2] bg-white text-[#123B40] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-5 space-y-1">
              {NAV_LINKS.slice(0, 3).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "block rounded-lg px-3.5 py-2.5 text-base font-medium",
                    isActive(link.href)
                      ? "bg-[#E9F2EF] text-[#123B40]"
                      : "text-[#243238] hover:bg-[#E9F2EF]/60"
                  )}
                >
                  {link.label}
                </Link>
              ))}

              <div className="rounded-lg">
                <button
                  type="button"
                  onClick={() => setMobileTreatmentsOpen((o) => !o)}
                  aria-expanded={mobileTreatmentsOpen}
                  className="flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-base font-medium text-[#243238] hover:bg-[#E9F2EF]/60 cursor-pointer"
                >
                  <span>Treatments</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      mobileTreatmentsOpen ? "rotate-180" : ""
                    )}
                    aria-hidden="true"
                  />
                </button>
                {mobileTreatmentsOpen && (
                  <div className="mt-1 ml-3 space-y-1 border-l-2 border-[#C6A77A]/50 pl-3">
                    <Link
                      href="/treatments/"
                      className="block rounded-md px-2.5 py-1.5 text-sm font-semibold text-[#123B40]"
                    >
                      All Treatments Overview
                    </Link>
                    {TREATMENTS.map((t) => (
                      <Link
                        key={t.slug}
                        href={`/treatments/${t.slug}/`}
                        className="block rounded-md px-2.5 py-1.5 text-sm text-[#526168] hover:text-[#123B40]"
                      >
                        {t.shortTitle}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {NAV_LINKS.slice(3).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "block rounded-lg px-3.5 py-2.5 text-base font-medium",
                    isActive(link.href)
                      ? "bg-[#E9F2EF] text-[#123B40]"
                      : "text-[#243238] hover:bg-[#E9F2EF]/60"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="border-t border-[#DCE5E2] bg-white p-5 space-y-3">
              <BookAppointmentTrigger
                className="w-full"
                size="lg"
                source="header_mobile_drawer"
                onBeforeOpen={() => setMobileOpen(false)}
              >
                Book Appointment
              </BookAppointmentTrigger>
              <a
                href={CLINIC_CONFIG.contact.phoneHref}
                onClick={() => trackEvent("phone_click", { location: "mobile_menu" })}
                className="flex items-center justify-center gap-2 rounded-lg border border-[#DCE5E2] py-2.5 text-sm font-medium text-[#123B40]"
              >
                <Phone className="h-4 w-4 text-[#C6A77A]" aria-hidden="true" />
                Call {CLINIC_CONFIG.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
