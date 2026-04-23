---
name: Midnight
colors:
  surface: '#0c1324'
  surface-dim: '#0c1324'
  surface-bright: '#33394c'
  surface-container-lowest: '#070d1f'
  surface-container-low: '#151b2d'
  surface-container: '#191f31'
  surface-container-high: '#23293c'
  surface-container-highest: '#2e3447'
  on-surface: '#dce1fb'
  on-surface-variant: '#cfc2d6'
  inverse-surface: '#dce1fb'
  inverse-on-surface: '#2a3043'
  outline: '#988d9f'
  outline-variant: '#4d4354'
  surface-tint: '#ddb7ff'
  primary: '#ddb7ff'
  on-primary: '#490080'
  primary-container: '#b76dff'
  on-primary-container: '#400071'
  inverse-primary: '#842bd2'
  secondary: '#c4c1fb'
  on-secondary: '#2d2a5b'
  secondary-container: '#444173'
  on-secondary-container: '#b3afe9'
  tertiary: '#ffafd3'
  on-tertiary: '#620040'
  tertiary-container: '#e364a7'
  on-tertiary-container: '#560038'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#f0dbff'
  primary-fixed-dim: '#ddb7ff'
  on-primary-fixed: '#2c0051'
  on-primary-fixed-variant: '#6900b3'
  secondary-fixed: '#e3dfff'
  secondary-fixed-dim: '#c4c1fb'
  on-secondary-fixed: '#181445'
  on-secondary-fixed-variant: '#444173'
  tertiary-fixed: '#ffd8e7'
  tertiary-fixed-dim: '#ffafd3'
  on-tertiary-fixed: '#3d0026'
  on-tertiary-fixed-variant: '#85145a'
  background: '#0c1324'
  on-background: '#dce1fb'
  surface-variant: '#2e3447'
typography:
  h1:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  h3:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  caption:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-padding: 24px
  gutter: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system for EchoVault is built upon the concept of a "Digital Sanctuary"—a private, secure space for nocturnal introspection. The brand personality is enigmatic yet reliable, evoking the feeling of a high-tech vault where thoughts are preserved. 

The visual style blends **Minimalism** with **Glassmorphism**. By stripping away unnecessary decorative elements and focusing on a deep, expansive dark mode, the design system emphasizes content focus. Glassmorphic layers provide a sense of depth and translucency, suggesting that the "vault" is not a heavy, solid box, but a fluid, modern space. The emotional response should be one of calm, focus, and digital prestige.

## Colors

The palette is anchored in a "Deep Space" background to minimize eye strain during late-night journaling. 

- **Primary:** A vibrant Neon Violet used exclusively for call-to-action elements, active states, and brand-defining highlights.
- **Secondary:** A deep Indigo-Navy used for container backgrounds and subtle tonal shifts.
- **Tertiary:** A soft Rose-Pink used sparingly for secondary accents or emotive highlights within the journal entries.
- **Neutral:** The core background is an almost-black Navy (#020617), with varying shades of slate used for text hierarchy to ensure high contrast without the harshness of pure white on black.

## Typography

The design system utilizes a dual-font strategy to balance technical precision with human warmth. 

**Space Grotesk** is used for headings to provide a geometric, futuristic character that aligns with the "Vault" theme. Its slightly eccentric letterforms at larger scales create a distinctive brand voice. 

**Manrope** is used for all body copy and interface labels. Its refined, balanced structure ensures maximum readability for long-form journaling. Text contrast is strictly maintained: Primary body text uses high-brightness slate, while metadata and labels use mid-tone neutrals to create a clear information hierarchy.

## Layout & Spacing

This design system employs a **fluid grid** with an 8px base unit. Layouts should prioritize generous vertical rhythm to give journal entries room to breathe. 

Margins are set at a minimum of 24px for mobile and scale up for larger viewports to keep content centered and focused. Content cards should span the full width of the container in mobile views, while adopting a multi-column staggered "masonry" approach on tablets to accommodate varying entry lengths.

## Elevation & Depth

Depth is achieved through **Glassmorphism** and tonal stacking rather than traditional drop shadows. 

1. **Base Layer:** The deepest layer (#020617).
2. **Surface Layer:** A slightly lighter navy (#0F172A) used for subtle grouping.
3. **Glass Cards:** The primary container for entries. These use a semi-transparent background (RGBA 30, 27, 75, 0.4) with a `backdrop-filter: blur(12px)`.
4. **Interactive Overlays:** Modals and menus use a more pronounced blur (20px) and a thin 1px border with a low-opacity violet gradient to simulate a light-catching glass edge.

## Shapes

The shape language is consistently **Rounded**. Standard UI components like buttons and input fields utilize a 0.5rem (8px) corner radius. Larger containers, such as journaling cards and modals, use the `rounded-xl` setting (1.5rem / 24px) to soften the "tech" aesthetic and make the app feel more approachable and personal.

## Components

- **Buttons:** Primary buttons are solid Neon Violet with white or near-white text. Secondary buttons use a "Ghost" style with a 1px Neon Violet border and no fill.
- **Journal Cards:** These are the centerpiece. Use the Glassmorphic style defined in the Elevation section. Include a subtle inner glow on the top-left edge to enhance the glass effect.
- **Input Fields:** Dark, recessed backgrounds with a simple bottom border that glows Neon Violet when focused.
- **Chips/Tags:** Used for "Mood" or "Category" tagging. These should be pill-shaped with a low-opacity violet fill (10%) and vibrant text.
- **Interactive Echoes:** When a user saves an entry, use a subtle radial gradient pulse (the "Echo") in the background to provide tactile visual feedback.
- **Floating Action Button (FAB):** A circular button for "New Entry" utilizing a vibrant gradient from Neon Violet to Tertiary Pink, positioned at the bottom right with a high-diffusion violet shadow.