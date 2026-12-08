# Prioritized SEO & GEO Action Plan — Gupta's Dentistree

**Live URL:** `https://uditarenatraining-hue.github.io/Gupta-dentistree/` (`d:\Gupta Dentistree Website`)  
**Baseline Score (2026-12-01):** `58 / 100`  
**Current Post-Optimization Status (2026-12-08):** **Complete** (`All technical, schema, citability, favicon, canonical, sitemap, robots, llms.txt, internal-linking, and image-crispness tasks implemented except custom domain setup`)  
**Reference:** [FULL-AUDIT-REPORT.md](file:///d:/Gupta%20Dentistree%20Website/FULL-AUDIT-REPORT.md)

---

## Completed Implementation Checklist (P0 – P2)

### P0 — Critical Metadata & Indexing Alignment
- [x] **Canonical & `og:url` Alignment Across All 35 Pages (`src/lib/seo.ts`, all App Router pages):** Centralized `buildPageMetadata()` so every static and dynamic route emits aligned trailing-slash `canonical`, `openGraph.url`, page-specific `openGraph.images`, and `twitter.images` (`verify_out_seo.py`: `0` missing canonicals).
- [x] **Deprecated Schema Removal & Compliance (`src/app/treatments/[slug]/page.tsx`):** Removed deprecated `@type: "HowTo"` JSON-LD (`0` deprecated schema errors in `verify_all_schemas.py`), migrating step sequences into `MedicalProcedure.howPerformed` & `followup`.

### P1 — Technical Foundation, Assets, Discovery & Full Schema Coverage
- [x] **Security Headers & Admin Hygiene (`next.config.ts`, `src/components/footer.tsx`):** Configured `poweredByHeader: false` and server security headers (`next.config.ts`) and verified `/admin/` remains `noindex` & disallowed without leaking crawl equity in public footer links.
- [x] **Complete Schema.org Markup on All 35 Public Routes (`verify_all_schemas.py`: `36/36` valid JSON, `0` errors):**
  - `layout.tsx`: Global `Dentist` (`knowsAbout`, `hasOfferCatalog`, `ReserveAction`, `OpeningHoursSpecification`, `founder`/`employee` `Physician`) + `WebSite`.
  - `/`: `WebPage`, `FAQPage`, `ItemList`.
  - `/about-us/`: `AboutPage` (`mainEntity: #dentist`).
  - `/doctors/` & `/doctors/[slug]/`: `CollectionPage` + `ItemList` of `Physician`s; `Physician` + `ProfilePage`.
  - `/treatments/` & `/treatments/[slug]/`: `MedicalWebPage` + `ItemList`; `MedicalProcedure` + `MedicalWebPage` + `FAQPage`.
  - `/smile-gallery/`: `CollectionPage` + `ImageGallery` of `12` `ImageObject` photos.
  - `/patient-reviews/`: `CollectionPage` + conditional authentic `Review` support.
  - `/blog/` & `/blog/[slug]/`: `CollectionPage` + `Blog` (`9` `BlogPosting`s); `Article` (`MedicalAudience`, `reviewedBy`, `SpeakableSpecification`, `MedicalWebPage`).
  - `/contact/`, `/book-appointment/`, `/privacy-policy/`, `/terms-and-conditions/`: `ContactPage`, `WebPage` + `ReserveAction`, and legal `WebPage` schemas.
- [x] **Favicon Suite, `manifest.webmanifest`, `sitemap.xml` & `robots.txt`:** Generated crisp multi-resolution `favicon.ico`, `icon.png`, `apple-icon.png`, `icon-192.png`, `icon-512.png`, dynamic `sitemap.xml` (`35` URLs), and explicit AI-crawler rules in `robots.txt` (`GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`).
- [x] **AI Discovery Files (`/llms.txt` & `/llms-full.txt`):** Created static-export routes emitting `9,865` B (`llms.txt`) and `21,228` B (`llms-full.txt`), both live HTTP `200`.
- [x] **Image Crispness & Optimization (`public/images-opt/`, `src/lib/image-loader.ts`):** Pre-generated `800w` & `1600w` sharpened Lanczos WebP variants across `38` images and removed blurred GPU card scaling.
- [x] **Comprehensive Internal Linking (`src/components/internal-links-band.tsx` + hub cross-links):** Added consistent cross-navigation across all pages (`28–32` unique internal routes per audited page).

### P2 — AI Citability, YMYL Depth & Clinical E-E-A-T
- [x] **AI Citability Uplift (`citability_scorer.py`):**
  - Homepage `/`: `47.7 → 72.8 / 100` (**Grade B**, `11` Grade B + `1` Grade C blocks, `0` Grade D/F).
  - Treatments (`/treatments/dental-implants-jaipur/` template across all `13` treatments): `40.9 → 67.4 / 100` (**Grade B**).
  - Doctor Profiles (`/doctors/dr-ajay-gupta/` template): `29.2 → 73.0 / 100` (**Grade B**, `3/3` Grade B blocks).
  - Blog Summary & Standards (`/blog/when-do-you-need-root-canal-treatment/` template across `9` posts): Top summary `76.0 [B]`, Clinical standards `72.0 [B]`, Next steps `68.0 [B]`, word count expanded to `1,732` words (`FRE 53.8`, Grade `9.3`).
- [x] **Top FAQ SSR Visibility (`src/components/faq-accordion.tsx`):** Defaulted top FAQ accordion item expanded (`defaultValue="faq-0"`) for immediate patient & crawler visibility.

---

## Remaining Deferred Actions (Custom Domain Excluded)

- [ ] **Custom Domain Cutover (`guptasdentistree.com` — Deferred per User Request):** When moving off GitHub Pages subpath hosting, configure DNS/host SSL, set `NEXT_PUBLIC_SITE_URL=https://guptasdentistree.com` (without basePath), submit `/sitemap.xml` in Google Search Console & Bing Webmaster Tools, and capture live PageSpeed Insights field/lab metrics (`LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`).
- [ ] **Optional Content Import:** Connect Google Business Profile / import real patient reviews via `/admin` when verified review permissions are ready.
