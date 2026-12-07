export interface TreatmentStep {
  step: string;
  title: string;
  description: string;
}

export interface TreatmentOption {
  name: string;
  summary: string;
}

export interface TreatmentFAQ {
  question: string;
  answer: string;
}

export interface TreatmentVisual {
  src: string;
  alt: string;
  caption: string;
}

export interface Treatment {
  slug: string;
  name: string;
  shortTitle: string;
  category: "Restorative" | "Endodontics" | "Cosmetic" | "Orthodontics" | "Preventive" | "Prosthodontics" | "Oral Surgery";
  featuredOnHome: boolean;
  confirmedByClinic: boolean;
  confirmationNote?: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  gallery: TreatmentVisual[];
  heroSummary: string;
  introduction: string;
  whatIs: string;
  reasons: string[];
  symptoms: string[];
  procedureOverview: string;
  steps: TreatmentStep[];
  options: TreatmentOption[];
  benefits: string[];
  limitations: string[];
  visitsAndRecovery: {
    typicalVisits: string;
    recoveryNotes: string;
  };
  quickAnswer?: string;
  aftercareTips?: string[];
  doctorSlug: "dr-ajay-gupta" | "dr-nikita-gupta";
  relatedSlugs: string[];
  faqs: TreatmentFAQ[];
  seoTitle: string;
  seoDescription: string;
}

