---

### File 2: `DESIGN_SYSTEM.md`
```markdown
# Conquer 360 — Design System & UI Tokens

## 1. Color Palette
```css
:root {
  /* Primary Brand — Lounge Lizard Coral-Red Family */
  --color-primary: #F25C4D;          /* Hero left panel, Let's Talk pill, primary CTAs, circular C badge, Request Proposal tab */
  --color-primary-hover: #DC4738;    /* Button hovers, active states */
  --color-primary-dark: #C93A2B;     /* Accessible coral text, eyebrows, & links on white backgrounds */
  --color-primary-light: #FF8A7E;    /* Accessible coral accents on dark backgrounds */
  --color-primary-soft: #FFF2F0;     /* Subtle tinted cards & active accordion highlights */

  /* Neutrals — Clean Editorial Contrast */
  --color-ink: #1A1A1D;              /* Headings, body anchors, dark buttons */
  --color-body: #4A4A52;             /* Body copy */
  --color-muted: #71717A;            /* Captions, dates, secondary labels */
  --color-border: #E7E7EC;           /* Subtle borders & dividers */
  --color-surface: #F6F6F7;          /* Alternating light-gray bands */
  --color-white: #FFFFFF;            /* Primary canvas & text on coral/dark */
  --color-dark-bg: #141416;          /* Scrolled sticky header, footer, dark bands */
  --color-charcoal-bg: #202020;      /* Dark charcoal contrast band */
  --color-dark-card: #1F1F24;        /* Subtle cards inside dark sections */
}