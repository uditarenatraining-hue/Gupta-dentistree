const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const OPTIMIZED_SUBDIRS = [
  "/images/clinic/",
  "/images/doctors/",
  "/images/treatments/",
  "/images/blog/",
];

/**
 * Custom Next.js Image loader for static GitHub Pages builds hosted under a subpath.
 * Maps large source photos to pre-sharpened 800w (card) and 1600w (hero/lightbox) WebP variants.
 */
export default function githubPagesImageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  if (
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("data:") ||
    src.startsWith("blob:")
  ) {
    return src;
  }

  const normalized = src.startsWith("/") ? src : `/${src}`;
  const cleanSrc = basePath && normalized.startsWith(`${basePath}/`)
    ? normalized.slice(basePath.length)
    : normalized;

  if (OPTIMIZED_SUBDIRS.some((prefix) => cleanSrc.startsWith(prefix))) {
    const tier = width <= 828 ? "800" : "1600";
    const relNoExt = cleanSrc.slice("/images/".length).replace(/\.[^.]+$/, "");
    return `${basePath}/images-opt/${relNoExt}-${tier}.webp`;
  }

  if (basePath && !normalized.startsWith(`${basePath}/`)) {
    return `${basePath}${normalized}`;
  }
  return normalized;
}
