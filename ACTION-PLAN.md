# Prioritized SEO Action Plan — Gupta's Dentistree

**Site:** `https://guptasdentistree.com` (`d:\Gupta Dentistree Website`)  
**Current Audit Score:** **58 / 100** (Pre-Deployment Local Audit)  
**Target Post-Fix Score:** **85+ / 100** after P0 + P1 engineering fixes, **90+ / 100** after P2 content expansion  
**Reference:** [FULL-AUDIT-REPORT.md](file:///d:/Gupta%20Dentistree%20Website/FULL-AUDIT-REPORT.md)

---

## P0 — Critical Pre-Launch Fixes (Do Before Deploying)

### 1. Fix `og:url` Mismatch Across All 34 Inner Pages
- **Impact:** Critical (On-Page / Social Sharing — fixes wrong canonical preview links on Facebook, WhatsApp, and LinkedIn across 34/35 URLs).
- **Files:** `src/app/layout.tsx`, plus page metadata / `generateMetadata` in `about-us`, `doctors`, `doctors/[slug]`, `treatments`, `treatments/[slug]`, `smile-gallery`, `patient-reviews`, `blog`, `blog/[slug]`, `contact`, `book-appointment`, `privacy-policy`, `terms-and-conditions`.
- **Action:**
  - Remove hardcoded `url: CLINIC_CONFIG.siteUrl` from `openGraph` in `src/app/layout.tsx` (or keep it exclusively on `src/app/page.tsx`).
  - Set matching `alternates: { canonical: routeUrl }` AND `openGraph: { url: routeUrl, ... }` explicitly on every static page and inside every `generateMetadata()` function (especially `src/app/blog/[slug]/page.tsx`, where `og:url` is currently `None`).

### 2. Remove Restricted `FAQPage` JSON-LD From Home & 13 Treatment Pages
- **Impact:** Critical (Schema Compliance — removes policy-restricted `FAQPage` markup on 14 commercial clinic pages and resolves `validate_schema.py` exit code 2).
- **Files:** `src/app/page.tsx`, `src/app/treatments/[slug]/page.tsx`.
- **Action:**
  - Delete the `<script type="application/ld+json">` block emitting `@type: "FAQPage"` on `/` and `/treatments/[slug]/`.
  - Keep the visible HTML `<section>` / accordion FAQs untouched so patients and AI search engines still read the Q&A pairs cleanly.

---

## P1 — High-Impact Technical, Metadata & Architecture Fixes (1–2 Hours)

### 3. Add HTTP Security Headers & Hide `X-Powered-By`
- **Files:** `next.config.ts`
- **Action:**
  - Add `poweredByHeader: false`.
  - Add `async headers()` applying to `"/(.*)"`:
    - `X-Frame-Options: SAMEORIGIN`
    - `X-Content-Type-Options: nosniff`
    - `Referrer-Policy: strict-origin-when-cross-origin`
    - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
    - `Strict-Transport-Security: max-age=31536000; includeSubDomains` (serve only over HTTPS in production)
    - Practical `Content-Security-Policy` allowing `'self'`, configured analytics/map embeds, and inline Next.js script nonces/hashes.

### 4. Remove `/admin/` Link From Public Footer
- **Files:** `src/components/footer.tsx`, `src/app/robots.ts`
- **Action:**
  - Remove the public footer link to `/admin/` rendered on all 35 public pages so crawlers are not fed a link to a `Disallow: /admin/` route.
  - Keep `/admin/` directly accessible by URL for clinic staff with its existing `robots: { index: false, follow: false }` metadata.

### 5. Trim 26 Oversized `<title>` Tags to 50–60 Characters & Fix 12 Meta Descriptions
- **Files:** Static route `page.tsx` files, `src/data/treatments.ts`, `src/data/doctors.ts`, `src/data/blog.ts`, `src/app/page.tsx`.
- **Action:**
  - Shorten the 26 titles currently at `61–90` characters (starting with `/doctors/dr-ajay-gupta/` `90` → `"Dr. Ajay Gupta (BDS, MDS) | Prosthodontist Jaipur"` `49` chars, `/doctors/dr-nikita-gupta/` `85` → `"Dr. Nikita Gupta (BDS) | Cosmetic Dentist Jaipur"` `48` chars, and all `12` oversized treatment titles + `8` blog titles) to stay strictly `<= 60` characters.
  - Rewrite the 6 overly long descriptions (`165–179` chars on `/`, `/about-us/`, `/doctors/`, `/treatments/`, `/treatments/root-canal-treatment-jaipur/`, `/blog/`) and expand the 6 short descriptions (`99–118` chars on `/patient-reviews/`, `/privacy-policy/`, `/terms-and-conditions/`, and 3 blog articles) into the `140–158` character sweet spot.

### 6. Eliminate Heading Hierarchy Skips (`H1→H4`, `H2→H4`)
- **Files:** `src/components/footer.tsx`, hub pages (`/doctors/`, `/treatments/`, `/smile-gallery/`, `/patient-reviews/`, `/blog/`).
- **Action:**
  - Change the 4 Footer column headings (`Clinic`, `Our Doctors`, `Dental Treatments`, `Visit & Contact`) in `src/components/footer.tsx` from `<h4>` to styled `<p>` tags.
  - Ensure cards on hub pages step strictly `H1` → `H2` (or `H1` intro + `H2` grid section + `H3` card titles) so `20/35` pages no longer skip heading levels.

### 7. Fix Weak Internal Linking on 4 Treatments & 5 Blog Articles (`2–5` Inbound Links)
- **Files:** `src/components/footer.tsx`, `src/data/treatments.ts`, `src/app/treatments/[slug]/page.tsx`, `src/app/blog/[slug]/page.tsx`.
- **Action:**
  - Update `Footer.tsx` to include links or compact grouped links for all `13` treatments (not just `TREATMENTS.slice(0, 9)` so `complete-dentures-jaipur`, `full-mouth-rehabilitation-jaipur`, `veneers-jaipur`, and `tooth-extraction-jaipur` gain parity).
  - Add a **"Related Dental Guides"** section on treatment pages linking to matching blog articles, and add a **"Related Treatments & Guides"** section on blog posts so all `9` blog posts have `>= 6–10` contextual internal links.

### 8. Upgrade JSON-LD Schema Graph (`Dentist`, `WebSite`, `Physician`, `MedicalProcedure`, `Article`)
- **Files:** `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/doctors/[slug]/page.tsx`, `src/app/treatments/[slug]/page.tsx`, `src/app/blog/[slug]/page.tsx`.
- **Action:**
  - Add `@id: "https://guptasdentistree.com/#dentist"` and trailing-slash `url: "https://guptasdentistree.com/"` on `Dentist`, add `geo` (`GeoCoordinates`), `hasMap`, `priceRange`, and clean tracking parameters out of Instagram/Facebook `sameAs` URLs.
  - Emit `@type: "WebSite"` schema on `/` referencing `publisher: { "@id": "https://guptasdentistree.com/#dentist" }`.
  - Add `logo` (`ImageObject`) and clinic `@id` on `Article.publisher`, plus `author.url` (`/doctors/dr-ajay-gupta/` or `/doctors/dr-nikita-gupta/`) and credentials.
  - Update `MedicalProcedure.procedureType` from custom string `"Prosthodontics"` to Schema.org `SurgicalProcedure` / `NoninvasiveProcedure` and move specialty to `relevantSpecialty` (`MedicalSpecialty`).
  - Add per-route `openGraph.images` and `twitter.images` for doctor portraits and treatment hero photos.

### 9. Create `public/llms.txt` & Add Explicit AI Bot Rules in `robots.ts`
- **Files:** `public/llms.txt` (new), `src/app/robots.ts`, `src/app/sitemap.ts`.
- **Action:**
  - Add `public/llms.txt` documenting clinic overview, Pratap Nagar Jaipur NAP, consultation hours, doctors, 13 treatments, and canonical guide URLs.
  - Add explicit `Allow: /` rules in `src/app/robots.ts` for AI search/citation bots (`OAI-SearchBot`, `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`) while keeping `/admin/` and `/api/` disallowed.
  - Replace `const now = new Date()` in `src/app/sitemap.ts` with real per-route editorial dates.

### 10. Compress Oversized Images in `public/images/`
- **Files:** `public/images/clinic/clinic-tour-4.png` (`1.47 MB`), `clinic-tour-5.png` (`1.48 MB`), `clinic-tour-6.png` (`1.26 MB`), plus `22` files `>200 KB`.
- **Action:**
  - Convert large clinic PNG photographs to progressive JPEG or lossless/high-quality WebP resized to max `1600px` wide (`<150 KB` each).
  - Re-encode large blog/treatment JPEGs (`802 KB`, `760 KB`, `755 KB`) at quality `80–82` (`<180 KB`) and convert `logo.jpg` to crisp SVG/compressed WebP.

---

## P2 — YMYL Content Depth, Readability & E-E-A-T Expansion (Editorial Sprint)

### 11. Expand YMYL Blog & Treatment Word Counts + Improve Patient Readability
- **Files:** `src/data/blog.ts`, `src/data/treatments.ts`, `src/app/about-us/page.tsx`, `src/data/doctors.ts`.
- **Action:**
  - **Blog Guides (`362–522` → `1,500+` words):** Prioritize flagship commercial/educational posts (`/blog/when-do-you-need-root-canal-treatment/`, `/blog/dental-implants-vs-dental-bridges/`, `/blog/what-causes-bleeding-gums/`, `/blog/complete-dentures-in-jaipur-when-do-you-need-them/`) by adding symptom checklists, step-by-step comparison tables, aftercare timelines, warning signs to visit a dentist, and local Pratap Nagar FAQ context.
  - **Treatment Pages (`632–794` → `900–1,200` words):** Expand the `12` sub-800-word treatment pages with candidacy checklists, appointment visit count breakdown, recovery expectations, and sterilization protocol notes.
  - **About & Doctors (`240–351` → `450+` words):** Expand `/about-us/` and doctor biographies with clinical philosophy, case volume context, and practice milestones since 2017.
  - **Plain-Language Rewrite (FRE `0–41` → `55+`, Grade `7–9`):** Split `22–25+`-word sentences into concise `12–16` word sentences paired with clear bullet takeaways.

### 12. Strengthen Clinical E-E-A-T Trust Signals
- **Files:** `src/data/doctors.ts`, `src/app/blog/[slug]/page.tsx`, `src/app/treatments/[slug]/page.tsx`.
- **Action:**
  - Add State Dental Council / DCI registration IDs and professional memberships (e.g., IDA / IPS) to doctor profiles.
  - Add `"Clinically Reviewed By"` doctor attribution + review date badges on all 9 blog posts and reference links to authoritative dental bodies (IDA/ADA/WHO) where clinical statistics are cited.

---

## P3 — Post-Deployment Production Verification Checklist

1. Deploy build to `https://guptasdentistree.com` with HTTPS + Brotli/Gzip compression active.
2. Run **Google PageSpeed Insights** & **Lighthouse** (mobile & desktop) on `/`, `/treatments/dental-implants-jaipur/`, and `/blog/when-do-you-need-root-canal-treatment/` confirming **LCP ≤ 2.5s**, **INP ≤ 200ms**, **CLS ≤ 0.1**.
3. Run `/seo` verification scripts (`fetch_page.py`, `validate_schema.py`, `social_meta.py`, `security_headers.py`, `robots_checker.py`, `llms_txt_checker.py`) against the live public `https://guptasdentistree.com` URL.
4. Submit `https://guptasdentistree.com/sitemap.xml` in **Google Search Console** and monitor Crawl Stats + Core Web Vitals reports.
