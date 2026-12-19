---

### File 3: `HOME_PAGE_SPEC.md`
```markdown
# Home Page Blueprint (`index.php`)
Reference: `Home Page.pdf` (Lounge Lizard Home Page)

## Section-by-Section Structure

### 1. Sticky Header (`includes/header.php`)
- **Left:** Conquer 360 logo.
- **Center:** Nav links: `About`, `Services` (dropdown with Branding, Web Design, E-Commerce, Development, Digital Marketing, Social Media), `Clients`, `Industries`, `Work`, `Insights`, `Contact`.
- **Right:** Pill CTA button `Let's Talk` (scrolls to `#lets-talk`).

### 2. Split Hero Section (100vh desktop, stacked mobile)
- **Left Panel (35% width, `#DC72F9` background, `#111111` text):**
  - H1: "Digital Design & Marketing Agency Built for Growth"
  - Short intro paragraph positioning Conquer 360 (strategy, custom web development, branding, SEO, digital marketing).
  - Dark pill CTA (`#111111` bg, `#FFFFFF` text): `Discover The Extraordinary!`
- **Right Panel (65% width, dark overlay over high-res agency/cityscape visual):**
  - Eyebrow: `HELPING COMPANIES AND BRANDS DRIVE`
  - Oversized Display Headline: `GROWTH.` (with a circular `#DC72F9` Conquer 360 badge styled inside the letter `O`).

### 3. Services Overview Strip
- **Heading:** `Web Design & Development Built for Business Growth`
- **Layout:** Clean 5-item interactive tab/card grid:
  1. Best of Breed Strategy
  2. Search Visibility (SEO & AI Search)
  3. Corporate Website Design
  4. Website Redesign
  5. UI/UX Design

### 4. Agency Story + Featured Case Study Split
- **Left Column:** Heading `A Digital Agency With a Focus on Measurable Innovation` + 2 concise paragraphs + `See Our Work` CTA.
- **Right Column:** Featured Case Study card with dark image overlay, bold metric badge (`+94% Increase in Leads`), and client tag.

### 5. 5-Step Process Accordion (`From Website Strategy to Launch`)
- **Left Column:** Intro heading, short copy, `Let's Talk` CTA, and dynamic preview image card.
- **Right Column:** Interactive accordion (Item 01 open by default, smooth CSS grid height transition):
  - `01 — Discovery & Strategy`
  - `02 — UX & Website Architecture`
  - `03 — Creative & UI Design`
  - `04 — Web Development`
  - `05 — Testing & Launch`

### 6. Results & Metrics Band (`Brings In The Numbers`)
- **Layout:** High-impact typographic stat grid with animated count-up on scroll:
  - `200+%` Sales Leads
  - `1,000+%` Website Traffic
  - `95+%` Engagement Rates
  - `22M+` Ad Impressions
  - `90+%` Social Media Growth
- **CTA:** `View Case Studies`

### 7. Web Design + Digital Marketing Integration
- **Left Column:** Bold stacked display heading: `WEB DESIGN THAT CONNECTS WITH DIGITAL MARKETING` + intro copy + `Explore Digital Marketing` CTA.
- **Right Column:** 2-column structured checklist: SEO & AEO/GEO, PPC & Paid Search, Social Media Marketing, Content Marketing, Email Marketing, Lead Generation, AI Search Optimization, Conversion Optimization.

### 8. Why Choose Conquer 360 (6-Card Grid)
- **Heading:** `WHY COMPANIES CHOOSE CONQUER 360`
- **Grid (3x2 desktop, 1-col mobile):**
  1. Proven Experience
  2. Strategy + Design + Development
  3. Custom, Not Cookie-Cutter
  4. Built for Performance
  5. Experienced Team
  6. Long-Term Partnership
- **CTA:** `Talk To Our Team`

### 9. Partners & Clients Logo Wall
- **Top Row:** `OUR PARTNERS` — text intro + partner badges (Google, Shopify, Meta, Semrush, HubSpot) + `Request Partnership` CTA.
- **Bottom Row:** `OUR CLIENTS` — clean grayscale logo grid (hover reveals full opacity) + `View Full List`.

### 10. Lead Capture Form (`#lets-talk`) & Footer
- Include `includes/contact-form.php` (`Let's Talk.`) and `includes/footer.php`.