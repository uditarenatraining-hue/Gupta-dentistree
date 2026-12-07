import type { MetadataRoute } from "next";
import { CLINIC_CONFIG } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import { TREATMENTS } from "@/data/treatments";
import { BLOG_ARTICLES } from "@/data/blog";

export const dynamic = "force-static";

const SITE_LAST_MODIFIED = new Date("2026-12-01T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = CLINIC_CONFIG.siteUrl.replace(/\/$/, "");

  const staticRoutes = [
    "",
    "/about-us/",
    "/doctors/",
    "/treatments/",
    "/smile-gallery/",
    "/patient-reviews/",
    "/blog/",
    "/contact/",
    "/book-appointment/",
    "/privacy-policy/",
    "/terms-and-conditions/",
  ].map((route) => ({
    url: `${base}${route || "/"}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const doctorRoutes = DOCTORS.map((d) => ({
    url: `${base}/doctors/${d.slug}/`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const treatmentRoutes = TREATMENTS.map((t) => ({
    url: `${base}/treatments/${t.slug}/`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const blogRoutes = BLOG_ARTICLES.map((a) => ({
    url: `${base}/blog/${a.slug}/`,
    lastModified: new Date(a.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...doctorRoutes, ...treatmentRoutes, ...blogRoutes];
}
