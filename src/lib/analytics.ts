"use client";

export type TrackingEventName =
  | "appointment_form_submit"
  | "contact_form_submit"
  | "whatsapp_click"
  | "phone_click"
  | "directions_click"
  | "treatment_view";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: TrackingEventName,
  params: Record<string, string | number | boolean> = {}
) {
  if (typeof window === "undefined") return;

  try {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...params });
    }
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params);
    }
    if (typeof window.fbq === "function") {
      if (eventName === "appointment_form_submit" || eventName === "contact_form_submit") {
        window.fbq("track", "Lead", params);
      } else {
        window.fbq("trackCustom", eventName, params);
      }
    }
  } catch {
    // Non-blocking analytics failure
  }
}
