"use client";

import { useId, useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, MessageCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { getWhatsAppUrl } from "@/data/clinic";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const TIME_SLOTS = [
  "Morning (09:30 AM – 11:30 AM)",
  "Midday (11:30 AM – 01:30 PM)",
  "Evening (05:00 PM – 07:00 PM)",
  "Late Evening (07:00 PM – 09:00 PM)",
  "Sunday (By Prior Appointment)",
];

const IndianMobileRegex = /^(?:\+91[\s-]?|0)?[6-9]\d{9}$/;
const EmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AppointmentForm({
  sourcePage = "/book-appointment",
  compact = false,
}: {
  sourcePage?: string;
  compact?: boolean;
}) {
  const uid = useId();
  const [patientName, setPatientName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [successData, setSuccessData] = useState<{
    enquiryId: string;
    message: string;
  } | null>(null);

  const todayMin = new Date().toISOString().split("T")[0];

  const validateClient = () => {
    const errs: Record<string, string[]> = {};
    if (patientName.trim().length < 2) {
      errs.patientName = ["Please enter the patient's full name."];
    }
    const cleanPhone = mobileNumber.replace(/[\s()-]/g, "");
    if (!IndianMobileRegex.test(cleanPhone)) {
      errs.mobileNumber = ["Enter a valid 10-digit Indian mobile number (starting with 6–9)."];
    }
    if (!EmailRegex.test(email.trim())) {
      errs.email = ["Please enter a valid email address."];
    }
    if (!preferredDate) {
      errs.preferredDate = ["Please select a preferred appointment date."];
    }
    if (!consent) {
      errs.consent = ["Please accept the privacy policy consent."];
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessData(null);

    if (!validateClient()) return;
    if (website) return;

    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
      const msg = [
        "Hello Gupta's Dentistree, I would like to request an appointment.",
        `Name: ${patientName.trim()}`,
        `Mobile: ${mobileNumber.trim()}`,
        `Email: ${email.trim()}`,
        `Preferred Date: ${preferredDate}`,
        `Preferred Time: ${preferredTime}`,
        message.trim() ? `Concern: ${message.trim()}` : null,
      ]
        .filter(Boolean)
        .join("\n");
      const waUrl = getWhatsAppUrl(msg);
      window.open(waUrl, "_blank", "noopener,noreferrer");
      setSuccessData({
        enquiryId: `WA-${Date.now().toString().slice(-6)}`,
        message:
          "Your appointment summary is ready on WhatsApp Clinic (+91 98286 25984). If WhatsApp did not open automatically, click 'Chat on WhatsApp' below.",
      });
      trackEvent("appointment_form_submit", { source_page: sourcePage });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientName,
          mobileNumber,
          email: email.trim(),
          preferredDate,
          preferredTime,
          message,
          consent,
          website,
          sourcePage,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || "Unable to submit appointment request.");
        if (json.fieldErrors) setFieldErrors(json.fieldErrors);
        return;
      }

      setSuccessData({ enquiryId: json.enquiryId, message: json.message });
      trackEvent("appointment_form_submit", {
        source_page: sourcePage,
      });
      setPatientName("");
      setMobileNumber("");
      setEmail("");
      setMessage("");
      setPreferredDate("");
      setConsent(false);
      setFieldErrors({});
    } catch {
      setErrorMsg(
        "Network error while submitting your enquiry. Please try again or reach us directly on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const whatsAppPrefill = `Hello Gupta's Dentistree, I would like to request an appointment.\nName: ${
    patientName || "[Your Name]"
  }\nEmail: ${email || "[Your Email]"}\nPreferred Date: ${
    preferredDate || "[Preferred Date]"
  }\nPreferred Time: ${preferredTime}`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn(
        "space-y-5 bg-white",
        compact
          ? "p-0"
          : "rounded-2xl border border-[#DCE5E2] p-6 sm:p-8 shadow-[0_8px_32px_rgba(18,59,64,0.06)]"
      )}
    >

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${uid}-website-hp`}>Leave empty</label>
        <input
          id={`${uid}-website-hp`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {successData && (
        <div
          role="status"
          className="rounded-xl border border-[#123B40]/20 bg-[#E9F2EF] p-4 text-sm text-[#123B40]"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#123B40] mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Appointment Enquiry Received</p>
              <p className="mt-1 leading-relaxed">{successData.message}</p>
              <p className="mt-1.5 text-xs text-[#526168]">
                Reference ID: <span className="font-mono">{successData.enquiryId}</span>
              </p>
            </div>
          </div>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Submission Failed</p>
              <p className="mt-1">{errorMsg}</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`${uid}-name`}>
            Patient Name <span className="text-red-700">*</span>
          </Label>
          <Input
            id={`${uid}-name`}
            name="patientName"
            placeholder="e.g., Rahul Sharma"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            required
            aria-invalid={Boolean(fieldErrors.patientName)}
          />
          {fieldErrors.patientName && (
            <p className="text-xs text-red-700">{fieldErrors.patientName[0]}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor={`${uid}-mobile`}>
            Mobile Number (India) <span className="text-red-700">*</span>
          </Label>
          <Input
            id={`${uid}-mobile`}
            name="mobileNumber"
            type="tel"
            inputMode="numeric"
            placeholder="10-digit mobile e.g. 98XXXXXXXX"
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            required
            aria-invalid={Boolean(fieldErrors.mobileNumber)}
          />
          {fieldErrors.mobileNumber && (
            <p className="text-xs text-red-700">{fieldErrors.mobileNumber[0]}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${uid}-email`}>
          Email Address <span className="text-red-700">*</span>
        </Label>
        <Input
          id={`${uid}-email`}
          name="email"
          type="email"
          placeholder="e.g., rahul@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          aria-invalid={Boolean(fieldErrors.email)}
        />
        {fieldErrors.email && (
          <p className="text-xs text-red-700">{fieldErrors.email[0]}</p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor={`${uid}-date`}>
            Preferred Appointment Date <span className="text-red-700">*</span>
          </Label>
          <Input
            id={`${uid}-date`}
            name="preferredDate"
            type="date"
            min={todayMin}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            required
            aria-invalid={Boolean(fieldErrors.preferredDate)}
          />
          {fieldErrors.preferredDate && (
            <p className="text-xs text-red-700">{fieldErrors.preferredDate[0]}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor={`${uid}-time`}>
            Preferred Time Slot <span className="text-red-700">*</span>
          </Label>
          <select
            id={`${uid}-time`}
            name="preferredTime"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="flex h-11 w-full rounded-lg border border-[#CBD8D4] bg-white px-3.5 text-sm text-[#243238] focus:border-[#123B40] focus:outline-none"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${uid}-message`}>Additional Message (Optional)</Label>
        <Textarea
          id={`${uid}-message`}
          name="message"
          placeholder="Briefly describe your dental concern, tooth pain, or questions..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#526168] cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-[#CBD8D4] accent-[#123B40]"
            required
          />
          <span>
            I consent to Gupta&apos;s Dentistree contacting me via phone or WhatsApp regarding my appointment request in accordance with the{" "}
            <a href="/privacy-policy/" className="font-medium text-[#123B40] underline">
              Privacy Policy
            </a>
            .
          </span>
        </label>
        {fieldErrors.consent && (
          <p className="text-xs text-red-700">{fieldErrors.consent[0]}</p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" size="lg" className="flex-1" disabled={submitting}>
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending Request...
            </>
          ) : (
            "Submit Appointment Request"
          )}
        </Button>

        <Button asChild type="button" variant="outline" size="lg">
          <a
            href={getWhatsAppUrl(whatsAppPrefill)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { location: "appointment_form" })}
          >
            <MessageCircle className="h-4 w-4 text-[#123B40]" aria-hidden="true" />
            Enquire via WhatsApp
          </a>
        </Button>
      </div>
    </form>
  );
}
