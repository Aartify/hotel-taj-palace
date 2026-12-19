---
name: "Taj Lake Palace — The Palace That Floats"
description: "Editorial luxury hospitality design system for Taj Lake Palace, Udaipur, pairing 18th-century Mewar marble warmth with deep Lake Pichola tones and restrained antique gold."
---

## Overview

The Taj Lake Palace design system evokes the stillness, architectural grandeur, and royal intimacy of an 18th-century white marble palace floating on Lake Pichola. Designed for discerning international travelers, cultural connoisseurs, and luxury hospitality guests, the interface combines **Editorial Minimalism** with **Magazine-Inspired Asymmetric Composition**: generous ivory-marble whitespace, oversized serif display typography, full-bleed photography, and hairline sandstone separators.

The visual language deliberately rejects conventional hotel booking templates. There are no heavy drop shadows, no glassmorphism blurs, no loud gradients, and no repetitive card grids. Restraint is the signature of luxury.

## Colors

The palette is anchored in the physical materials of Udaipur and the palace itself: sun-warmed **Ivory Marble** (`#F2E9D9`), the **Deep Lake Blue** (`#172C35`) of Pichola at dusk, **Antique Champagne Gold** (`#B69A6B`) used only for hairline rules and key accents, **Midnight Charcoal** (`#292720`) for crisp editorial ink, **Warm Sandstone** (`#D6C5AD`) for subtle structural dividers, and **Pure White** (`#FFFFFF`) for luminous highlights.

```yaml
colors:
  ivory-marble: "#F2E9D9"
  deep-lake-blue: "#172C35"
  champagne-gold: "#B69A6B"
  midnight-charcoal: "#292720"
  warm-sandstone: "#D6C5AD"
  pure-white: "#FFFFFF"
  gold-ink: "#7C6540"
  lake-muted: "#354A53"
  light:
    surface: "#F2E9D9"
    on-surface: "#292720"
    surface-container-low: "#F6F0E5"
    surface-container: "#E7E2D7"
    surface-container-high: "#D6C5AD"
    primary: "#172C35"
    on-primary: "#FFFFFF"
    secondary: "#B69A6B"
    on-secondary: "#271900"
    outline: "#695D49"
    outline-variant: "#D6C5AD"
  dark:
    surface: "#172C35"
    on-surface: "#F2E9D9"
    surface-container: "#1E333C"
    on-surface-variant: "#D6C5AD"
    primary: "#B69A6B"
    on-primary: "#271900"
    outline: "#8C7348"
```

## Typography

A dramatic editorial pairing contrasts **Cormorant Garamond** for expressive, high-contrast display headlines with **Inter** for clean, understated body copy and tracked-out uppercase navigation. Heading scales maintain generous vertical rhythm and clear hierarchy between monumental hero statements and intimate architectural captions.

```yaml
typography:
  display-xl:
    fontFamily: "Cormorant Garamond"
    fontSize: 80px
    fontWeight: 400
    lineHeight: 84px
    letterSpacing: -1.5px
  display-xl-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.5px
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 62px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 42px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 30px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.2px
  headline-sm:
    fontFamily: "Cormorant Garamond"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Inter"
    fontSize: 17px
    fontWeight: 300
    lineHeight: 28px
    letterSpacing: 0.1px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 2.2px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 1.8px
```

## Layout & Spacing

The layout uses an **Asymmetric Editorial 12-Column Grid** on desktop (`max-w-[1360px]`) with generous outer margins and deliberate negative space, collapsing cleanly to a **Fluid Single-Column Grid** on mobile (`390px`) and tablet (`768px`). Sections breathe with large vertical intervals so each photograph and headline commands full attention.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 64px
  section-lg: 112px
  page-margin: 32px
```

## Elevation & Depth

Depth is achieved purely through **Tonal Layering** and **1px Hairline Separators** (`#D6C5AD` and `#B69A6B` at subtle contrast) rather than box shadows or frosted glass. Photography sits flush against ivory marble or deep lake blue planes, with thin editorial rules framing chapters and metadata.

## Shapes

Architectural precision defines the shape language: photographs, editorial containers, and primary buttons use **sharp (`0px`) or barely softened (`2px`) corners**, echoing cut marble blocks and framed gallery prints. Only the custom cursor trailing ring and subtle scroll indicators use `full` (`9999px`) circular geometry.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 2px
  md: 4px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Motion is choreographed like a slow, contemplative luxury film. Transitions are unhurried, using smooth cubic-bezier deceleration for typography reveals and gentle image parallax. Interactive buttons feature subtle magnetic attraction and crisp color inversions, while `prefers-reduced-motion` disables parallax and scroll-triggered translations immediately.

```yaml
motion:
  state-change:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-enter:
    duration: 700ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  image-scale:
    duration: 900ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Serene, authoritative, poetic yet factual. Every sentence honors the palace's living heritage without hyperbole or generic hospitality clichés.
- **Capitalisation:** Display headlines and navigation labels use refined uppercase with generous letter spacing; editorial narratives and descriptions use sentence case.
- **Terminology:** Refer to Taj Lake Palace as *the Palace*, its chambers as *Rooms & Suites*, and its culinary venues strictly by their verified names (*Neel Kamal*, *Bhairo*, *Jharokha*, *Amrit Sagar*).
- **Action labels:** Clear, inviting verb phrases such as *Discover the Palace*, *Reserve Your Stay*, *Explore Dining*, and *Check Availability*.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
