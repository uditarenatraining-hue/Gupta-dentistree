# Full SEO Audit Report — Gupta's Dentistree

**Target Site:** `https://guptasdentistree.com` (Audited locally via production Next.js 16 build at `http://localhost:3000` / `http://127.0.0.1:3299`)  
**Workspace:** `d:\Gupta Dentistree Website`  
**Audit Date:** 2026-12-01  
**Methodology:** `/seo` Skill (`parse_html.py`, `validate_schema.py`, `readability.py`, `finding_verifier.py`, `quality-gates.md`, `schema-types.md`, `eeat-framework.md`, `cwv-thresholds.md`, `llm-audit-rubric.md`)  
**Crawl Coverage:** 35 / 35 public pages (100% of `sitemap.xml` URLs) + 17 deep-dive page parses & readability audits + full `public/images/` asset audit

---

## A. Executive Summary & SEO Health Score

### Overall SEO Health Score: **58 / 100**

Gupta's Dentistree has a strong technical foundation for a pre-launch YMYL healthcare site: all **35 public routes** return HTTP `200`, match `sitemap.xml` 1:1, carry unique `<title>`, `<meta name="description">`, single `<h1>`, self-referencing `<link rel="canonical">`, `100%` image `alt` coverage, self-hosted `woff2` fonts (`display: swap`), and 23 legacy permanent redirects in `next.config.ts`.

However, the audit identified **2 Critical findings** and **11 Warnings** holding back search and social visibility:
1. **`og:url` Mismatch Sitewide (Critical):** `src/app/layout.tsx` hardcodes `openGraph.url` to `https://guptasdentistree.com/`, causing 25 inner pages to claim the homepage URL when shared, while all 9 blog posts omit `og:url`.
2. **Restricted `FAQPage` Schema on 14 Commercial Clinic Pages (Critical):** Google restricted `FAQPage` rich results in August 2023 to government and authoritative health organization sites; private dental clinics do not qualify, and `validate_schema.py` exits with code `2` on `/` due to a `"replace"` substring match inside Block 2.
3. **Missing HTTP Security Headers & Disallowed `/admin/` Footer Link (Warnings):** No `HSTS`, `CSP`, `X-Frame-Options`, `X-Content-Type-Options`, or `Referrer-Policy` headers are emitted (`X-Powered-By: Next.js` is exposed), and the public footer links to `Disallow: /admin/` on all 35 pages.
4. **Metadata Truncation, Heading Skips & Thin YMYL Blogs/Treatments (Warnings):** `26/35` titles exceed `60` characters, `12/35` descriptions fall outside `120–160` characters, Footer `<h4>` column headings trigger heading skips on `20/35` pages, `9/9` blogs (`362–522` words) and `12/13` treatment pages (`632–794` words) fall below editorial quality gates, and readability scores sit in the College / Post-Graduate difficulty bracket (`FRE 0.0–41.3`).
5. **Uncompressed Source Images & Missing AI Discovery Files (Warnings):** 3 clinic PNGs are `1.26–1.48 MB` on disk (25 files `>200 KB`), `/llms.txt` returns `404`, and `robots.txt` lacks explicit AI crawler directives.

### Chain-of-Thought Category Score Breakdown

Formula applied per `llm-audit-rubric.md`: `base_score = (positives / (positives + deficiencies)) * 100`, minus `-15` per verified Critical finding and `-5` per verified Warning finding (penalties capped at `-50`).

