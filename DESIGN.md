---
name: Precision Industrial System
colors:
  surface: '#f9f9fc'
  surface-dim: '#dadadc'
  surface-bright: '#f9f9fc'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f6'
  surface-container: '#eeeef0'
  surface-container-high: '#e8e8ea'
  surface-container-highest: '#e2e2e5'
  on-surface: '#1a1c1e'
  on-surface-variant: '#5a403e'
  inverse-surface: '#2f3133'
  inverse-on-surface: '#f0f0f3'
  outline: '#8e706d'
  outline-variant: '#e3bebb'
  surface-tint: '#b62226'
  primary: '#8e0011'
  on-primary: '#ffffff'
  primary-container: '#b21f24'
  on-primary-container: '#ffc7c2'
  inverse-primary: '#ffb3ad'
  secondary: '#8a5100'
  on-secondary: '#ffffff'
  secondary-container: '#fc9912'
  on-secondary-container: '#643900'
  tertiary: '#00496a'
  on-tertiary: '#ffffff'
  tertiary-container: '#00628c'
  on-tertiary-container: '#aadaff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad7'
  primary-fixed-dim: '#ffb3ad'
  on-primary-fixed: '#410004'
  on-primary-fixed-variant: '#930012'
  secondary-fixed: '#ffdcbd'
  secondary-fixed-dim: '#ffb86f'
  on-secondary-fixed: '#2c1600'
  on-secondary-fixed-variant: '#693c00'
  tertiary-fixed: '#c8e6ff'
  tertiary-fixed-dim: '#89cefe'
  on-tertiary-fixed: '#001e2e'
  on-tertiary-fixed-variant: '#004c6d'
  background: '#f9f9fc'
  on-background: '#1a1c1e'
  surface-variant: '#e2e2e5'
  surface-light: '#F8F9FA'
  surface-border: '#E9ECEF'
  text-muted: '#666666'
  industrial-charcoal: '#2D2F31'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 56px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Montserrat
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Montserrat
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.05em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.4'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  section-gap: 80px
  section-gap-mobile: 48px
  grid-margin: 24px
  grid-gutter: 24px
  card-padding: 32px
---

## Brand & Style

This design system is engineered for the modern industrial automation sector, prioritizing reliability, technological precision, and operational efficiency. The aesthetic is **Corporate / Modern** with a high-tech edge, utilizing a structured layout that feels as robust as the machinery it represents.

The design language moves away from the legacy web feel of the reference site, adopting a sophisticated, data-driven appearance. It utilizes heavy whitespace to ensure clarity in complex information environments, paired with high-impact hero sections that use professional industrial photography to establish immediate authority and experience.

## Colors

The palette is anchored by a high-contrast pairing of **Primary Red** and **Industrial Orange**, derived from the brand's logo. These colors are used strategically as "action colors"—for calls to action, status indicators, and key brand accents—ensuring they stand out against a clinical, professional backdrop.

The neutral scale is composed of deep charcols for text and structural elements, and a range of cool grays and whites for surface layering. This creates a "clean-room" aesthetic that suggests precision and cleanliness. 

- **Primary Red:** Used for primary CTAs and brand identity.
- **Industrial Orange:** Used for secondary highlights, warnings, or specialized data points.
- **Deep Charcoal:** Used for primary headings and navigation to provide a grounded, heavy feel.

## Typography

The typography system pairs **Montserrat** for display and headings with **Inter** for body and functional text. 

- **Montserrat** provides a geometric, sturdy presence that communicates confidence and modern engineering. It should be used for impactful hero copy and section headers.
- **Inter** offers maximum legibility for technical specifications and professional copy. Its neutral, utilitarian character ensures that even dense data remains accessible.

We use an uppercase treatment for labels to evoke the feel of industrial signage and technical documentation.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy on desktop (max-width 1280px) to maintain a controlled, professional editorial feel. 

- **Grid:** A 12-column grid system is used for desktop, shifting to a single column for mobile devices.
- **Hero Section:** Centered, impactful layout with high-quality photography and a clear value proposition.
- **Spacing:** A strict 8px base unit ensures consistency. Large vertical gaps between sections (80px) create an organized, premium feel that avoids clutter.
- **Breakpoints:**
  - Mobile: < 768px (Fluid width, 16px margins)
  - Tablet: 768px - 1024px (Fluid width, 24px margins)
  - Desktop: > 1024px (Fixed 1200px container)

## Elevation & Depth

This design system uses **Tonal Layers** and **Low-Contrast Outlines** to define hierarchy, rather than heavy shadows.

- **Surface Levels:** The primary background is white. Secondary content areas use `surface-light` (#F8F9FA) to create subtle separation.
- **Card Styling:** Cards are flat with a 1px `surface-border` (#E9ECEF). Upon hover, they should transition to a very soft, diffused ambient shadow to indicate interactivity without breaking the technical aesthetic.
- **Geometric Accents:** Subtle, low-opacity dot-grid or isometric line patterns are used in the background of hero sections or feature blocks to reinforce the "automation" and "blueprint" narrative.

## Shapes

The shape language is **Soft (0.25rem)**. This slight rounding takes the edge off the industrial aesthetic, making the technology feel accessible and modern rather than dated and harsh.

- **Primary Buttons:** Use the standard 0.25rem (4px) radius.
- **Cards & Inputs:** Follow the consistent 4px rounding to maintain a unified architectural look.
- **Iconography:** Use thick-stroke (2px) linear icons with slightly rounded terminals to match the font characteristics of Inter.

## Components

### Buttons
- **Primary:** Solid Primary Red background with white text. High-contrast, sharp, and authoritative.
- **Secondary:** Industrial Charcoal background or outline.
- **Tertiary:** Text-only with an arrow icon for "Read More" links.

### Cards
- Card-based layouts are the primary vessel for service offerings and case studies. Use a vertical orientation with a top-aligned photo, followed by a label, headline, and concise body text.

### Inputs & Forms
- Input fields use a white background with a light gray border. Focus states use a 2px Primary Red border. Labels are always positioned above the field in the uppercase `label-md` style.

### Data Displays
- Utilize "Status Pills" for industrial metrics (Active, Offline, Pending) using a combination of the primary palette and standard semantic colors (Green/Red/Amber).

### Hero Section
- Centered alignment. High-resolution industrial photography with a subtle dark overlay to ensure the white Montserrat `display-lg` text remains legible and impactful.