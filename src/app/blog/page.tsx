import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { BlogListingClient } from "@/components/blog-listing-client";
import { InternalLinksBand } from "@/components/internal-links-band";
import { CtaSection } from "@/components/cta-section";
import { BLOG_ARTICLES, BLOG_DISCLAIMER } from "@/data/blog";
import { CLINIC_CONFIG } from "@/data/clinic";
import { DENTIST_SCHEMA_ID, SITE_URL, buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Dental Health Blog | Gupta's Dentistree Jaipur",
  description:
    "Read doctor-reviewed guides on root canal care, dental implants vs bridges, bleeding gums, crowns, dentures, and oral hygiene from Gupta's Dentistree.",
  path: "/blog/",
  image: {
    url: "/images/blog/dental-prevention-essentials.jpg",
    width: 1200,
    height: 675,
    alt: "Dental prevention and oral health guides by Gupta's Dentistree, Jaipur",
  },
});

export default function BlogListingPage() {
  const blogCollectionSchema = buildWebPageSchema({
    type: "CollectionPage",
    name: "Dental Health Blog | Gupta's Dentistree Jaipur",
    description:
      "Read doctor-reviewed guides on root canal care, dental implants vs bridges, bleeding gums, crowns, dentures, and oral hygiene from Gupta's Dentistree.",
    path: "/blog/",
    primaryImageUrl: "/images/blog/dental-prevention-essentials.jpg",
    mainEntity: {
      "@type": "Blog",
      "@id": `${SITE_URL}/blog/#blog`,
      name: "Gupta's Dentistree Dental Health Blog",
      publisher: { "@id": DENTIST_SCHEMA_ID },
      blogPost: BLOG_ARTICLES.map((art) => ({
        "@type": "BlogPosting",
        headline: art.title,
        description: art.seoDescription,
        url: `${SITE_URL}/blog/${art.slug}/`,
        datePublished: art.publishedAt,
        dateModified: art.updatedAt,
        image: `${SITE_URL}${art.featuredImage}`,
      })),
    },
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogCollectionSchema) }}
      />
      <section className="bg-[#FAF8F3] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs items={[{ label: "Blog" }]} />

          <div className="mb-8 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A6B3F]">
                Patient Education Library
              </span>
              <h1 className="mt-2 font-serif text-4xl font-semibold text-[#123B40] sm:text-5xl">
                Dental Health Blog
              </h1>
              <p data-speakable="true" className="aeo-summary mt-3 text-base leading-relaxed text-[#526168]">
                Clear, medically responsible guides written and clinically reviewed by our dentists to help you make informed oral health decisions.
              </p>
            </div>
            <div className="lg:col-span-4 rounded-2xl border border-[#DCE5E2] bg-white p-5 shadow-2xs space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6B3F]">
                Doctor-Reviewed Guides
              </p>
              <p className="text-sm font-medium text-[#123B40]">
                {BLOG_ARTICLES.length} Comprehensive Patient Articles
              </p>
              <p className="text-xs text-[#526168]">
                Root Canal · Dental Implants · Preventive Hygiene · Braces &amp; Crowns
              </p>
            </div>
          </div>

          <h2 className="sr-only">Clinical Dental Health Articles</h2>
          <BlogListingClient articles={BLOG_ARTICLES} />

          <p className="mt-8 rounded-xl border border-[#DCE5E2] bg-white p-4 text-xs leading-relaxed text-[#526168]">
            {BLOG_DISCLAIMER}
          </p>
        </div>
      </section>

      <InternalLinksBand excludeHref="/blog/" bgClassName="bg-white" />

      <CtaSection source="blog_listing_cta" />
    </>
  );
}
