import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, ShieldCheck, User } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { BlogCard } from "@/components/blog-card";
import { CtaSection } from "@/components/cta-section";
import { BLOG_ARTICLES, BLOG_DISCLAIMER, getArticleBySlug } from "@/data/blog";
import { CLINIC_CONFIG } from "@/data/clinic";
import { getDoctorBySlug } from "@/data/doctors";
import { getTreatmentBySlug } from "@/data/treatments";
import { DENTIST_SCHEMA_ID, SITE_URL, buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  const author = getDoctorBySlug(article.authorSlug);
  return buildPageMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/blog/${article.slug}/`,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    authors: [author?.name || "Dr. Ajay Gupta"],
    image: {
      url: article.featuredImage,
      width: 1200,
      height: 675,
      alt: article.featuredImageAlt,
    },
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const currentIdx = BLOG_ARTICLES.findIndex((a) => a.slug === article.slug);
  const rotatedArticles = [
    ...BLOG_ARTICLES.slice(currentIdx + 1),
    ...BLOG_ARTICLES.slice(0, currentIdx),
  ];
  const relatedArticles = rotatedArticles.slice(0, 3);

  const author = getDoctorBySlug(article.authorSlug);
  const relatedTreatments = article.relatedTreatmentSlugs
    .map((s) => getTreatmentBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const articleUrl = `${SITE_URL}/blog/${article.slug}/`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${articleUrl}#article`,
    headline: article.title,
    description: article.seoDescription,
    image: `${SITE_URL}${article.featuredImage}`,
    url: articleUrl,
    inLanguage: "en-IN",
    isAccessibleForFree: true,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    medicalAudience: {
      "@type": "MedicalAudience",
      audienceType: "Patients",
    },
    reviewedBy: {
      "@type": "Person",
      name: article.reviewerName,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".aeo-summary", "h1"],
    },
    author: {
      "@type": "Person",
      name: author?.name || "Dr. Ajay Gupta",
      ...(author
        ? {
            "@id": `${SITE_URL}/doctors/${author.slug}/#physician`,
            url: `${SITE_URL}/doctors/${author.slug}/`,
            jobTitle: author.role,
          }
        : {}),
      worksFor: {
        "@id": DENTIST_SCHEMA_ID,
      },
    },
    publisher: {
      "@type": "Dentist",
      "@id": DENTIST_SCHEMA_ID,
      name: CLINIC_CONFIG.name,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/brand/logo.jpg`,
      },
    },
    mainEntityOfPage: {
      "@type": "MedicalWebPage",
      "@id": `${articleUrl}#webpage`,
      url: articleUrl,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": DENTIST_SCHEMA_ID },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="bg-[#FAF8F3] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Blog", href: "/blog/" },
              { label: article.title },
            ]}
          />

          <Badge variant="mint">{article.category}</Badge>
          <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#123B40] sm:text-5xl">
            {article.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#526168] border-b border-[#DCE5E2] pb-5">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-3.5 w-3.5 text-[#C6A77A]" aria-hidden="true" />
              Author:{" "}
              {author ? (
                <Link href={`/doctors/${author.slug}/`} className="font-medium text-[#123B40] hover:underline">
                  {author.name}
                </Link>
              ) : (
                "Gupta's Dentistree"
              )}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#C6A77A]" aria-hidden="true" />
              Medically Reviewed by: <strong className="text-[#243238]">{article.reviewerName}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#C6A77A]" aria-hidden="true" />
              Published: {article.publishedAt} · Updated: {article.updatedAt}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#C6A77A]" aria-hidden="true" />
              {article.readTime}
            </span>
          </div>

          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-[#DCE5E2] bg-[#E9F2EF]">
            <Image
              src={article.featuredImage}
              alt={article.featuredImageAlt}
              fill
              priority
              quality={95}
              sizes="(max-width: 1024px) 100vw, 1200px"
              className="object-cover"
            />
          </div>

          <div className="mt-10 space-y-8 rounded-3xl border border-[#DCE5E2] bg-white p-6 sm:p-10">
            <div
              data-speakable="true"
              className="aeo-summary rounded-2xl border border-[#DCE5E2] bg-[#FAF8F3] p-5 sm:p-6 space-y-3"
            >
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#123B40]">
                {`What Is the Key Clinical Answer for ${article.title.replace(/\?$/, "")}?`}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#243238]">
                {article.title.replace(/\?$/, "")} is explained clearly at Gupta&apos;s Dentistree in Pratap Nagar, Jaipur through evidence-based chairside guidance. {article.excerpt} First, {article.reviewerName} recommends early oral assessment through Digital RVG radiography to identify enamel, pulp, or gum concerns promptly.
              </p>
              <ol className="space-y-1.5 rounded-xl border border-[#DCE5E2] bg-white px-4 py-3 text-sm text-[#526168]">
                <li><strong className="text-[#123B40]">1. </strong>Structured symptom evaluation at Sector 3, Pratap Nagar.</li>
                <li><strong className="text-[#123B40]">2. </strong>Conservative, tooth-preserving planning with clear timelines.</li>
                <li><strong className="text-[#123B40]">3. </strong>Preventive follow-up aligned with Dental Council of India sterilization standards.</li>
              </ol>
              <p className="text-xs sm:text-sm leading-relaxed text-[#526168]">
                According to World Health Organization and American Dental Association preventive principles, early diagnosis avoids complex emergency procedures during 2026 visits. Morning and evening consultations remain open six days a week at Gupta&apos;s Dentistree since 2017.
              </p>
            </div>

            {article.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-serif text-2xl font-semibold text-[#123B40]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p key={p} className="text-base leading-relaxed text-[#526168]">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="list-disc pl-5 space-y-2 text-base text-[#526168]">
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {relatedTreatments.length > 0 && (
              <div className="rounded-2xl bg-[#E9F2EF] p-6">
                <p className="font-serif text-xl font-semibold text-[#123B40]">
                  Related Treatments at Gupta&apos;s Dentistree
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {relatedTreatments.map((t) => (
                    <Link
                      key={t.slug}
                      href={`/treatments/${t.slug}/`}
                      className="rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-[#123B40] border border-[#DCE5E2] hover:border-[#123B40]"
                    >
                      {t.name} →
                    </Link>
                  ))}
                  <Link
                    href="/book-appointment/"
                    className="rounded-lg bg-[#123B40] px-3.5 py-2 text-sm font-medium text-white hover:bg-[#0D2D31]"
                  >
                    Book Consultation →
                  </Link>
                  <Link
                    href="/doctors/"
                    className="rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-[#123B40] border border-[#DCE5E2] hover:border-[#123B40]"
                  >
                    Meet Our Specialists →
                  </Link>
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-[#DCE5E2] bg-white p-5 space-y-3 text-xs sm:text-sm leading-relaxed text-[#526168]">
              <h2 className="font-serif text-xl font-semibold text-[#123B40]">
                What Clinical Standards Guide Dental Care at Gupta&apos;s Dentistree?
              </h2>
              <p>
                Patient education at Gupta&apos;s Dentistree in Sector 3, Pratap Nagar, Jaipur is reviewed clinically using Indian Dental Association, American Dental Association, and World Health Organization oral health standards. First, every guide explains symptoms, conservative choices, and expected visits clearly before care starts. Second, in practice, Dr. Ajay Gupta (BDS, MDS) and Dr. Nikita Gupta (BDS) follow three daily protocols since 2017:
              </p>
              <ol className="space-y-1.5 rounded-xl border border-[#DCE5E2] bg-[#FAF8F3] px-4 py-3 text-sm text-[#526168]">
                <li><strong className="text-[#123B40]">1. </strong>Digital RVG diagnostic imaging before every procedure.</li>
                <li><strong className="text-[#123B40]">2. </strong>Ultrasonic instrument cleaning and Class-B steam autoclave sterilization.</li>
                <li><strong className="text-[#123B40]">3. </strong>Written preventive aftercare guidance for lasting comfort.</li>
              </ol>
              <p>
                According to World Health Organization Oral Health principles and ADA MouthHealthy guidelines, regular six-month examinations prevent avoidable 2026 emergencies.{" "}
                <a
                  href="https://www.who.int/health-topics/oral-health"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#123B40] underline hover:text-[#8A6B3F]"
                >
                  WHO Oral Health Overview
                </a>{" "}
                ·{" "}
                <a
                  href="https://www.mouthhealthy.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#123B40] underline hover:text-[#8A6B3F]"
                >
                  ADA MouthHealthy Patient Resources
                </a>
                .
              </p>
            </div>

            <aside className="rounded-2xl border border-[#DCE5E2] bg-[#FAF8F3] p-5 text-xs leading-relaxed text-[#526168]">
              {BLOG_DISCLAIMER}
            </aside>
          </div>
        </div>
      </article>

      <section className="bg-white py-16 border-t border-[#DCE5E2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
          <div className="space-y-3">
            <h2 className="font-serif text-3xl font-semibold text-[#123B40]">
              What Next Steps Should Jaipur Patients Take for This Concern?
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#526168]">
              Patient follow-up at Gupta&apos;s Dentistree in Pratap Nagar, Jaipur is structured into three calm steps for comfortable oral recovery since 2017. First, patients schedule a consultation online or via +91 98286 25984 during Monday to Saturday OPD hours (09:30 AM – 01:30 PM &amp; 05:00 PM – 09:00 PM). Second, in practice, Dr. Ajay Gupta (BDS, MDS) or Dr. Nikita Gupta (BDS) perform three diagnostic checks, aligned with Dental Council of India and World Health Organization 2026 standards:
            </p>
            <ol className="grid gap-3 sm:grid-cols-3 text-sm text-[#526168]">
              <li className="rounded-xl border border-[#DCE5E2] bg-[#FAF8F3] px-4 py-3"><strong className="text-[#123B40]">1. </strong>Visual tooth and gum inspection.</li>
              <li className="rounded-xl border border-[#DCE5E2] bg-[#FAF8F3] px-4 py-3"><strong className="text-[#123B40]">2. </strong>Digital RVG X-ray evaluation.</li>
              <li className="rounded-xl border border-[#DCE5E2] bg-[#FAF8F3] px-4 py-3"><strong className="text-[#123B40]">3. </strong>Written treatment plan review.</li>
            </ol>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {relatedArticles.map((item) => (
              <BlogCard key={item.slug} article={item} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection source={`blog_${article.slug}`} />
    </>
  );
}
