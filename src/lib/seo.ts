import type { Metadata } from "next";
import { CLINIC_CONFIG } from "@/data/clinic";

export const SITE_URL = CLINIC_CONFIG.siteUrl.replace(/\/$/, "");
export const DENTIST_SCHEMA_ID = `${SITE_URL}/#dentist`;
export const WEBSITE_SCHEMA_ID = `${SITE_URL}/#website`;

export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/images/clinic/clinic-tour-7.jpg`,
  width: 1200,
  height: 900,
  alt: "Dr. Ajay Gupta and Dr. Nikita Gupta at Gupta's Dentistree, Jaipur",
};

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: {
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  };
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}

/**
 * Build consistent Next.js Metadata with aligned canonical URL, og:url,
 * page-specific Open Graph imagery, and Twitter Card metadata.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
  image,
  publishedTime,
  modifiedTime,
  authors,
}: BuildPageMetadataInput): Metadata {
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const rawImgUrl = image?.url || DEFAULT_OG_IMAGE.url;
  const resolvedImgUrl = rawImgUrl.startsWith("http")
    ? rawImgUrl
    : `${SITE_URL}${rawImgUrl.startsWith("/") ? rawImgUrl : `/${rawImgUrl}`}`;

  const ogImage = {
    url: resolvedImgUrl,
    width: image?.width ?? DEFAULT_OG_IMAGE.width,
    height: image?.height ?? DEFAULT_OG_IMAGE.height,
    alt: image?.alt ?? title,
  };

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      locale: "en_IN",
      siteName: CLINIC_CONFIG.name,
      url: canonicalUrl,
      title,
      description,
      images: [ogImage],
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            authors,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [resolvedImgUrl],
    },
  };
}
