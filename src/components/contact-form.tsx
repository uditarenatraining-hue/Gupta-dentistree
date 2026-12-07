"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { getWhatsAppUrl } from "@/data/clinic";
import { trackEvent } from "@/lib/analytics";

export function ContactForm() {
  const [name, setName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    if (website) return;

    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true") {
      const msg = [
        "Hello Gupta's Dentistree, I have an enquiry from your website.",
        `Name: ${name.trim()}`,
        `Mobile: ${mobileNumber.trim()}`,
        email.trim() ? `Email: ${email.trim()}` : null,
        `Subject: ${subject.trim()}`,
        `Message: ${message.trim()}`,
      ]
        .filter(Boolean)
        .join("\n");
      window.open(getWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
      setSuccessMsg(
        "Your message details have been prepared in WhatsApp (+91 98286 25984). You can also call us directly during OPD hours."
      );
      trackEvent("contact_form_submit", { subject });
      setName("");
      setMobileNumber("");
      setEmail("");
      setSubject("");
      setMessage("");
      setConsent(false);
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          mobileNumber,
          email,
          subject,
          message,
          consent,
          website,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || "Please verify your details and try again.");
        return;
      }

      setSuccessMsg(json.message);
      trackEvent("contact_form_submit", { subject });
      setName("");
      setMobileNumber("");
      setEmail("");
      setSubject("");
      setMessage("");
      setConsent(false);
    } catch {
      setErrorMsg("Unable to send message right now. Please call +91 98286 25984.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-[#DCE5E2] bg-white p-6 sm:p-8 shadow-xs"
    >
      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {successMsg && (
        <div role="status" className="flex items-start gap-2.5 rounded-xl bg-[#E9F2EF] p-4 text-sm text-[#123B40]">
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{successMsg}</p>
        </div>
      )}

      {errorMsg && (
        <div role="alert" className="flex items-start gap-2.5 rounded-xl bg-red-50 p-4 text-sm text-red-900">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{errorMsg}</p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="cnt-name">Your Name *</Label>
          <Input id="cnt-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cnt-phone">Mobile Number *</Label>
          <Input id="cnt-phone" type="tel" required value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} placeholder="10-digit Indian mobile" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="cnt-email">Email (Optional)</Label>
          <Input id="cnt-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cnt-subject">Subject *</Label>
          <Input id="cnt-subject" required value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Clinic enquiry / timing / feedback" />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="cnt-message">Message *</Label>
        <Textarea id="cnt-message" required value={message} onChange={(e) => setMessage(e.target.value)} placeholder="How can our clinic help you?" />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-[#526168] cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
          className="mt-0.5 h-4 w-4 accent-[#123B40]"
        />
        <span>I agree to receive a callback or message regarding this enquiry.</span>
      </label>

      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          "Send Message"
        )}
      </Button>
    </form>
  );
}
