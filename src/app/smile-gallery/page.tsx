import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SmileGalleryClient } from "@/components/smile-gallery-client";
import { InternalLinksBand } from "@/components/internal-links-band";
import { CtaSection } from "@/components/cta-section";
import { CLINIC_CONFIG } from "@/data/clinic";
import { CLINIC_PHOTOS } from "@/data/gallery";
import { DENTIST_SCHEMA_ID, SITE_URL, buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Clinic & Smile Gallery | Gupta's Dentistree Jaipur",
  description:
    "Take a photo tour of Gupta's Dentistree in Pratap Nagar, Jaipur—our clinic exterior, reception lounge, diagnostic consultation room, and sterilization bay.",
  path: "/smile-gallery/",
  image: {
    url: "/images/clinic/clinic-exterior-wide.jpg",
    width: 1200,
    height: 900,
    alt: "Gupta's Dentistree clinic tour in Pratap Nagar, Jaipur",
  },
});

export default function SmileGalleryPage() {
  const gallerySchema = buildWebPageSchema({
    type: "CollectionPage",
    name: "Clinic & Smile Gallery | Gupta's Dentistree Jaipur",
    description:
      "Take a photo tour of Gupta's Dentistree in Pratap Nagar, Jaipur—our clinic exterior, reception lounge, diagnostic consultation room, and sterilization bay.",
    path: "/smile-gallery/",
    primaryImageUrl: "/images/clinic/clinic-exterior-wide.jpg",
    mainEntity: {
      "@type": "ImageGallery",
      name: "Gupta's Dentistree Clinical Environment & Sterilization Photo Tour",
      about: { "@id": DENTIST_SCHEMA_ID },
      associatedMedia: CLINIC_PHOTOS.map((photo) => ({
        "@type": "ImageObject",
        contentUrl: `${SITE_URL}${photo.src}`,
        name: photo.title,
        description: photo.alt,
        creator: { "@id": DENTIST_SCHEMA_ID },
      })),
    },
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }}
      />
      <section className="bg-[#FAF8F3] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Smile Gallery" }]} />

          <div className="mb-8 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                Clinic Tour &amp; Facilities
              </span>
              <h1 className="mt-2 font-serif text-4xl font-semibold text-[#123B40] sm:text-5xl">
                Clinic &amp; Smile Gallery
              </h1>
              <p data-speakable="true" className="aeo-summary mt-3 text-base leading-relaxed text-[#526168]">
                Explore genuine photographs of our Pratap Nagar clinic, reception, digital diagnostic workflow, and sterilization equipment.
              </p>
            </div>
            <div className="lg:col-span-4 rounded-2xl border border-[#DCE5E2] bg-white p-5 shadow-2xs space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6B3F]">
                Sector 3, Pratap Nagar
              </p>
              <p className="text-sm font-medium text-[#123B40]">
                12 Real Clinic &amp; Facility Photographs
              </p>
              <p className="text-xs text-[#526168]">
                Reception · Digital Radiograph Diagnostics · Class-B Sterilization Bay
              </p>
            </div>
          </div>

          <h2 className="sr-only">Clinic Facilities and Sterilization Photo Tour</h2>
          <SmileGalleryClient />
        </div>
      </section>

      <InternalLinksBand excludeHref="/smile-gallery/" bgClassName="bg-white" />

      <CtaSection source="smile_gallery_cta" />
    </>
  );
}