export const TREATMENTS: Treatment[] = [
  {
    slug: "dental-implants-jaipur",
    name: "Dental Implants",
    shortTitle: "Dental Implants",
    category: "Prosthodontics",
    featuredOnHome: true,
    confirmedByClinic: true,
    shortDescription:
      "Biocompatible titanium tooth root replacements topped with custom-matched crowns for stable, natural-looking tooth replacement.",
    image: "/images/treatments/dental-implants-model.jpg",
    imageAlt: "Titanium dental implant fixture, abutment, and custom zirconia crown with dental mirror",
    gallery: [
      {
        src: "/images/clinic/clinic-tour-2.jpg",
        alt: "Dentist evaluating panoramic dental OPG radiograph before implant planning",
        caption: "Radiographic bone height and anatomical evaluation before placement",
      },
      {
        src: "/images/clinic/clinic-tour-1.jpg",
        alt: "3D dental arch model and digital monitor display during prosthodontic planning",
        caption: "Digital model & prosthetic crown positioning check",
      },
      {
        src: "/images/treatments/complete-denture.jpg",
        alt: "Implant-retained prosthesis and jaw cast on sterile surgical drape",
        caption: "Custom crowns and implant-retained prosthetic options",
      },
    ],
    heroSummary:
      "Fixed, bone-supported tooth replacement planned by Prosthodontist & Implantologist Dr. Ajay Gupta (BDS, MDS) in Pratap Nagar, Jaipur.",
    introduction:
      "Missing teeth affect far more than appearance—they can alter how you chew, strain neighboring teeth, and gradually lead to jawbone resorption. At Gupta's Dentistree in Pratap Nagar, Jaipur, dental implant treatment is planned prosthodontically from the final tooth position backward so comfort, bite balance, and aesthetics work together.",
    whatIs:
      "A dental implant is a small, medical-grade titanium post placed gently into the jawbone to serve as an artificial tooth root. Once the surrounding bone integrates with the implant surface (osseointegration), an abutment and custom-shaded crown, bridge, or overdenture are attached to restore natural biting function.",
    reasons: [
      "Replacing a single missing tooth without grinding down healthy adjacent teeth",
      "Replacing multiple missing teeth with an implant-supported bridge",
      "Stabilizing loose complete dentures using implant-retained attachments",
      "Preserving jawbone volume and facial support after tooth loss",
    ],
    symptoms: [
      "One or more missing teeth creating gaps when speaking or smiling",
      "Difficulty chewing fibrous or firm foods comfortably on one side",
      "Loose or shifting removable partial or complete dentures",
      "Teeth tilting or drifting into an older extraction space",
    ],
    procedureOverview:
      "Implant care begins with a thorough clinical and radiographic evaluation of bone height, gum health, and bite alignment. Placement is performed under local anesthesia using sterile surgical protocols, followed by healing and prosthetic crown fabrication.",
    steps: [
      {
        step: "01",
        title: "Clinical & Radiographic Assessment",
        description:
          "Dr. Ajay Gupta evaluates your oral health, medical history, bite alignment, and dental X-rays/scans to determine bone suitability and implant positioning.",
      },
      {
        step: "02",
        title: "Implant Placement",
        description:
          "Under effective local anesthesia, the biocompatible implant fixture is placed into the planned site with minimal tissue disturbance.",
      },
      {
        step: "03",
        title: "Healing & Integration Phase",
        description:
          "Over several weeks to a few months, the jawbone bonds naturally with the implant surface. A temporary tooth option may be discussed where appropriate.",
      },
      {
        step: "04",
        title: "Custom Crown or Prosthesis Delivery",
        description:
          "Impressions are recorded and a custom-shaded ceramic or zirconia crown is fitted, checked for comfortable bite contact, and polished.",
      },
    ],
    options: [
      {
        name: "Single-Tooth Dental Implant",
        summary: "Replaces one missing tooth independently with a custom crown.",
      },
      {
        name: "Implant-Supported Bridge",
        summary: "Uses two or more implants to span a gap of several missing teeth.",
      },
      {
        name: "Implant-Retained Overdenture",
        summary: "Adds snap-on implant support to improve denture stability during chewing.",
      },
    ],
    benefits: [
      "Does not require reducing healthy neighboring teeth as in traditional bridges",
      "Helps stimulate underlying jawbone and maintain natural facial contours",
      "Fixed stability for natural speech and comfortable chewing",
    ],
    limitations: [
      "Requires adequate bone volume and healthy gums (bone grafting may be needed in select cases)",
      "Involves a biological healing phase before final crown placement",
      "Uncontrolled diabetes, heavy smoking, or certain medical conditions require careful medical evaluation",
    ],
    visitsAndRecovery: {
      typicalVisits: "Typically 3–5 visits spread across placement, follow-up, impressions, and final crown delivery.",
      recoveryNotes:
        "Mild soreness or swelling for 2–4 days after placement is common and managed with prescribed care and soft foods. Long-term success depends on daily brushing, flossing, and regular check-ups.",
    },
    quickAnswer:
      "A dental implant is a small titanium post placed in the jawbone to replace a missing tooth root. At Gupta's Dentistree in Pratap Nagar, Dr. Ajay Gupta places implants under local anesthesia. Most patients return to normal routine in 2 to 3 days and receive a custom ceramic crown after bone healing.",
    aftercareTips: [
      "Bite gently on sterile gauze for 45 minutes right after implant placement to let the surgical site stabilize.",
      "Eat cool, soft foods like curd, khichdi, and mashed vegetables during the first 48 to 72 hours.",
      "Rinse gently with warm salt water starting 24 hours after surgery, without spitting forcefully.",
      "Brush your other teeth normally on day one, keeping the implant area clean with an ultra-soft brush.",
      "Avoid smoking and alcohol during healing because both slow down bone integration around the implant.",
      "Visit every 6 months for routine dental check-ups and implant gum checks in Pratap Nagar.",
    ],
    doctorSlug: "dr-ajay-gupta",
    relatedSlugs: [
      "dental-crowns-bridges-jaipur",
      "full-mouth-rehabilitation-jaipur",
      "complete-dentures-jaipur",
    ],
    faqs: [
      {
        question: "Is dental implant placement painful?",
        answer:
          "The procedure is performed under local anesthesia so you should not feel sharp pain during placement. Mild post-procedure tenderness for a few days is normal and generally manageable with standard care instructions.",
      },
      {
        question: "How long do dental implants last?",
        answer:
          "With proper placement, healthy gums, good oral hygiene, and routine dental check-ups, dental implants are designed to provide long-term service over many years.",
      },
      {
        question: "Can anyone get dental implants?",
        answer:
          "Most healthy adults with adequate jawbone and controlled medical conditions are candidates. A clinical examination and imaging are essential to confirm suitability for your specific case.",
      },
      {
        question: "How long does healing take before my implant crown is fitted?",
        answer:
          "Bone integration usually takes 8 to 16 weeks depending on jawbone quality. Once stable, we scan or take impressions to fit your custom ceramic crown comfortably.",
      },
      {
        question: "Why choose an MDS Prosthodontist for dental implants in Jaipur?",
        answer:
          "A prosthodontist plans both surgical angle and final crown bite together. This helps your replacement tooth feel natural while protecting nearby teeth from overload.",
      },
    ],
    seoTitle: "Dental Implants in Jaipur | Gupta's Dentistree",
    seoDescription:
      "Evidence-based dental implant treatment in Pratap Nagar, Jaipur by Prosthodontist & Implantologist Dr. Ajay Gupta (BDS, MDS). Book your evaluation today.",
  },
  {
    slug: "root-canal-treatment-jaipur",
    name: "Root Canal Treatment",
    shortTitle: "Root Canal Treatment",
    category: "Endodontics",
    featuredOnHome: true,
    confirmedByClinic: true,
    shortDescription:
      "Gentle endodontic care to relieve toothache, remove deep infection, and preserve your natural tooth structure.",
    image: "/images/treatments/root-canal-endodontics.jpg",
    imageAlt: "Sterile endodontic cassette tray with mirror, explorer, rotary files, and ceramic tooth model",
    gallery: [
      {
        src: "/images/treatments/root-canal.jpg",
        alt: "Dentist explaining tooth root anatomy to a patient during consultation",
        caption: "Step-by-step root anatomy explanation before treatment",
      },
      {
        src: "/images/clinic/clinic-tour-2.jpg",
        alt: "Dentist reviewing dental OPG X-ray to examine root canals",
        caption: "Digital X-ray assessment of root length and periapical health",
      },
      {
        src: "/images/clinic/clinic-tour-4.webp",
        alt: "Front-loading steam autoclave sterilization unit at Gupta's Dentistree",
        caption: "Pressurized steam sterilization for endodontic instruments",
      },
    ],
    heroSummary:
      "Calm, patient-centered root canal therapy aimed at relieving dental pain and saving natural teeth in Pratap Nagar, Jaipur.",
    introduction:
      "When tooth decay, a crack, or trauma reaches the inner pulp tissue of a tooth, it can cause persistent pain or infection. Root canal treatment (RCT) removes the inflamed or infected tissue from inside the tooth, disinfects the canals, and seals them so your natural tooth can stay functional.",
    whatIs:
      "Root canal treatment is a restorative endodontic procedure that treats the soft inner nerve space (pulp chamber and root canals) of a damaged tooth. Rather than extracting the tooth, cleaning and sealing the canal system helps eliminate infection while preserving your natural bite.",
    reasons: [
      "Deep dental decay that has reached the nerve chamber",
      "Cracked, chipped, or fractured teeth exposing the inner pulp",
      "Repeated dental procedures on the same tooth causing nerve irritation",
      "Dental abscess or infection visible near the root tip on an X-ray",
    ],
    symptoms: [
      "Lingering pain when drinking hot or cold beverages",
      "Spontaneous throbbing toothache, especially at night",
      "Pain or tenderness when biting or chewing",
      "Swelling, gum tenderness, or a small pimple-like bump near the tooth",
    ],
    procedureOverview:
      "Modern local anesthesia makes root canal therapy comparable in comfort to a routine filling. Diagnostic X-rays guide careful cleaning, shaping, disinfection, and biocompatible sealing of the root canals.",
    steps: [
      {
        step: "01",
        title: "Diagnosis & Digital X-Ray Review",
        description:
          "Your dentist examines the tooth and reviews an X-ray to confirm root anatomy and the extent of pulp involvement.",
      },
      {
        step: "02",
        title: "Local Anesthesia & Access",
        description:
          "The tooth and surrounding gum are numbed thoroughly before creating a small opening to reach the pulp space.",
      },
      {
        step: "03",
        title: "Cleaning, Shaping & Disinfection",
        description:
          "Infected pulp tissue is removed and the canals are shaped and irrigated with disinfecting solutions.",
      },
      {
        step: "04",
        title: "Canal Filling & Final Crown Protection",
        description:
          "The cleaned canals are sealed with biocompatible gutta-percha. Back teeth typically receive a custom dental crown afterward to prevent fracture.",
      },
    ],
    options: [
      {
        name: "Single-Sitting Root Canal (Case-Dependent)",
        summary: "Completed in one visit when infection is minimal and canals dry cleanly.",
      },
      {
        name: "Multi-Visit Root Canal",
        summary: "Uses soothing intracanal medication between visits when swelling or acute infection is present.",
      },
      {
        name: "Root Canal Retreatment",
        summary: "Re-cleaning and resealing a previously treated tooth if new decay or reinfection occurs.",
      },
    ],
    benefits: [
      "Relieves toothache caused by pulp inflammation or infection",
      "Preserves your natural tooth root and natural chewing sensation",
      "Prevents spread of infection to surrounding bone and neighboring teeth",
    ],
    limitations: [
      "A tooth with severe vertical root fracture or insufficient remaining structure may not be restorable",
      "Failure to place a recommended protective crown afterward increases fracture risk",
    ],
    visitsAndRecovery: {
      typicalVisits: "1 to 2 visits for the root canal itself, plus crown measurements where indicated.",
      recoveryNotes:
        "Mild biting tenderness for 1–3 days after treatment is normal as surrounding tissues settle. Avoid chewing hard foods on the tooth until the permanent restoration or crown is placed.",
    },
    quickAnswer:
      "Root canal treatment saves a decayed or painful tooth by removing infected nerve tissue from inside the root. Dr. Nikita Gupta numbs the tooth gently, cleans the tiny canals with sterile instruments, and seals them. Most cases finish in 1 or 2 comfortable 45-minute visits.",
    aftercareTips: [
      "Wait until local anesthesia numbness wears off fully before eating so you do not bite your lip or cheek.",
      "Chew on the opposite side until your final filling or protective crown is placed on the tooth.",
      "Brush twice daily with a soft brush and keep cleaning gently around the treated tooth.",
      "Finish any prescribed course of mild pain relief or antibiotics exactly as advised by your dentist.",
      "Return on schedule for your crown measurement because a root-treated molar can crack without crown support.",
      "Call the clinic if sharp pain, fever, or new gum swelling appears after the first few days.",
    ],
    doctorSlug: "dr-nikita-gupta",
    relatedSlugs: [
      "dental-crowns-bridges-jaipur",
      "dental-fillings-jaipur",
      "tooth-extraction-jaipur",
    ],
    faqs: [
      {
        question: "How long does a root canal treatment take?",
        answer:
          "Many uncomplicated root canals are completed in 1–2 visits lasting around 45–60 minutes each, though teeth with multiple curved canals or active infection may require an extra dressing visit.",
      },
      {
        question: "Do I always need a crown after a root canal?",
        answer:
          "Back teeth (premolars and molars) carry heavy chewing forces and almost always benefit from a protective crown after RCT. Front teeth with minimal structure loss may sometimes be restored with a composite filling.",
      },
      {
        question: "Can a root canal be done in a single sitting at your Pratap Nagar clinic?",
        answer:
          "Yes, teeth with mild pulp inflammation often finish in a single 45 to 60 minute visit. Teeth with active pus or swelling need a calming dressing visit first.",
      },
      {
        question: "What can I eat right after root canal therapy?",
        answer:
          "Choose soft foods like dal, rice, soft rotis, curd, and lukewarm soups for 2 days. Avoid hard nuts, ice, or sticky sweets on the treated tooth.",
      },
    ],
    seoTitle: "Root Canal Treatment in Jaipur | Gupta's Dentistree",
    seoDescription:
      "Comfortable root canal treatment in Pratap Nagar, Jaipur by Dr. Nikita Gupta at Gupta's Dentistree. Save natural teeth with gentle endodontic care.",
  },
  {
    slug: "cosmetic-dentistry-jaipur",
    name: "Cosmetic Dentistry",
    shortTitle: "Cosmetic Dentistry",
    category: "Cosmetic",
    featuredOnHome: true,
    confirmedByClinic: true,
    shortDescription:
      "Natural-looking aesthetic treatments—composite bonding, veneers, and digital smile planning—tailored to your facial harmony.",
    image: "/images/treatments/cosmetic-dentistry.jpg",
    imageAlt: "Happy dental patient smiling confidently after cosmetic dental care",
    gallery: [
      {
        src: "/images/treatments/smile-makeover-planning.jpg",
        alt: "Dental arch study model, porcelain shade guide, and digital smile planning tablet",
        caption: "Porcelain shade selection and aesthetic proportion planning",
      },
      {
        src: "/images/treatments/dental-fillings.jpg",
        alt: "Dentist sculpting tooth-colored composite restoration with light curing",
        caption: "Conservative, layered tooth-colored composite artistry",
      },
      {
        src: "/images/clinic/team-gallery-3.jpg",
        alt: "Dentist consulting warmly with a patient in the dental chair",
        caption: "Unhurried aesthetic consultation tailored to your goals",
      },
    ],
    heroSummary:
      "Conservative aesthetic dentistry focused on natural tooth proportions, shade harmony, and long-term enamel health.",
    introduction:
      "Cosmetic dentistry blends dental science with thoughtful aesthetic design. Whether addressing chipped edges, stubborn discoloration, small gaps, or worn enamel, our focus at Gupta's Dentistree is achieving results that look naturally yours—not artificial or overly opaque.",
    whatIs:
      "Cosmetic dentistry encompasses elective and restorative procedures designed to improve the color, shape, symmetry, alignment, and overall appearance of your teeth and smile while maintaining healthy function.",
    reasons: [
      "Chipped, fractured, or unevenly worn front teeth",
      "Small spacing or gaps (diastema) between visible teeth",
      "Intrinsic tooth discoloration that does not respond to routine polishing",
      "Mismatched old fillings or discolored restorations in the smile zone",
    ],
    symptoms: [
      "Feeling self-conscious about teeth when smiling or in photographs",
      "Visible cracks, stains, or uneven tooth edges",
      "Asymmetry between neighboring front teeth",
    ],
    procedureOverview:
      "Every cosmetic plan starts with listening to what you would like to refine, evaluating gum health and bite forces, and selecting the most conservative option—from minimal tooth-colored composite bonding to porcelain veneers.",
    steps: [
      {
        step: "01",
        title: "Smile Assessment & Goals Discussion",
        description:
          "Dr. Nikita Gupta discusses your aesthetic preferences alongside facial proportions, lip line, and enamel condition.",
      },
      {
        step: "02",
        title: "Digital Preview & Shade Selection",
        description:
          "Where helpful, a digital smile preview and natural shade selection help establish clear expectations before treatment begins.",
      },
      {
        step: "03",
        title: "Conservative Aesthetic Treatment",
        description:
          "Depending on your plan, composite bonding, veneers, or orthodontic alignment is carried out carefully.",
      },
      {
        step: "04",
        title: "Finishing, Bite Check & Maintenance",
        description:
          "Surfaces are finely polished for natural luster and checked for comfortable speech and biting.",
      },
    ],
    options: [
      {
        name: "Composite Aesthetic Bonding",
        summary: "Additive, single-visit tooth-colored sculpting for small chips and gaps.",
      },
      {
        name: "Porcelain or Ceramic Veneers",
        summary: "Thin custom laboratory shells for durable shade and shape enhancement.",
      },
      {
        name: "Cosmetic Re-contouring",
        summary: "Gentle smoothing of minor uneven enamel edges.",
      },
    ],
    benefits: [
      "Prioritizes conservative, enamel-preserving techniques wherever possible",
      "Custom-matched shades and lifelike translucency",
      "Improves both aesthetics and surface smoothness for easier cleaning",
    ],
    limitations: [
      "Underlying cavities or gum disease must be treated before cosmetic work",
      "Teeth grinding (bruxism) may require a protective nightguard to protect veneers or bonding",
    ],
    visitsAndRecovery: {
      typicalVisits: "1 visit for composite bonding; 2–3 visits for custom ceramic veneers.",
      recoveryNotes:
        "Most cosmetic procedures require minimal or no downtime. Routine brushing, non-abrasive toothpaste, and limiting heavy staining beverages help maintain results.",
    },
    quickAnswer:
      "Cosmetic dentistry improves tooth color, shape, small gaps, and worn edges while keeping healthy enamel safe. At Gupta's Dentistree, we offer shade-matched bonding, veneers, ceramic crowns, and gentle whitening. Conservative smile touch-ups often complete in 1 to 2 calm visits.",
    aftercareTips: [
      "Use a soft-bristled toothbrush and low-abrasive fluoride paste to keep glazed resin and ceramic smooth.",
      "Rinse with plain water after drinking tea, coffee, turmeric dishes, or colored drinks.",
      "Never use front teeth to bite fingernails, crack nutshells, or tear plastic packaging.",
      "Floss gently once daily to keep gum margins pink and free from tartar along cosmetic edges.",
      "Ask about a custom night guard if you clench or grind your teeth while sleeping.",
      "Book routine polishing every 6 months so composite bonding and veneers retain natural shine.",
    ],
    doctorSlug: "dr-nikita-gupta",
    relatedSlugs: [
      "smile-makeover-jaipur",
      "veneers-jaipur",
      "teeth-whitening-jaipur",
    ],
    faqs: [
      {
        question: "Will cosmetic dental work look artificial?",
        answer:
          "Our approach avoids overly bright, uniform white teeth. Shade, surface texture, and edge translucency are matched carefully to complement your age, skin tone, and facial features.",
      },
      {
        question: "Is tooth enamel always shaved down for cosmetic dentistry?",
        answer:
          "Not always. Composite bonding often requires little to no enamel reduction, and even veneers are planned as conservatively as possible based on tooth alignment.",
      },
      {
        question: "Does cosmetic dentistry damage natural tooth enamel?",
        answer:
          "No. Modern bonding and minimal-prep veneers aim to keep as much natural enamel untouched as possible. We always explain conservative options before any shaping.",
      },
      {
        question: "How long do cosmetic tooth-colored fillings last?",
        answer:
          "Composite bonding and aesthetic fillings commonly serve well for 5 to 8 years or longer with gentle brushing, stain awareness, and twice-yearly cleanings.",
      },
    ],
    seoTitle: "Cosmetic Dentistry in Jaipur | Gupta's Dentistree",
    seoDescription:
      "Conservative cosmetic dentistry in Pratap Nagar, Jaipur—tooth-colored bonding, veneers, and smile designing by Dr. Nikita Gupta at Gupta's Dentistree.",
  },
  {
    slug: "smile-makeover-jaipur",
    name: "Smile Makeover",
    shortTitle: "Smile Makeover",
    category: "Cosmetic",
    featuredOnHome: true,
    confirmedByClinic: true,
    shortDescription:
      "Coordinated multi-step smile designing combining digital previews, veneers, crowns, alignment, and restorative care.",
    image: "/images/treatments/smile-makeover-planning.jpg",
    imageAlt: "Smile designing consultation desk with arch model, shade tabs, and digital tablet outline",
    gallery: [
      {
        src: "/images/clinic/team-gallery-2.jpg",
        alt: "Natural tooth shade matching using clinical porcelain shade guide",
        caption: "Custom shade matching for natural tooth translucency",
      },
      {
        src: "/images/clinic/clinic-tour-1.jpg",
        alt: "Dentist inspecting 3D dental arch model and monitor visualization",
        caption: "3D diagnostic study models and digital arch review",
      },
      {
        src: "/images/treatments/full-mouth-rehab.jpg",
        alt: "Articulated dental jaw model with balanced ceramic restorations",
        caption: "Checking bite harmony alongside smile aesthetics",
      },
    ],
    heroSummary:
      "Comprehensive, phased smile designing jointly planned for aesthetics, bite comfort, and long-term durability.",
    introduction:
      "A smile makeover is not a single procedure—it is a coordinated treatment plan combining two or more cosmetic or restorative steps to address complex concerns such as worn teeth, multiple gaps, old mismatched crowns, or uneven alignment.",
    whatIs:
      "Smile makeover planning integrates aesthetic evaluation (tooth proportion, gum display, shade) with functional prosthodontic and endodontic assessment so your final smile feels comfortable and lasts.",
    reasons: [
      "Multiple aesthetic concerns affecting tooth shape, color, and alignment together",
      "Replacing older, discolored crowns or uneven fillings across front teeth",
      "Restoring worn-down edges alongside bite balance",
      "Preparing for major life milestones with planned dental care",
    ],
    symptoms: [
      "Combined discoloration, spacing, chipping, or crowding across visible teeth",
      "Uneven smile line or worn front teeth",
      "Old dental work that no longer matches surrounding teeth",
    ],
    procedureOverview:
      "Dr. Ajay Gupta and Dr. Nikita Gupta review both aesthetic goals and bite mechanics together, sequencing gum health, alignment, and restorative/cosmetic steps logically.",
    steps: [
      {
        step: "01",
        title: "Comprehensive Smile & Bite Evaluation",
        description:
          "Full oral check-up, radiographs if needed, photographs, and study models to map tooth and gum relationships.",
      },
      {
        step: "02",
        title: "Digital Smile Designing & Mock-Up",
        description:
          "We preview proposed shapes and proportions digitally or with trial mock-ups so you can review the plan before irreversible steps.",
      },
      {
        step: "03",
        title: "Foundational Care First",
        description:
          "Scaling, cavity care, root canals, or alignment are completed first so restorations sit on a healthy foundation.",
      },
      {
        step: "04",
        title: "Final Aesthetic Restorations",
        description:
          "Custom veneers, all-ceramic crowns, or composite artistry are placed and calibrated for balanced biting.",
      },
    ],
    options: [
      {
        name: "Conservative Aesthetic Package",
        summary: "Scaling, selective whitening/polishing, and composite edge bonding.",
      },
      {
        name: "Veneers & Ceramic Crown Designing",
        summary: "Custom ceramic restorations for comprehensive shape and shade transformation.",
      },
      {
        name: "Ortho-Restorative Sequence",
        summary: "Aligning teeth first with braces/aligners to minimize tooth preparation before final bonding or veneers.",
      },
    ],
    benefits: [
      "Addresses aesthetics and chewing function in one unified plan",
      "Phased approach prevents piecemeal, mismatched dental work",
      "Clear expectations through visual previews and step-by-step discussions",
    ],
    limitations: [
      "Timelines vary from a couple of weeks to several months if orthodontics or implants are part of the plan",
      "Requires ongoing hygiene and periodic dental follow-ups to preserve restorations",
    ],
    visitsAndRecovery: {
      typicalVisits: "2–6 visits depending on the chosen combination of treatments.",
      recoveryNotes:
        "Recovery depends on individual procedures included; minor sensitivity after tooth preparation or hygiene visits typically settles quickly.",
    },
    quickAnswer:
      "A smile makeover combines treatments like whitening, veneers, bonding, alignment, or crowns into one step-by-step plan tailored to your face. Our specialists map bite comfort alongside smile shade first. Simple plans finish in days, while multi-step cases progress smoothly across planned visits.",
    aftercareTips: [
      "Brush twice daily with a soft brush and gentle circular strokes to protect gum health around new margins.",
      "Clean between all restored teeth daily using floss or soft interdental picks.",
      "Wear a custom protective night guard every night if recommended to guard against tooth clenching.",
      "Limit frequent sipping of dark tea, coffee, or staining sauces on exposed natural enamel.",
      "Schedule 6-month polishing and bite checks at our Pratap Nagar clinic to catch minor wear early.",
      "Never ignore mild bleeding gums or food catching, as healthy gums frame every natural smile.",
    ],
    doctorSlug: "dr-ajay-gupta",
    relatedSlugs: [
      "cosmetic-dentistry-jaipur",
      "veneers-jaipur",
      "dental-crowns-bridges-jaipur",
    ],
    faqs: [
      {
        question: "How is a smile makeover customized for each patient?",
        answer:
          "We evaluate lip movement, facial symmetry, gum line, tooth wear, and your personal preferences rather than applying a one-size-fits-all template.",
      },
      {
        question: "Can I see what the planned smile looks like before starting?",
        answer:
          "Yes, digital smile previews and diagnostic study models are used to discuss tooth shape and proportion before final restorations are made.",
      },
      {
        question: "Can I preview my planned smile shape before treatment begins?",
        answer:
          "Yes. We use digital shade guides, smile photos, and diagnostic wax-up models so you can review tooth proportions and discuss preferences before final work starts.",
      },
      {
        question: "Do smile makeovers fix both crooked teeth and dark stains together?",
        answer:
          "Yes. A planned sequence handles gum health and alignment or whitening first, then completes matching veneers or crowns so colors blend evenly.",
      },
    ],
    seoTitle: "Smile Makeover in Jaipur | Gupta's Dentistree",
    seoDescription:
      "Personalized smile makeover & digital smile designing in Pratap Nagar, Jaipur by Dr. Ajay Gupta & Dr. Nikita Gupta at Gupta's Dentistree.",
  },
  {
    slug: "dental-crowns-bridges-jaipur",
    name: "Dental Crowns and Bridges",
    shortTitle: "Crowns & Bridges",
    category: "Prosthodontics",
    featuredOnHome: true,
    confirmedByClinic: true,
    shortDescription:
      "Custom-fitted zirconia, all-ceramic, and PFM crowns and fixed bridges engineered for natural aesthetics and lasting bite strength.",
    image: "/images/treatments/crowns-bridges.jpg",
    imageAlt: "Dental specialist inspecting custom dental bridge and crown alignment on jaw model",
    gallery: [
      {
        src: "/images/treatments/full-mouth-rehab.jpg",
        alt: "Articulated dental model showing lifelike zirconia crowns and fixed bridgework",
        caption: "Balanced occlusion on custom zirconia crowns and bridges",
      },
      {
        src: "/images/clinic/team-gallery-1.jpg",
        alt: "Close-up of porcelain dental shade tabs for natural color matching",
        caption: "Precision shade selection against adjacent natural enamel",
      },
      {
        src: "/images/clinic/clinic-tour-1.jpg",
        alt: "Dentist reviewing upper arch model and digital laboratory scan",
        caption: "Laboratory shade & arch verification prior to delivery",
      },
    ],
    heroSummary:
      "Precision prosthodontic crowns and fixed bridges crafted to protect weakened teeth and replace missing teeth.",
    introduction:
      "When a tooth is heavily restored, fractured, or has undergone root canal treatment, a custom crown reinforces it against splitting under chewing forces. When one or more teeth are missing, a fixed bridge spans the gap smoothly using neighboring support teeth.",
    whatIs:
      "A dental crown is a custom-made cap that encases the visible portion of a tooth to restore its strength, shape, and appearance. A dental bridge joins custom replacement teeth (pontics) to supporting crowns on adjacent teeth.",
    reasons: [
      "Protecting a tooth after root canal treatment",
      "Restoring a fractured, severely decayed, or worn-down tooth",
      "Replacing one or two missing teeth with a fixed non-removable bridge",
      "Improving the shape or shade of a severely discolored tooth",
    ],
    symptoms: [
      "A tooth with a large failing filling or visible fracture line",
      "Discomfort biting on a previously root-canal-treated tooth",
      "A gap from missing teeth affecting chewing or speech",
    ],
    procedureOverview:
      "Dr. Ajay Gupta prepares the supporting tooth conservatively, records accurate impressions, places a protective temporary restoration, and seats the final lab-crafted crown or bridge with precise margin and bite checks.",
    steps: [
      {
        step: "01",
        title: "Tooth Evaluation & Material Selection",
        description:
          "We evaluate tooth structure and bite forces to recommend zirconia, all-ceramic (E.max), or porcelain-fused-to-metal (PFM).",
      },
      {
        step: "02",
        title: "Precision Tooth Preparation & Impressions",
        description:
          "The tooth is shaped cleanly to create space for the crown, impressions are taken, and a temporary crown protects the tooth.",
      },
      {
        step: "03",
        title: "Custom Laboratory Fabrication",
        description:
          "Dental technicians craft your restoration to match your neighboring tooth shade and natural contours.",
      },
      {
        step: "04",
        title: "Trial Fit & Final Cementation",
        description:
          "Margins, contact points, aesthetics, and bite balance are verified before permanent cementation.",
      },
    ],
    options: [
      {
        name: "Monolithic / Layered Zirconia Crowns",
        summary: "Metal-free, high-strength aesthetic crowns suited for both front and back teeth.",
      },
      {
        name: "All-Ceramic (Lithium Disilicate) Crowns",
        summary: "Lifelike translucency ideal for front teeth in the smile zone.",
      },
      {
        name: "Porcelain-Fused-to-Metal (PFM) Crowns & Bridges",
        summary: "Time-tested metal substructure with tooth-colored ceramic exterior.",
      },
    ],
    benefits: [
      "Reinforces structurally compromised or root-canal-treated teeth",
      "Restores natural chewing efficiency and prevents adjacent teeth from shifting",
      "Custom shade-matched to blend seamlessly with natural teeth",
    ],
    limitations: [
      "A bridge requires preparing the adjacent supporting teeth",
      "Requires diligent flossing/interdental cleaning under a bridge to keep supporting gums healthy",
    ],
    visitsAndRecovery: {
      typicalVisits: "2–3 visits over 5–10 days from preparation to final cementation.",
      recoveryNotes:
        "You can chew normally once anesthesia wears off; minor sensitivity to cold for a few days on vital teeth settles quickly.",
    },
    quickAnswer:
      "A dental crown caps a weak or root-canal-treated tooth to stop it from breaking, while a fixed bridge replaces missing teeth using nearby support teeth. We craft strong zirconia and ceramic restorations with natural color matching in 2 to 3 visits over about a week.",
    aftercareTips: [
      "Avoid sticky chewing gum, toffees, and hard nuts while wearing your temporary crown between visits.",
      "Clean along the crown gumline carefully twice daily with soft bristles and fluoride toothpaste.",
      "For bridges, thread floss or use a superfloss water flosser daily underneath the replacement tooth.",
      "Skip biting hard ice cubes or bones directly on ceramic edges to prevent porcelain chipping.",
      "Visit every 6 months so Dr. Ajay Gupta can inspect crown fit, bite balance, and gum seal.",
      "Return promptly if a crown ever feels loose or high when you bite together.",
    ],
    doctorSlug: "dr-ajay-gupta",
    relatedSlugs: [
      "root-canal-treatment-jaipur",
      "dental-implants-jaipur",
      "full-mouth-rehabilitation-jaipur",
    ],
    faqs: [
      {
        question: "Which crown material is better—Zirconia or PFM?",
        answer:
          "Zirconia is metal-free, highly biocompatible, and avoids dark metal lines near the gumline, while PFM remains a dependable budget-conscious option. Your dentist will advise based on tooth location and bite forces.",
      },
      {
        question: "How long do crowns and bridges last?",
        answer:
          "With good oral hygiene, avoiding habits like chewing ice or opening packages with teeth, and regular check-ups, well-fitted crowns and bridges commonly serve for 10–15 years or longer.",
      },
      {
        question: "Which crown is better for back molars: zirconia or PFM?",
        answer:
          "Monolithic zirconia handles heavy back-tooth chewing very well without dark metal lines near gums. Layered ceramic or PFM may suit select cases after bite check.",
      },
      {
        question: "How many visits does a dental crown or bridge take?",
        answer:
          "Visit one covers tooth shaping, digital or putty impressions, and a comfortable temporary cap. Visit two checks fit and cements your custom permanent restoration.",
      },
    ],
    seoTitle: "Dental Crowns & Bridges Jaipur | Gupta's Dentistree",
    seoDescription:
      "Custom zirconia, ceramic, and PFM dental crowns and bridges in Pratap Nagar, Jaipur by Prosthodontist Dr. Ajay Gupta (BDS, MDS).",
  },
  {
    slug: "teeth-whitening-jaipur",
    name: "Teeth Whitening",
    shortTitle: "Teeth Whitening",
    category: "Cosmetic",
    featuredOnHome: true,
    confirmedByClinic: false,
    confirmationNote:
      "Pending Clinic Verification: Standalone teeth whitening protocol & availability to be confirmed by Gupta's Dentistree clinic administrator.",
    shortDescription:
      "Dentist-supervised shade brightening options to safely lift external stains—please confirm in-clinic whitening availability during consultation.",
    image: "/images/clinic/team-gallery-1.jpg",
    imageAlt: "Porcelain dental shade guide evaluating natural enamel brightness",
    gallery: [
      {
        src: "/images/clinic/team-gallery-2.jpg",
        alt: "Dentist checking tooth shade against a standard shade guide",
        caption: "Baseline tooth shade evaluation before brightening",
      },
      {
        src: "/images/treatments/scaling-polishing.jpg",
        alt: "Professional dental scaling and stain polishing",
        caption: "Ultrasonic scaling & polishing to clear extrinsic stains first",
      },
      {
        src: "/images/clinic/team-gallery-3.jpg",
        alt: "Dentist discussing oral health and shade expectations with patient",
        caption: "Personalized sensitivity and safety consultation",
      },
    ],
    heroSummary:
      "Safe, dentist-evaluated tooth shade assessment and brightening guidance in Pratap Nagar, Jaipur.",
    introduction:
      "Surface stains from tea, coffee, spices, and natural aging can dull tooth brightness over time. Before any whitening step, a dental check-up ensures cavities, exposed roots, or gum inflammation are addressed first so brightening remains comfortable and safe.",
    whatIs:
      "Professional teeth whitening uses carefully controlled bleaching agents (typically hydrogen peroxide or carbamide peroxide) under dental supervision to lighten extrinsic and mild intrinsic tooth discoloration, following ultrasonic scaling and polishing.",
    reasons: [
      "Surface staining from tea, coffee, red sauces, or tobacco",
      "Mild age-related yellowing of natural enamel",
      "Preparing tooth shade prior to front-tooth composite fillings or veneers",
    ],
    symptoms: [
      "Dull or yellowed enamel appearance despite regular brushing",
      "Uneven surface staining visible when smiling",
    ],
    procedureOverview:
      "Any brightening plan begins with an oral examination and professional scaling/polishing to remove tartar and surface stains. Note: please confirm exact in-clinic vs. take-home whitening availability directly with Gupta's Dentistree before booking specifically for bleaching.",
    steps: [
      {
        step: "01",
        title: "Oral Exam & Stain Assessment",
        description:
          "Your dentist identifies whether discoloration is external staining, internal staining, or existing restorations (which do not bleach).",
      },
      {
        step: "02",
        title: "Scaling & Polishing First",
        description:
          "Plaque, calculus, and superficial stains are cleaned first—often visibly brightening teeth on its own.",
      },
      {
        step: "03",
        title: "Supervised Brightening Protocol",
        description:
          "If suitable and confirmed with the clinic, soft gums are protected and controlled whitening gel or custom trays are discussed.",
      },
      {
        step: "04",
        title: "Post-Care & Sensitivity Guidance",
        description:
          "Desensitizing care and stain-minimizing dietary habits help preserve results comfortably.",
      },
    ],
    options: [
      {
        name: "Professional Scaling & Stain Polishing",
        summary: "Confirmed at clinic — removes tartar and extrinsic tea/coffee stains safely without bleaching.",
      },
      {
        name: "In-Clinic / Take-Home Whitening (Verify Availability)",
        summary: "Clinic confirmation pending — enquire via phone or WhatsApp for current protocol.",
      },
    ],
    benefits: [
      "Dentist supervision protects gums and prevents harsh over-the-counter abrasion",
      "Identifies existing fillings or crowns beforehand so shade mismatches are avoided",
    ],
    limitations: [
      "Existing fillings, crowns, and veneers do not lighten with whitening gel",
      "Temporary tooth sensitivity can occur for 24–48 hours",
      "Results vary by enamel type and lifestyle habits (no specific shade-level guarantee)",
    ],
    visitsAndRecovery: {
      typicalVisits: "1 consultation / hygiene visit; confirm whitening session details with clinic.",
      recoveryNotes:
        "Avoid strongly pigmented foods and drinks (tea, coffee, turmeric-heavy sauces) for 48 hours after polishing or whitening.",
    },
    quickAnswer:
      "Dentist-supervised teeth whitening lifts yellow stains and restores natural brightness safely after checking enamel and gum health. We first remove surface tartar with gentle scaling and check for hidden cavities so bleaching gel never irritates sensitive nerves.",
    aftercareTips: [
      "Follow a 'white diet' for 48 hours after whitening—avoid tea, black coffee, red wine, and dark masala stains.",
      "Brush gently with a sensitivity-relief potassium nitrate toothpaste if teeth feel mild zings.",
      "Rinse with plain water right after staining drinks during the first week.",
      "Avoid smoking or chewing tobacco, which quickly re-stains freshly brightened enamel pores.",
      "Keep up 6-monthly gentle polishing so plaque and food stains stay off your enamel.",
      "Consult our team before buying abrasive charcoal powders that wear away protective enamel.",
    ],
    doctorSlug: "dr-nikita-gupta",
    relatedSlugs: [
      "scaling-polishing-jaipur",
      "cosmetic-dentistry-jaipur",
      "veneers-jaipur",
    ],
    faqs: [
      {
        question: "Does teeth whitening damage enamel?",
        answer:
          "When supervised by a dentist on healthy teeth and used within recommended concentrations, professional whitening does not strip enamel, though temporary sensitivity can occur.",
      },
      {
        question: "Is scaling and polishing the same as teeth whitening?",
        answer:
          "Scaling and polishing removes tartar and surface stains to restore your natural tooth shade, whereas chemical whitening lightens the internal tooth shade further. Always confirm whitening availability when booking.",
      },
      {
        question: "Does teeth whitening lighten old crowns or front fillings?",
        answer:
          "No. Whitening gel brightens natural tooth enamel only, not porcelain or composite fillings. Visible front fillings can be shade-matched afterward if needed.",
      },
      {
        question: "Is teeth scaling enough to remove tea and coffee stains?",
        answer:
          "For surface extrinsic stains from tea, coffee, or tobacco, ultrasonic scaling and polishing alone often makes teeth noticeably cleaner without strong bleaching.",
      },
    ],
    seoTitle: "Teeth Whitening in Jaipur | Gupta's Dentistree",
    seoDescription:
      "Dentist-supervised teeth brightening, scaling, and stain removal guidance at Gupta's Dentistree, Pratap Nagar, Jaipur. Confirm availability & book consultation.",
  },
  {
    slug: "dental-braces-jaipur",
    name: "Dental Braces & Orthodontics",
    shortTitle: "Dental Braces",
    category: "Orthodontics",
    featuredOnHome: true,
    confirmedByClinic: true,
    shortDescription:
      "Structured orthodontic correction for crowded teeth, gaps, and bite alignment in teens and adults.",
    image: "/images/treatments/orthodontics.jpg",
    imageAlt: "Orthodontic treatment placement of dental brackets on teeth",
    gallery: [
      {
        src: "/images/clinic/hero-consultation.jpg",
        alt: "Clear removable orthodontic aligner tray held beside a dental mirror",
        caption: "Clear aligner and retainer tray options (case-dependent)",
      },
      {
        src: "/images/clinic/clinic-tour-1.jpg",
        alt: "Dentist inspecting 3D dental arch study models for alignment planning",
        caption: "3D arch study models and space evaluation",
      },
      {
        src: "/images/clinic/clinic-tour-2.jpg",
        alt: "Panoramic dental OPG X-ray evaluation of roots and jaw alignment",
        caption: "OPG radiograph check of root positions and wisdom teeth",
      },
    ],
    heroSummary:
      "Guided orthodontic care to align teeth comfortably and improve bite balance and oral hygiene.",
    introduction:
      "Crooked teeth, spacing, or bite imbalances do more than affect smile symmetry—overlapping teeth are harder to clean and can create uneven chewing wear. Orthodontic treatment at Gupta's Dentistree gently guides teeth into healthier alignment over planned stages.",
    whatIs:
      "Orthodontic treatment uses controlled, gentle mechanical forces—via fixed brackets and archwires (metal or ceramic braces) or clear aligner systems—to move teeth gradually into balanced positions within the jawbone.",
    reasons: [
      "Crowded or overlapping front and back teeth",
      "Noticeable gaps or spacing between teeth",
      "Overbite, underbite, crossbite, or open bite concerns",
      "Preparing tooth positions before restorative or prosthetic care",
    ],
    symptoms: [
      "Difficulty flossing or food trapping between crooked teeth",
      "Protruding teeth or uneven bite contact when chewing",
      "Self-consciousness about tooth alignment",
    ],
    procedureOverview:
      "Orthodontic planning starts with dental impressions/models, photographs, and X-rays to assess jaw relationship and space requirements before recommending an appliance.",
    steps: [
      {
        step: "01",
        title: "Orthodontic Records & Assessment",
        description:
          "Clinical bite evaluation, X-rays, and dental casts determine tooth movement goals and space needs.",
      },
      {
        step: "02",
        title: "Appliance Placement",
        description:
          "Brackets and archwires are bonded cleanly onto teeth (or aligner stages initiated where planned).",
      },
      {
        step: "03",
        title: "Periodic Adjustment Visits",
        description:
          "Regular check-ups every 4–6 weeks adjust forces gradually and monitor hygiene.",
      },
      {
        step: "04",
        title: "Debonding & Retention",
        description:
          "Once aligned, braces are removed and custom retainers are provided to prevent teeth from shifting back.",
      },
    ],
    options: [
      {
        name: "Traditional Metal Braces",
        summary: "Durable, reliable stainless-steel brackets effective across simple and complex movements.",
      },
      {
        name: "Ceramic (Tooth-Colored) Braces",
        summary: "Subtle tooth-toned brackets offering a less noticeable appearance.",
      },
      {
        name: "Clear Aligners (Confirm Case Suitability)",
        summary: "Removable transparent trays—suitability depends on specific bite complexity.",
      },
    ],
    benefits: [
      "Makes brushing and flossing significantly easier once teeth are aligned",
      "Distributes biting forces evenly to protect enamel and gums",
      "Enhances natural smile harmony for teenagers and adults alike",
    ],
    limitations: [
      "Requires diligent oral hygiene around brackets and wires throughout treatment",
      "Consistent retainer wear after treatment is essential to maintain alignment",
    ],
    visitsAndRecovery: {
      typicalVisits: "Monthly or 4–6 weekly review visits over 12–24 months depending on complexity.",
      recoveryNotes:
        "Mild tooth tightness for 2–4 days after bracket placement or wire adjustments is normal and settles as teeth adapt.",
    },
    quickAnswer:
      "Orthodontic braces and clear aligners gently guide crowded teeth, gaps, and bite imbalances into healthier alignment. Treatment starts with X-rays and study models to map safe movement. Teens and adults both benefit, with monthly progress checks over 12 to 24 months.",
    aftercareTips: [
      "Brush carefully after every meal around brackets and wires using an orthodontic soft brush and interdental brush.",
      "Cut crisp apples, carrots, and guavas into small bite-sized pieces instead of biting straight in.",
      "Skip hard popcorn kernels, sticky caramel candies, and sugary fizzy drinks during braces wear.",
      "If using clear aligners, wear trays 20 to 22 hours daily and rinse trays only with cool water.",
      "Never miss your monthly check-up so forces stay light, safe, and on timeline.",
      "Wear your retainers faithfully after braces come off to keep aligned teeth from shifting back.",
    ],
    doctorSlug: "dr-ajay-gupta",
    relatedSlugs: [
      "cosmetic-dentistry-jaipur",
      "smile-makeover-jaipur",
      "scaling-polishing-jaipur",
    ],
    faqs: [
      {
        question: "Am I too old for dental braces?",
        answer:
          "Healthy teeth can be moved orthodontically at virtually any adult age, provided gums and supporting bone are healthy.",
      },
      {
        question: "Why are retainers needed after braces come off?",
        answer:
          "Teeth naturally tend to shift slightly over time. Wearing your prescribed retainer keeps your new alignment stable.",
      },
      {
        question: "Are adults in their 20s and 30s good candidates for dental braces?",
        answer:
          "Yes. Teeth can move safely at any age as long as gums and supporting jawbone are healthy. Clear aligners and ceramic brackets are popular for working adults.",
      },
      {
        question: "Why do I need retainers after braces finish?",
        answer:
          "Jaw ligaments naturally try to pull teeth back toward old spots. Retainers hold your aligned bite steady while surrounding bone settles permanently.",
      },
    ],
    seoTitle: "Dental Braces & Aligners Jaipur | Gupta's Dentistree",
    seoDescription:
      "Orthodontic care including metal and ceramic dental braces in Pratap Nagar, Jaipur at Gupta's Dentistree. Schedule an alignment consultation.",
  },
  {
    slug: "scaling-polishing-jaipur",
    name: "Scaling and Polishing",
    shortTitle: "Scaling & Polishing",
    category: "Preventive",
    featuredOnHome: true,
    confirmedByClinic: true,
    shortDescription:
      "Thorough ultrasonic plaque and tartar removal with gentle polishing to protect gum health and keep breath fresh.",
    image: "/images/treatments/scaling-polishing.jpg",
    imageAlt: "Dental professional performing gentle scaling and preventive teeth cleaning",
    gallery: [
      {
        src: "/images/clinic/clinic-tour-4.webp",
        alt: "Digital steam autoclave sterilization unit at Gupta's Dentistree",
        caption: "Autoclave-sterilized ultrasonic scalers and mirrors",
      },
      {
        src: "/images/clinic/clinic-tour-5.webp",
        alt: "Vertical steam sterilizer unit for instrument hygiene",
        caption: "Dedicated instrument sterilization workflow between visits",
      },
      {
        src: "/images/clinic/team-gallery-3.jpg",
        alt: "Preventive dental examination and oral hygiene discussion",
        caption: "Routine 6-month gum health check and brushing tips",
      },
    ],
    heroSummary:
      "Essential preventive gum care and ultrasonic cleaning to remove hardened calculus and protect teeth long-term.",
    introduction:
      "Even thorough daily brushing and flossing cannot remove mineralized tartar (calculus) once it hardens along the gumline. Professional scaling and polishing at Gupta's Dentistree gently clears plaque, tartar, and superficial stains before gum inflammation progresses.",
    whatIs:
      "Scaling uses fine ultrasonic vibrations and water irrigation to dislodge hardened tartar deposits above and just below the gumline without cutting enamel. Polishing then smooths the tooth surface to lift external stains and slow new plaque buildup.",
    reasons: [
      "Routine 6-monthly preventive oral hygiene maintenance",
      "Bleeding gums during brushing or flossing (early gingivitis)",
      "Persistent bad breath caused by bacterial plaque accumulation",
      "Removing tea, coffee, or tobacco surface staining",
    ],
    symptoms: [
      "Yellowish or dark hardened deposits behind lower front teeth or molars",
      "Red, swollen, or tender gums that bleed easily",
      "Persistent bad breath or metallic taste",
    ],
    procedureOverview:
      "A single comfortable appointment typically covers full-mouth ultrasonic scaling, gentle polishing, and personalized brushing/interdental care tips.",
    steps: [
      {
        step: "01",
        title: "Gum & Plaque Examination",
        description:
          "Your dentist checks gum pockets, bleeding points, and areas of hardened tartar buildup.",
      },
      {
        step: "02",
        title: "Ultrasonic Scaling",
        description:
          "Gentle ultrasonic tips with cooling water spray break away mineralized calculus along and under the gumline.",
      },
      {
        step: "03",
        title: "Surface Polishing",
        description:
          "A fine polishing paste smooths enamel surfaces and lifts superficial tea or coffee stains.",
      },
      {
        step: "04",
        title: "Preventive Hygiene Guidance",
        description:
          "Tailored advice on brush softness, flossing, or interdental brushes helps maintain healthy gums between visits.",
      },
    ],
    options: [
      {
        name: "Routine Ultrasonic Scaling & Polishing",
        summary: "Standard preventive cleaning for healthy gums and mild gingivitis.",
      },
      {
        name: "Deep Gum Cleaning (Root Planing)",
        summary: "Staged cleaning under local numbing when deeper periodontal pockets are present.",
      },
    ],
    benefits: [
      "Stops early gum bleeding and helps prevent periodontal bone loss",
      "Leaves teeth noticeably cleaner and smoother without damaging enamel",
      "Helps manage halitosis (bad breath) at its bacterial source",
    ],
    limitations: [
      "Advanced gum disease with deep pockets may require staged periodontal care beyond routine scaling",
      "Mild temporary sensitivity to cold water can occur for 1–2 days if heavy tartar previously covered root surfaces",
    ],
    visitsAndRecovery: {
      typicalVisits: "Usually completed in a single 30–45 minute visit.",
      recoveryNotes:
        "No downtime; you can eat normally right away. Warm saltwater rinses for 1–2 days soothe sensitive gums.",
    },
    quickAnswer:
      "Scaling and polishing uses gentle ultrasonic vibration and cool water spray to clean hardened tartar and stains from teeth and gum margins. A routine 30 to 45 minute cleaning every 6 months prevents bleeding gums, bad breath, and bone loss around roots.",
    aftercareTips: [
      "Avoid eating or drinking very hot, cold, or spicy foods for the rest of the day if gums feel tender.",
      "Brush twice daily with a soft brush held at a gentle angle along the gum edge.",
      "Floss or use interdental brushes once daily to stop soft plaque from hardening into tartar again.",
      "Use warm salt water rinses for 2 days if swollen gums had heavy tartar removed.",
      "Avoid smoking and pan masala, which accelerate tartar buildup and mask gum bleeding.",
      "Book your next cleaning every 6 months—or every 4 months if advised for gum care.",
    ],
    doctorSlug: "dr-nikita-gupta",
    relatedSlugs: [
      "dental-fillings-jaipur",
      "teeth-whitening-jaipur",
      "root-canal-treatment-jaipur",
    ],
    faqs: [
      {
        question: "Does dental scaling loosen teeth or scratch enamel?",
        answer:
          "No. Ultrasonic scaling vibrates away hardened tartar without cutting healthy enamel. Teeth sometimes feel briefly different simply because thick tartar packing between them has been removed.",
      },
      {
        question: "How often should I get scaling and polishing done?",
        answer:
          "For most adults, every 6 months is recommended, though patients with gum disease or braces may benefit from 3–4 monthly maintenance.",
      },
      {
        question: "Does ultrasonic scaling loosen teeth or scratch enamel?",
        answer:
          "No. Ultrasonic tips vibrate gently against hardened tartar without cutting tooth enamel. Teeth may briefly feel space between them simply because thick tartar was holding them tight.",
      },
      {
        question: "How soon will bleeding gums stop after scaling?",
        answer:
          "With tartar removed and gentle twice-daily brushing plus flossing resumed, early gum bleeding typically settles within 5 to 10 days.",
      },
    ],
    seoTitle: "Teeth Scaling & Polishing Jaipur | Gupta's Dentistree",
    seoDescription:
      "Gentle ultrasonic scaling and polishing in Pratap Nagar, Jaipur at Gupta's Dentistree to prevent gum disease and remove surface stains.",
  },
  {
    slug: "dental-fillings-jaipur",
    name: "Dental Fillings (Composite & GIC)",
    shortTitle: "Dental Fillings",
    category: "Restorative",
    featuredOnHome: false,
    confirmedByClinic: true,
    shortDescription:
      "Tooth-colored composite resin and Glass Ionomer Cement (GIC) restorations to repair cavities and protect tooth structure.",
    image: "/images/treatments/dental-fillings.jpg",
    imageAlt: "Dentist placing and curing a tooth-colored composite dental filling",
    gallery: [
      {
        src: "/images/clinic/team-gallery-1.jpg",
        alt: "Tooth shade guide matched to natural enamel before composite filling",
        caption: "Natural enamel shade selection for invisible repairs",
      },
      {
        src: "/images/treatments/root-canal-endodontics.jpg",
        alt: "Sterile restorative instruments on deep-teal cassette tray",
        caption: "Sterile rotary and hand restorative instruments",
      },
      {
        src: "/images/clinic/clinic-tour-3.jpg",
        alt: "Dentist pointing out cavity findings on X-ray during consultation",
        caption: "Early X-ray detection before decay reaches the nerve",
      },
    ],
    heroSummary:
      "Conservative, tooth-colored dental fillings crafted to stop decay early and blend naturally with your teeth.",
    introduction:
      "Catching tooth decay early allows a tooth to be repaired cleanly with a simple filling before infection reaches the nerve. At Gupta's Dentistree, we offer durable, mercury-free tooth-colored Composite and Glass Ionomer Cement (GIC) restorations.",
    whatIs:
      "A dental filling removes decayed tooth structure, disinfects the cavity, and seals the space with restorative material that restores natural tooth contour and chewing strength.",
    reasons: [
      "Early to moderate tooth decay (cavities)",
      "Replacing cracked, leaking, or worn older fillings",
      "Repairing minor chipped enamel or cervical root-surface wear",
    ],
    symptoms: [
      "Sweet or cold sensitivity in a specific tooth",
      "Food repeatedly catching in a small pit or between teeth",
      "Dark spots, roughness, or a small visible hole on a tooth",
    ],
    procedureOverview:
      "Decay is removed conservatively under local anesthesia if deep, followed by layered placement, light curing, and careful bite polishing.",
    steps: [
      {
        step: "01",
        title: "Decay Check & Shade Match",
        description: "The cavity depth is checked visually and via X-ray if needed; a matching composite shade is chosen.",
      },
      {
        step: "02",
        title: "Conservative Decay Removal",
        description: "Softened decayed enamel and dentin are gently cleared while preserving healthy tooth structure.",
      },
      {
        step: "03",
        title: "Layered Filling & Light Curing",
        description: "Composite resin or GIC is bonded in thin layers and hardened with a curing light.",
      },
      {
        step: "04",
        title: "Bite Shaping & Polishing",
        description: "The filling is contoured to match natural grooves and checked for comfortable biting.",
      },
    ],
    options: [
      {
        name: "Composite Resin (Tooth-Colored) Fillings",
        summary: "High-strength, aesthetic bonded fillings matched to natural enamel shade.",
      },
      {
        name: "Glass Ionomer Cement (GIC) Fillings",
        summary: "Fluoride-releasing restorative material useful near gumlines or in pediatric care.",
      },
    ],
    benefits: [
      "Stops cavities before root canal treatment or extraction becomes necessary",
      "Blends naturally with tooth color without dark metallic appearance",
      "Completed quickly in a single visit",
    ],
    limitations: [
      "Very deep cavities close to the nerve may still progress and need root canal care",
      "Extensive tooth loss may be better protected with an onlay or crown",
    ],
    visitsAndRecovery: {
      typicalVisits: "1 single visit (around 30–45 minutes per tooth).",
      recoveryNotes:
        "Light-cured composite sets immediately. If numbing was used, wait until sensation returns before chewing to avoid biting your cheek or tongue.",
    },
    quickAnswer:
      "Tooth-colored dental fillings repair small to medium cavities and chipped enamel in a single 30 to 45 minute visit. After cleaning away decay gently, we layer composite resin or glass ionomer matched to your exact tooth shade for natural chewing comfort.",
    aftercareTips: [
      "Wait until numbness leaves before chewing if local anesthesia was used for deep decay.",
      "Eat comfortably the same day for light-cured composite fillings, avoiding ice-chomping or very hard nuts.",
      "Notice your bite over the next 24 hours; call for a quick polish if any spot feels slightly tall.",
      "Brush twice daily with fluoride toothpaste to protect the margins around every filling.",
      "Clean between teeth with floss daily so new decay does not start between contacts.",
      "Have existing fillings checked on X-rays during your regular 6-month clinic check-ups.",
    ],
    doctorSlug: "dr-nikita-gupta",
    relatedSlugs: [
      "scaling-polishing-jaipur",
      "root-canal-treatment-jaipur",
      "dental-crowns-bridges-jaipur",
    ],
    faqs: [
      {
        question: "What is the difference between Composite and GIC fillings?",
        answer:
          "Composite resin offers higher wear resistance and seamless aesthetics for chewing surfaces and front teeth, while GIC releases fluoride and bonds well in moisture-prone areas near gums or in baby teeth.",
      },
      {
        question: "Do dental fillings hurt?",
        answer:
          "Shallow fillings often need little to no discomfort, and deeper cavities are numbed comfortably with local anesthesia.",
      },
      {
        question: "Composite vs GIC filling: how do dentists choose?",
        answer:
          "Composite bonds strongly and matches enamel shade very closely for front and biting teeth. GIC releases helpful fluoride and works well near the gumline or in children's teeth.",
      },
      {
        question: "Can a filling fix mild cold sensitivity without a root canal?",
        answer:
          "Yes, when decay sits near outer dentin without touching the inner nerve, cleaning and sealing the cavity quickly stops cold zings.",
      },
    ],
    seoTitle: "Tooth-Colored Fillings Jaipur | Gupta's Dentistree",
    seoDescription:
      "Tooth-colored composite and GIC dental fillings in Pratap Nagar, Jaipur at Gupta's Dentistree. Repair cavities early and preserve natural tooth structure.",
  },
  {
    slug: "complete-dentures-jaipur",
    name: "Complete Dentures",
    shortTitle: "Complete Dentures",
    category: "Prosthodontics",
    featuredOnHome: false,
    confirmedByClinic: true,
    shortDescription:
      "Custom prosthodontic dentures designed for comfortable fit, clear speech, and natural facial support.",
    image: "/images/treatments/complete-denture.jpg",
    imageAlt: "Custom prosthodontic complete denture and implant overdenture model",
    gallery: [
      {
        src: "/images/treatments/full-mouth-rehab.jpg",
        alt: "Articulated jaw model calibrating denture bite and lip support",
        caption: "Balanced bite articulation and natural tooth arrangement",
      },
      {
        src: "/images/treatments/dental-implants-model.jpg",
        alt: "Dental implant fixture and abutment for implant-retained overdentures",
        caption: "Upgrade option: implant-retained snap-on overdentures",
      },
      {
        src: "/images/clinic/clinic-tour-7.jpg",
        alt: "Dr. Ajay Gupta (Prosthodontist) and Dr. Nikita Gupta at Gupta's Dentistree",
        caption: "Prosthodontic care led by Dr. Ajay Gupta (BDS, MDS)",
      },
    ],
    heroSummary:
      "Prosthodontist-designed complete dentures in Pratap Nagar, Jaipur focused on lip support, chewing comfort, and natural appearance.",
    introduction:
      "Losing all teeth in one or both arches affects nutrition, speech clarity, and facial confidence. At Gupta's Dentistree, Prosthodontist Dr. Ajay Gupta designs custom complete dentures—from conventional removable dentures to implant-retained options—tailored carefully to your jaw ridges and bite.",
    whatIs:
      "A complete denture is a custom-fabricated removable prosthesis that replaces an entire upper or lower arch of missing teeth, resting on the gums and jawbone (or anchored onto dental implants for added retention).",
    reasons: [
      "Replacing a full arch of missing teeth to restore chewing and nutrition",
      "Supporting cheeks and lips to prevent a sunken facial appearance",
      "Replacing worn, loose, or uncomfortable older dentures",
    ],
    symptoms: [
      "Difficulty chewing soft or solid foods comfortably without teeth",
      "Slurred speech or sagging lower facial profile",
      "Existing dentures slipping, clicking, or causing sore spots",
    ],
    procedureOverview:
      "Accurate multi-stage impressions, jaw relation records, and tooth try-ins allow you to preview tooth shade and facial support before the final denture is processed.",
    steps: [
      {
        step: "01",
        title: "Ridge & Oral Evaluation",
        description: "Dr. Ajay Gupta assesses gum health, bone ridge shape, and jaw alignment.",
      },
      {
        step: "02",
        title: "Primary & Final Border-Molded Impressions",
        description: "Precise impressions capture muscle borders so the denture seals cleanly without pinching.",
      },
      {
        step: "03",
        title: "Bite Record & Wax Trial",
        description: "You preview the teeth set in wax to verify speech, smile line, and facial comfort before final curing.",
      },
      {
        step: "04",
        title: "Delivery & Follow-Up Adjustments",
        description: "Final polishing and delivery, followed by fine adjustments for any minor pressure spots.",
      },
    ],
    options: [
      {
        name: "Conventional Acrylic Complete Dentures",
        summary: "Custom-crafted removable dentures designed for comfort and balanced occlusion.",
      },
      {
        name: "Cast-Metal / BPS-Grade Precision Dentures",
        summary: "Reinforced bases and balanced articulation for enhanced durability.",
      },
      {
        name: "Implant-Supported Overdentures",
        summary: "Snap-on stability using dental implants, especially beneficial for loose lower dentures.",
      },
    ],
    benefits: [
      "Restores confident smiling, clearer speech, and balanced nutrition",
      "Wax try-in visit lets you approve tooth aesthetics before final processing",
      "Upgradeable to implant retention where bone allows",
    ],
    limitations: [
      "New denture wearers require a 2–4 week adaptation period for speech and chewing",
      "Lower dentures naturally have less suction than upper dentures unless stabilized with implants",
    ],
    visitsAndRecovery: {
      typicalVisits: "4–5 short visits over 2–3 weeks plus 1–2 adjustment checks.",
      recoveryNotes:
        "Start with smaller, soft bites on both sides simultaneously; clean dentures daily with a soft brush and remove them overnight so gums rest.",
    },
    quickAnswer:
      "Complete dentures replace all missing upper or lower teeth with custom-fitted prostheses planned by Prosthodontist Dr. Ajay Gupta. Using precision impressions and a wax smile try-in stage across 4 to 5 visits, dentures restore comfortable chewing, clear speech, and facial lip support.",
    aftercareTips: [
      "Remove and rinse dentures with cool running water after meals to clear trapped food particles.",
      "Brush dentures gently every night using a soft denture brush and mild soap—never harsh toothpaste.",
      "Take dentures out while sleeping and soak them overnight in plain water or denture cleanser.",
      "Clean your gums, tongue, and palate gently every morning with a soft brush or clean gauze.",
      "Start with small bites of soft food chewed evenly on both sides while muscles learn balance.",
      "Book a quick adjustment if you ever feel a sore spot rather than filing acrylic at home.",
    ],
    doctorSlug: "dr-ajay-gupta",
    relatedSlugs: [
      "dental-implants-jaipur",
      "full-mouth-rehabilitation-jaipur",
      "dental-crowns-bridges-jaipur",
    ],
    faqs: [
      {
        question: "How long does it take to get used to new complete dentures?",
        answer:
          "Most patients adapt noticeably within 2–4 weeks as cheek and tongue muscles learn to stabilize the denture. Follow-up adjustments easily relieve minor sore spots.",
      },
      {
        question: "What if my lower denture feels loose?",
        answer:
          "Lower jawbones resorb faster than upper ridges. Placing two dental implants in the lower jaw to anchor an overdenture dramatically improves stability.",
      },
      {
        question: "How long does it take to feel comfortable chewing with new dentures?",
        answer:
          "Most first-time wearers adjust speaking within 1 to 2 weeks and chewing comfortably within 3 to 6 weeks, helped by minor clinic pressure-spot tweaks.",
      },
      {
        question: "What if a lower complete denture still feels loose while eating?",
        answer:
          "When lower jaw ridges have shrunk over years, two dental implants can hold a snap-on overdenture firmly in place during talking and chewing.",
      },
    ],
    seoTitle: "Complete Dentures in Jaipur | Gupta's Dentistree",
    seoDescription:
      "Custom complete dentures and implant-retained overdentures in Pratap Nagar, Jaipur by Prosthodontist Dr. Ajay Gupta (BDS, MDS).",
  },
  {
    slug: "full-mouth-rehabilitation-jaipur",
    name: "Full Mouth Rehabilitation",
    shortTitle: "Full Mouth Rehab",
    category: "Prosthodontics",
    featuredOnHome: false,
    confirmedByClinic: true,
    shortDescription:
      "Comprehensive, phased restoration of severely worn, decayed, or missing teeth to rebuild bite height and function.",
    image: "/images/treatments/full-mouth-rehab.jpg",
    imageAlt: "Articulated prosthodontic jaw model with full-arch zirconia crowns and bridges",
    gallery: [
      {
        src: "/images/treatments/dental-implants-model.jpg",
        alt: "Titanium implant fixture, abutment, and custom ceramic molar crown",
        caption: "Combining dental implants with ceramic restorations",
      },
      {
        src: "/images/treatments/crowns-bridges.jpg",
        alt: "Prosthodontist preparing precision crowns and fixed bridge models",
        caption: "Mounted jaw models and phased provisional bite checks",
      },
      {
        src: "/images/clinic/clinic-tour-2.jpg",
        alt: "OPG dental radiograph examination for full mouth treatment planning",
        caption: "Comprehensive panoramic X-ray diagnostic workup",
      },
    ],
    heroSummary:
      "Structured prosthodontic reconstruction led by Dr. Ajay Gupta (BDS, MDS) to restore comfort, chewing efficiency, and aesthetics.",
    introduction:
      "When multiple teeth across both jaws suffer from severe wear, erosion, multiple missing spaces, or collapsing bite height, restoring one tooth at a time often fails. Full mouth rehabilitation takes a holistic prosthodontic view to rebuild a balanced, comfortable bite.",
    whatIs:
      "Full mouth rehabilitation is a customized, multidisciplinary sequence combining endodontics, periodontal stabilization, crowns, bridges, dental implants, or dentures to restore every tooth and jaw relationship harmoniously.",
    reasons: [
      "Severe generalized tooth wear from grinding (bruxism) or acid erosion",
      "Multiple missing teeth causing shifting and bite collapse",
      "Widespread failing older dental work or jaw discomfort while chewing",
    ],
    symptoms: [
      "Shortened, flattened, or sensitive teeth across the arch",
      "Difficulty chewing comfortably or jaw muscle fatigue",
      "Loss of lower facial height and self-consciousness when speaking",
    ],
    procedureOverview:
      "Treatment follows a disciplined diagnostic phase—mounted study casts, bite registration, and provisional restorations—so you test comfort and speech before definitive ceramic or implant restorations are finalized.",
    steps: [
      {
        step: "01",
        title: "Full Diagnostic Workup",
        description: "Comprehensive exam, X-rays, mounted jaw models, and joint/muscle screening.",
      },
      {
        step: "02",
        title: "Foundational Gum & Endodontic Care",
        description: "Stabilizing gum health, treating cavities or root canals, and placing any needed implants.",
      },
      {
        step: "03",
        title: "Provisional Bite Trial",
        description: "Temporary restorations test your restored bite height, speech, and aesthetics in daily life.",
      },
      {
        step: "04",
        title: "Definitive Prosthetic Delivery",
        description: "Final zirconia/ceramic crowns, bridges, or implant prostheses are delivered with protective follow-up care.",
      },
    ],
    options: [
      {
        name: "Tooth-Supported Crowns & Bridges Reconstruction",
        summary: "Rebuilds worn dentition where natural roots remain strong.",
      },
      {
        name: "Implant + Prosthetic Hybrid Rehabilitation",
        summary: "Combines dental implants in missing zones with crowns on natural teeth.",
      },
    ],
    benefits: [
      "Restores comfortable chewing power and jaw joint harmony",
      "Protects remaining natural tooth structure from progressive wear",
      "Natural-looking rejuvenation of smile proportions",
    ],
    limitations: [
      "Requires phased visits over weeks or months depending on healing",
      "Patients with grinding habits typically require a protective nightguard afterward",
    ],
    visitsAndRecovery: {
      typicalVisits: "Phased across 4–8+ visits tailored to clinical complexity.",
      recoveryNotes:
        "Provisional phases allow smooth adaptation at each stage; routine hygiene check-ups keep restorations long-lasting.",
    },
    quickAnswer:
      "Full mouth rehabilitation rebuilds worn, fractured, or missing teeth across both jaws in a coordinated clinical sequence. Led by MDS Prosthodontist Dr. Ajay Gupta, treatment stabilizes gum and nerve health first before restoring bite height, implants, and ceramic crowns harmoniously.",
    aftercareTips: [
      "Maintain thorough twice-daily brushing, flossing, and water flossing around crowns and implants.",
      "Wear your custom occlusal night guard consistently if bruxism or grinding caused prior tooth wear.",
      "Follow soft-to-normal diet transitions during temporary provisional crown phases as advised.",
      "Attend every 4 to 6 month hygiene and bite verification check in Pratap Nagar.",
      "Report any jaw soreness or biting tightness early so minor occlusion adjustments stay simple.",
      "Limit acidic sodas and frequent lemon chewing that erode remaining natural tooth structure.",
    ],
    doctorSlug: "dr-ajay-gupta",
    relatedSlugs: [
      "dental-implants-jaipur",
      "dental-crowns-bridges-jaipur",
      "complete-dentures-jaipur",
    ],
    faqs: [
      {
        question: "How is full mouth rehabilitation different from a smile makeover?",
        answer:
          "A smile makeover primarily refines front-tooth aesthetics, whereas full mouth rehabilitation rebuilds overall chewing function, bite height, and back-tooth support alongside aesthetics.",
      },
      {
        question: "Is everything done in a single sitting?",
        answer:
          "No—phasing treatment carefully ensures gum healing, bite comfort, and accurate laboratory craftsmanship.",
      },
      {
        question: "Is full mouth rehabilitation completed all at once or in stages?",
        answer:
          "Care always moves safely in stages—relieving urgent pain and gum inflammation first, stabilizing bite with temporaries, then delivering final crowns and implants comfortably.",
      },
      {
        question: "How do you protect newly restored teeth from grinding again?",
        answer:
          "Evaluating jaw height carefully and providing a smooth custom night guard prevents nighttime clenching forces from chipping new zirconia restorations.",
      },
    ],
    seoTitle: "Full Mouth Rehab in Jaipur | Gupta's Dentistree",
    seoDescription:
      "Prosthodontic full mouth rehabilitation in Pratap Nagar, Jaipur by Dr. Ajay Gupta (BDS, MDS) at Gupta's Dentistree to restore worn or missing teeth.",
  },
  {
    slug: "veneers-jaipur",
    name: "Porcelain & Composite Veneers",
    shortTitle: "Dental Veneers",
    category: "Cosmetic",
    featuredOnHome: false,
    confirmedByClinic: true,
    shortDescription:
      "Ultra-thin, custom-crafted shells bonded to the front surfaces of teeth to refine shape, shade, and symmetry.",
    image: "/images/treatments/veneers.jpg",
    imageAlt: "Dentist matching natural veneer shade with a dental shade guide",
    gallery: [
      {
        src: "/images/treatments/smile-makeover-planning.jpg",
        alt: "Digital smile planning tablet, calipers, and porcelain veneer shade tabs",
        caption: "Digital tooth proportion & veneer shade planning",
      },
      {
        src: "/images/clinic/team-gallery-2.jpg",
        alt: "Smile consultation evaluating natural veneer translucency",
        caption: "Custom shade matching to harmonize with facial tone",
      },
      {
        src: "/images/clinic/clinic-tour-1.jpg",
        alt: "Dentist inspecting 3D upper arch model on monitor",
        caption: "Conservative enamel check on 3D study models",
      },
    ],
    heroSummary:
      "Conservative porcelain and composite veneers tailored for lifelike translucency and balanced smile symmetry.",
    introduction:
      "Dental veneers offer a conservative way to transform front teeth affected by deep stains, worn edges, minor spacing, or irregular proportions—requiring far less tooth reduction than full-coverage crowns when underlying teeth are sound.",
    whatIs:
      "A veneer is a thin, custom-contoured facing made of dental ceramic/porcelain or sculpted composite resin that bonds securely to the front surface of a tooth.",
    reasons: [
      "Closing small gaps between front teeth",
      "Masking intrinsic staining or fluorosis unresponsive to polishing",
      "Restoring chipped, slightly misaligned, or undersized teeth",
    ],
    symptoms: [
      "Uneven front tooth lengths or worn edges",
      "Intrinsic stains or white/brown enamel spots",
      "Small midline or lateral gaps",
    ],
    procedureOverview:
      "Following smile planning and shade selection, minimal preparation (where needed) and custom lab fabrication deliver lifelike ceramic veneers bonded cleanly under isolation.",
    steps: [
      {
        step: "01",
        title: "Smile Assessment & Shade Planning",
        description: "Evaluating enamel thickness, bite contacts, and desired tooth shape.",
      },
      {
        step: "02",
        title: "Conservative Enamel Preparation",
        description: "Minimal shaping (often fractions of a millimeter) with temporary facings if needed.",
      },
      {
        step: "03",
        title: "Custom Fabrication & Try-In",
        description: "Checking fit, margin seal, and natural light reflection on the teeth.",
      },
      {
        step: "04",
        title: "Adhesive Bonding & Bite Check",
        description: "Final bonding and polishing for seamless gum transitions.",
      },
    ],
    options: [
      {
        name: "Porcelain / Ceramic Veneers",
        summary: "Stain-resistant, lifelike luster crafted in a dental laboratory.",
      },
      {
        name: "Direct Composite Veneers",
        summary: "Sculpted directly on the tooth in a single visit with minimal or no enamel reduction.",
      },
    ],
    benefits: [
      "Preserves significantly more natural tooth structure than full crowns",
      "Ceramic veneers resist tea and coffee staining well",
      "Custom shade and texture for natural-looking results",
    ],
    limitations: [
      "Not suited for teeth with very large cavities or severe grinding without bite protection",
      "Porcelain veneers involve minimal enamel alteration and are considered irreversible",
    ],
    visitsAndRecovery: {
      typicalVisits: "1 visit for composite veneers; 2–3 visits for porcelain veneers.",
      recoveryNotes:
        "Avoid biting directly onto very hard objects (pens, fingernails, ice) with front veneered teeth.",
    },
    quickAnswer:
      "Dental veneers are thin, custom tooth-colored shells bonded to front teeth to improve chipped edges, stubborn discoloration, small gaps, or worn proportions. We offer both ultra-thin ceramic veneers crafted in a lab and same-visit composite veneers matched cleanly to your smile.",
    aftercareTips: [
      "Brush twice daily with a soft toothbrush and non-abrasive toothpaste so ceramic glaze stays glossy.",
      "Floss carefully once a day around every tooth margin to keep gums crisp and healthy.",
      "Do not bite directly into hard bones, unpopped popcorn kernels, or ice cubes on veneered edges.",
      "Wear a night guard while sleeping if you tend to clench your jaw under stress.",
      "Avoid biting pens or fingernails, which puts concentrated shear stress on front edges.",
      "Keep up 6-month clinic cleanings using veneer-safe non-abrasive polishing paste.",
    ],
    doctorSlug: "dr-nikita-gupta",
    relatedSlugs: [
      "cosmetic-dentistry-jaipur",
      "smile-makeover-jaipur",
      "teeth-whitening-jaipur",
    ],
    faqs: [
      {
        question: "How long do porcelain veneers last?",
        answer:
          "With good oral hygiene, routine check-ups, and avoiding habits like nail-biting or chewing hard ice, porcelain veneers commonly last 10–15 years or more.",
      },
      {
        question: "What is the difference between veneers and crowns?",
        answer:
          "Veneers cover only the front face of a healthy tooth, whereas a crown encases the entire tooth to reinforce teeth weakened by large cavities or root canals.",
      },
      {
        question: "Porcelain veneers vs composite veneers: what is the main difference?",
        answer:
          "Porcelain veneers resist stains strongly and mimic natural enamel translucency over 10+ years, while composite veneers offer a quick single-visit, conservative option.",
      },
      {
        question: "How much tooth structure is removed for porcelain veneers?",
        answer:
          "Only a thin paper-like layer (around 0.3 to 0.5 mm) of front enamel is shaped conservatively—keeping underlying dentin protected and comfortable.",
      },
    ],
    seoTitle: "Dental Veneers in Jaipur | Gupta's Dentistree",
    seoDescription:
      "Porcelain and composite dental veneers in Pratap Nagar, Jaipur by Dr. Nikita Gupta at Gupta's Dentistree for natural smile enhancement.",
  },
  {
    slug: "tooth-extraction-jaipur",
    name: "Tooth Extraction",
    shortTitle: "Tooth Extraction",
    category: "Oral Surgery",
    featuredOnHome: false,
    confirmedByClinic: true,
    shortDescription:
      "Careful, comfortable tooth and wisdom-tooth removal with clear post-operative healing guidance and replacement planning.",
    image: "/images/treatments/extraction.jpg",
    imageAlt: "Dental instruments prepared for gentle tooth extraction procedure",
    gallery: [
      {
        src: "/images/clinic/clinic-tour-2.jpg",
        alt: "Dentist reviewing panoramic OPG X-ray for wisdom tooth and root position",
        caption: "OPG X-ray evaluation of root curvature and nearby nerves",
      },
      {
        src: "/images/clinic/clinic-tour-4.webp",
        alt: "Pressurized steam autoclave sterilizer in the sterilization room",
        caption: "Strict autoclave sterilization for surgical instruments",
      },
      {
        src: "/images/treatments/dental-implants-model.jpg",
        alt: "Titanium dental implant and crown option after tooth removal",
        caption: "Post-healing tooth replacement planning where needed",
      },
    ],
    heroSummary:
      "Calm, gentle tooth extractions performed under local anesthesia only when a tooth cannot be saved conservatively.",
    introduction:
      "At Gupta's Dentistree, preserving natural teeth is always our first preference. When a tooth is severely fractured below the gumline, affected by advanced bone loss, or causing wisdom-tooth crowding and infection, a gentle extraction protects surrounding tissues.",
    whatIs:
      "Tooth extraction is the controlled removal of a non-restorable or problematic tooth from its socket under effective local anesthesia, followed by socket care and discussion of tooth-replacement options if needed.",
    reasons: [
      "Teeth too fractured or decayed below the bone level to rebuild",
      "Impacted or recurrently infected wisdom teeth",
      "Advanced periodontal mobility compromising neighboring teeth",
      "Orthodontic space creation when clinically indicated",
    ],
    symptoms: [
      "Severe pain or swelling around a partially erupted wisdom tooth",
      "Loose tooth with gum swelling or repeated abscess",
      "Broken tooth edge irritating the tongue or cheek",
    ],
    procedureOverview:
      "After reviewing an X-ray to check root curvature and nearby anatomy, the area is numbed thoroughly so only gentle pressure—not sharp pain—is felt during removal.",
    steps: [
      {
        step: "01",
        title: "X-Ray & Medical Review",
        description: "Reviewing root shape, bone support, and medications (such as blood thinners) beforehand.",
      },
      {
        step: "02",
        title: "Thorough Local Anesthesia",
        description: "Confirming complete numbness before gently loosening the tooth.",
      },
      {
        step: "03",
        title: "Atraumatic Removal & Socket Care",
        description: "Careful removal to protect surrounding bone, followed by gauze compression to form a healthy clot.",
      },
      {
        step: "04",
        title: "Aftercare & Replacement Discussion",
        description: "Clear written recovery instructions and options (implant or bridge) for non-wisdom teeth.",
      },
    ],
    options: [
      {
        name: "Simple Tooth Extraction",
        summary: "Removal of visible, fully erupted teeth using gentle elevation.",
      },
      {
        name: "Surgical / Wisdom Tooth Extraction",
        summary: "Planned removal for broken roots or partially impacted teeth, with sutures where required.",
      },
    ],
    benefits: [
      "Promptly resolves recurring infection or untreatable pain",
      "Atraumatic technique helps preserve bone for future dental implants",
    ],
    limitations: [
      "Requires 24–72 hours of careful clot protection (no spitting, straws, or smoking)",
      "Replacing lost functional teeth promptly prevents neighboring teeth from shifting",
    ],
    visitsAndRecovery: {
      typicalVisits: "1 procedure visit plus suture removal/check-up in 7 days if surgical.",
      recoveryNotes:
        "Bite gently on gauze for 30–45 minutes, eat cool soft foods on the first day, avoid straws/smoking for 48–72 hours, and start gentle saltwater rinses after 24 hours.",
    },
    quickAnswer:
      "Tooth extraction gently removes severely broken, loose, or impacted teeth when saving them with a filling or root canal is no longer possible. Performed under thorough local anesthesia using sterile tools, most routine extractions heal cleanly within 5 to 7 days.",
    aftercareTips: [
      "Bite firmly on the sterile gauze pad for 45 minutes right after extraction to form a healthy clot.",
      "Eat cool, soft foods for 24 hours; avoid hot tea, coffee, or spicy food on day one.",
      "Do not drink with a straw, spit forcefully, or smoke for 72 hours—suction can dislodge the clot.",
      "Start gentle warm salt water rinses only after 24 hours to keep food out of the socket.",
      "Brush your other teeth normally while avoiding vigorous brushing directly on the healing socket.",
      "Contact the clinic promptly if throbbing pain worsens after day 3 or swelling spreads.",
    ],
    doctorSlug: "dr-ajay-gupta",
    relatedSlugs: [
      "dental-implants-jaipur",
      "dental-crowns-bridges-jaipur",
      "root-canal-treatment-jaipur",
    ],
    faqs: [
      {
        question: "Will I feel pain during a tooth extraction?",
        answer:
          "Local anesthesia numbs pain nerves completely; you will feel gentle pushing or pressure, not sharp pain. Let your dentist know immediately if you feel any discomfort.",
      },
      {
        question: "Should a missing tooth be replaced after extraction?",
        answer:
          "Wisdom teeth do not need replacement, whereas missing functional chewing teeth are generally best replaced with an implant or bridge once healed to keep your bite balanced.",
      },
      {
        question: "Do you check whether a tooth can be saved before advising extraction?",
        answer:
          "Always. We take an X-ray first and explore root canal therapy or restoration whenever healthy root support remains. Extraction is advised only when truly necessary.",
      },
      {
        question: "When should I replace an extracted tooth with an implant or bridge?",
        answer:
          "Replacing a non-wisdom missing tooth once gums heal prevents neighboring teeth from tilting and preserves balanced chewing on both sides.",
      },
    ],
    seoTitle: "Safe Tooth Extraction Jaipur | Gupta's Dentistree",
    seoDescription:
      "Gentle tooth and wisdom tooth extraction in Pratap Nagar, Jaipur at Gupta's Dentistree with thorough anesthesia, aftercare, and replacement guidance.",
  },
];

export const HOME_FEATURED_TREATMENTS = TREATMENTS.filter((t) => t.featuredOnHome);

export function getTreatmentBySlug(slug: string): Treatment | undefined {
  return TREATMENTS.find((t) => t.slug === slug);
}
