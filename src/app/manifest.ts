import type { MetadataRoute } from "next";
import { CLINIC_CONFIG } from "@/data/clinic";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return {
    name: CLINIC_CONFIG.legalName,
    short_name: CLINIC_CONFIG.name,
    description:
      "Multi-specialty dental clinic in Pratap Nagar, Jaipur offering dental implants, painless root canal, crowns & bridges, cosmetic dentistry, and preventive family care.",
    start_url: `${basePath}/`,
    display: "standalone",
    background_color: "#FAF8F3",
    theme_color: "#123B40",
    icons: [
      {
        src: `${basePath}/icons/icon-192.png`,
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: `${basePath}/icons/icon-512.png`,
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
