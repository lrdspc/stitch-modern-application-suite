---
name: High-Performance Athletic
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c5c9ae'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8f937b'
  outline-variant: '#444934'
  surface-tint: '#aed50d'
  primary: '#ffffef'
  on-primary: '#293500'
  primary-container: '#c8f135'
  on-primary-container: '#566c00'
  inverse-primary: '#526600'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#fefdff'
  on-tertiary: '#0c3447'
  tertiary-container: '#c2e6ff'
  on-tertiary-container: '#45687d'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#c9f236'
  primary-fixed-dim: '#aed50d'
  on-primary-fixed: '#171e00'
  on-primary-fixed-variant: '#3d4d00'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#c5e7ff'
  tertiary-fixed-dim: '#a8cbe4'
  on-tertiary-fixed: '#001e2d'
  on-tertiary-fixed-variant: '#274b5f'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
  pure-black: '#000000'
  status-warning: '#FFB800'
  border-subtle: '#333333'
  text-muted: '#888888'
typography:
  display-giant:
    fontFamily: Bebas Neue
    fontSize: 120px
    fontWeight: '700'
    lineHeight: 110px
    letterSpacing: -0.02em
  display-lg:
    fontFamily: Bebas Neue
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 64px
  headline-lg:
    fontFamily: Bebas Neue
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: 0.05em
  headline-md:
    fontFamily: Bebas Neue
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: 0.05em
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
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-margin: 1.5rem
  gutter: 1rem
  touch-target-min: 2.75rem
  button-height-standard: 3.5rem
  button-height-heavy: 5rem
  stack-gap-lg: 2rem
---

## Brand & Style

This design system is engineered for intensity, speed, and focus. It targets high-performance athletes and gym-goers who require immediate data legibility under physical strain and varying light conditions. The brand personality is aggressive, energetic, and professional, mirroring the aesthetic of premium performance athletic gear.

The visual style is a hybrid of **Modern Minimalism** and **Glassmorphism**. It utilizes a "Data-First" philosophy where massive typography and high-contrast accents take center stage against a void-like background. The tension between the "hard" condensed display typography and "soft" oversized container radii creates a sophisticated, high-end feel that distinguishes the product from standard utility apps.

## Colors

The palette is optimized for extreme visibility in gym environments. A dark-mode-first approach minimizes glare and saves battery life during long workout sessions.

- **Primary (Electric Lime):** Reserved for critical actions, progress indicators, and active states. It serves as the primary "energy" vector of the UI.
- **Surface (Dark Grey):** Used for cards and secondary sections to create depth against the deep black background.
- **Neutral (Deep Black):** The foundation of the app, ensuring the highest possible contrast for the Electric Lime highlights.
- **Pure Black:** Used for the absolute base layer to create a "borderless" effect on OLED screens.

## Typography

The dual-font strategy separates "Data/Metrics" from "Instructions/Function." 

**Bebas Neue** is used for all performance-related strings: rep counts, timers, weights, and screen titles. Its condensed nature allows for massive sizing without breaking layouts. **Inter** handles all instructional and secondary text, providing high legibility for longer reading tasks. 

For workout timers and rest screens, use the `display-giant` level to ensure the user can read the clock from several meters away while the device is on the floor or a bench.

## Layout & Spacing

The layout utilizes a **fluid grid** with a generous "black space" philosophy. By increasing margins and gaps, the UI reduces cognitive load during physical exertion.

- **Breakpoints:** Optimized for mobile-first PWA usage (390px, 768px, 1024px).
- **Workout Mode:** Transitions to a single-column, high-focus layout with heavy vertical stacking.
- **Touch Targets:** All interactive elements must adhere to a minimum 44px (2.75rem) height, with primary workout inputs scaling up to 80px (5rem) for easy tapping with sweaty or shaking hands.

## Elevation & Depth

Hierarchy is achieved through **tonal layering** and **glassmorphism** rather than traditional drop shadows.

1.  **Base Layer:** Pure Black (#000000).
2.  **Surface Layer:** Dark Grey (#1A1A1A) with a subtle 1px border (#333333).
3.  **Floating/Overlay Layer:** High-blur glassmorphism (Backdrop Filter: 20px-30px). 

The Bottom Navigation and Rest Timer Overlays use semi-transparent backgrounds with a heavy blur to maintain a sense of context while prioritizing the active foreground task.

## Shapes

The shape language features extreme **softness** (24px to 32px radii) to contrast against the sharp, condensed typography. This juxtaposition is a core identifier of the design system.

- **Cards:** Use `rounded-xl` (1.5rem / 24px) or higher for main content containers.
- **Buttons:** Primary action buttons should be **pill-shaped** for maximum distinction.
- **Inputs:** Use `rounded-lg` (1rem / 16px) to maintain a consistent but slightly more structured look than buttons.
- **Media:** Exercise GIFs and images must inherit the container's 24px-32px radius to feel integrated.

## Components

- **Buttons:** Primary buttons are Electric Lime with black text, pill-shaped, and 56px high. Secondary buttons use an outline style with the `#333333` border.
- **Workout Inputs:** Massive input fields for "KG" and "Reps" (80px height) using Bebas Neue for the values.
- **Cards:** Surfaces should be `#1A1A1A` with a subtle `#333333` border. Content inside cards should follow the `stack-gap-lg` for internal spacing.
- **Chips/Status:** Use Electric Lime for success/completion. Use `#FFB800` (Amber) for offline warnings or "Personal Record" alerts.
- **Rest Timer Overlay:** A full-screen component with a `#000000CC` background and 40px backdrop blur. The countdown timer uses `display-giant` typography.
- **Progress Rings:** Use SVG strokes in Electric Lime against a Dark Grey track.
- **Bottom Navigation:** Fixed glassmorphic bar with blurred background and high-contrast icons. Active state indicated by an Electric Lime dot or icon tint.