| Category | Weight | Positives vs Deficiencies | Base Score | Penalties Applied | Final Score | Weighted Contribution |
|---|---:|---|---:|---|---:|---:|
| Technical SEO | 25% | 7 pos / 2 def (0 Crit, 2 Warn, 1 Info) | 78 | -10 (2 Warnings) | **68 / 100** | 17.00 |
| Content Quality & E-E-A-T | 20% | 4 pos / 2 def (0 Crit, 2 Warn, 1 Info) | 67 | -10 (2 Warnings) | **57 / 100** | 11.40 |
| On-Page SEO | 15% | 8 pos / 5 def (1 Crit, 4 Warn, 1 Info) | 62 | -35 (1 Crit, 4 Warn) | **27 / 100** | 4.05 |
| Schema / Structured Data | 15% | 5 pos / 2 def (1 Crit, 1 Warn) | 71 | -20 (1 Crit, 1 Warn) | **51 / 100** | 7.65 |
| Performance & CWV | 10% | 5 pos / 1 def (0 Crit, 0 Warn, 1 Info)* | 83 | -5 (large asset/HTML note) | **78 / 100*** | 7.80 |
| Image Optimization | 10% | 3 pos / 1 def (0 Crit, 1 Warn) | 75 | -5 (1 Warning) | **70 / 100** | 7.00 |
| AI Search Readiness (GEO) | 5% | 3 pos / 1 def (0 Crit, 1 Warn) | 75 | -5 (1 Warning) | **70 / 100** | 3.50 |
| **Total Weighted Score** | **100%** | — | — | — | — | **58.4 → 58 / 100** |

*\*Environment Limitation:* Live field Core Web Vitals (`CrUX`: LCP, INP, CLS, TTFB) and Google PageSpeed Insights / Lighthouse scores could not be measured because the site is running pre-deployment on `localhost:3000`.

### Environment Limitations
- **Localhost Pre-Deployment Target:** Crawling, DOM parsing, JSON-LD validation, readability analysis, headers, `robots.txt`, `sitemap.xml`, and `/llms.txt` were executed against the compiled Next.js 16 production build locally (`http://127.0.0.1:3299`), while external script SSRF guards restricted `fetch_page.py`, `social_meta.py`, and `security_headers.py` from hitting loopback directly; equivalent evidence was captured directly from live HTTP responses and parsed via `parse_html.py`, `validate_schema.py`, and `readability.py` over all saved HTML snapshots.
- **Unavailable Live Production Signals:** SSL/TLS certificate chain, HSTS live enforcement, real-user CrUX field metrics, Google PageSpeed Insights mobile/desktop scores, Search Console index coverage, and live GBP external HTTP reachability remain unmeasured until deployment to `https://guptasdentistree.com`.

---

## B. Verified Findings Table (`finding_verifier.py`: 19 Verified, 0 Dropped)

