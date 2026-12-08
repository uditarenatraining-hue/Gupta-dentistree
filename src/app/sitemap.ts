import type { MetadataRoute } from "next";
import { CLINIC_CONFIG } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import { TREATMENTS } from "@/data/treatments";
import { BLOG_ARTICLES } from "@/data/blog";

export const dynamic = "force-static";

const SITE_LAST_MODIFIED = new Date("2026-12-08T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = CLINIC_CONFIG.siteUrl.replace(/\/$/, "");

  const staticRoutes = [
    { route: "", priority: 1.0, freq: "weekly" as const },
    { route: "/treatments/", priority: 0.9, freq: "weekly" as const },
    { route: "/doctors/", priority: 0.9, freq: "weekly" as const },
    { route: "/blog/", priority: 0.8, freq: "weekly" as const },
    { route: "/book-appointment/", priority: 0.9, freq: "weekly" as const },
    { route: "/about-us/", priority: 0.8, freq: "monthly" as const },
    { route: "/smile-gallery/", priority: 0.8, freq: "monthly" as const },
    { route: "/patient-reviews/", priority: 0.8, freq: "weekly" as const },
    { route: "/contact/", priority: 0.8, freq: "monthly" as const },
    { route: "/privacy-policy/", priority: 0.3, freq: "yearly" as const },
    { route: "/terms-and-conditions/", priority: 0.3, freq: "yearly" as const },
  ].map(({ route, priority, freq }) => ({
    url: `${base}${route || "/"}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: freq,
    priority,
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
