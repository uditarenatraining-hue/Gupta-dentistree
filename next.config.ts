import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://connect.facebook.net",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "frame-src 'self' https://maps.google.com https://www.google.com https://www.youtube.com https://www.youtube-nocookie.com",
      "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.facebook.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
    ].join("; "),
  },
];

const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export",
        experimental: { cpus: 1, webpackMemoryOptimizations: true },
      }
    : {}),
  ...(basePath ? { basePath } : {}),
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    ...(isGithubPages
      ? {
          loader: "custom",
          loaderFile: "./src/lib/image-loader.ts",
        }
      : {}),
    formats: ["image/webp"],
    qualities: [75, 92, 95],
  },
  ...(isGithubPages
    ? {}
    : {
        async headers() {
          return [
            {
              source: "/(.*)",
              headers: securityHeaders,
            },
          ];
        },
        async redirects() {
          return [
            { source: "/our-treatments/", destination: "/treatments/", permanent: true },
            { source: "/services/", destination: "/treatments/", permanent: true },
            { source: "/teams/", destination: "/doctors/", permanent: true },
            { source: "/teams/dr-ajay-gupta/", destination: "/doctors/dr-ajay-gupta/", permanent: true },
            { source: "/teams/dr-nikita-gupta/", destination: "/doctors/dr-nikita-gupta/", permanent: true },
            { source: "/gallery-page/", destination: "/smile-gallery/", permanent: true },
            { source: "/blogs/", destination: "/blog/", permanent: true },
            { source: "/contact-us/", destination: "/contact/", permanent: true },
            { source: "/appointment/", destination: "/book-appointment/", permanent: true },
            { source: "/services/implants/", destination: "/treatments/dental-implants-jaipur/", permanent: true },
            { source: "/services/root-canal-treatment/", destination: "/treatments/root-canal-treatment-jaipur/", permanent: true },
            { source: "/services/cosmetic-dentistry-smile-designing/", destination: "/treatments/cosmetic-dentistry-jaipur/", permanent: true },
            { source: "/services/crowns-bridges/", destination: "/treatments/dental-crowns-bridges-jaipur/", permanent: true },
            { source: "/services/orthodontic-treatment/", destination: "/treatments/dental-braces-jaipur/", permanent: true },
            { source: "/services/scaling-polishing/", destination: "/treatments/scaling-polishing-jaipur/", permanent: true },
            { source: "/services/dental-fillings/", destination: "/treatments/dental-fillings-jaipur/", permanent: true },
            { source: "/services/complete-denture/", destination: "/treatments/complete-dentures-jaipur/", permanent: true },
            { source: "/services/full-mouth-rehabilitation/", destination: "/treatments/full-mouth-rehabilitation-jaipur/", permanent: true },
            { source: "/services/veneers/", destination: "/treatments/veneers-jaipur/", permanent: true },
            { source: "/services/extraction/", destination: "/treatments/tooth-extraction-jaipur/", permanent: true },
            { source: "/services/post-and-core/", destination: "/treatments/", permanent: true },
            { source: "/2026/08/03/root-canal-treatment-in-jaipur/", destination: "/blog/when-do-you-need-root-canal-treatment/", permanent: true },
            { source: "/2026/08/07/complete-dentures-in-jaipur-when-do-you-need-them-and-what-to-expect/", destination: "/blog/complete-dentures-in-jaipur-when-do-you-need-them/", permanent: true },
          ];
        },
      }),
};

export default nextConfig;
