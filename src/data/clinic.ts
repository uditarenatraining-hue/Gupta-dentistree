export interface ClinicHoursRow {
  days: string;
  morning: string;
  evening: string;
  notes?: string;
}

export interface TrustIndicator {
  id: string;
  label: string;
  value: string;
  detail: string;
  isPlaceholder?: boolean;
}

export const CLINIC_CONFIG = {
  name: "Gupta's Dentistree",
  legalName: "Gupta's Dentistree Dental Clinic",
  tagline: "Personalized, Ethical & Modern Dental Care in Pratap Nagar, Jaipur",
  establishedYear: 2017,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://guptasdentistree.com",
  locationShort: "Pratap Nagar, Jaipur",
  address: {
    line1: "34/27, 34/25, Sector 3, Pratap Nagar",
    line2: "Sanganer, Jaipur, Rajasthan 302033",
    full: "34/27, 34/25, Sanganer, Sector 3, Pratap Nagar, Jaipur, Rajasthan 302033",
    landmark: "Sector 3, Pratap Nagar (Admin: add verified landmark e.g. Opp. Haldighati Gate if confirmed)",
    city: "Jaipur",
    state: "Rajasthan",
    postalCode: "302033",
    country: "IN",
  },
  nearbyLocalities: [
    "Pratap Nagar",
    "Sanganer",
    "Jagatpura",
    "Sitapura",
    "Malviya Nagar",
    "Durgapura",
    "Tonk Road",
  ],
  contact: {
    phoneDisplay: "+91 98286 25984",
    phoneHref: "tel:+919828625984",
    whatsappNumber: "919828625984",
    whatsappPrefillMessage:
      "Hello Gupta's Dentistree, I would like to enquire about a dental appointment. Please share the available consultation timings.",
    email: "drajaygupta3@gmail.com",
  },
  hours: [
    {
      days: "Monday – Saturday",
      morning: "09:30 AM – 01:30 PM",
      evening: "05:00 PM – 09:00 PM",
    },
    {
      days: "Sunday",
      morning: "By Appointment",
      evening: "By Appointment",
      notes: "Prior confirmation recommended via phone or WhatsApp",
    },
  ] as ClinicHoursRow[],
  maps: {
    embedUrl:
      "https://maps.google.com/maps?q=Gupta's%20Dentistree%2C%2034%2F27%2C%20Sector%203%2C%20Pratap%20Nagar%2C%20Jaipur%2C%20Rajasthan%20302033&t=m&z=16&output=embed&iwloc=near",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Gupta's+Dentistree+34%2F27+Sector+3+Pratap+Nagar+Jaipur+Rajasthan+302033",
    googleBusinessProfileUrl:
      process.env.NEXT_PUBLIC_GBP_URL ||
      "https://www.google.com/maps/search/?api=1&query=Gupta's+Dentistree+Pratap+Nagar+Jaipur",
  },
  social: {
    facebook: "https://www.facebook.com/share/1CvQotHN1L/",
    instagram: "https://www.instagram.com/guptasdentistree/",
    youtubeEmbed: "https://www.youtube.com/embed/rJ8cASeS84U",
  },
  tracking: {
    ga4MeasurementId: process.env.NEXT_PUBLIC_GA4_ID || "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
    gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  },
  trustIndicators: [
    {
      id: "experience",
      label: "Clinical Heritage",
      value: "Since 2017",
      detail: "10+ years of clinical experience led by Dr. Ajay Gupta (BDS, MDS)",
    },
    {
      id: "patients",
      label: "Community Care",
      value: "Thousands+",
      detail: "Patients cared for across Pratap Nagar & South Jaipur (exact count editable)",
      isPlaceholder: true,
    },
    {
      id: "rating",
      label: "Google Review Rating",
      value: "Verify on Google",
      detail: "Connect live Google Business Profile rating (Admin editable)",
      isPlaceholder: true,
    },
    {
      id: "specialities",
      label: "Comprehensive Dentistry",
      value: "12+ Treatments",
      detail: "Prosthodontics, Implants, Root Canal, Cosmetic & Family Dental Care",
    },
  ] as TrustIndicator[],
};

export function getWhatsAppUrl(customMessage?: string): string {
  const msg = encodeURIComponent(
    customMessage || CLINIC_CONFIG.contact.whatsappPrefillMessage
  );
  return `https://wa.me/${CLINIC_CONFIG.contact.whatsappNumber}?text=${msg}`;
}
