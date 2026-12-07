export interface ClinicPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: "Clinic & Reception" | "Consultation & Diagnostics" | "Sterilization & Hygiene";
}

export interface SmileCase {
  id: string;
  title: string;
  category: "Smile Makeover" | "Dental Implants" | "Cosmetic Dentistry" | "Teeth Alignment" | "Restorative Dentistry";
  treatmentUsed: string;
  summary: string;
  consentDocumented: boolean;
  beforeImage?: string;
  afterImage?: string;
  statusNote: string;
}

export const CLINIC_PHOTOS: ClinicPhoto[] = [
  {
    id: "clinic-exterior-wide",
    src: "/images/clinic/clinic-exterior-wide.jpg",
    alt: "Wide exterior view of Gupta's Dentistree Dental Clinic in Sector 3, Pratap Nagar, Jaipur",
    title: "Clinic Exterior – Sector 3, Pratap Nagar",
    category: "Clinic & Reception",
  },
  {
    id: "doctors-emblem-standing",
    src: "/images/clinic/doctors-emblem-standing.jpg",
    alt: "Dr. Nikita Gupta and Dr. Ajay Gupta standing in front of the Gupta's Dentistree wall emblem",
    title: "Dr. Ajay Gupta & Dr. Nikita Gupta",
    category: "Clinic & Reception",
  },
  {
    id: "doctors-reception",
    src: "/images/clinic/clinic-tour-7.jpg",
    alt: "Dr. Ajay Gupta and Dr. Nikita Gupta seated at the reception of Gupta's Dentistree, Jaipur",
    title: "Clinic Reception Lounge",
    category: "Clinic & Reception",
  },
  {
    id: "digital-model-review",
    src: "/images/clinic/clinic-tour-1.jpg",
    alt: "Dr. Nikita Gupta reviewing a 3D dental arch model and monitor display",
    title: "Digital Model & Treatment Planning",
    category: "Consultation & Diagnostics",
  },
  {
    id: "opg-xray-review",
    src: "/images/clinic/clinic-tour-2.jpg",
    alt: "Dr. Nikita Gupta examining a panoramic dental OPG X-ray film",
    title: "Panoramic OPG Radiograph Review",
    category: "Consultation & Diagnostics",
  },
  {
    id: "consultation-desk",
    src: "/images/clinic/clinic-tour-3.jpg",
    alt: "Dentist pointing out diagnostic details on an X-ray during patient consultation",
    title: "Transparent Patient Consultation",
    category: "Consultation & Diagnostics",
  },
  {
    id: "fomos-autoclave",
    src: "/images/clinic/fomos-class-b-autoclave.jpg",
    alt: "Fomos Dental digital Class-B autoclave sterilizer in the sterilization bay",
    title: "Fomos Class-B Autoclave Sterilizer",
    category: "Sterilization & Hygiene",
  },
  {
    id: "ultrasonic-cleaner",
    src: "/images/clinic/ultrasonic-instrument-cleaner.jpg",
    alt: "Digital ultrasonic instrument cleaner for pre-sterilization cleaning",
    title: "Ultrasonic Instrument Cleaner",
    category: "Sterilization & Hygiene",
  },
  {
    id: "glass-bead-sterilizer",
    src: "/images/clinic/glass-bead-sterilizer.jpg",
    alt: "AIE Glass Bead Sterilizer for fine endodontic instruments",
    title: "Glass Bead Sterilizer Unit",
    category: "Sterilization & Hygiene",
  },
  {
    id: "vertical-autoclave",
    src: "/images/clinic/clinic-tour-5.webp",
    alt: "Pressurized steam autoclave sterilizer in the sterilization bay",
    title: "Secondary Steam Autoclave",
    category: "Sterilization & Hygiene",
  },
  {
    id: "autoclave-cycle-bay",
    src: "/images/clinic/clinic-tour-4.webp",
    alt: "Pre-vacuum sterilization pouching and autoclave tray preparation area at Gupta's Dentistree",
    title: "Instrument Pouching & Sterilization",
    category: "Sterilization & Hygiene",
  },
  {
    id: "diagnostic-consultation-bay",
    src: "/images/clinic/hero-consultation.jpg",
    alt: "Dentist explaining diagnostic X-ray and treatment plan inside Gupta's Dentistree operatory, Jaipur",
    title: "Operatory & Diagnostic Bay",
    category: "Consultation & Diagnostics",
  },
];

// IMPORTANT COMPLIANCE NOTE:
// Per DCI ethics and strict anti-fabrication guidelines, stock photos must NEVER
// be presented as actual patient results. Only genuine patient photos with
// documented consent should populate beforeImage / afterImage.
export const SMILE_CASES: SmileCase[] = [
  {
    id: "case-smile-makeover-placeholder",
    title: "Smile Makeover Case Slot #1",
    category: "Smile Makeover",
    treatmentUsed: "Porcelain Veneers / Composite Smile Designing",
    summary:
      "Reserved for a documented, patient-consented anterior smile enhancement case from Gupta's Dentistree.",
    consentDocumented: false,
    statusNote: "Pending consented patient before & after photographs from clinic administrator.",
  },
  {
    id: "case-implant-placeholder",
    title: "Dental Implant Restoration Slot #2",
    category: "Dental Implants",
    treatmentUsed: "Single-Tooth Dental Implant & Zirconia Crown",
    summary:
      "Reserved for a documented, patient-consented tooth replacement case performed by Dr. Ajay Gupta.",
    consentDocumented: false,
    statusNote: "Pending consented patient before & after photographs from clinic administrator.",
  },
  {
    id: "case-cosmetic-placeholder",
    title: "Cosmetic Bonding & Gap Closure Slot #3",
    category: "Cosmetic Dentistry",
    treatmentUsed: "Conservative Composite Bonding",
    summary:
      "Reserved for a documented, patient-consented cosmetic edge repair or diastema closure case.",
    consentDocumented: false,
    statusNote: "Pending consented patient before & after photographs from clinic administrator.",
  },
  {
    id: "case-ortho-placeholder",
    title: "Orthodontic Alignment Slot #4",
    category: "Teeth Alignment",
    treatmentUsed: "Fixed Orthodontic Braces",
    summary:
      "Reserved for a documented, patient-consented crowding or bite correction case.",
    consentDocumented: false,
    statusNote: "Pending consented patient before & after photographs from clinic administrator.",
  },
  {
    id: "case-restorative-placeholder",
    title: "Full Mouth / Crown Restoration Slot #5",
    category: "Restorative Dentistry",
    treatmentUsed: "All-Ceramic Crowns & Bite Rehabilitation",
    summary:
      "Reserved for a documented, patient-consented restorative reconstruction case.",
    consentDocumented: false,
    statusNote: "Pending consented patient before & after photographs from clinic administrator.",
  },
];