| Severity | Category | Confidence | Finding | Evidence | Recommended Fix |
|---|---|---|---|---|---|
| **Critical** | On-Page SEO | Confirmed | `og:url` mismatches canonical URL on 34 of 35 pages | `src/app/layout.tsx` sets `openGraph.url: "https://guptasdentistree.com/"`, inherited by 25 inner pages; all 9 `/blog/[slug]/` routes omit `og:url` (`None`). | Set explicit `openGraph.url` matching `alternates.canonical` on every route and remove static root URL inheritance. |
| **Critical** | Schema / Structured Data | Confirmed | Restricted `FAQPage` JSON-LD emitted on 14 commercial clinic pages | `/` and 13 `/treatments/[slug]/` routes emit `@type: FAQPage`. Google restricts FAQ rich results to govt/authoritative health sites (Aug 2023). `validate_schema.py` also exits code `2` on `/` due to case-insensitive `"replace"` match in FAQ answer text. | Remove `FAQPage` JSON-LD from `src/app/page.tsx` and `src/app/treatments/[slug]/page.tsx` while keeping visible HTML FAQs. |
| **Warning** | Technical SEO | Confirmed | Missing HTTP security headers & `X-Powered-By` exposed | HTTP response on `/` includes `X-Powered-By: Next.js` and lacks `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `CSP`. | Set `poweredByHeader: false` and `async headers()` in `next.config.ts` (and enforce HSTS at host/CDN edge). |
| **Warning** | Technical SEO | Confirmed | Public footer links to disallowed `/admin/` across all 35 pages | `robots.txt` has `Disallow: /admin/`, yet `Footer.tsx` renders an internal link to `/admin/` on all 35 public pages (crawlers cannot read `/admin/`'s `noindex` tag when disallowed). | Remove the public `/admin/` link from `Footer.tsx`; keep `/admin/` bookmark-only with `noindex, nofollow`. |
| **Warning** | On-Page SEO | Confirmed | `26 / 35` `<title>` tags exceed `60` characters | Title lengths span `61–90` chars on 26 pages (worst: `/doctors/dr-ajay-gupta/` `90`, `/doctors/dr-nikita-gupta/` `85`, `/treatments/scaling-polishing-jaipur/` `81`). | Shorten brand suffix format and front-load treatment/doctor keywords within `50–60` chars. |
| **Warning** | On-Page SEO | Confirmed | `12 / 35` `<meta description>` tags outside `120–160` chars | 6 descriptions exceed `160` chars (`165–179`, e.g., `/treatments/` `179`, `/about-us/` `178`, `/` `170`) and 6 fall below `120` chars (`99–118`, e.g., `/terms-and-conditions/` `99`, `/patient-reviews/` `113`). | Edit all 12 meta descriptions to target `140–158` characters with clear location and booking CTAs. |
| **Warning** | On-Page SEO | Confirmed | Heading hierarchy skips on `20 / 35` pages via Footer `<h4>` tags | `/book-appointment/` jumps `H1→H4`; 5 hub/gallery pages jump `H1→H3` & `H2→H4`; 14 pages jump `H2→H4` because `Footer.tsx` uses `<h4>` for column titles. | Replace Footer `<h4>` labels with styled `<p>` elements and normalize hub section card heading levels. |
| **Warning** | On-Page SEO | Confirmed | `9` inner pages have weak internal link equity (`2–5` inbound links) | `Footer.tsx` uses `TREATMENTS.slice(0, 9)`, leaving 4 treatments (`complete-dentures`, `full-mouth-rehab`, `veneers`, `tooth-extraction`) at `2–5` inbound links and 5 blog posts at `2` inbound links. | Link all 13 treatments in footer/hub and add contextual cross-links between matching blog posts and treatment pages. |
| **Warning** | Content Quality & E-E-A-T | Confirmed | `9 / 9` blogs and `12 / 13` treatment pages fall under word-count gates | Blogs measure `362–522` words (gate: `1,500+`). 12 treatments measure `632–794` words (gate: `800+`; only implants hits `800`). `/about-us/` is `351` words (gate: `400+`). | Expand treatment pages to `900–1,200` words and top-funnel blog guides to `1,500+` words with clinical protocols, recovery steps, and local case scenarios. |
| **Warning** | Content Quality & E-E-A-T | Confirmed | Difficult patient readability across all `17` deep-audited pages | `readability.py` scores Flesch Reading Ease `0.0–41.3` and Flesch-Kincaid Grade `11.1–19.1` (`Extremely Difficult` / `Very Difficult`), with blog RCT averaging `25.5` words/sentence. | Break long clinical sentences into `12–16` word plain-English explanations (target Grade `7–9`, FRE `55+`). |
| **Warning** | Schema / Structured Data | Confirmed | `Dentist`, `Physician`, `MedicalProcedure`, and `Article` schemas miss key attributes | `Dentist` omits `@id`, `GeoCoordinates`, `hasMap`, `priceRange`, trailing slash on `url`, and contains UTM/share params in `sameAs`; `Article.publisher` omits `logo`; `MedicalProcedure.procedureType` uses `"Prosthodontics"` string; `WebSite` schema absent. | Add stable `@id` graph links (`#dentist`, `#website`, doctor `@id`), `GeoCoordinates`, clean `sameAs` URLs, `publisher.logo`, author credentials/URLs, and valid `MedicalProcedureType` enums. |
| **Warning** | Image Optimization | Confirmed | `25` source images in `public/images/` exceed `200 KB` (3 PNGs `1.26–1.48 MB`) | `clinic-tour-5.png` (`1,480.8 KB`), `clinic-tour-4.png` (`1,473.4 KB`), `clinic-tour-6.png` (`1,259.3 KB`), `daily-oral-care-flatlay.jpg` (`802.3 KB`), plus 21 others `>200 KB`; raster `logo.jpg`. | Convert clinic PNGs to compressed WebP/JPEG (`<150 KB`), re-encode large JPEGs (`q=80`), and convert logo to crisp SVG/WebP. |
| **Warning** | AI Search Readiness (GEO) | Confirmed | `/llms.txt` returns `404` and `robots.txt` lacks AI bot rules | `GET /llms.txt` → `404`; `robots.txt` contains only generic `User-Agent: *` without explicit directives for `OAI-SearchBot`, `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`. | Create `public/llms.txt` with clinic NAP, doctors, treatments, and canonical URLs; add explicit AI search/citation bot rules in `src/app/robots.ts`. |
| **Info** | On-Page SEO | Confirmed | `25` non-blog pages reuse generic `clinic-tour-7.jpg` for OG/Twitter | Doctor and treatment pages inherit default `/images/clinic/clinic-tour-7.jpg` instead of portrait/procedure imagery. | Pass route-specific `openGraph.images` and `twitter.images` in page metadata. |
| **Info** | Technical SEO | Confirmed | `sitemap.ts` outputs build-time `new Date()` for `26` non-blog URLs | Static, doctor, and treatment routes use `const now = new Date()` on generation rather than actual last-modified dates. | Assign true editorial revision dates per route/treatment record. |
| **Info** | Content Quality & E-E-A-T | Confirmed | Doctor bios lack visible DCI registration IDs & external clinical citations | Doctor pages show `BDS`/`MDS` degrees and `10+` years experience without Dental Council registration numbers or clinical citation links on blog posts. | Add verified State Dental Council registration numbers, `"Medically Reviewed"` stamps, and ADA/IDA/WHO reference links. |
| **Info** | Performance & CWV | Confirmed | Live CrUX/PSI unavailable on pre-deployment localhost | Homepage HTML is `244.7 KB` (`942` DOM nodes); `21/23` homepage `<img>` tags use Next.js `fill` layout mode (rely on parent aspect CSS). | Run mobile & desktop PageSpeed Insights + Search Console CWV immediately post-deploy (`LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`). |
| **Pass** | Technical SEO | Confirmed | `35 / 35` pages HTTP `200`, valid canonicals, trailing-slash & legacy redirects | `100%` crawlable URLs aligned 1:1 with `sitemap.xml`, `23` permanent legacy redirects configured, `lang="en"` & `viewport` intact. | Maintain parity in CI/build checks on deployment. |
| **Pass** | Image Optimization | Confirmed | `100%` image `alt` attribute compliance across `35 / 35` pages | `0` missing, `0` empty, `0` `<10` char, `0` `>125` char `alt` texts across all `200+` rendered `<img>` tags; AVIF/WebP pipeline active. | Keep descriptive clinical alt-text standard for new media uploads. |

