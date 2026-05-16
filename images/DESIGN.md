---
name: Artisanal Crochet Design System
colors:
  surface: '#fbfaee'
  surface-dim: '#dbdbcf'
  surface-bright: '#fbfaee'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f4e8'
  surface-container: '#efeee3'
  surface-container-high: '#e9e9dd'
  surface-container-highest: '#e4e3d7'
  on-surface: '#1b1c15'
  on-surface-variant: '#53433d'
  inverse-surface: '#303129'
  inverse-on-surface: '#f2f1e5'
  outline: '#86736b'
  outline-variant: '#d8c2b9'
  surface-tint: '#8d4e2d'
  primary: '#8a4b2b'
  on-primary: '#ffffff'
  primary-container: '#a86341'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb693'
  secondary: '#536348'
  on-secondary: '#ffffff'
  secondary-container: '#d6e8c6'
  on-secondary-container: '#59694e'
  tertiary: '#5e5c51'
  on-tertiary: '#ffffff'
  tertiary-container: '#777568'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbcc'
  primary-fixed-dim: '#ffb693'
  on-primary-fixed: '#351000'
  on-primary-fixed-variant: '#703718'
  secondary-fixed: '#d6e8c6'
  secondary-fixed-dim: '#bbccab'
  on-secondary-fixed: '#121f0a'
  on-secondary-fixed-variant: '#3c4b32'
  tertiary-fixed: '#e7e2d4'
  tertiary-fixed-dim: '#cbc6b8'
  on-tertiary-fixed: '#1d1c13'
  on-tertiary-fixed-variant: '#49473c'
  background: '#fbfaee'
  on-background: '#1b1c15'
  surface-variant: '#e4e3d7'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Playfair Display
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
    lineHeight: '1.4'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1280px
  gutter: 24px
---

## Brand & Style

This design system is built to evoke the tactile, slow-paced essence of hand-crocheted goods. It targets a discerning audience that values heritage, craftsmanship, and the "slow-fashion" movement. The emotional response is one of comfort, quality, and quiet sophistication—professional enough to instill trust in an e-commerce setting, yet warm enough to feel like a personal studio visit.

The design style is a blend of **Tactile Minimalism**. It relies on generous whitespace to let product photography breathe, paired with soft shadows and organic depth to mimic the physical layering of textiles. This system avoids the clinical coldness of standard e-commerce by introducing subtle grain, warm color transitions, and a "squishy" physical logic to UI interactions.

## Colors

The palette is rooted in natural, earthy tones that reflect organic fibers and botanical dyes.

*   **Primary (Terracotta - #C57B57):** Used for primary actions, price points, and key brand moments. It represents the "pop" of a finished piece.
*   **Secondary (Sage Green - #98A98A):** Used for success states, category tags, and secondary navigation elements, providing a calming contrast.
*   **Tertiary (Soft Beige - #F5F0E1):** Used for container backgrounds, hover states, and structural depth to separate content sections without using harsh lines.
*   **Neutral (Cream - #FDFCF0):** The base canvas. It replaces pure white to reduce eye strain and provide a "parchment" or "natural wool" feel to the interface.

## Typography

This design system utilizes a high-contrast typographic pairing to balance editorial elegance with functional clarity.

**Playfair Display** is reserved for display headings and product titles. It should be typeset with slightly tighter letter-spacing in larger sizes to emphasize its sophisticated, transitional serif details.

**Inter** handles all functional UI, body copy, and metadata. Its neutral, grotesque structure ensures high legibility against textured backgrounds. Labels and small navigation items should utilize the SemiBold weight with a slight tracking increase (5%) to maintain clarity at small scales.

## Layout & Spacing

The layout philosophy follows a **Fixed Grid** model for desktop to maintain a boutique, curated feel, transitioning to a fluid model for mobile devices. 

*   **Desktop:** 12-column grid with a 1280px maximum container width. Gutters are set to 24px. Margins should be generous (80px+) to create a luxury editorial aesthetic.
*   **Tablet:** 8-column grid with 24px gutters and 32px side margins.
*   **Mobile:** 4-column fluid grid with 16px gutters and 16px side margins.

Vertical rhythm is strictly maintained using a base-8px scale. Product grids should favor asymmetrical layouts or varied aspect ratios to mimic the organic nature of handmade items.

## Elevation & Depth

This design system uses **Ambient Shadows** and **Tonal Layers** to create a sense of physical space. Depth is not communicated through grey shadows, but rather through "warm depth"—shadows that incorporate a hint of the Terracotta or Beige tones.

1.  **Level 0 (Base):** Cream (#FDFCF0) background.
2.  **Level 1 (Cards/Containers):** Soft Beige (#F5F0E1) with a very soft, diffused shadow (Blur: 20px, Y: 4px, Opacity: 5% of #C57B57).
3.  **Level 2 (Floating/Modals):** Cream surface with a more pronounced elevation (Blur: 40px, Y: 12px, Opacity: 8% of #C57B57).

Avoid harsh borders. Use subtle value shifts between Beige and Cream to define areas. If an outline is required, use a 1px stroke of #98A98A at 20% opacity.

## Shapes

The shape language is consistently **Rounded**. Sharp corners are avoided to maintain the "soft goods" metaphor of crochet. 

*   **Buttons & Inputs:** Use a 0.5rem (8px) radius.
*   **Product Cards:** Use a 1rem (16px) radius to create a soft frame for photography.
*   **Modals & Flyouts:** Use a 1.5rem (24px) radius on top corners to evoke a "nesting" feeling.

Icons should follow a rounded-cap style (Material Rounded or similar) to ensure they feel part of the same visual family.

## Components

### Buttons
Primary buttons use a solid Terracotta fill with white or Cream text. Secondary buttons use a Sage Green outline (2px) or a Soft Beige fill. All buttons feature a subtle "lift" on hover, where the shadow deepens and the element moves 1px upward.

### Input Fields
Inputs are styled with a Soft Beige background and a subtle bottom-border (2px) in Sage Green when focused. Labels always sit above the field in `label-md` Inter.

### Cards
Product cards are the centerpiece. They should have no visible border, relying on the Cream-on-Beige tonal shift and a soft ambient shadow. Photography should have a slight "grain" overlay to emphasize texture.

### Chips & Tags
Used for material types (e.g., "100% Cotton", "Hand-dyed"). These should be pill-shaped with a Sage Green background at 10% opacity and Sage Green text.

### Breadcrumbs & Pagination
Minimalist and light. Use the `label-sm` typography with Sage Green for active states. Use custom SVG icons for arrows that resemble a simple crochet hook or needle tip.

### Progress Indicators
For checkout or multi-step forms, use a "stitched" line effect—a dashed line that connects nodes, mimicking a running stitch.