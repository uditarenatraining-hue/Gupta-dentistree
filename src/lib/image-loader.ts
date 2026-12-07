const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Custom Next.js Image loader for static GitHub Pages builds hosted under a subpath.
 */
export default function githubPagesImageLoader({
  src,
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
  if (basePath && !normalized.startsWith(`${basePath}/`)) {
    return `${basePath}${normalized}`;
  }
  return normalized;
}
