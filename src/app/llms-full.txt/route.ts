import { BLOG_ARTICLES } from "@/data/blog";
import { CLINIC_CONFIG } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import { HOME_FAQS } from "@/data/faqs";
import { TREATMENTS } from "@/data/treatments";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const base = SITE_URL.replace(/\/$/, "");
  const sections: string[] = [
    `# ${CLINIC_CONFIG.legalName} — Complete AI Reference`,
    "",
    `Website: ${base}/`,
    `Established: ${CLINIC_CONFIG.establishedYear}`,
    `Location: ${CLINIC_CONFIG.address.full}, India`,
    `Service Areas: ${CLINIC_CONFIG.nearbyLocalities.join(", ")} (Jaipur)`,
    `Phone / WhatsApp: ${CLINIC_CONFIG.contact.phoneDisplay}`,
    `Email: ${CLINIC_CONFIG.contact.email}`,
    `Hours: Monday–Saturday ${CLINIC_CONFIG.hours[0].morning} and ${CLINIC_CONFIG.hours[0].evening}; Sunday By Appointment`,
    "",
    "---",
    "",
    "## Founding Dentists",
    ...DOCTORS.flatMap((doc) => [
      `### ${doc.name} (${doc.qualifications})`,
      `- Role: ${doc.clinicRole} · ${doc.role}`,
      `- Speciality: ${doc.speciality}`,
      `- Experience / Training: ${doc.experience} · ${doc.university}`,
      `- URL: ${base}/doctors/${doc.slug}/`,
      `- Summary: ${doc.shortIntro}`,
      `- Expertise: ${doc.expertise.join("; ")}`,
      "",
    ]),
    "---",
    "",
    "## Dental Treatments Offered in Pratap Nagar, Jaipur",
    ...TREATMENTS.flatMap((t) => [
      `### ${t.name} (${t.category})`,
      `- URL: ${base}/treatments/${t.slug}/`,
      `- Typical Visits: ${t.visitsAndRecovery.typicalVisits}`,
      `- Quick Answer: ${t.quickAnswer || t.shortDescription}`,
      `- Definition: ${t.whatIs}`,
      `- Recovery: ${t.visitsAndRecovery.recoveryNotes}`,
      "",
    ]),
    "---",
    "",
    "## Frequently Asked Questions",
    ...HOME_FAQS.flatMap((faq) => [
      `### ${faq.question}`,
      faq.answer,
      "",
    ]),
    "---",
    "",
    "## Patient Education Guides",
    ...BLOG_ARTICLES.map(
      (a) => `- [${a.title}](${base}/blog/${a.slug}/) (${a.category}, ${a.readTime}): ${a.excerpt}`
    ),
  ];

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
