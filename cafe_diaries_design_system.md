---
name: "Cafe Diaries — Digital Diary Editorial System"
description: "A warm, luxury editorial design system inspired by vintage linen-bound diaries, European café culture, and sunlit food photography."
---

## Overview

Cafe Diaries is a luxury digital café diary for an urban dining space in Amar Colony, New Delhi. The aesthetic pairs contemporary editorial restraint with tactile, vintage diary warmth: sunlit ivory paper, deep espresso typography, vintage burgundy accents, and delicate handwritten Caveat annotations.

The system is designed for high-craft food storytelling and effortless WhatsApp-first ordering. It avoids generic restaurant templates, heavy drop shadows, excessive border radii, and dashboard chrome. Every layout relies on generous negative space, asymmetrical magazine-style grids, subtle paper grain, and crisp editorial hairlines.

## Colors

The palette preserves the six signature Cafe Diaries brand colors verbatim alongside contrast-verified semantic roles and muted dietary indicators for vegetarian and non-vegetarian dishes.

- **Warm Ivory (`#F8F1E7`)**: Primary paper-like canvas background.
- **Soft Sand (`#E8D8C4`)**: Secondary warm surface for editorial callouts, diary frames, and subtle tonal layering.
- **Vintage Burgundy (`#702D3B`)**: Primary action and focal accent color, paired with Warm Ivory or pure white text.
- **Espresso Brown (`#3D261C`)**: Deep roasted brown for structural headers, footers, and secondary actions.
- **Caramel Gold (`#C49A6C`)**: Warm metallic-inspired accent for handwritten highlights, dividers, and subtle badges.
- **Dark Ink (`#292421`)**: Primary body and headline ink on light surfaces.

```yaml
colors:
  warm-ivory: "#F8F1E7"
  vintage-burgundy: "#702D3B"
  espresso-brown: "#3D261C"
  caramel-gold: "#C49A6C"
  soft-sand: "#E8D8C4"
  dark-ink: "#292421"
  primary: "#702D3B"
  on-primary: "#F8F1E7"
  primary-container: "#FFECEE"
  on-primary-container: "#3C0515"
  secondary: "#3D261C"
  on-secondary: "#F8F1E7"
  secondary-container: "#E8D8C4"
  on-secondary-container: "#2B160D"
  accent: "#C49A6C"
  on-accent: "#2B1700"
  surface: "#F8F1E7"
  surface-container-lowest: "#FFFBFF"
  surface-container-low: "#F7F0E6"
  surface-container: "#E8D8C4"
  surface-container-high: "#DDD0BE"
  on-surface: "#292421"
  on-surface-variant: "#5B4135"
  outline: "#907063"
  outline-variant: "#D5C5B4"
  veg: "#2E6F40"
  non-veg: "#9E2A2B"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

Three Google Font families establish a clear editorial hierarchy: **Cormorant Garamond** for poetic, magazine-grade headlines; **DM Sans** for clean, legible navigation, body copy, and pricing; and **Caveat** for intimate handwritten diary annotations.

```yaml
typography:
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 64px
    fontWeight: 600
    lineHeight: 68px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 54px
    letterSpacing: -0.25px
  display-md-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 30px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.2px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.2px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "DM Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.6px
  label-sm:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.8px
  handwritten-lg:
    fontFamily: "Caveat"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0.2px
  handwritten-md:
    fontFamily: "Caveat"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 26px
    letterSpacing: 0.2px
  handwritten-sm:
    fontFamily: "Caveat"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0.2px
```

## Layout & Spacing

Desktop layouts use a generous **1440px** editorial canvas with a **1280px** inner content grid, asymmetrical column splits (such as 7/5 or 5/7), and **64px–96px** vertical breathing room between chapters. Mobile layouts target **390px** with **20px** horizontal page margins, single-column or horizontal-scroll carousels, and sticky bottom ordering controls.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin-desktop: 64px
  page-margin-mobile: 20px
```

## Elevation & Depth

Depth is achieved primarily through **tonal paper layering** (`warm-ivory` → `surface-container-low` → `soft-sand`) and **delicate 1px editorial hairlines** (`outline-variant`) rather than heavy box shadows. Floating elements (the top navigation bar, shopping bag drawer, checkout modal, and subtle photo prints) use soft, warm-tinted ambient shadows (`rgba(61, 38, 28, 0.08)` to `rgba(61, 38, 28, 0.14)`). Decorative diary layers (coffee cup, beans, steam, linen, open notebook) sit on distinct DOM layers with explicit `z-index` for future parallax and motion choreography.

## Shapes

To honor the tactile vintage diary and luxury magazine aesthetic, corners are **sharp to softly tailored** (`2px` to `8px`), avoiding bubbly or overly rounded card corners. Circular crops (`9999px`) are reserved exclusively for organic food category medallions, dietary dots, and compact icon buttons.

```yaml
rounded:
  none: 0px
  xs: 2px
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is gentle, tactile, and unhurried—like turning a heavy cotton-paper page or watching steam rise from a fresh cappuccino. Interactive controls respond crisply, while drawers and diary reveals decelerate smoothly. Decorative layers (floating beans, coffee steam, diary page reveals) are structured for future GSAP or ScrollTrigger animation without heavy runtime motion during static UI inspection.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  drawer-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  drawer-exit:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 1, 1)
  page-reveal:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

- **Tone of voice**: Warm, inviting, poetic, and unpretentious. Reads like a well-kept personal diary rather than a corporate restaurant chain.
- **Capitalization**: Editorial Title Case for main chapter headlines (`Every Bite Has a Story.`), Sentence case for body copy and descriptions, and natural handwritten casing for Caveat annotations (`Life happens. Coffee helps.`).
- **Currency & Pricing**: All prices are formatted in Indian Rupees (`₹349`, `₹299`) with `tabular-nums`. Reference prices are clearly marked as editable placeholders where unconfirmed; never invent brand history, founder names, or establishment dates.
- **Ordering Flow**: Direct, frictionless WhatsApp-first ordering (`+91 9953906393`) with no login walls or online payment gateways.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Drawer** → `@components/drawer.html` — `drawer-left`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
