---
name: Atlas Immersive
colors:
  surface: '#111415'
  surface-dim: '#111415'
  surface-bright: '#373a3b'
  surface-container-lowest: '#0c0f10'
  surface-container-low: '#191c1d'
  surface-container: '#1d2021'
  surface-container-high: '#282a2b'
  surface-container-highest: '#323536'
  on-surface: '#e1e3e4'
  on-surface-variant: '#c3c7ce'
  inverse-surface: '#e1e3e4'
  inverse-on-surface: '#2e3132'
  outline: '#8d9198'
  outline-variant: '#42474d'
  surface-tint: '#a8caef'
  primary: '#a8caef'
  on-primary: '#0b3351'
  primary-container: '#002b49'
  on-primary-container: '#7293b6'
  inverse-primary: '#406182'
  secondary: '#ebc078'
  on-secondary: '#422c00'
  secondary-container: '#5f4103'
  on-secondary-container: '#d9af69'
  tertiary: '#71d7cd'
  on-tertiary: '#003733'
  tertiary-container: '#002f2b'
  on-tertiary-container: '#31a096'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#cfe5ff'
  primary-fixed-dim: '#a8caef'
  on-primary-fixed: '#001d34'
  on-primary-fixed-variant: '#274969'
  secondary-fixed: '#ffdeab'
  secondary-fixed-dim: '#ebc078'
  on-secondary-fixed: '#271900'
  on-secondary-fixed-variant: '#5f4103'
  tertiary-fixed: '#8ef4e9'
  tertiary-fixed-dim: '#71d7cd'
  on-tertiary-fixed: '#00201d'
  on-tertiary-fixed-variant: '#00504a'
  background: '#111415'
  on-background: '#e1e3e4'
  surface-variant: '#323536'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  data-label:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  data-value:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 18px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  container-max: 1440px
---

## Brand & Style
The design system for this product is centered on the concept of "Cinematic Discovery." It targets curious explorers, researchers, and data enthusiasts who value both the aesthetic beauty of global geography and the precision of analytical data. The visual style is a hybrid of **Modern Corporate** and **Editorial Luxury**, evoking the feeling of a premium digital broadsheet merged with a high-tech navigational dashboard.

The emotional response should be one of awe tempered by authority. It uses a **Dark Mode** foundation to let photography and data visualizations pop, creating a "theatrical" environment where the interface recedes to prioritize content. High-contrast typography and precise linework ensure that the vast amount of information remains digestible and structured.

## Colors
The palette is anchored by a **Deep Navy** (#002B49) base, providing a stable, professional, and immersive background. This is contrasted with a **Champagne Gold** (#E5BA73) secondary color used sparingly for high-value highlights, active states, and premium callouts, echoing the aesthetic of vintage maps and luxury editorial.

**Teal** (#4DB6AC) serves as a functional tertiary color for data visualization and success states, while the **Neutral** (#F8F9FA) is reserved for primary text to ensure maximum readability against the dark canvases. All colors are calibrated for high contrast to maintain accessibility in a data-rich environment.

## Typography
This design system employs a sophisticated tri-font strategy:

1.  **Headlines & Display:** `Playfair Display` is used for all major titles and storytelling headers. It provides the "National Geographic" editorial feel—elegant, high-contrast, and authoritative.
2.  **Body & UI:** `Inter` handles the heavy lifting for descriptions, UI labels, and instructional text. Its neutral, systematic nature ensures clarity even in dense comparison tables.
3.  **Data & Accents:** `JetBrains Mono` is utilized for technical markers, coordinates, population counts, and metadata. The monospaced nature of the font emphasizes the "dashboard" aspect of the app, ensuring that numeric values align perfectly in tables and vertical lists.

For display styles, use tight letter-spacing to enhance the cinematic impact. For data labels, use uppercase with expanded letter-spacing to differentiate from standard UI text.

## Layout & Spacing
The layout follows a **Fluid Grid** model with a strict 4px baseline rhythm to maintain alignment across dense data sets. 

- **Desktop:** A 12-column grid with 24px gutters. Large margins (64px) are used to create "whitespace" that feels like an intentional frame for the content.
- **Mobile:** A 4-column grid with 16px gutters and 20px margins. 
- **Content Density:** Data tables and comparison views should utilize "Compact Spacing" (8px between rows), while editorial sections and articles should use "Expansive Spacing" (32px+ between blocks) to encourage a slower reading pace.

## Elevation & Depth
To maintain the immersive, dark aesthetic, depth is created through **Tonal Layering** rather than heavy shadows. 

- **Surface Levels:** The background is the darkest Navy. Secondary containers (cards, sidebars) use a slightly lighter tint of Navy to appear "closer" to the user.
- **Outlines:** Use low-contrast, 1px borders (#FFFFFF at 10% opacity) for cards and input fields. This creates structure without breaking the seamless, dark feel.
- **Backdrop Blurs:** Use 20px Gaussian blurs on navigation bars and floating overlays to maintain context of the underlying maps or imagery, creating a "glass dashboard" effect.

## Shapes
The shape language is **Rounded**, striking a balance between modern software and organic forms. 

- **Standard Elements:** Buttons and input fields use a 0.5rem (8px) radius.
- **Feature Cards:** Larger containers use 1rem (16px) for a softer, more premium editorial appearance.
- **Data Markers:** Use circular (pill-shaped) tags for status indicators or map markers to distinguish them from structural UI components.

## Components
- **Buttons:** Primary buttons use the Champagne Gold background with dark text. Secondary buttons are ghost-style with the Deep Navy background and a light-border outline.
- **Data Tables:** Use a header row in `JetBrains Mono` (Data Label style) with a subtle bottom border. Rows should have an alternating "Zebra" tint (2% opacity difference) for readability.
- **Chips:** Small, pill-shaped elements using the monospaced font for categories like "Continent" or "Climate Zone."
- **Inputs:** Dark-filled fields with a subtle border. On focus, the border transitions to the primary Teal color.
- **Cards:** No heavy shadows; use a 1px border and a slightly lighter surface color than the page background. Headers within cards should use `Playfair Display` at a smaller scale.
- **Comparison Rows:** Use the monospaced font for numerical values to ensure that columns of numbers align vertically, facilitating quick visual scanning.