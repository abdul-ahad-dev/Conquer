# Antigravity Execution Instructions

Read `PROJECT_SPEC.md`, `DESIGN_SYSTEM.md`, `HOME_PAGE_SPEC.md`, and `BRANDING_PAGE_SPEC.md` before writing any code.

## Execution Order
1. **Scaffold Project:** Create the exact folder structure defined in `PROJECT_SPEC.md`, including `.htaccess` for clean URLs (`/services/branding-agency/` -> `branding.php`).
2. **Build Design System:** Implement `tokens.css`, `base.css`, and `components.css` using `#DC72F9` as primary accent with strict WCAG contrast (`#111111` text on `#DC72F9` surfaces).
3. **Build Reusable PHP Partials:** Create `head.php` (with dynamic title/meta + JSON-LD), `header.php` (sticky nav + Services dropdown + mobile drawer), `contact-form.php`, `footer.php` (with floating `REQUEST PROPOSAL` button), and `api/submit-lead.php`.
4. **Build Home Page (`index.php`):** Implement all 10 sections from `HOME_PAGE_SPEC.md` with working JS accordion (`accordion.js`) and scroll-triggered stat counters (`main.js`).
5. **Build Branding Page (`branding.php`):** Implement all 9 sections from `BRANDING_PAGE_SPEC.md` with working Strategy slider and circular `OUR PROCESS` carousel (`carousel.js`).

## Mandatory QA Checklist (Before Completing)
- [ ] Verify zero horizontal overflow across `360x640`, `768x1024`, `1280x800`, and `1920x1080`.
- [ ] Confirm `#DC72F9` buttons and hero panel use dark `#111111` text for readability.
- [ ] Test accordion expand/collapse, carousel next/prev/dots, mobile nav drawer, and AJAX form validation.
- [ ] Verify valid HTML5 heading hierarchy (single `<h1>` per page, logical `<h2>`/`<h3>`).
- [ ] Confirm zero console errors and zero broken asset paths.