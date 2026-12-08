import { BLOG_ARTICLES } from "@/data/blog";
import { CLINIC_CONFIG } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import { TREATMENTS } from "@/data/treatments";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const base = SITE_URL.replace(/\/$/, "");
  const lines: string[] = [
    `# ${CLINIC_CONFIG.legalName}`,
    "",
    `> Multi-specialty family dental clinic in Pratap Nagar, Jaipur (established ${CLINIC_CONFIG.establishedYear}), led by Dr. Ajay Gupta (BDS, MDS — Prosthodontist & Implantologist) and Dr. Nikita Gupta (BDS — Cosmetic & Root Canal Specialist). Focused on ethical diagnosis, Class-B autoclave sterilization, painless treatment protocols, and evidence-based tooth preservation.`,
    "",
    "## Clinic Details & Contact",
    `- **Legal Name:** ${CLINIC_CONFIG.legalName}`,
    `- **Address:** ${CLINIC_CONFIG.address.full}, India`,
    `- **Service Areas:** ${CLINIC_CONFIG.nearbyLocalities.join(", ")} (Jaipur)`,
    `- **Phone / WhatsApp:** ${CLINIC_CONFIG.contact.phoneDisplay}`,
    `- **Email:** ${CLINIC_CONFIG.contact.email}`,
    `- **Consultation Hours:** Monday – Saturday: ${CLINIC_CONFIG.hours[0].morning} & ${CLINIC_CONFIG.hours[0].evening}; Sunday: By Appointment`,
    `- **Full LLM Knowledge Digest:** ${base}/llms-full.txt`,
    `- **Book Appointment:** ${base}/book-appointment/`,
    `- **Contact & Directions:** ${base}/contact/`,
    "",
    "## Doctors",
    ...DOCTORS.map(
      (doc) =>
        `- [${doc.name} (${doc.qualifications}) — ${doc.role}](${base}/doctors/${doc.slug}/): ${doc.shortIntro}`
    ),
    `- [Our Dental Team Overview](${base}/doctors/)`,
    "",
    "## Dental Treatments",
    ...TREATMENTS.map(
      (t) => `- [${t.name} in Jaipur](${base}/treatments/${t.slug}/): ${t.shortDescription}`
    ),
    `- [All Dental Treatments Overview](${base}/treatments/)`,
    "",
    "## Patient Education Blog",
    ...BLOG_ARTICLES.map(
      (a) => `- [${a.title}](${base}/blog/${a.slug}/): ${a.excerpt}`
    ),
    `- [Blog Library](${base}/blog/)`,
    "",
    "## Clinic Information & Policies",
    `- [About Gupta's Dentistree](${base}/about-us/)`,
    `- [Clinic & Sterilization Tour](${base}/smile-gallery/)`,
    `- [Patient Reviews & Google Profile](${base}/patient-reviews/)`,
    `- [Privacy Policy](${base}/privacy-policy/)`,
    `- [Terms & Conditions](${base}/terms-and-conditions/)`,
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
