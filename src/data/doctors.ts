export interface DoctorProfile {
  slug: string;
  name: string;
  role: string;
  clinicRole: string;
  qualifications: string;
  speciality: string;
  university: string;
  experience: string;
  registrationNumber: string;
  memberships: string[];
  portrait: string;
  portraitAlt: string;
  shortIntro: string;
  fullBio: string[];
  quote: string;
  highlights: string[];
  expertise: string[];
  treatmentSlugs: string[];
  educationalFocus: {
    title: string;
    summary: string;
  }[];
  seoTitle: string;
  seoDescription: string;
}

export const DOCTORS: DoctorProfile[] = [
  {
    slug: "dr-ajay-gupta",
    name: "Dr. Ajay Gupta",
    role: "Prosthodontist & Implantologist",
    clinicRole: "Owner & Director",
    qualifications: "BDS, MDS (Prosthodontics & Implantology)",
    speciality: "Prosthodontics, Dental Implants & Full Mouth Rehabilitation",
    university: "Associate Professor in Jaipur (University/College name: Pending Clinic Confirmation)",
    experience: "10+ Years Experience",
    registrationNumber: "Pending Clinic Verification (Rajasthan State Dental Council Reg. No.)",
    memberships: [
      "Pending Clinic Verification (e.g., Indian Prosthodontic Society / IDA)",
    ],
    portrait: "/images/doctors/dr-ajay-gupta.png",
    portraitAlt: "Dr. Ajay Gupta, Prosthodontist and Implantologist at Gupta's Dentistree, Jaipur",
    shortIntro:
      "Experienced Prosthodontist and Implantologist with over 10 years of clinical expertise in restoring smiles, dental implants, crowns, bridges, and full mouth rehabilitation.",
    fullBio: [
      "Dr. Ajay Gupta is an experienced Prosthodontist and Implantologist with over 10 years of expertise in restoring smiles with precision and care.",
      "Combining advanced clinical skills with an academic background as an Associate Professor in Jaipur, he delivers modern, personalized dental solutions that focus on both chewing strength and natural appearance.",
      "Patients across Pratap Nagar, Sanganer, Jagatpura, and Sitapura consult Dr. Ajay Gupta for single dental implants, full-arch tooth replacement, ceramic crowns and bridges, complete dentures, and complex bite rehabilitation.",
      "Every treatment plan starts with clear radiographic diagnosis, step-by-step visit timelines, and plain-language explanations so patients feel confident before any procedure begins.",
    ],
    quote:
      "Your smile is our absolute priority. We blend evidence-based dental techniques with compassionate, personalized care so every patient feels informed, comfortable, and confident.",
    highlights: [
      "10+ Years of Clinical Experience",
      "Academic Role as Associate Professor in Jaipur",
      "Prosthodontics & Implant Rehabilitation Focus",
      "Patient-Centric Treatment Planning",
    ],
    expertise: [
      "Single & Multiple Tooth Dental Implants",
      "Fixed Dental Crowns & Bridges (Zirconia & Ceramic)",
      "Full Mouth Rehabilitation & Bite Reconstruction",
      "Complete & Removable Dentures",
      "Functional & Aesthetic Smile Makeovers",
    ],
    treatmentSlugs: [
      "dental-implants-jaipur",
      "dental-crowns-bridges-jaipur",
      "full-mouth-rehabilitation-jaipur",
      "complete-dentures-jaipur",
      "smile-makeover-jaipur",
    ],
    educationalFocus: [
      {
        title: "Long-Term Tooth Replacement Planning",
        summary:
          "Comparing single-tooth dental implants, implant-supported bridges, and conventional prosthetics based on bone support, oral hygiene, and medical history.",
      },
      {
        title: "Occlusal Balance in Full Mouth Rehabilitation",
        summary:
          "How restoring worn or missing teeth systematically protects jaw joint comfort, speech clarity, and chewing efficiency.",
      },
    ],
    seoTitle: "Dr. Ajay Gupta (BDS, MDS) | Implantologist Jaipur",
    seoDescription:
      "Consult Dr. Ajay Gupta (BDS, MDS), Prosthodontist and Implantologist with 10+ years of experience at Gupta's Dentistree in Pratap Nagar, Jaipur.",
  },
  {
    slug: "dr-nikita-gupta",
    name: "Dr. Nikita Gupta",
    role: "Cosmetic & Root Canal Specialist",
    clinicRole: "Owner & Director",
    qualifications: "BDS",
    speciality: "Endodontics (Root Canal Treatment) & Cosmetic Dentistry",
    university: "Pacific Dental College, Udaipur",
    experience: "Experienced Clinician (Exact years: Pending Clinic Confirmation)",
    registrationNumber: "Pending Clinic Verification (Rajasthan State Dental Council Reg. No.)",
    memberships: [
      "Pending Clinic Verification (e.g., Indian Dental Association)",
    ],
    portrait: "/images/doctors/dr-nikita-gupta.png",
    portraitAlt: "Dr. Nikita Gupta, Cosmetic and Root Canal Dentist at Gupta's Dentistree, Jaipur",
    shortIntro:
      "Cosmetic Dentist and Root Canal Specialist trained at Pacific Dental College, Udaipur, dedicated to gentle, comfortable root canal care and natural aesthetic dentistry.",
    fullBio: [
      "Dr. Nikita Gupta is a skilled Cosmetic Dentist and Root Canal Specialist dedicated to delivering gentle, patient-focused dental care at Gupta's Dentistree.",
      "Trained at Pacific Dental College, Udaipur, she combines clinical precision with a calm, unhurried approach to ensure comfortable root canal treatments, natural tooth-colored fillings, and conservative aesthetic smile enhancements.",
      "She focuses closely on saving decayed or painful natural teeth whenever clinically possible, using clear digital X-rays and careful local anesthesia to keep anxious patients relaxed.",
      "From routine family check-ups and preventive scaling to ceramic veneers and shade-matched smile makeovers, Dr. Nikita Gupta tailors every appointment to your comfort and long-term enamel health.",
    ],
    quote:
      "Your dental health and comfort are my top priorities. I am committed to listening carefully to your concerns and providing gentle care tailored to your needs.",
    highlights: [
      "Trained at Pacific Dental College, Udaipur",
      "Gentle Root Canal Treatment Approach",
      "Focus on Natural Aesthetics & Tooth Preservation",
      "Patient Comfort & Clear Communication First",
    ],
    expertise: [
      "Root Canal Treatment (RCT)",
      "Cosmetic Dentistry & Smile Designing",
      "Porcelain & Composite Veneers",
      "Tooth-Colored Dental Fillings (Composite & GIC)",
      "Scaling, Polishing & Preventive Care",
    ],
    treatmentSlugs: [
      "root-canal-treatment-jaipur",
      "cosmetic-dentistry-jaipur",
      "smile-makeover-jaipur",
      "veneers-jaipur",
      "dental-fillings-jaipur",
      "scaling-polishing-jaipur",
    ],
    educationalFocus: [
      {
        title: "Preserving Natural Teeth Through Timely RCT",
        summary:
          "Understanding early signs of deep tooth decay and pulp inflammation so natural teeth can often be saved comfortably.",
      },
      {
        title: "Conservative Cosmetic Smile Enhancement",
        summary:
          "How minimal-preparation bonding, composite restorations, and veneers can refine tooth shape and shade while preserving healthy enamel.",
      },
    ],
    seoTitle: "Dr. Nikita Gupta (BDS) | Cosmetic & RCT Dentist Jaipur",
    seoDescription:
      "Meet Dr. Nikita Gupta (BDS), Cosmetic and Root Canal Dentist at Gupta's Dentistree in Pratap Nagar, Jaipur, offering gentle root canal and aesthetic care.",
  },
];

export function getDoctorBySlug(slug: string): DoctorProfile | undefined {
  return DOCTORS.find((d) => d.slug === slug);
}