---

## C. Detailed Section Evidence

### 1. Full 35-Page Audit Matrix

| Route | Status | Words | Title Len | Desc Len | H1 | Imgs (No-Alt) | Inbound | `og:url` Match | Schemas Emitted |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|
| `/` | 200 | 1,432 | 52 | **170** | 1 | 23 (0) | 170 | Yes | `Dentist`, `FAQPage` ⚠️ |
| `/about-us/` | 200 | **351** | **64** | **178** | 1 | 5 (0) | 69 | **No** (`/`) | `Dentist`, `BreadcrumbList` |
| `/doctors/` | 200 | **240** | **75** | **168** | 1 | 4 (0) | 70 | **No** (`/`) | `Dentist`, `BreadcrumbList` |
| `/doctors/dr-ajay-gupta/` | 200 | **313** | **90** | 144 | 1 | 3 (0) | 48 | **No** (`/`) | `Dentist`, `Physician`, `BreadcrumbList` |
| `/doctors/dr-nikita-gupta/` | 200 | **312** | **85** | 154 | 1 | 3 (0) | 48 | **No** (`/`) | `Dentist`, `Physician`, `BreadcrumbList` |
| `/treatments/` | 200 | **346** | **62** | **179** | 1 | 15 (0) | 50 | **No** (`/`) | `Dentist`, `BreadcrumbList` |
| `/treatments/dental-implants-jaipur/` | 200 | 800 | **77** | 153 | 1 | 10 (0) | 43 | **No** (`/`) | `Dentist`, `MedicalProcedure`, `FAQPage` ⚠️, `BreadcrumbList` |
| `/treatments/root-canal-treatment-jaipur/` | 200 | **794** | **71** | **165** | 1 | 10 (0) | 42 | **No** (`/`) | `Dentist`, `MedicalProcedure`, `FAQPage` ⚠️, `BreadcrumbList` |
| `/treatments/cosmetic-dentistry-jaipur/` | 200 | **687** | **63** | 150 | 1 | 10 (0) | 42 | **No** (`/`) | `Dentist`, `MedicalProcedure`, `FAQPage` ⚠️, `BreadcrumbList` |
| `/treatments/smile-makeover-jaipur/` | 200 | **704** | **71** | 137 | 1 | 10 (0) | 41 | **No** (`/`) | `Dentist`, `MedicalProcedure`, `FAQPage` ⚠️, `BreadcrumbList` |
| `/treatments/dental-crowns-bridges-jaipur/` | 200 | **729** | **68** | 128 | 1 | 10 (0) | 47 | **No** (`/`) | `Dentist`, `MedicalProcedure`, `FAQPage` ⚠️, `BreadcrumbList` |
| `/treatments/teeth-whitening-jaipur/` | 200 | **698** | **76** | 160 | 1 | 10 (0) | 39 | **No** (`/`) | `Dentist`, `MedicalProcedure`, `FAQPage` ⚠️, `BreadcrumbList` |
| `/treatments/dental-braces-jaipur/` | 200 | **675** | **73** | 141 | 1 | 10 (0) | 36 | **No** (`/`) | `Dentist`, `MedicalProcedure`, `FAQPage` ⚠️, `BreadcrumbList` |
| `/treatments/scaling-polishing-jaipur/` | 200 | **686** | **81** | 135 | 1 | 10 (0) | 45 | **No** (`/`) | `Dentist`, `MedicalProcedure`, `FAQPage` ⚠️, `BreadcrumbList` |
| `/treatments/dental-fillings-jaipur/` | 200 | **682** | **78** | 154 | 1 | 10 (0) | 42 | **No** (`/`) | `Dentist`, `MedicalProcedure`, `FAQPage` ⚠️, `BreadcrumbList` |
| `/treatments/complete-dentures-jaipur/` | 200 | **705** | **79** | 127 | 1 | 10 (0) | **5** | **No** (`/`) | `Dentist`, `MedicalProcedure`, `FAQPage` ⚠️, `BreadcrumbList` |
| `/treatments/full-mouth-rehabilitation-jaipur/` | 200 | **655** | **66** | 148 | 1 | 10 (0) | **5** | **No** (`/`) | `Dentist`, `MedicalProcedure`, `FAQPage` ⚠️, `BreadcrumbList` |
| `/treatments/veneers-jaipur/` | 200 | **632** | 59 | 135 | 1 | 10 (0) | **5** | **No** (`/`) | `Dentist`, `MedicalProcedure`, `FAQPage` ⚠️, `BreadcrumbList` |
| `/treatments/tooth-extraction-jaipur/` | 200 | **673** | **61** | 149 | 1 | 10 (0) | **2** | **No** (`/`) | `Dentist`, `MedicalProcedure`, `FAQPage` ⚠️, `BreadcrumbList` |
| `/smile-gallery/` | 200 | **164** | 50 | 155 | 1 | 12 (0) | 69 | **No** (`/`) | `Dentist`, `BreadcrumbList` |
| `/patient-reviews/` | 200 | **136** | 54 | **113** | 1 | 2 (0) | 69 | **No** (`/`) | `Dentist`, `BreadcrumbList` |
| `/blog/` | 200 | 478 | **63** | **166** | 1 | 11 (0) | 77 | **No** (`/`) | `Dentist`, `BreadcrumbList` |
| `/blog/when-do-you-need-root-canal-treatment/` | 200 | **522** | **79** | 159 | 1 | 6 (0) | 18 | **No** (`None`) | `Dentist`, `Article`, `BreadcrumbList` |
| `/blog/dental-implants-vs-dental-bridges/` | 200 | **515** | **64** | 146 | 1 | 6 (0) | 18 | **No** (`None`) | `Dentist`, `Article`, `BreadcrumbList` |
| `/blog/how-often-should-you-visit-a-dentist/` | 200 | **409** | **75** | 143 | 1 | 6 (0) | 18 | **No** (`None`) | `Dentist`, `Article`, `BreadcrumbList` |
| `/blog/what-causes-bleeding-gums/` | 200 | **412** | **74** | 140 | 1 | 6 (0) | 8 | **No** (`None`) | `Dentist`, `Article`, `BreadcrumbList` |
| `/blog/how-to-maintain-healthy-teeth-and-gums/` | 200 | **371** | 60 | **107** | 1 | 6 (0) | **2** | **No** (`None`) | `Dentist`, `Article`, `BreadcrumbList` |
| `/blog/dental-crowns-vs-dental-fillings/` | 200 | **390** | **73** | **118** | 1 | 6 (0) | **2** | **No** (`None`) | `Dentist`, `Article`, `BreadcrumbList` |
| `/blog/what-to-expect-during-your-first-dental-visit/` | 200 | **374** | **75** | 145 | 1 | 6 (0) | **2** | **No** (`None`) | `Dentist`, `Article`, `BreadcrumbList` |
| `/blog/common-dental-problems-and-their-prevention/` | 200 | **362** | **69** | **113** | 1 | 6 (0) | **2** | **No** (`None`) | `Dentist`, `Article`, `BreadcrumbList` |
| `/blog/complete-dentures-in-jaipur-when-do-you-need-them/` | 200 | **363** | **64** | 127 | 1 | 6 (0) | **2** | **No** (`None`) | `Dentist`, `Article`, `BreadcrumbList` |
| `/contact/` | 200 | 149 | 49 | 142 | 1 | 2 (0) | 68 | **No** (`/`) | `Dentist`, `BreadcrumbList` |
| `/book-appointment/` | 200 | 200 | 60 | 155 | 1 | 2 (0) | 156 | **No** (`/`) | `Dentist`, `BreadcrumbList` |
| `/privacy-policy/` | 200 | 183 | 44 | **110** | 1 | 2 (0) | 35 | **No** (`/`) | `Dentist`, `BreadcrumbList` |
| `/terms-and-conditions/` | 200 | 125 | 48 | **99** | 1 | 2 (0) | 34 | **No** (`/`) | `Dentist`, `BreadcrumbList` |

