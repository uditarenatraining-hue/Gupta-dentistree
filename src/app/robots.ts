import type { MetadataRoute } from "next";
import { CLINIC_CONFIG } from "@/data/clinic";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const base = CLINIC_CONFIG.siteUrl.replace(/\/$/, "");
  const disallow = ["/admin/", "/api/"];
  const aiAndSearchBots = [
    "OAI-SearchBot",
    "GPTBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-Web",
    "PerplexityBot",
    "Google-Extended",
    "Applebot-Extended",
    "meta-externalagent",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow,
      },
      ...aiAndSearchBots.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow,
      })),
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
