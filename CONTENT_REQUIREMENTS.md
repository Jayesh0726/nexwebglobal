# Nexwebglobal — Website Content Requirements Checklist

> **Purpose:** This document lists every piece of **actual business content, copy, metadata, imagery, link, and configuration** required to replace all current dummy, fictional, and preview placeholder data across the entire Nexwebglobal website (**24 active routes + 404 page**).
>
> **How to use this document:** Review each section, fill in the **Required Actual Content** column/fields, attach final image files, and check off each item (`[x]`) once finalized and approved for production launch.

---

## Table of Contents

1. [Site Map & Overview of Current Placeholder Status](#1-site-map--overview-of-current-placeholder-status)
2. [Global Brand Identity, Contact Details & Social Media Links](#2-global-brand-identity-contact-details--social-media-links)
3. [Global SEO, Domain & Brand Visual Assets](#3-global-seo-domain--brand-visual-assets)
4. [Header & Mobile Navigation](#4-header--mobile-navigation)
5. [Footer Content, Links & Social Media](#5-footer-content-links--social-media)
6. [Homepage (`/`) — All 11 Sections](#6-homepage---all-11-sections)
7. [Services Overview (`/services`) & All 7 Individual Service Pages](#7-services-overview-services--all-7-individual-service-pages)
8. [Selected Work (`/work`) & All 6 Individual Project Case Study Pages](#8-selected-work-work--all-6-individual-project-case-study-pages)
9. [Products / SaaS (`/products`) & All 3 Individual Product Pages](#9-products--saas-products--all-3-individual-product-pages)
10. [About / Studio Page (`/about`)](#10-about--studio-page-about)
11. [Contact Page (`/contact`), Inquiry Form & Email Integration](#11-contact-page-contact-inquiry-form--email-integration)
12. [Legal Pages (`/privacy`, `/terms`) & 404 Page](#12-legal-pages-privacy-terms--404-page)
13. [Master Image, Icon & Media Asset Checklist](#13-master-image-icon--media-asset-checklist)
14. [Pre-Launch Cleanup: Dummy / Preview Disclaimers to Remove](#14-pre-launch-cleanup-dummy--preview-disclaimers-to-remove)

---

## 1. Site Map & Overview of Current Placeholder Status

| Area | Route(s) | Source File(s) | Current Status |
| --- | --- | --- | --- |
| Global Head / SEO / Domain | All routes | `index.html`, `src/data/metadata.js`, `scripts/prerender.mjs` | Provisional domain (`https://nexwebglobal.com`), preview meta descriptions |
| Header & Mobile Menu | Global | `src/components/layout/Header.jsx` | Generic studio copy; verify final nav labels & CTA |
| Footer | Global | `src/components/layout/Footer.jsx` | Only 4 of 7 services linked; **no social media links, email, phone, or address** |
| Homepage | `/` | `src/components/home/*.jsx` | Generic copy; references fictional projects, fictional SaaS demos, and AI hero artwork |
| Services Overview | `/services` | `src/pages/InnerPages.jsx`, `src/data/services.js` | Draft copy; needs confirmation of exact offerings |
| 7 Service Detail Pages | `/services/:slug` | `src/data/services.js`, `src/pages/InnerPages.jsx` | Generic copy; uses **fictional project visuals & Unsplash photos** |
| Selected Work Overview | `/work` | `src/pages/InnerPages.jsx`, `src/data/projects.js` | **100% fictional concepts** (`demoOnly: true`) |
| 6 Project Detail Pages | `/work/:slug` | `src/data/projects.js`, `src/pages/InnerPages.jsx`, `src/components/portfolio/ProjectVisual.jsx` | **100% fictional projects**, stock Unsplash photos, fake names (`Alex Morgan`) |
| Products Overview | `/products` | `src/pages/InnerPages.jsx`, `src/data/products.js` | **100% fictional SaaS concepts** (`demoOnly: true`) |
| 3 Product Detail Pages | `/products/:slug` | `src/data/products.js`, `src/components/products/Dashboard.jsx`, `src/pages/InnerPages.jsx` | **100% fictional interactive demos**, hardcoded dummy metrics (`Alex Lee`, `$48,250`) & identical generic feature descriptions |
| About / Studio | `/about` | `src/pages/InnerPages.jsx`, `src/data/technologies.js` | Generic philosophy copy; **no real company story, team/founders, location, or credentials** |
| Contact & Inquiry Form | `/contact` | `src/pages/InnerPages.jsx`, `src/components/contact/ContactForm.jsx`, `server/inquiries.mjs` | **No email/phone/address**; form saves to local demo JSONL file and **does not send email** |
| Privacy Policy & Terms | `/privacy`, `/terms` | `src/pages/InnerPages.jsx` | Marked **`PREVIEW DRAFT`**; legally incomplete for commercial launch |
| 404 Page | `/404` | `src/pages/InnerPages.jsx` | Generic copy; review before launch |

---

## 2. Global Brand Identity, Contact Details & Social Media Links

Currently, the site has **no verified legal entity, business email, phone number, office address, or social media links**. All of the following must be confirmed and provided.

### 2.1 Company & Brand Details

- [ ] **Official Brand / Display Name:** *(Currently: `Nexwebglobal` / `nexwebglobal✳`)* → `[Provide here]`
- [ ] **Registered Legal Entity Name:** *(For Copyright, Privacy Policy, and Terms — e.g., Nexwebglobal Technologies Pvt. Ltd.)* → `[Provide here]`
- [ ] **Primary Brand Tagline:** *(Currently: `Thoughtful design. Powerful engineering.`)* → `[Provide here]`
- [ ] **Short Company Bio (1–2 sentences for SEO & footer):** → `[Provide here]`
- [ ] **Year Founded:** → `[Provide here]`
- [ ] **Company Registration / CIN / GSTIN (if displaying publicly or in legal docs):** → `[Provide here / N/A]`

### 2.2 Official Contact Information

- [ ] **Primary General / Sales Email:** *(e.g., `hello@nexwebglobal.com`)* → `[Provide here]`
- [ ] **Support / Client Inquiry Email (if separate):** → `[Provide here]`
- [ ] **Privacy / Legal Email:** *(e.g., `privacy@nexwebglobal.com` or `legal@nexwebglobal.com`)* → `[Provide here]`
- [ ] **Official Phone Number(s):** *(Include country code)* → `[Provide here]`
- [ ] **WhatsApp Business Link / Number (if applicable):** → `[Provide here]`
- [ ] **Registered / Studio Office Address:** *(Street, City, State, Postal Code, Country)* → `[Provide here]`
- [ ] **Working Days, Business Hours & Timezone:** *(e.g., Mon–Fri, 10:00 AM – 7:00 PM IST)* → `[Provide here]`
- [ ] **Expected Inquiry Response SLA:** *(e.g., "Within 1 business day" / "Within 24 hours")* → `[Provide here]`
- [ ] **Booking / Discovery Call Link (Optional — Calendly / Cal.com / Google Calendar):** → `[Provide here / N/A]`

### 2.3 Social Media Links

> Currently **zero social media links** exist on the website. Provide all official URLs and confirm where they should appear (Footer, Contact Page, About Page, and SEO Schema `sameAs`).

| Platform | Required? | Official Profile URL | Handle / Display Text |
| --- | --- | --- | --- |
| **LinkedIn** | [ ] Yes / [ ] No | `https://www.linkedin.com/company/...` | `[Provide here]` |
| **Instagram** | [ ] Yes / [ ] No | `https://www.instagram.com/...` | `[Provide here]` |
| **X (Twitter)** | [ ] Yes / [ ] No | `https://x.com/...` | `[Provide here]` |
| **GitHub** | [ ] Yes / [ ] No | `https://github.com/...` | `[Provide here]` |
| **Dribbble** | [ ] Yes / [ ] No | `https://dribbble.com/...` | `[Provide here]` |
| **Behance** | [ ] Yes / [ ] No | `https://www.behance.net/...` | `[Provide here]` |
| **YouTube** | [ ] Yes / [ ] No | `https://www.youtube.com/@...` | `[Provide here]` |
| **Facebook** | [ ] Yes / [ ] No | `https://www.facebook.com/...` | `[Provide here]` |
| **Clutch / GoodFirms / Google Business Profile** | [ ] Yes / [ ] No | `[Profile URL]` | `[Provide here]` |

---

## 3. Global SEO, Domain & Brand Visual Assets

Source files: `index.html`, `scripts/prerender.mjs`, `src/data/metadata.js`, `src/components/ui/index.jsx`, `public/favicon.svg`.

### 3.1 Domain & Technical SEO

- [ ] **Confirmed Production Domain (`SITE_URL`):** *(Currently provisional default: `https://nexwebglobal.com` — used for canonical URLs, `sitemap.xml`, `robots.txt`, and `og:url`)* → `[Provide exact https:// domain]`
- [ ] **Default Site Meta Title (`index.html`):** *(Currently: `Nexwebglobal — Digital Engineering Studio`)* → `[Provide here (50–60 chars)]`
- [ ] **Default Site Meta Description (`index.html`):** *(Currently: `Thoughtful websites, powerful web and mobile applications, and SaaS products. Nexwebglobal brings design and engineering together to move your business forward.`)* → `[Provide here (140–160 chars)]`
- [ ] **Open Graph Site Name (`og:site_name`):** *(Currently: `Nexwebglobal`)* → `[Provide here]`
- [ ] **Twitter/X Handle (`twitter:site` / `twitter:creator`):** *(Currently omitted)* → `[Provide @handle or N/A]`
- [ ] **Analytics / Verification Tags (Optional):** Google Analytics 4 ID, Google Search Console verification code, Plausible/PostHog, Meta Pixel *(Note: must be disclosed in `/privacy` if added)* → `[Provide here / None]`

### 3.2 Brand Logos, Favicons & Social Share Graphics

- [ ] **Primary Brand Logo — Dark version (for light backgrounds):** SVG preferred *(Currently inline `N` icon + `nexwebglobal✳` in `src/components/ui/index.jsx`)*
- [ ] **Primary Brand Logo — Light version (for dark footer background):** SVG preferred
- [ ] **Logo Mark / Monogram only (for small spaces / mobile menu):** SVG preferred
- [ ] **Favicon Set:**
  - `public/favicon.svg` *(Currently orange square `#ff5722` with white `N`)* — Keep or replace?
  - Optional: `favicon.ico` (32×32), `apple-touch-icon.png` (180×180), `site.webmanifest`
- [ ] **Default Open Graph / Social Preview Image (`og:image` & `twitter:image`):**
  - *Current:* Reuses `/assets/images/hero/hero-main.webp` (1536×1024)
  - *Required:* Branded social card image (**1200 × 630 px**, PNG/WebP/JPG) with brand logo/tagline for clean WhatsApp, LinkedIn, Slack, and X link previews.
- [ ] **Brand Accent / Theme Color (`meta name="theme-color"`):** *(Currently `#f7f7f5` surface, `#ff5722` orange accent)* — Confirm or provide updated hex codes.

---

## 4. Header & Mobile Navigation

Source file: `src/components/layout/Header.jsx`.

| Element | Current Placeholder / Draft Content | Required Actual Content / Decision |
| --- | --- | --- |
| **Nav Link 1** | `Home` → `/` | `[Confirm or edit]` |
| **Nav Link 2** | `Services` → `/services` | `[Confirm or edit]` |
| **Nav Link 3** | `Our work` → `/work` | `[Confirm or edit]` |
| **Nav Link 4** | `Products` → `/products` | `[Keep, rename, or remove if no real products yet?]` |
| **Nav Link 5** | `Studio` → `/about` | `[Confirm "Studio" or rename to "About"?]` |
| **Any Additional Nav Links?** | *(None — e.g., Pricing, Blog, Careers)* | `[Confirm if any new pages needed]` |
| **Desktop Header CTA Button** | `Start a project` → `/contact` | `[Confirm text & link]` |
| **Mobile Menu Header Eyebrow** | `A little exploration.` / `NEX / MENU` | `[Confirm or edit]` |
| **Mobile Menu Primary CTA** | `Let’s build something.` → `/contact` | `[Confirm or edit]` |
| **Mobile Menu Bottom Tagline** | `Thoughtful design. Powerful engineering.` + `N↗` | `[Confirm or edit]` |

---

## 5. Footer Content, Links & Social Media

Source file: `src/components/layout/Footer.jsx`.

### 5.1 Footer Editorial & CTA Copy

| Element | Current Placeholder / Draft Content | Required Actual Content |
| --- | --- | --- |
| **Top Eyebrow** | `A good place to begin` | `[Confirm or edit]` |
| **Back to Top Label** | `Back to top` | `[Confirm or edit]` |
| **Primary Footer CTA Headline** | `Let’s make the next move.` → `/contact` | `[Confirm or edit]` |
| **Aside Paragraph (next to orbit)** | `Ambitious ideas. Thoughtful design. A little momentum goes a long way.` | `[Confirm or edit]` |
| **Studio Column Tagline** | `Independent thinking. Connected experiences.` | `[Confirm or edit]` |
| **Availability Status Pill** | `Open to conversations` → `/contact` | `[e.g., "Accepting Q2 projects" / "Available for new projects"]` |
| **Right CTA Column Label** | `Something in mind?` | `[Confirm or edit]` |
| **Right CTA Column Copy** | `Big idea or early spark, let’s see where it can go.` | `[Confirm or edit]` |
| **Right CTA Link** | `Start a conversation` → `/contact` | `[Confirm or edit]` |
| **Oversized Footer Wordmark** | `nexwebglobal✳` | `[Confirm exact casing/symbol]` |
| **Copyright Line** | `© {year} Nexwebglobal.` | `[e.g., "© 2026 Nexwebglobal Technologies Pvt. Ltd. All rights reserved."]` |
| **Bottom Sign-off Line** | `Made with intention. Moving forward.` | `[Confirm, replace with studio location, or edit]` |

### 5.2 Footer Navigation Columns (Audit & Gaps)

- [ ] **Column 1 — `Explore / 01` Links:**
  - Currently: `Our services` (`/services`), `Selected work` (`/work`), `Our products` (`/products`), `The studio` (`/about`)
  - *Review:* Should `Contact` (`/contact`), `FAQ` (`/#faq`), `Process`, `Careers`, or `Blog` be added? Should `Our products` stay or be removed?
- [ ] **Column 2 — `What we do / 02` Links:**
  - Currently lists **only 4 of 7 services**:
    - `Websites` (`/services/website-development`)
    - `Web applications` (`/services/web-applications`)
    - `Mobile applications` (`/services/mobile-applications`)
    - `SaaS engineering` (`/services/saas-development`)
  - *Missing from Footer:*
    - `UI/UX & Product Design` (`/services/ui-ux-design`)
    - `AI Integration & Business Automation` (`/services/ai-automation`)
    - `Cloud Infrastructure & DevOps` (`/services/cloud-devops`)
  - *Decision:* `[Confirm exact list of service links to show in the footer]`
- [ ] **Column / Block — Direct Contact Info (Currently Missing):**
  - Email address (`mailto:`), Phone/WhatsApp (`tel:`), Office City/Address → `[Confirm what to display in footer]`
- [ ] **Column / Bar — Social Media Links (Currently Missing):**
  - Provide confirmed URLs from Section 2.3 and confirm display style (text links vs. icon buttons).
- [ ] **Bottom Bar Legal Links:**
  - Currently: `Privacy` (`/privacy`), `Terms` (`/terms`)
  - *Review:* Do you also need `Cookie Policy`, `Refund / Cancellation Policy`, or `Security`? → `[Confirm]`

---

## 6. Homepage (`/`) — All 11 Sections

Source files: `src/components/home/*.jsx`, `src/data/*.js`.

### 6.0 Homepage SEO Metadata

- [ ] **Page Title (`<title>`):** *(Current: `Nexwebglobal — Design-led digital engineering`)* → `[Provide here]`
- [ ] **Meta Description:** *(Current: `Thoughtful design and reliable engineering for websites, web applications, mobile products, and SaaS platforms. Build your next digital product with Nexwebglobal.`)* → `[Provide here]`
- [ ] **OG Image:** *(Current: `/assets/images/hero/hero-main.webp`)* → `[Provide or confirm]`

### 6.1 Section 1 — Hero (`HeroSection.jsx`)

- [ ] **Top-Left Eyebrow:** *(Current: `Digital products. Thoughtful engineering.`)* → `[Provide here]`
- [ ] **Top-Right Pill / Location Text:** *(Current: `Built with purpose. Made to move.` — can display real location/availability)* → `[Provide here]`
- [ ] **Main H1 Headline (keep concise, 3 short lines for layout):** *(Current: `We build digital experiences that move businesses forward.` — word `move` has animated underline)* → `[Provide here]`
- [ ] **Hero Supporting Paragraph (1–2 sentences):** *(Current: `Thoughtful websites, powerful applications, and SaaS products. From your first idea to what comes next.`)* → `[Provide here]`
- [ ] **Primary CTA Button:** *(Current: `Start a project` → `/contact`)* → `[Provide here]`
- [ ] **Secondary Link:** *(Current: `Explore our work` → `/work`)* → `[Provide here]`
- [ ] **Hero Main Image (Desktop & Mobile):**
  - *Current:* AI-generated chrome/orange 3D sculpture (`hero-main.webp` 1536×1024 & `hero-main-mobile.webp` 768×512)
  - *Decision:* Keep existing 3D sculpture OR provide custom hero visual/photography/3D artwork (**Desktop: 1536×1024 px 3:2 WebP, Mobile: 768×512 px 3:2 WebP** + descriptive `alt` text).
- [ ] **Hero Image Overlay Labels:**
  - Top bar: *(Current: `NEX / THE INTERSECTION OF DESIGN & TECHNOLOGY`)* → `[Provide here]`
  - Bottom-left caption: *(Current: `Ideas into impact.`)* → `[Provide here]`
  - Bottom-right tag: *(Current: `EXPLORATION 001 / FORM. FUNCTION. FORWARD.`)* → `[Provide here]`
- [ ] **Hero Footnote Strip (3 items):**
  - Left: *(Current: `Independent thinking. Connected expertise.`)* → `[Provide here]`
  - Center specialties: *(Current: `WEBSITES · APPLICATIONS · SAAS PRODUCTS`)* → `[Provide here]`
  - Right index/year: *(Current: `01 — 12`)* → `[Provide here]`

### 6.2 Section 2 — Core Capabilities Strip (`CapabilitiesSection.jsx`)

4 highlight cards displayed directly below the hero. Confirm title, 1-sentence description, and destination link for each:

| # | Current Title | Current Description | Target URL | Required Actual Content |
| --- | --- | --- | --- | --- |
| `01` | Digital experiences | Distinctive websites that turn a first impression into a lasting connection. | `/services/website-development` | `[Confirm / edit]` |
| `02` | Web applications | Powerful, intuitive platforms that make complex work feel simple. | `/services/web-applications` | `[Confirm / edit]` |
| `03` | Mobile products | Thoughtful iOS and Android experiences, made for life on the move. | `/services/mobile-applications` | `[Confirm / edit]` |
| `04` | SaaS engineering | From first prototype to a product your customers grow with. | `/services/saas-development` | `[Confirm / edit]` |

### 6.3 Section 3 — About Studio Preview (`AboutSection.jsx`)

- [ ] **Section Label:** *(Current: `A little about us /01`)* → `[Confirm / edit]`
- [ ] **Left Visual Graphic Captions:**
  - Top: *(Current: `NEX STUDIO / THINKING IN SYSTEMS`)* → `[Confirm / edit]`
  - Nodes: *(Current: `Thoughtful design.` & `Purposeful engineering.`)* → `[Confirm / edit]`
  - Bottom: *(Current: `A SHARED VISION. A CONNECTED PROCESS.`)* → `[Confirm / edit]`
- [ ] **Heading (H2):** *(Current: `Good design. Strong engineering. Better together.`)* → `[Provide here]`
- [ ] **Paragraph 1:** *(Current: `We combine thoughtful design with engineering that works in the real world...`)* → `[Provide actual positioning copy]`
- [ ] **Paragraph 2:** *(Current: `At Nexwebglobal, we bring strategy, design, and development into one connected process...`)* → `[Provide actual studio summary]`
- [ ] **Link Label:** *(Current: `Get to know the studio` → `/about`)* → `[Confirm / edit]`

### 6.4 Section 4 — Services Accordion Preview (`ServicesSection.jsx`)

- [ ] **Section Label:** *(Current: `What we do /02`)* → `[Confirm / edit]`
- [ ] **Heading (H2):** *(Current: `From what if. To what’s next.`)* → `[Provide here]`
- [ ] **Subheading:** *(Current: `Design, build, and go beyond. The expertise to bring your vision to life.`)* → `[Provide here]`
- [ ] **7 Services List:** Populated from `src/data/services.js` (see **Section 7** for full list).
- [ ] **7 Accordion Preview Visuals (Left Panel):**
  - *Current:* Cycles through 7 fictional `ProjectVisual` mockups (`commerce`, `flowdesk`, `mobile`, `hrms`, `studio`, `analytics`, `finance`).
  - *Required:* Provide **7 real preview images/mockups** (one per service — recommended **1200×900 px 4:3 WebP**) + caption text (currently `CONNECTED EXPERTISE`).

### 6.5 Section 5 — Selected Work Preview (`SelectedWorkSection.jsx`)

- [ ] **Section Label:** *(Current: `Selected explorations /03` — rename to `Selected work /03` for real projects)* → `[Provide here]`
- [ ] **Heading (H2):** *(Current: `Ideas made tangible.`)* → `[Provide here]`
- [ ] **Subheading & Link:** *(Current: `A glimpse of what we can build together.` / `Explore all work` → `/work`)* → `[Provide here]`
- [ ] **Featured Projects Grid (6 cards):** Populated from `src/data/projects.js` (see **Section 8**).
- [ ] **Card Badge:** Currently appends `/ CONCEPT` to every category — **remove** for real client projects (replace with launch year, e.g., `/ 2026`, or client industry).
- [ ] **Bottom Note:** Currently says *"All projects shown are fictional concepts created to demonstrate our capabilities."* — **Remove or replace** with a real studio note (e.g., NDA portfolio notice or client count).

### 6.6 Section 6 — Products / SaaS Showcase (`ProductsSection.jsx`)

- [ ] **Strategic Decision Required:** Will Nexwebglobal showcase **real in-house SaaS products / white-label accelerators**, OR should this section be repurposed (e.g., into **Client Testimonials / Industries Served / Featured Solutions**) or hidden until real products launch?
- [ ] **Section Label:** *(Current: `Our product playground /04`)* → `[Provide here]`
- [ ] **Heading (H2):** *(Current: `Complex workflows. Beautifully simplified.`)* → `[Provide here]`
- [ ] **Subheading:** *(Current: `Digital products built around real business needs. Explore the possibilities with our interactive SaaS concepts.`)* → `[Provide here]`
- [ ] **Product Tabs & Content:** Populated from `src/data/products.js` and `Dashboard.jsx` (see **Section 9**).
- [ ] **Badge Copy:** Currently `CONCEPT PRODUCT / INTERACTIVE DEMO` — replace with actual product status (e.g., `LIVE PRODUCT`, `BETA`, `CUSTOMIZABLE PLATFORM`).

### 6.7 Section 7 — Process (`ProcessSection.jsx`)

- [ ] **Section Label:** *(Current: `How we get there /05`)* → `[Confirm / edit]`
- [ ] **Heading (H2):** *(Current: `From first thought. To real-world launch.`)* → `[Confirm / edit]`
- [ ] **Subheading:** *(Current: `A clear path. A shared vision. No black boxes along the way.`)* → `[Confirm / edit]`
- [ ] **4 Process Steps (confirm your actual workflow):**
  - `01` **Discover** — Subtitle: `The right questions first.` | Description: `[Confirm or provide actual discovery process]`
  - `02` **Design** — Subtitle: `Clarity takes shape.` | Description: `[Confirm or provide actual design process]`
  - `03` **Build** — Subtitle: `Ideas become real.` | Description: `[Confirm or provide actual engineering & QA process]`
  - `04` **Launch** — Subtitle: `Ready for what’s next.` | Description: `[Confirm or provide actual deployment & support process]`

### 6.8 Section 8 — Technology Stack (`TechnologySection.jsx` & `src/data/technologies.js`)

- [ ] **Section Label:** *(Current: `Behind the experience /06`)* → `[Confirm / edit]`
- [ ] **Heading (H2):** *(Current: `The right tools. For the right problem.`)* → `[Confirm / edit]`
- [ ] **Intro Paragraph:** *(Current: `Technology is a means to an outcome...`)* → `[Confirm / edit]`
- [ ] **Bottom Label:** *(Current: `AN ILLUSTRATIVE ENGINEERING TOOLKIT` — change to `OUR CORE ENGINEERING STACK` or similar)* → `[Provide here]`
- [ ] **Actual Technologies Used by Your Team (`src/data/technologies.js`):** *(Also rendered on `/about`)*

| # | Category | Current Placeholder List | Actual Technologies to List |
| --- | --- | --- | --- |
| `01` | Frontend | React, Next.js, TypeScript | `[e.g., React, Next.js, TypeScript, Tailwind CSS, Vue...]` |
| `02` | Backend | Node.js, Express, REST APIs | `[e.g., Node.js, Python, Django, FastAPI, NestJS, GraphQL...]` |
| `03` | Databases | PostgreSQL, MySQL, MongoDB | `[e.g., PostgreSQL, MySQL, MongoDB, Redis, Supabase...]` |
| `04` | Mobile | React Native, Expo | `[e.g., React Native, Flutter, Swift, Kotlin, Expo...]` |
| `05` | Infrastructure | AWS, Docker, CI/CD | `[e.g., AWS, GCP, Azure, Vercel, Docker, Kubernetes, GitHub Actions...]` |
| `06` *(Optional)* | AI / CMS / E-commerce | *(Not listed yet)* | `[e.g., OpenAI/Gemini APIs, Shopify, Sanity, Strapi, Stripe, Razorpay...]` |

### 6.9 Section 9 — Why Us / Studio Principles (`WhyUsSection.jsx`)

- [ ] **Section Label:** *(Current: `The way we work /07`)* → `[Confirm / edit]`
- [ ] **Heading (H2):** *(Current: `Care is in the code.`)* → `[Confirm / edit]`
- [ ] **Subheading & Link:** *(Current: `We’re here to build something that matters...` / `Our approach` → `/about`)* → `[Confirm / edit]`
- [ ] **4 Core Differentiators / Principles:**
  - `01` *Current:* `One team, from idea to impact.` → `[Confirm or provide your real differentiator #1]`
  - `02` *Current:* `Your business sets the brief.` → `[Confirm or provide your real differentiator #2]`
  - `03` *Current:* `Built for the long run.` → `[Confirm or provide your real differentiator #3]`
  - `04` *Current:* `The details are the experience.` → `[Confirm or provide your real differentiator #4]`

### 6.10 Section 10 — FAQs (`FAQSection.jsx` & `src/data/faqs.js`)

- [ ] **Section Label:** *(Current: `A few good questions /08`)* → `[Confirm / edit]`
- [ ] **Heading (H2):** *(Current: `Good things start with clarity.`)* → `[Confirm / edit]`
- [ ] **Subheading & Link:** *(Current: `Have something else on your mind?` / `Let’s talk it through` → `/contact`)* → `[Confirm / edit]`
- [ ] **Actual FAQ Questions & Answers (`src/data/faqs.js`):**
  1. `What types of projects does Nexwebglobal build?` → `[Review & confirm answer]`
  2. `Can you develop both websites and mobile applications?` → `[Review & confirm answer]`
  3. `Do you build SaaS products?` → **MUST EDIT:** *Currently says "The products shown here are fictional demonstration concepts..."* → `[Provide real answer]`
  4. `Can you work with an existing application?` → `[Review & confirm answer]`
  5. `Do you provide deployment and maintenance?` → `[Review & confirm actual AMC/support/SLA terms]`
  6. `How does the project discovery process work?` → `[Review & confirm answer]`
  7. *(Recommended additions)* Typical project timelines, pricing/engagement models (fixed-scope vs. dedicated retainer), IP ownership & NDA policy, international/timezone collaboration → `[Add any extra FAQs]`

### 6.11 Section 11 — Bottom Contact CTA (`ContactCTA.jsx`)

- [ ] **Eyebrow:** *(Current: `Good things start with a conversation`)* → `[Confirm / edit]`
- [ ] **Main Headline:** *(Current: `Have an idea worth building?`)* → `[Confirm / edit]`
- [ ] **Supporting Copy:** *(Current: `Tell us what you’re working on. Let’s find the right way forward, together.`)* → `[Confirm / edit]`
- [ ] **CTA Link:** *(Current: `Start a project` → `/contact`)* → `[Confirm / edit]`

---

## 7. Services Overview (`/services`) & All 7 Individual Service Pages

Source files: `src/data/services.js`, `src/pages/InnerPages.jsx` (`ServicesPage`, `ServiceDetail`), `src/components/services/ServiceMotionIcon.jsx`.

### 7.1 Services Overview Page (`/services`)

- [ ] **SEO Title:** *(Current: `Our Services — Nexwebglobal`)* → `[Provide here]`
- [ ] **SEO Meta Description:** *(Current: `Website development, custom web applications, mobile apps, SaaS engineering, product design, automation, and cloud services.`)* → `[Provide here]`
- [ ] **Hero Eyebrow:** *(Current: `OUR CAPABILITIES`)* → `[Confirm / edit]`
- [ ] **Hero H1 Headline:** *(Current: `One idea. Every possibility.`)* → `[Confirm / edit]`
- [ ] **Hero Description:** *(Current: `From the first sketch to the final release, we connect design and engineering to build digital products with purpose.`)* → `[Confirm / edit]`
- [ ] **Confirm Service Lineup:** Are all 7 services below accurate, or should any be added (e.g., E-commerce, SEO/Digital Marketing, Maintenance/Support) or removed?
- [ ] **Animated Service Icons (`ServiceMotionIcon.jsx`):** Currently 7 custom animated SVG line icons exist (one per service). Confirm whether to keep them as-is or update.
- [ ] **Bottom Split Philosophy Section:**
  - Eyebrow: `CONNECTED BY DESIGN` | Heading: `Good work happens between disciplines.`
  - Lead paragraph & body paragraph → `[Confirm or provide actual copy]`
- [ ] **Page CTA Block:** Heading (`Something in mind?`), text, button (`Start a Project`).

---

### 7.2 Individual Service Pages (`/services/:slug` — All 7 Pages)

Every individual service page requires the following structured content block:

- **SEO:** `<title>`, `<meta name="description">`, optional custom `og:image`
- **Hero:** Eyebrow (`CAPABILITY / 0X`), Full Title, Short Title (for breadcrumb & nav), Hero Description (1–2 sentences), CTA Button text
- **Featured Hero Visual (CRITICAL — currently uses fictional project mockups!):** Real high-res showcase image/mockup (**1600 × 1000 px**, WebP/PNG) + `alt` text + real caption *(replaces `"Illustrative product concept · Nexwebglobal"`)*
- **Approach Section:** Section heading, Lead Approach paragraph (`approach`), Supporting paragraph, Service Sub-tags (3–5 pills)
- **Deliverables List (`01`–`04+`):** Concrete, real deliverables clients actually receive
- **Related Real Case Studies:** 1–2 real projects from `/work` that demonstrate this service
- **Optional Enrichments (Recommended):** Typical timeline, ideal client fit, specific technologies for this service

---

#### Service 01: Website Design & Development (`/services/website-development`)
- [ ] **SEO Title & Meta Description:** *(Current title: `Website Design & Development — Nexwebglobal`)* → `[Provide here]`
- [ ] **Title & Short Title:** *(Current: `Website Design & Development` / `Websites`)* → `[Confirm / edit]`
- [ ] **Hero Description:** *(Current: `Distinctive websites that make your business easier to discover, understand, and choose.`)* → `[Provide here]`
- [ ] **Sub-service Tags (3–5):** *(Current: `Corporate websites`, `E-commerce`, `Headless CMS`)* → `[Provide here]`
- [ ] **Featured Visual Image & Caption:** *(Currently shows fictional `Studio North` Unsplash building photo)* → `[Provide real website showcase image + alt text + caption]`
- [ ] **Approach Paragraph:** *(Current draft in `src/data/services.js` lines 10)* → `[Provide actual process & value proposition]`
- [ ] **Deliverables List (4–6 items):** *(Currently 4 generic bullets)* → `[Provide actual deliverables]`
- [ ] **Related Work Slugs (1–2 real projects):** → `[List project slugs]`

#### Service 02: Web Application Development (`/services/web-applications`)
- [ ] **SEO Title & Meta Description:** *(Current title: `Web Application Development — Nexwebglobal`)* → `[Provide here]`
- [ ] **Title & Short Title:** *(Current: `Web Application Development` / `Web applications`)* → `[Confirm / edit]`
- [ ] **Hero Description:** *(Current: `Purpose-built software that turns complex business workflows into clear, useful everyday tools.`)* → `[Provide here]`
- [ ] **Sub-service Tags (3–5):** *(Current: `Custom platforms`, `Dashboards`, `API integrations`)* → `[Provide here]`
- [ ] **Featured Visual Image & Caption:** *(Currently shows fictional `FlowDesk` dummy dashboard)* → `[Provide real web app showcase image + alt text + caption]`
- [ ] **Approach Paragraph:** → `[Provide actual approach]`
- [ ] **Deliverables List (4–6 items):** → `[Provide actual deliverables]`
- [ ] **Related Work Slugs (1–2 real projects):** → `[List project slugs]`

#### Service 03: Mobile Application Development (`/services/mobile-applications`)
- [ ] **SEO Title & Meta Description:** *(Current title: `Mobile Application Development — Nexwebglobal`)* → `[Provide here]`
- [ ] **Title & Short Title:** *(Current: `Mobile Application Development` / `Mobile applications`)* → `[Confirm / edit]`
- [ ] **Hero Description:** *(Current: `Considered iOS and Android experiences that bring your product closer to the people who use it.`)* → `[Provide here]`
- [ ] **Sub-service Tags (3–5):** *(Current: `iOS & Android`, `React Native`, `Connected experiences`)* → `[Provide here]`
- [ ] **Featured Visual Image & Caption:** *(Currently shows fictional `Pulse Mobile` mockup)* → `[Provide real mobile app screens/device mockup + alt text + caption]`
- [ ] **Approach Paragraph:** → `[Provide actual approach]`
- [ ] **Deliverables List (4–6 items):** → `[Provide actual deliverables]`
- [ ] **Related Work Slugs (1–2 real projects):** → `[List project slugs]`

#### Service 04: SaaS Product Development (`/services/saas-development`)
- [ ] **SEO Title & Meta Description:** *(Current title: `SaaS Product Development — Nexwebglobal`)* → `[Provide here]`
- [ ] **Title & Short Title:** *(Current: `SaaS Product Development` / `SaaS engineering`)* → `[Confirm / edit]`
- [ ] **Hero Description:** *(Current: `Subscription products with thoughtful onboarding, clear workflows, and room to grow.`)* → `[Provide here]`
- [ ] **Sub-service Tags (3–5):** *(Current: `Product strategy`, `Multi-tenant systems`, `Subscription platforms`)* → `[Provide here]`
- [ ] **Featured Visual Image & Caption:** *(Currently shows fictional `Atlas HRMS` dummy dashboard)* → `[Provide real SaaS interface showcase image + alt text + caption]`
- [ ] **Approach Paragraph:** → `[Provide actual approach]`
- [ ] **Deliverables List (4–6 items):** → `[Provide actual deliverables]`
- [ ] **Related Work Slugs (1–2 real projects):** → `[List project slugs]`

#### Service 05: UI/UX & Product Design (`/services/ui-ux-design`)
- [ ] **SEO Title & Meta Description:** *(Current title: `UI/UX & Product Design — Nexwebglobal`)* → `[Provide here]`
- [ ] **Title & Short Title:** *(Current: `UI/UX & Product Design` / `Product design`)* → `[Confirm / edit]`
- [ ] **Hero Description:** *(Current: `Interfaces that make complicated things feel simple, with every decision grounded in the user’s task.`)* → `[Provide here]`
- [ ] **Sub-service Tags (3–5):** *(Current: `Research`, `Design systems`, `Interactive prototypes`)* → `[Provide here]`
- [ ] **Featured Visual Image & Caption:** *(Currently shows fictional `Nova Commerce` Unsplash chair photo)* → `[Provide real design system / Figma / UI showcase image + alt text + caption]`
- [ ] **Approach Paragraph:** → `[Provide actual approach]`
- [ ] **Deliverables List (4–6 items):** → `[Provide actual deliverables]`
- [ ] **Related Work Slugs (1–2 real projects):** → `[List project slugs]`

#### Service 06: AI Integration & Business Automation (`/services/ai-automation`)
- [ ] **SEO Title & Meta Description:** *(Current title: `AI Integration & Business Automation — Nexwebglobal`)* → `[Provide here]`
- [ ] **Title & Short Title:** *(Current: `AI Integration & Business Automation` / `AI & automation`)* → `[Confirm / edit]`
- [ ] **Hero Description:** *(Current: `Useful integrations and intelligent workflows that reduce repetitive work and keep people in control.`)* → `[Provide here]`
- [ ] **Sub-service Tags (3–5):** *(Current: `Workflow automation`, `AI integrations`, `Connected tools`)* → `[Provide here]`
- [ ] **Featured Visual Image & Caption:** *(Currently shows fictional `Orbit Finance` dummy card visual)* → `[Provide real AI workflow / automation diagram or product screenshot + alt text + caption]`
- [ ] **Approach Paragraph:** → `[Provide actual approach]`
- [ ] **Deliverables List (4–6 items):** → `[Provide actual deliverables]`
- [ ] **Related Work Slugs (1–2 real projects):** → `[List project slugs]`

#### Service 07: Cloud Infrastructure & DevOps (`/services/cloud-devops`)
- [ ] **SEO Title & Meta Description:** *(Current title: `Cloud Infrastructure & DevOps — Nexwebglobal`)* → `[Provide here]`
- [ ] **Title & Short Title:** *(Current: `Cloud Infrastructure & DevOps` / `Cloud & DevOps`)* → `[Confirm / edit]`
- [ ] **Hero Description:** *(Current: `A considered foundation for deploying, operating, and improving the products your business depends on.`)* → `[Provide here]`
- [ ] **Sub-service Tags (3–5):** *(Current: `Cloud architecture`, `CI/CD`, `Observability`)* → `[Provide here]`
- [ ] **Featured Visual Image & Caption:** *(Currently duplicates fictional `FlowDesk` dummy dashboard!)* → `[Provide unique Cloud / DevOps architecture or monitoring visual + alt text + caption]`
- [ ] **Approach Paragraph:** → `[Provide actual approach]`
- [ ] **Deliverables List (4–6 items):** → `[Provide actual deliverables]`
- [ ] **Related Work Slugs (1–2 real projects):** → `[List project slugs]`

---

## 8. Selected Work (`/work`) & All 6 Individual Project Case Study Pages

Source files: `src/data/projects.js`, `src/pages/InnerPages.jsx` (`WorkPage`, `ProjectDetail`), `src/components/portfolio/ProjectVisual.jsx`.

> **CRITICAL:** All 6 projects currently in the codebase (`Nova Commerce`, `FlowDesk`, `Orbit Finance`, `Pulse Mobile`, `Atlas HRMS`, `Studio North`) are **100% fictional concepts** (`demoOnly: true`) using stock Unsplash photos or hardcoded fake UI mockups (`Alex Morgan`, fake Visa number, fake revenue). They must be replaced with real client case studies (or explicitly labeled as internal R&D demos if kept temporarily).

### 8.1 Work Overview Page (`/work`)

- [ ] **SEO Title:** *(Current: `Selected Work & Product Concepts — Nexwebglobal`)* → `[e.g., "Selected Work & Case Studies — Nexwebglobal"]`
- [ ] **SEO Meta Description:** *(Current: `Explore six fictional demonstration projects...` — MUST REPLACE)* → `[Provide here]`
- [ ] **Hero Eyebrow:** *(Current: `SELECTED WORK`)* → `[Confirm / edit]`
- [ ] **Hero H1 Headline:** *(Current: `A closer look at what we build.`)* → `[Confirm / edit]`
- [ ] **Hero Description:** *(Current: `A collection of digital experiences, applications, and product concepts...`)* → `[Provide here]`
- [ ] **Demo Note Banner:** *(Current: `All projects are fictional demonstration concepts.`)* → **Remove** once real projects are populated (or replace with NDA / portfolio note).
- [ ] **Filter Categories:** *(Current: `All`, `Websites`, `Web applications`, `Mobile apps`, `SaaS`)* → `[Confirm final filter categories matching real projects]`
- [ ] **Bottom CTA:** *(Current: `Your idea could be next.`)* → `[Confirm / edit]`

### 8.2 Template of Required Content for EACH Real Case Study (`/work/:slug`)

Provide the following complete package for every real project you want to publish (the current layout is designed for **6 featured projects**, though any number can be supported):

| Field | Current Placeholder Behavior | Required Actual Content |
| --- | --- | --- |
| **Project Title & URL Slug** | e.g., `Nova Commerce` (`/work/nova-commerce`) | Real client/project name & URL slug (`/work/<slug>`) |
| **SEO Title & Meta Description** | Appends `— Demonstration Project` | Unique SEO title & 140–160 char description |
| **Category** | Must match `/work` filter tab | e.g., `Websites`, `Web applications`, `Mobile apps`, `SaaS` |
| **Hero Eyebrow / Status Badge** | `DEMONSTRATION CONCEPT` | e.g., `CASE STUDY / 2026` or `CLIENT WORK` |
| **Short Summary (Card & Hero)** | 1–2 sentences | Concise value-focused summary of what was built |
| **Fact 1 — Industry** | e.g., `Design & e-commerce` | Client's real industry |
| **Fact 2 — Disciplines / Scope** | Hardcoded: `Product design / Digital engineering` | Actual scope delivered (e.g., `UX Research, UI Design, Full-Stack Development, Cloud Deployment`) |
| **Fact 3 — Tech Stack** | 4 example technologies | Actual technologies & integrations used |
| **Fact 4 — Client / Year / Live Link** | Hardcoded: `Fictional concept / No client engagement` | Real client name (or `Confidential / NDA`), Year launched, and optional **Live URL / App Store / Play Store links** |
| **Primary Cover Visual (Hero & Card)** | Unsplash photo or dummy React mockup | High-res hero image/mockup (**1600 × 1000 px**, WebP/PNG) + descriptive `alt` text |
| **Section `01 / THE CHALLENGE`** | Fictional brief paragraph | Real client problem, business constraints, and goals (1–2 paragraphs) |
| **Section `02 / THE DIRECTION` (Solution)** | Fictional solution + 4 bullets | Real strategy, design & engineering solution + **4–6 Key Features delivered** |
| **Section `03 / THE EXPERIENCE` (Outcome)** | Generic paragraph + `"sample data"` disclaimer + compact duplicate visual | **Real UX/technical highlights + Measurable Business Results/Metrics** (e.g., load speed, conversion lift, time saved) + **Distinct Secondary Visual** (mobile screens, UI details, or architecture — **1200 × 900 px**, WebP/PNG + `alt` text) |
| **Client Testimonial *(Recommended)*** | *(Not present yet)* | Client quote, Client Name, Job Title, Company, and optional headshot |

### 8.3 Current 6 Dummy Project Slots to Replace

- [ ] **Project Slot 1** *(Replaces dummy `/work/nova-commerce` — Websites / Unsplash chair `interior.webp`)*
  - Actual Project Name & Slug: `[Provide here]`
  - Category / Industry / Year / Live URL: `[Provide here]`
  - Tech Stack & Disciplines: `[Provide here]`
  - Challenge, Solution, Features & Outcomes: `[Provide here]`
  - Cover Image + Secondary Image + Alt Texts: `[Attach files]`
- [ ] **Project Slot 2** *(Replaces dummy `/work/flowdesk` — SaaS / dummy dashboard)*
  - Actual Project Name & Slug: `[Provide here]`
  - Category / Industry / Year / Live URL: `[Provide here]`
  - Tech Stack & Disciplines: `[Provide here]`
  - Challenge, Solution, Features & Outcomes: `[Provide here]`
  - Cover Image + Secondary Image + Alt Texts: `[Attach files]`
- [ ] **Project Slot 3** *(Replaces dummy `/work/orbit-finance` — Web apps / fake Alex Morgan Visa card)*
  - Actual Project Name & Slug: `[Provide here]`
  - Category / Industry / Year / Live URL: `[Provide here]`
  - Tech Stack & Disciplines: `[Provide here]`
  - Challenge, Solution, Features & Outcomes: `[Provide here]`
  - Cover Image + Secondary Image + Alt Texts: `[Attach files]`
- [ ] **Project Slot 4** *(Replaces dummy `/work/pulse-mobile` — Mobile apps / fake iPhone step tracker)*
  - Actual Project Name & Slug: `[Provide here]`
  - Category / Industry / Year / Live URL: `[Provide here]`
  - Tech Stack & Disciplines: `[Provide here]`
  - Challenge, Solution, Features & Outcomes: `[Provide here]`
  - Cover Image + Secondary Image + Alt Texts: `[Attach files]`
- [ ] **Project Slot 5** *(Replaces dummy `/work/atlas-hrms` — Web apps / dummy HR dashboard)*
  - Actual Project Name & Slug: `[Provide here]`
  - Category / Industry / Year / Live URL: `[Provide here]`
  - Tech Stack & Disciplines: `[Provide here]`
  - Challenge, Solution, Features & Outcomes: `[Provide here]`
  - Cover Image + Secondary Image + Alt Texts: `[Attach files]`
- [ ] **Project Slot 6** *(Replaces dummy `/work/studio-north` — Websites / Unsplash Bird Library `architecture.webp`)*
  - Actual Project Name & Slug: `[Provide here]`
  - Category / Industry / Year / Live URL: `[Provide here]`
  - Tech Stack & Disciplines: `[Provide here]`
  - Challenge, Solution, Features & Outcomes: `[Provide here]`
  - Cover Image + Secondary Image + Alt Texts: `[Attach files]`

---

## 9. Products / SaaS (`/products`) & All 3 Individual Product Pages

Source files: `src/data/products.js`, `src/pages/InnerPages.jsx` (`ProductsPage`, `ProductDetail`), `src/components/products/Dashboard.jsx`.

> **CRITICAL DECISION NEEDED:** Currently `Atlas HRMS`, `FlowDesk`, and `InsightBoard` are **fictional demonstration products** (`demoOnly: true`). Before collecting assets, decide which option applies:
> - **Option A:** Replace with Nexwebglobal's **actual SaaS products / white-label platforms**.
> - **Option B:** Reposition `/products` as **"Ready-to-Customize Solutions / Accelerators"** (with clear commercial scope & pricing/inquiry CTA).
> - **Option C:** Temporarily **remove `/products`** from navigation, footer, homepage, and routes until real products are launched.

### 9.1 Products Overview Page (`/products`)

- [ ] **SEO Title:** *(Current: `SaaS Product Concepts — Nexwebglobal`)* → `[Provide here]`
- [ ] **SEO Meta Description:** *(Current: `Explore Atlas HRMS, FlowDesk, and InsightBoard: fictional SaaS concepts...`)* → `[Provide here]`
- [ ] **Hero Eyebrow, H1 & Description:** *(Current: `PRODUCT THINKING. PRACTICAL PURPOSE.` / `Built around real business needs.`)* → `[Provide here]`
- [ ] **Remove Dummy Badges:** Remove `"Fictional products. Tangible possibilities."` and `"Fictional demonstration product"`.
- [ ] **Bottom CTA:** *(Current: `A product of your own?`)* → `[Confirm / edit]`

### 9.2 Required Content for EACH Individual Product Page (`/products/:slug`)

> **Important Codebase Note:** In `src/pages/InnerPages.jsx` (line 160), the 4 feature card descriptions inside `ProductDetail` are currently **hardcoded generic sentences repeated identically across all 3 products**. Additionally, `Dashboard.jsx` contains dummy persona data (`Alex Lee`, `Nex workspace`, `Monday, October 19`, `DEMO DATA`, `$48,250`, etc.).

For each real product, provide:

- **Product Name, Slug, Brand Mark/Logo & Accent Color**
- **SEO Title** *(remove `— Product Concept`)* & **Meta Description**
- **Hero Eyebrow, Tagline / Short Description, Primary CTA** (e.g., `Request a live demo`, `Visit product site`, `Join waitlist`, or `Try interactive preview` + target URL)
- **Interactive Preview Data OR Real Product Screenshots/Video:**
  - Either real high-resolution product UI screenshots / embedded interactive demo / Loom video (**1600 × 1000 px**), OR real product-specific dashboard metrics, workspace labels, navigation items, and realistic sample rows to replace `Dashboard.jsx` dummy data.
- **Overview Section (`LESS FRICTION. MORE CLARITY.`):** Custom heading, lead paragraph, detailed problem/solution description *(remove fictional product disclaimer)*.
- **4+ Core Feature Cards (`INSIDE THE PRODUCT`):** Unique **Feature Title + Unique Feature Description** for every single feature!
- **Commercial Details *(if live SaaS)*:** Availability status (`Live`, `Early Access`, `Custom Deployment`), Pricing link or tier summary, Documentation/Product URL.

#### Current 3 Dummy Product Slots

- [ ] **Product Slot 1** *(Replaces dummy `/products/atlas-hrms` — Atlas HRMS)*
  - Real Product Name, Slug & Status: `[Provide here]`
  - SEO Title & Description: `[Provide here]`
  - Hero Copy, CTA & Live URL: `[Provide here]`
  - Overview Copy (2 paragraphs): `[Provide here]`
  - 4 Features (Title + unique description for each): `[Provide here]`
  - Real Product Screenshots / Demo Data: `[Provide here]`
- [ ] **Product Slot 2** *(Replaces dummy `/products/flowdesk` — FlowDesk)*
  - Real Product Name, Slug & Status: `[Provide here]`
  - SEO Title & Description: `[Provide here]`
  - Hero Copy, CTA & Live URL: `[Provide here]`
  - Overview Copy (2 paragraphs): `[Provide here]`
  - 4 Features (Title + unique description for each): `[Provide here]`
  - Real Product Screenshots / Demo Data: `[Provide here]`
- [ ] **Product Slot 3** *(Replaces dummy `/products/insightboard` — InsightBoard)*
  - Real Product Name, Slug & Status: `[Provide here]`
  - SEO Title & Description: `[Provide here]`
  - Hero Copy, CTA & Live URL: `[Provide here]`
  - Overview Copy (2 paragraphs): `[Provide here]`
  - 4 Features (Title + unique description for each): `[Provide here]`
  - Real Product Screenshots / Demo Data: `[Provide here]`

---

## 10. About / Studio Page (`/about`)

Source file: `src/pages/InnerPages.jsx` (`AboutPage`), `src/data/technologies.js`.

### 10.1 Existing Sections to Finalize

- [ ] **SEO Title & Meta Description:** *(Current: `About the Studio — Nexwebglobal`)* → `[Provide here]`
- [ ] **Hero Eyebrow, H1 & Description:** *(Current: `ABOUT NEXWEBGLOBAL` / `Thoughtful by design. Practical by nature.`)* → `[Provide here]`
- [ ] **Hero CTA:** *(Current: `Let’s build together` → `/contact`)* → `[Confirm / edit]`
- [ ] **Statement Section (`THE WAY WE SEE IT`):**
  - Headline: *(Current: `Technology should make complex things feel simple.`)* → `[Provide real mission/belief statement]`
  - Supporting paragraph → `[Provide here]`
- [ ] **Studio Story Split Section (`FROM IDEA TO EVERYDAY USE`):**
  - Heading: *(Current: `The whole picture. The small details.`)* → `[Provide here]`
  - Lead paragraph + 2 Story paragraphs → `[Replace generic copy with real Nexwebglobal origin story, who you serve, where you operate, and what makes your team unique]`
- [ ] **4 Principles Grid (`HOW WE WORK`):**
  1. *(Current: `Design and engineering, together.`)* → `[Confirm or provide Principle #1 + description]`
  2. *(Current: `Useful before anything else.`)* → `[Confirm or provide Principle #2 + description]`
  3. *(Current: `Built to be built on.`)* → `[Confirm or provide Principle #3 + description]`
  4. *(Current: `A clear path forward.`)* → `[Confirm or provide Principle #4 + description]`
- [ ] **Toolbox Section (`OUR TOOLBOX`):** Synced automatically with `src/data/technologies.js` (Section 6.8).
- [ ] **Bottom CTA:** *(Current: `Let’s find the right approach.`)* → `[Confirm / edit]`

### 10.2 Recommended Real-World Trust Content (Currently Missing from `/about`)

Adding these makes the studio feel genuine and builds client confidence:

- [ ] **Leadership / Founders / Core Team Profiles:** For each person:
  - Full Name, Role/Title, Short Bio (2–3 sentences), LinkedIn/GitHub URL, High-res Headshot (**600 × 750 px** portrait WebP/JPG + `alt` text)
- [ ] **Real Studio / Culture Photography (1–3 images):** Team collaboration or office photos (**1600 × 1000 px** WebP + `alt` text)
- [ ] **Verified Company Numbers / Facts (only factual stats):** e.g., Year founded, Team size, Projects launched, Countries served, Client retention rate
- [ ] **Client Logos / Partner Badges / Certifications:** e.g., Monochrome SVG logos of real clients or cloud/platform partnerships (AWS, Shopify, Vercel, ISO, etc.)

---

## 11. Contact Page (`/contact`), Inquiry Form & Email Integration

Source files: `src/pages/InnerPages.jsx` (`ContactPage`), `src/components/contact/ContactForm.jsx`, `server/inquiries.mjs`.

### 11.1 Contact Page Copy & Direct Contact Block

- [ ] **SEO Title & Meta Description:** *(Current: `Start a Project — Nexwebglobal`)* → `[Provide here]`
- [ ] **Hero Eyebrow, H1 & Description:** *(Current: `LET’S START A CONVERSATION` / `An idea worth building together.`)* → `[Confirm / edit]`
- [ ] **Left Sidebar (`YOUR NEXT CHAPTER`):**
  - Heading & Intro paragraph → `[Confirm / edit]`
  - 3 Onboarding Steps (`01`, `02`, `03`) → `[Update to reflect your real sales/discovery workflow & response time, e.g., "01 Share your brief → 02 We reply within 24 hours → 03 Discovery call & tailored proposal"]`
- [ ] **REPLACE Preview Notice Box (CRITICAL):**
  - *Currently displays:* `"Website preview — This form saves your project inquiry to this website's private demo inbox on the server... No email is sent"`
  - *Replace with real Direct Contact Details:*
    - Direct Email (`mailto:`)
    - Phone / WhatsApp (`tel:`)
    - Office Location & Working Hours
    - Optional: Social Media Links & Direct Call Booking Link (Calendly/Cal.com)
- [ ] **Bottom Callout Section:** Heading (`A little clarity goes a long way.`), paragraph, and link (`/services`) → `[Confirm / edit]`

### 11.2 Inquiry Form Fields, Dropdowns & Copy (`ContactForm.jsx` & `server/inquiries.mjs`)

- [ ] **Form Intro Eyebrow, Heading & Helper Copy:** *(Current: `YOUR NEXT CHAPTER` / `Tell us what you’re imagining.`)* → `[Confirm / edit]`
- [ ] **Input Placeholders:** *(Currently `Alex Morgan` and `alex@company.com`)* → `[Confirm or localize, e.g., real-feeling sample placeholders]`
- [ ] **Additional Fields Needed?** *(Currently collects: Name\*, Work Email\*, Company, Project Type\*, Budget, Project Description\*, Privacy Consent\*)*
  - Should we add **Phone / WhatsApp Number** (optional), **Target Launch Timeline**, or **How did you hear about us?** → `[Yes / No — specify]`
- [ ] **Project Type Dropdown Options (`projectOptions`):** Confirm exact list (must sync in both `ContactForm.jsx` and `server/inquiries.mjs`):
  - Currently: `A standout website`, `An ecommerce experience`, `A web application`, `A mobile application`, `A SaaS product`, `UI/UX & product design`, `AI & business automation`, `Cloud infrastructure & DevOps`, `Something else`
  - Final confirmed list: `[Confirm or edit]`
- [ ] **Budget Range Dropdown Options & Currency (`budgetOptions`):**
  - Currently in **INR (`₹`)**: `Under ₹1 lakh`, `₹1–3 lakh`, `₹3–5 lakh`, `₹5 lakh and above`, `Let’s work it out together`
  - *Decision:* Keep INR (`₹`), switch to USD (`$`), or show dual currency (`₹ / $`)? Confirm actual minimum & maximum tiers: `[Provide final budget brackets]`
- [ ] **Submit Button & Post-Submit Confirmation Copy:**
  - Submit button: *(Current: `Let’s make it happen`)* → `[Confirm / edit]`
  - **REMOVE Footer Preview Note:** *(Current: `DEMO INBOX — Submissions are saved locally. No email is sent.`)* → Replace with real SLA note (e.g., `DIRECT INBOX — We usually respond within 1 business day.`)
  - **UPDATE Success Screen Copy:** *(Current: `Your idea has a place to begin. A copy is stored in the local demo inbox; no email has been sent.`)* → `[Provide real thank-you message & next-step expectation]`
  - **UPDATE Downloadable `.txt` Brief Footer:** *(Line 133 of `ContactForm.jsx` currently prints `"Saved to the local demo inbox. No email has been sent."`)* → Replace with real company contact details!

### 11.3 Backend Email & Notification Setup

- [ ] **Where should real inquiries be delivered?**
  - Recipient Email Address(es) (To / CC): `[Provide here]`
  - Email Service / SMTP Provider (e.g., Resend, Postmark, SendGrid, AWS SES, Google Workspace SMTP, Zoho Mail): `[Provide choice]`
  - CRM / Slack / Webhook Notification (Optional — HubSpot, Zoho CRM, Notion, Slack): `[Provide choice / N/A]`
  - Should the user receive an automated confirmation email? *(If yes, provide subject line & body copy)* → `[Yes / No]`
  - Hosting environment note: Confirm whether the site will run on the included Node server (`server/index.mjs`) or static/serverless hosting (Vercel/Netlify/Cloudflare) so `/api/inquiries` is deployed accordingly.

---

## 12. Legal Pages (`/privacy`, `/terms`) & 404 Page

Source file: `src/pages/InnerPages.jsx` (`LegalPage`, `NotFound`).

> **CRITICAL:** Both `/privacy` and `/terms` currently carry **`WEBSITE PREVIEW` / `PREVIEW DRAFT`** badges and explicitly describe a demo server inbox and fictional concepts. Both must be replaced with approved commercial legal text before launch.

### 12.1 Privacy Policy (`/privacy`)

- [ ] **SEO Title:** *(Current: `Preview Privacy Notice — Nexwebglobal`)* → `Privacy Policy — Nexwebglobal`
- [ ] **SEO Meta Description:** *(Remove "website preview" & "demonstration inquiry inbox")* → `[Provide here]`
- [ ] **Effective Date / Last Updated Date:** → `[Provide date]`
- [ ] **Full Approved Privacy Policy Text covering:**
  1. Legal Entity Name (Data Controller / Data Fiduciary) & Registered Address
  2. Official Privacy Contact Email & Grievance Officer details (if applicable under Indian DPDP Act / GDPR / CCPA)
  3. Exact personal data collected (contact form fields, email correspondence, server logs)
  4. Purpose & legal basis for processing inquiries
  5. Third-party services & sub-processors (hosting provider, email provider, CRM, analytics tools)
  6. Cookies & tracking technologies used (or explicit statement if cookieless)
  7. Data storage, security measures, and retention period
  8. User rights (access, correction, deletion, withdrawal of consent) and how to submit a request
  9. International data transfers (if serving global clients) & policy updates

### 12.2 Terms of Use (`/terms`)

- [ ] **SEO Title:** *(Current: `Preview Terms — Nexwebglobal`)* → `Terms of Use — Nexwebglobal`
- [ ] **SEO Meta Description:** *(Remove "preview" & "demonstration content")* → `[Provide here]`
- [ ] **Effective Date / Last Updated Date:** → `[Provide date]`
- [ ] **Full Approved Terms of Use Text covering:**
  1. Legal Entity Name, registered address & website scope
  2. Permitted use of the website & prohibited conduct
  3. Intellectual property rights (company branding, content, portfolio ownership, third-party trademarks)
  4. Non-binding nature of website info & inquiry submissions (work governed by separate SOW / MSA / client agreement)
  5. Third-party links & external services disclaimer
  6. Disclaimer of warranties & limitation of liability
  7. Governing law & exclusive legal jurisdiction (City, State, Country)
  8. Official legal contact email

### 12.3 404 Not Found Page (`/404`)

- [ ] **SEO Title & Description:** *(Current: `Page Not Found — Nexwebglobal`)* → `[Confirm / edit]`
- [ ] **Copy & Buttons:** *(Current: `404 / A DIFFERENT DIRECTION` | `A little off the map.` | `This page isn’t here. There’s still plenty to explore.` | Buttons: `Back to the studio` → `/`, `Explore our work` → `/work`)* → `[Confirm / edit]`

---

## 13. Master Image, Icon & Media Asset Checklist

Provide final optimized files (prefer **WebP** for photos/UI renders and **SVG** for logos/icons) along with descriptive **`alt` text** for accessibility and SEO.

| # | Asset / Placement | Current Dummy File / Component | Recommended Specs | Status |
| --- | --- | --- | --- | --- |
| 1 | **Brand Logo (Dark & Light)** | Inline SVG (`src/components/ui/index.jsx`) | Clean SVG (horizontal wordmark + compact icon) | [ ] |
| 2 | **Favicon & App Icons** | `public/favicon.svg` | `favicon.svg` (64×64), `favicon.ico`, `apple-touch-icon.png` (180×180) | [ ] |
| 3 | **Default Social Share (OG) Image** | Reuses `hero-main.webp` | **1200 × 630 px** (1.91:1), PNG/WebP/JPG | [ ] |
| 4 | **Homepage Hero Artwork (Desktop)** | `public/assets/images/hero/hero-main.webp` (AI sculpture) | **1536 × 1024 px** (3:2), WebP (< 250 KB) + `alt` | [ ] |
| 5 | **Homepage Hero Artwork (Mobile)** | `public/assets/images/hero/hero-main-mobile.webp` (AI sculpture) | **768 × 512 px** (3:2), WebP (< 120 KB) | [ ] |
| 6 | **Service 01 Hero Visual** (`/services/website-development`) | Fictional `Studio North` (Unsplash building) | **1600 × 1000 px** (16:10), WebP + `alt` + caption | [ ] |
| 7 | **Service 02 Hero Visual** (`/services/web-applications`) | Fictional `FlowDesk` dashboard | **1600 × 1000 px** (16:10), WebP + `alt` + caption | [ ] |
| 8 | **Service 03 Hero Visual** (`/services/mobile-applications`) | Fictional `Pulse Mobile` mockup | **1600 × 1000 px** (16:10), WebP + `alt` + caption | [ ] |
| 9 | **Service 04 Hero Visual** (`/services/saas-development`) | Fictional `Atlas HRMS` dashboard | **1600 × 1000 px** (16:10), WebP + `alt` + caption | [ ] |
| 10 | **Service 05 Hero Visual** (`/services/ui-ux-design`) | Fictional `Nova Commerce` (Unsplash chair) | **1600 × 1000 px** (16:10), WebP + `alt` + caption | [ ] |
| 11 | **Service 06 Hero Visual** (`/services/ai-automation`) | Fictional `Orbit Finance` card | **1600 × 1000 px** (16:10), WebP + `alt` + caption | [ ] |
| 12 | **Service 07 Hero Visual** (`/services/cloud-devops`) | Duplicate fictional `FlowDesk` dashboard | **1600 × 1000 px** (16:10), WebP + `alt` + caption | [ ] |
| 13 | **Homepage Services Preview Visuals (×7)** | `ServicesSection.jsx` fictional `ProjectVisual`s | Can reuse Service Hero visuals (4:3 crop) or dedicated **1200 × 900 px** WebP | [ ] |
| 14 | **7 Animated Service Icons** (`/services`) | `src/components/services/ServiceMotionIcon.jsx` | Existing custom SVGs — confirm Keep or Replace | [ ] |
| 15 | **Project 1–6 Cover Images** (`/work` & `/work/:slug`) | `nova-commerce/interior.webp`, `studio-north/architecture.webp`, & 4 coded mockups | **6 × (1600 × 1000 px)** WebP + `alt` text | [ ] |
| 16 | **Project 1–6 Secondary Images** (`/work/:slug` Section 03) | Reuses compact version of same dummy mockup | **6 × (1200 × 900 px)** distinct detail/mobile UI WebP + `alt` text | [ ] |
| 17 | **Product 1–3 Visuals / Screenshots** (`/products` & `/products/:slug`) | Dummy React `Dashboard.jsx` mockups | **3 × (1600 × 1000 px)** real UI screenshots OR real interactive demo data | [ ] |
| 18 | **Team / Founder Headshots** *(Recommended for `/about`)* | *(None)* | **600 × 750 px** (4:5 portrait) WebP per member + `alt` | [ ] |
| 19 | **Studio / Office Photos** *(Recommended for `/about`)* | *(None)* | **1600 × 1000 px** WebP + `alt` | [ ] |
| 20 | **Client Logos / Testimonials** *(Recommended)* | *(None)* | Monochrome SVG logos + optional 200×200 client avatars | [ ] |

> **Repo Cleanup Note:** Remove unused Vite boilerplate files in `src/assets/` (`hero.png`, `react.svg`, `vite.svg`) and delete Unsplash stock files (`public/assets/images/projects/nova-commerce/interior.webp` and `studio-north/architecture.webp`) once real assets are installed; update `public/assets/ASSET-CREDITS.md` accordingly.

---

## 14. Pre-Launch Cleanup: Dummy / Preview Disclaimers to Remove

When integrating the real content above, developers should verify that **every** temporary placeholder/disclaimer string below is removed or updated:

- [ ] `src/data/metadata.js` — Remove `"fictional demonstration projects"`, `"fictional SaaS concepts"`, `"Demonstration Project"`, `"Product Concept"`, `"Preview Privacy Notice"`, `"Preview Terms"`, and `"private server-side demonstration inquiry inbox"`.
- [ ] `src/data/projects.js` — Replace all 6 fictional entries and remove `demoOnly: true`.
- [ ] `src/data/products.js` — Replace all 3 fictional entries (or remove section) and remove `demoOnly: true`.
- [ ] `src/data/faqs.js` — Update FAQ #3 (`"The products shown here are fictional demonstration concepts..."`).
- [ ] `src/components/home/SelectedWorkSection.jsx` — Remove `/ CONCEPT` card tag and `"All projects shown are fictional concepts..."` footnote.
- [ ] `src/components/home/ProductsSection.jsx` — Update `"CONCEPT PRODUCT / INTERACTIVE DEMO"` pill and `"interactive SaaS concepts"` text.
- [ ] `src/components/home/TechnologySection.jsx` — Replace `"AN ILLUSTRATIVE ENGINEERING TOOLKIT"`.
- [ ] `src/pages/InnerPages.jsx` — Remove/update:
  - Service detail caption: `"Illustrative product concept · Nexwebglobal"`
  - Work page: `"All projects are fictional demonstration concepts."`, `"Demonstration concept"` card labels, `"Fictional concept / No client engagement"` fact block, `"Any values shown in the interface are sample data."`, `"NEXT CONCEPT"`
  - Products page & detail: `"Fictional products. Tangible possibilities."`, `"Fictional demonstration product"`, `"A NEXWEBGLOBAL PRODUCT CONCEPT"`, `"Sample data · No account required"`, `"does not connect to live business systems"`, hardcoded generic feature descriptions
  - Contact page: `"Website preview"` box stating `"No email is sent"`
  - Legal pages: `"WEBSITE PREVIEW"`, `"PREVIEW DRAFT"`, and all draft notice copy
- [ ] `src/components/portfolio/ProjectVisual.jsx` & `src/components/products/Dashboard.jsx` — Replace fake names (`Alex Morgan`, `Alex Lee`), fake card numbers, hardcoded date (`MONDAY, OCTOBER 19`), `DEMO DATA` badge, and `CONCEPT EXPLORATION` captions with real visuals/data.
- [ ] `src/components/contact/ContactForm.jsx` & `server/inquiries.mjs` — Remove `"DEMO INBOX"`, `"No email is sent"`, and `"Saved to the local demo inbox"` once real email delivery is wired up.
- [ ] `scripts/prerender.mjs` — Set confirmed production `SITE_URL` environment variable before building `sitemap.xml`, `robots.txt`, and canonical tags.
