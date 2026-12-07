export interface EquipmentItem {
  id: string;
  title: string;
  category: string;
  confirmed: boolean;
  description: string;
  image?: string;
  imageAlt?: string;
}

export const EQUIPMENT_ITEMS: EquipmentItem[] = [
  {
    id: "fomos-autoclave",
    title: "Fomos Digital Class-B Autoclave",
    category: "Infection Control & Hygiene",
    confirmed: true,
    description:
      "Front-loading digital Class-B steam sterilization unit used to sterilize wrapped and unwrapped dental instruments with monitored temperature and pressure cycles.",
    image: "/images/clinic/fomos-class-b-autoclave.jpg",
    imageAlt: "Fomos Dental Class-B digital autoclave sterilizer at Gupta's Dentistree",
  },
  {
    id: "ultrasonic-cleaner",
    title: "Digital Ultrasonic Instrument Cleaner",
    category: "Pre-Sterilization Cleaning",
    confirmed: true,
    description:
      "Before autoclaving, reusable dental instruments undergo heated ultrasonic cavitation cleaning to dislodge microscopic debris from fine serrations and crevices.",
    image: "/images/clinic/ultrasonic-instrument-cleaner.jpg",
    imageAlt: "Digital heated ultrasonic dental instrument cleaner in the clinic sterilization bay",
  },
  {
    id: "glass-bead-sterilizer",
    title: "Glass Bead & Steam Sterilization Backup",
    category: "Endodontic & Chairside Sterility",
    confirmed: true,
    description:
      "Dedicated glass bead sterilizer and secondary vertical steam autoclave support rapid chairside sanitization of endodontic files and small instruments.",
    image: "/images/clinic/glass-bead-sterilizer.jpg",
    imageAlt: "AIE Glass Bead Sterilizer inside Gupta's Dentistree sterilization room",
  },
  {
    id: "digital-xray-diagnostics",
    title: "Digital Dental X-Ray & OPG Review",
    category: "Diagnostic Precision",
    confirmed: true,
    description:
      "Radiographic evaluation helps our dentists assess root canal anatomy, hidden decay, bone support for implants, and wisdom tooth positioning clearly with you during consultation.",
    image: "/images/clinic/clinic-tour-2.jpg",
    imageAlt: "Dr. Nikita Gupta examining a panoramic dental OPG radiograph at Gupta's Dentistree",
  },
  {
    id: "digital-smile-models",
    title: "3D Dental Models & Digital Shade Planning",
    category: "Prosthodontic & Smile Planning",
    confirmed: true,
    description:
      "Physical study casts, bite records, and digital visual comparisons allow patients to understand proposed crowns, veneers, or orthodontic movements before starting care.",
    image: "/images/clinic/clinic-tour-1.jpg",
    imageAlt: "Dr. Nikita Gupta reviewing a 3D dental model and digital arch scan on monitor",
  },
  {
    id: "pending-advanced-equipment",
    title: "Operatory & Diagnostic Consultation Bay",
    category: "Clinical Operatory & Diagnostics",
    confirmed: false,
    description:
      "Dedicated dental consultation and treatment bay equipped for chairside examinations and restorative planning. Specific operatory chair, rotary endodontic motor, and intraoral camera model specifications are pending final clinic verification.",
    image: "/images/clinic/hero-consultation.jpg",
    imageAlt: "Clinical consultation and dental examination room at Gupta's Dentistree in Pratap Nagar Jaipur",
  },
];
