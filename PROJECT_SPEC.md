# Conquer 360 — Custom Website Architecture & Tech Stack

## 1. Project Overview
- **Brand:** Conquer 360 (`https://conquer-360.com/`)
- **Goal:** Migrate from WordPress to a fast, custom-coded, agency-grade website modeled after Lounge Lizard's layout, UX, and conversion architecture.
- **Core Pages (Phase 1):**
  1. Home Page (`index.php`)
  2. Branding Agency Service Page (`branding.php` -> clean URL `/services/branding-agency/`)
- **Primary Brand Color:** `#DC72F9`

## 2. Tech Stack (No Frameworks / Zero Bloat)
- **Frontend:** Semantic HTML5, Modular CSS3 (CSS Variables, Flexbox, Grid), Vanilla ES6+ JavaScript.
- **Backend:** PHP 8.x (modular includes for header/footer + secure form handler).
- **Hosting Target:** Shared cPanel Hosting (Apache with `.htaccess` clean URLs).

## 3. Folder Structure
```text
/conquer-360
├── .htaccess                  # Clean URLs, HTTPS redirect, GZIP, browser caching
├── index.php                  # Home Page
├── branding.php               # Branding Agency Page
├── includes/
│   ├── head.php               # Meta tags, OpenGraph, JSON-LD Schema, Fonts, CSS
│   ├── header.php             # Sticky Nav + Services Mega-Menu + Mobile Drawer
│   ├── footer.php             # Multi-column Footer + Floating "Request Proposal" CTA
│   └── contact-form.php       # Reusable "Let's Talk" PHP/AJAX Lead Form
├── api/
│   └── submit-lead.php        # PHP Mailer / SMTP handler + Honeypot + Validation
├── assets/
│   ├── css/
│   │   ├── tokens.css         # Brand colors, typography, spacing
│   │   ├── base.css           # Reset, layout containers, buttons, utilities
│   │   ├── components.css     # Header, Footer, Accordion, Carousel, Form, Floating CTA
│   │   └── pages.css          # Home & Branding page-specific layouts
│   ├── js/
│   │   ├── main.js            # Sticky header, mobile menu, smooth scroll, counters
│   │   ├── accordion.js       # 5-step process accordion
│   │   ├── carousel.js        # Strategy & Process carousels
│   │   └── form.js            # AJAX form submission + validation states
│   └── images/                # WebP optimized assets + SVG logos
└── docs/                      # Reference specs for Antigravity