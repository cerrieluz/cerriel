---
name: Luminous Editorial
colors:
  surface: '#fbf9f9'
  surface-dim: '#dbdad9'
  surface-bright: '#fbf9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f3'
  surface-container: '#efeded'
  surface-container-high: '#e9e8e7'
  surface-container-highest: '#e4e2e2'
  on-surface: '#1b1c1c'
  on-surface-variant: '#4c4546'
  inverse-surface: '#303031'
  inverse-on-surface: '#f2f0f0'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#615e5b'
  on-secondary: '#ffffff'
  secondary-container: '#e7e1dd'
  on-secondary-container: '#676461'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1b1b1b'
  on-tertiary-container: '#848484'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#e7e1dd'
  secondary-fixed-dim: '#cbc5c2'
  on-secondary-fixed: '#1d1b19'
  on-secondary-fixed-variant: '#494644'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c6'
  on-tertiary-fixed: '#1b1b1b'
  on-tertiary-fixed-variant: '#474747'
  background: '#fbf9f9'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e2'
typography:
  display-lg:
    fontFamily: Bodoni Moda
    fontSize: 64px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Bodoni Moda
    fontSize: 40px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Bodoni Moda
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Bodoni Moda
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
  label-sm:
    fontFamily: Hanken Grotesk
    fontSize: 10px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  container-max: 1440px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style

The design system is anchored in the concept of "Luminous Editorial," a visual language specifically tailored for high-end fashion. It prioritizes the product as art, utilizing expansive whitespace to create a sense of breathing room and exclusivity. The aesthetic is a fusion of **Minimalism** and **High-Contrast**, drawing inspiration from printed luxury lookbooks where layout is architectural and deliberate.

The target audience is the discerning luxury consumer who values curation over volume. The UI should evoke a sense of calm, sophistication, and high-status clarity. By stripping away decorative UI clutter, the design system allows high-resolution photography to drive the narrative, ensuring the interface feels like a digital flagship boutique rather than a standard e-commerce platform.

## Colors

The palette is strictly curated to maintain an editorial atmosphere. The foundation is a monochromatic base of deep blacks and crisp whites, providing the highest possible contrast for text and structural elements. 

- **Primary Black:** Used for typography, icons, and primary CTAs to create a strong visual anchor.
- **Champagne Accent:** A soft, sophisticated blush used sparingly for hover states, subtle notifications, or "New In" highlights. It acts as a warm counterpoint to the clinical monochrome base.
- **Greyscale Tones:** Utilized for secondary information and hairline borders to maintain a hierarchy that doesn't compete with product colors.

## Typography

Typography in this design system is treated with the same precision as a fashion masthead. 

**Bodoni Moda** is the voice of the brand. It is used for all major headings and display text. Its high-contrast serifs convey heritage and luxury. Headlines should lean toward larger sizes with tighter tracking to emphasize their editorial nature.

**Hanken Grotesk** provides the functional backbone. It is a clean, sharp sans-serif that remains legible at small sizes, perfect for product descriptions, pricing, and navigation. Labels are frequently set in all-caps with generous letter spacing to evoke the feeling of high-end care labels and branding.

## Layout & Spacing

The design system employs a **Fixed Grid** model for desktop to ensure the catalog feels structured and intentional, while transitioning to a fluid, high-margin layout for mobile.

- **The Gallery Grid:** A 12-column system is used. Product listing pages typically utilize 2, 3, or 4-column spans to allow imagery enough space to breathe.
- **Whitespace as a Component:** Spacing is aggressive. Section gaps of 120px+ are used to separate different collections, preventing the interface from feeling "dense" or "discount."
- **Alignment:** Content is generally center-aligned for landing pages and left-aligned for functional shopping pages to maintain a balance between art and utility.

## Elevation & Depth

This design system avoids the use of shadows and traditional depth metaphors. Instead, it relies on **Tonal Layers** and **Low-Contrast Outlines**.

- **Hairline Borders:** Depth is defined by 1px borders in light grey (#E0E0E0). These "hairlines" separate sections without adding visual weight.
- **Layering:** Overlapping elements (e.g., a text box slightly overlapping a product image) are used to create a sophisticated, magazine-style layout.
- **Flat Surface:** All containers are flat white. There are no "elevated" cards or floating elements; the hierarchy is built entirely through size, typography, and color contrast.

## Shapes

The shape language is **Architectural**. To maintain a sharp, high-end feel, the design system uses very minimal rounding.

- **Corners:** A subtle 4px radius is applied to buttons and input fields to prevent them from feeling "aggressive," while maintaining an overall rectangular, structured silhouette.
- **Images:** Photography must always be sharp-cornered (0px) to mimic physical printed photographs.
- **Icons:** Use thin-stroke (1px or 1.5px) linear icons with square caps to match the architectural aesthetic.

## Components

### Buttons
Primary buttons are solid black with white Hanken Grotesk caps. Secondary buttons use a 1px black outline. Hover states involve a subtle shift to the Champagne accent or a slight opacity change.

### Input Fields
Inputs are minimalist, often consisting only of a bottom 1px border that turns black when focused. Labels are placed above the field in `label-sm` typography.

### Product Cards
Cards are "invisible"—they have no borders or background colors. They consist of a high-ratio vertical image (usually 3:4), followed by the brand name in `label-md` and the price in `body-md`.

### Chips & Tags
Used for "New Season" or "Sustainable," these are small, rectangular tags with no rounding, utilizing a light `secondary_color` (Champagne) background and black text.

### Navigation
The header is minimalist and transparent, turning solid white on scroll. It uses `label-md` for top-level categories to ensure a clean, horizontal scan.