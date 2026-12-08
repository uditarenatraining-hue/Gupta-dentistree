import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppFloating } from "@/components/whatsapp-floating";
import { TrackingScripts } from "@/components/tracking-scripts";
import { BookingModalProvider } from "@/components/booking-modal";
import { CLINIC_CONFIG } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import { TREATMENTS } from "@/data/treatments";
import {
  DEFAULT_OG_IMAGE,
  DENTIST_SCHEMA_ID,
  SITE_URL,
  WEBSITE_SCHEMA_ID,
} from "@/lib/seo";

const playfair = localFont({
  src: "./fonts/playfair-latin.woff2",
  variable: "--font-playfair",
  display: "swap",
  weight: "400 800",
});

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gupta's Dentistree | Dentist in Pratap Nagar, Jaipur",
    template: "%s",
  },
  description:
    "Dental implants, painless root canal, crowns & cosmetic dentistry in Pratap Nagar, Jaipur since 2017. Book with Dr. Ajay & Dr. Nikita Gupta.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: CLINIC_CONFIG.name,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [DEFAULT_OG_IMAGE.url],
  },
  ...(CLINIC_CONFIG.tracking.gscVerification
    ? { verification: { google: CLINIC_CONFIG.tracking.gscVerification } }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const dentistSchema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": DENTIST_SCHEMA_ID,
    name: CLINIC_CONFIG.name,
    legalName: CLINIC_CONFIG.legalName,
    foundingDate: `${CLINIC_CONFIG.establishedYear}`,
    currenciesAccepted: "INR",
    url: `${SITE_URL}/`,
    description: CLINIC_CONFIG.tagline,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/brand/logo.jpg`,
    },
    image: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/clinic/clinic-tour-6.webp`,
    },
    telephone: CLINIC_CONFIG.contact.phoneDisplay,
    email: CLINIC_CONFIG.contact.email,
    priceRange: "$$",
    hasMap: CLINIC_CONFIG.maps.directionsUrl,
    knowsAbout: [
      "Dental Implants",
      "Root Canal Treatment",
      "Cosmetic Dentistry",
      "Porcelain Veneers",
      "Crowns and Bridges",
      "Complete Dentures",
      "Teeth Whitening",
      "Dental Braces",
      "Full Mouth Rehabilitation",
      "Ultrasonic Scaling and Polishing",
    ],
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/book-appointment/`,
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      result: {
        "@type": "Reservation",
        name: "Dental Consultation Appointment",
      },
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: CLINIC_CONFIG.contact.phoneDisplay,
      email: CLINIC_CONFIG.contact.email,
      contactType: "appointments",
      areaServed: "IN",
    },
    founder: DOCTORS.map((doc) => ({
      "@type": "Physician",
      "@id": `${SITE_URL}/doctors/${doc.slug}/#physician`,
      name: doc.name,
    })),
    employee: DOCTORS.map((doc) => ({
      "@type": "Physician",
      "@id": `${SITE_URL}/doctors/${doc.slug}/#physician`,
      name: doc.name,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Dental Treatments at Gupta's Dentistree, Jaipur",
      itemListElement: TREATMENTS.map((t) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "MedicalProcedure",
          name: t.name,
          url: `${SITE_URL}/treatments/${t.slug}/`,
        },
      })),
    },
    medicalSpecialty: [
      "Prosthodontics",
      "Endodontics",
      "Cosmetic Dentistry",
      "Implantology",
      "Orthodontics",
      "Preventive Dentistry",
    ],
    areaServed: CLINIC_CONFIG.nearbyLocalities.map((locality) => ({
      "@type": "Place",
      name: `${locality}, Jaipur`,
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC_CONFIG.address.line1,
      addressLocality: "Pratap Nagar, Jaipur",
      addressRegion: "Rajasthan",
      postalCode: CLINIC_CONFIG.address.postalCode,
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:30",
        closes: "13:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "17:00",
        closes: "21:00",
      },
    ],
    sameAs: [
      CLINIC_CONFIG.maps.googleBusinessProfileUrl,
      CLINIC_CONFIG.social.facebook,
      CLINIC_CONFIG.social.instagram,
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_SCHEMA_ID,
    url: `${SITE_URL}/`,
    name: CLINIC_CONFIG.name,
    inLanguage: "en-IN",
    publisher: {
      "@id": DENTIST_SCHEMA_ID,
    },
  };

  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#243238]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#123B40] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(dentistSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <BookingModalProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppFloating />
        </BookingModalProvider>
        <TrackingScripts />
      </body>
    </html>
  );
}