### 2. Technical SEO Details
- **HTTP Headers on `/`:** `Cache-Control: s-maxage=31536000`, `x-nextjs-prerender: 1`, `X-Powered-By: Next.js`, `Content-Length: 244718` (`244.7 KB` uncompressed). **Missing:** `Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
- **Robots (`robots.txt`, HTTP 200):**
  ```txt
  User-Agent: *
  Allow: /
  Disallow: /admin/
  Disallow: /api/

  Sitemap: https://guptasdentistree.com/sitemap.xml
  ```
- **Crawl-Budget Leak on `/admin/`:** Every public page links `/admin/` in the footer (`src/components/footer.tsx`) while `robots.txt` blocks `/admin/` (`src/app/admin/page.tsx` sets `robots: { index: false, follow: false }`, which bots cannot read while disallowed).
- **XML Sitemap (`src/app/sitemap.ts`):** Outputs all 35 public URLs cleanly (`200`), though non-blog entries share `lastModified = new Date()`.
- **Redirects (`next.config.ts`):** `trailingSlash: true` + `23` permanent legacy redirects (WordPress/previous site URLs → clean new Next.js routes).

### 3. Content Readability & E-E-A-T (`readability.py`, 17 Sampled Pages)

| Page | Body Words (Readability) | Flesch Reading Ease | Flesch-Kincaid Grade | Avg Sentence Length | Assessment |
|---|---:|---:|---:|---:|---|
| `/` | 890 | 15.6 | 15.2 | 16.8 | Extremely Difficult (post-grad) |
| `/about-us/` | 177 | 0.0 | 19.1 | 22.1 | Extremely Difficult (post-grad) |
| `/doctors/` | 88 | 8.6 | 17.5 | 22.0 | Extremely Difficult (post-grad) |
| `/doctors/dr-ajay-gupta/` | 184 | 2.8 | 18.6 | 23.0 | Extremely Difficult (post-grad) |
| `/doctors/dr-nikita-gupta/` | 187 | 13.9 | 17.1 | 23.4 | Extremely Difficult (post-grad) |
| `/treatments/` | 254 | 27.8 | 13.6 | 16.9 | Very Difficult (college) |
| `/treatments/dental-implants-jaipur/` | 605 | 19.9 | 16.0 | 22.4 | Extremely Difficult (post-grad) |
| `/treatments/root-canal-treatment-jaipur/` | 586 | 28.5 | 14.9 | 22.5 | Very Difficult (college) |
| `/treatments/teeth-whitening-jaipur/` | 505 | 13.8 | 16.6 | 21.0 | Extremely Difficult (post-grad) |
| `/smile-gallery/` | 86 | 5.4 | 16.8 | 17.2 | Extremely Difficult (post-grad) |
| `/patient-reviews/` | 91 | 29.7 | 12.9 | 15.2 | Very Difficult (college) |
| `/blog/` | 248 | 32.9 | 13.4 | 19.1 | Very Difficult (college) |
| `/blog/when-do-you-need-root-canal-treatment/` | 332 | 41.3 | 13.8 | **25.5** | Difficult (9th–12th grade) |
| `/contact/` | 67 | 27.8 | 12.7 | 13.4 | Very Difficult (college) |
| `/book-appointment/` | 43 | 40.8 | 11.1 | 14.3 | Difficult (9th–12th grade) |
| `/privacy-policy/` | 157 | 33.9 | 12.9 | 17.4 | Very Difficult (college) |
| `/terms-and-conditions/` | 107 | 21.1 | 14.7 | 17.8 | Very Difficult (college) |

### 4. Asset Audit (`public/images/` Files > 200 KB)

`public/images/` contains `35` `.jpg` files and `5` `.png` files. Top oversized source originals (served through Next.js Image Optimization `avif`/`webp`, but heavy at origin and larger than ideal for fast cold transforms):
- `clinic/clinic-tour-5.png` — **1,480.8 KB**
- `clinic/clinic-tour-4.png` — **1,473.4 KB**
- `clinic/clinic-tour-6.png` — **1,259.3 KB**
- `blog/daily-oral-care-flatlay.jpg` — **802.3 KB**
- `clinic/glass-bead-sterilizer.jpg` — **760.6 KB**
- `clinic/ultrasonic-instrument-cleaner.jpg` — **755.3 KB**
- `treatments/dental-implants-model.jpg` — **659.8 KB**
- `blog/first-dental-visit-welcome.jpg` — **633.8 KB**
- `treatments/smile-makeover-planning.jpg` — **586.5 KB**
- `blog/dental-checkup-calendar.jpg` — **583.9 KB**
- Plus 15 more files between `208.0 KB` and `573.3 KB` (including `doctors/dr-ajay-gupta.png` `363.0 KB` and `doctors/dr-nikita-gupta.png` `340.7 KB`).

*(Note: Also verified that `blog/dental-crowns-vs-dental-fillings/`, `blog/dental-implants-vs-dental-bridges/`, `blog/when-do-you-need-root-canal-treatment/`, and `blog/complete-dentures-in-jaipur-when-do-you-need-them/` reference `/images/treatments/...` or `/images/blog/...` banner artwork — none use doctor or clinic photography.)*

---

## D. Unknowns, False Positives & Verification Follow-Ups

1. **False Positive in `validate_schema.py`:** Home `/` Block 2 (`FAQPage`) returned exit code `2` with `Contains placeholder text: REPLACE` triggered by the clinical phrase *"replace your toothbrush every 3 months"* inside an FAQ answer. Removing `FAQPage` JSON-LD resolves both the restricted-schema policy issue and this validator collision.
2. **Post-Deployment Mandatory Checks:**
   - Run Google PageSpeed Insights (mobile & desktop) on `/`, `/treatments/dental-implants-jaipur/`, and `/blog/when-do-you-need-root-canal-treatment/` once deployed to verify **LCP ≤ 2.5s**, **INP ≤ 200ms**, and **CLS ≤ 0.1** (especially responsive `fill` image containers).
   - Verify live HTTPS enforcement, HSTS, security headers via securityheaders.com or `curl -I https://guptasdentistree.com/`.
   - Submit `https://guptasdentistree.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
   - Verify clean social link unfurls in Meta Sharing Debugger (`og:url`, `og:image`, `og:title`) once `og:url` overrides are deployed.

---

**Audit Action Plan:** See [ACTION-PLAN.md](file:///d:/Gupta%20Dentistree%20Website/ACTION-PLAN.md) for the prioritized step-by-step fix roadmap.
