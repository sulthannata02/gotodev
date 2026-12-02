---
name: GotoDev
description: Midnight indigo editorial learning expedition from PHP basics to Laravel mastery.
colors:
  midnight-canvas: "#050a32"
  abyss-ground: "#070d3e"
  deep-well: "#040826"
  lab-panel: "#0e1352"
  royal-indigo-card: "#181e72"
  surface-elevated: "#1d2480"
  coral-accent: "#ec482c"
  coral-hover: "#f7593d"
  amber-beacon: "#ff9f3f"
  ink-primary: "#ffffff"
  ink-reading: "#d6dcfa"
  ink-secondary: "#b8c0eb"
  ink-muted: "#8a94cc"
  border-indigo: "rgba(196, 206, 255, 0.16)"
typography:
  display:
    fontFamily: "Red Hat Display, system-ui, sans-serif"
    fontSize: "clamp(2.65rem, 5vw, 4.5rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Red Hat Display, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Red Hat Display, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  code:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  none: "0px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "40px"
  xl: "80px"
components:
  button-primary:
    backgroundColor: "{colors.coral-accent}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.none}"
    padding: "10px 24px"
  button-primary-hover:
    backgroundColor: "{colors.coral-hover}"
  button-hero:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.midnight-canvas}"
    rounded: "{rounded.none}"
    padding: "14px 28px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.none}"
    padding: "8px 20px"
  card-phase:
    backgroundColor: "{colors.royal-indigo-card}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.none}"
    padding: "24px"
---

# Design System: GotoDev

## Overview

**Creative North Star: "The Twilight Expedition"**

GotoDev treats learning PHP through Laravel as a calm, deliberate twilight expedition across five sequential mountain camps rather than a generic light-mode course catalog. Deep midnight indigo surfaces anchor reading focus and syntax legibility, while sunset amber and vivid coral-orange highlight action triggers, active progress, and mental-model breakthroughs.

On the landing surface, dramatic twilight illustration, crisp square-edged cards, and an asymmetric overlapping showcase frame the curriculum promise. Inside the lesson workspace, the world frames a calm `68ch` reading column beside a sticky interactive PHP sandbox and memory tracer.

**Key Characteristics:**
- Deep midnight indigo canvas (`#050a32`) paired seamlessly with royal indigo cards (`#181e72`) so bespoke twilight illustrations melt directly into card surfaces.
- Crisp 0px architectural edges across buttons, phase cards, code sandboxes, and showcase panels—with full pills reserved solely for slide pagination dots and status dots.
- Indigo-tinted secondary typography (`#b8c0eb`, `#8a94cc`) preserving natural chromatic harmony without neutral gray wash.

## Colors

The palette commits to deep midnight indigo surfaces anchored by warm twilight amber and high-energy coral CTA accents.

### Primary
- **Coral Signal** (`#ec482c`): Primary CTA buttons, active phase card bottom indicator bars (`4px`), active carousel tabs, and interactive challenge triggers.
- **Coral Signal Hover** (`#f7593d`): Hover and active state shift on primary coral buttons.

### Secondary
- **Amber Beacon** (`#ff9f3f`): Hero spark asterisk (`*`), mastery progress highlights, trace variable keys, and active step counters.

### Neutral
- **Midnight Canvas** (`#050a32`): Primary document ground and seamless hero background.
- **Abyss Band** (`#070d3e`): Header wayfinding bars and closing guarantee band.
- **Deep Well** (`#040826`): Code editor, terminal output, and footer surface.
- **Lab Panel** (`#0e1352`): Syllabus strips, interactive diagrams, and progress breakdown containers.
- **Royal Indigo Card** (`#181e72`): Phase track cards and asymmetric showcase detail panel.
- **Ink Primary** (`#ffffff`): Headings, primary labels, and crisp hero CTA background.
- **Ink Reading** (`#d6dcfa`): Long-form lesson prose and code breakdown explanations.
- **Ink Secondary** (`#b8c0eb`): Subtitles, phase descriptions, and inactive navigation links.
- **Ink Muted** (`#8a94cc`): Line numbers, estimated minutes, and hairline section metadata.
- **Indigo Hairline** (`rgba(196, 206, 255, 0.16)`): Structural 1px borders and horizontal section rules.

### Named Rules
**The Tinted Ink Rule.** Secondary and muted text on dark indigo surfaces must always be tinted from the indigo-white family (`#b8c0eb` / `#8a94cc`), never neutral gray.

**The Single-Accent Sparing Rule.** Coral (`#ec482c`) marks primary triggers and active selections only; headings remain pure solid white (`#ffffff`) without gradient text.

## Typography

**Display Font:** Red Hat Display (weights 600, 700, 800; self-hosted via `@fontsource/red-hat-display`)
**Body Font:** Onest (weights 400, 500, 600, 700; self-hosted via `@fontsource/onest`)
**Code Font:** JetBrains Mono (weights 400, 500, 600; self-hosted via `@fontsource/jetbrains-mono`)

**Character:** Geometric clarity in display headings paired with open, comfortable Indonesian prose rhythm in Onest and tabular precision in JetBrains Mono strictly for code, trace tables, and phase numerals.

### Hierarchy
- **Display** (`800`, `clamp(2.65rem, 5vw, 4.5rem)`, `1.02`): Landing hero headline (`PHP KE LARAVEL*`).
- **Headline** (`700`, `clamp(2.25rem, 4vw, 3rem)`, `1.08`): Major section titles (`Pilih Jalur Penguasaan`, `Studio Praktik & Bedah Kode`).
- **Title** (`700`, `1.25rem`, `1.25`): Phase card titles and interactive module headings.
- **Body** (`400`, `1rem`, `1.75`): Lesson explanations constrained to `68ch` max measure for effortless long-form reading.
- **Code / Monospace** (`400–600`, `0.75rem`, `1.5`): PHP code editor, line numbers, memory snapshots, and SQL output.

### Named Rules
**The Earned Monospace Rule.** `JetBrains Mono` appears strictly in code blocks, memory traces, line numbers, and technical paths—never as decorative eyebrow labels.

## Layout

Content spans a `max-w-7xl` (`1280px`) container with horizontal padding of `24px` (`px-6`) on mobile/tablet and `40px` (`lg:px-10`) on desktop. Sections maintain generous vertical breathing room (`py-20` to `py-24`).

On `/`, sections follow a three-beat cadence: full-bleed atmospheric hero, 3-column interactive phase carousel with flanking arrows and integrated syllabus strip, and an asymmetric overlapping lab showcase. Inside `/belajar/[phaseSlug]/[lessonSlug]`, desktop splits `7:5` (`lg:grid-cols-12`) between a `68ch` reading column and a sticky PHP sandbox panel (`lg:sticky lg:top-20`). Mobile stacks cleanly at `390px` with `overflow-x: clip` and wrapped button groups.

## Elevation & Depth

GotoDev combines tonal surface stepping (`#050a32` -> `#0e1352` -> `#181e72`) with soft, blurred directional shadows on elevated interactive modules (`0 26px 60px rgba(2, 5, 28, 0.75)` on active phase cards and `0 28px 68px rgba(2, 4, 24, 0.82)` on the overlapping showcase preview window).

### Shadow Vocabulary
- **Active Card Lift** (`box-shadow: 0 26px 60px rgba(2, 5, 28, 0.75)`): Applied to the currently selected phase card paired with a `-4px` vertical translate and `4px` bottom coral accent bar.
- **Overlapping Window Depth** (`box-shadow: 0 28px 68px rgba(2, 4, 24, 0.82)`): Separates the interactive preview frame over the royal indigo showcase panel.

### Named Rules
**The Soft Twilight Shadow Rule.** Every shadow carries offset and soft blur against deep midnight navy; zero-blur hard offset shadows are prohibited.

## Shapes

Sharp architectural `0px` corners govern cards, buttons, inputs, code editors, and callouts throughout the application. The only circular radii (`9999px`) belong to tiny slide indicator dots (`8px` height) and section dot indicators (`6px`). Card illustrations fade seamlessly into `#181e72` using radial edge masking (`radial-gradient(ellipse 88% 88% at 50% 48%, #000 62%, transparent 100%)`).

## Components

Every interactive component delivers distinct resting, hover, and `:focus-visible` states (`2px solid #ff9f3f` with `2px` offset).

### Buttons
- **Shape:** Sharp rectangular (`0px` radius).
- **Primary (`Coral CTA`):** `#ec482c` background, `#ffffff` bold text, `10px 24px` padding; hover shifts to `#f7593d`.
- **Hero Light (`White CTA`):** `#ffffff` background, `#050a32` bold text, `14px 28px` padding with `#ec482c` arrow icon.
- **Outline / Secondary:** Transparent or `#0e1352` background with `1px solid rgba(196, 206, 255, 0.28)`, `#ffffff` text; hover transitions border to `#ff9f3f` or `#ec482c`.

### Cards / Containers
- **Corner Style:** `0px` radius.
- **Background:** `#181e72` for phase cards; `#0e1352` or `#131861` for syllabus/diagram/callout containers.
- **Border:** `1px solid rgba(196, 206, 255, 0.16)`; active phase card adds a `4px` solid bottom edge in `#ec482c`.

### Inputs / Fields
- **Style:** `#050a32` or `#040826` background, `1px solid rgba(196, 206, 255, 0.22)` border, `0px` radius, `#ff9f3f` caret.
- **Focus:** `2px solid #ff9f3f` outline offset `2px`.

### Navigation
- Sticky top bar (`bg-[#050a32]/90` with backdrop blur), `GotoDev*` wordmark left, 4 centered links with coral underline offset (`underline-offset-8`), localStorage progress button right, and full-width mobile drawer toggle.

## Do's and Don'ts

### Do:
- **Do** preserve the `0px` rectangular corner grammar across all cards, buttons, and panels.
- **Do** keep lesson reading columns constrained to `68ch` with `#d6dcfa` ink for effortless readability.
- **Do** mask illustrations seamlessly into `#181e72` cards so no square image edge shows.
- **Do** keep horizontal section tags (`• 5 Fase Kurikulum`) beside thin horizontal rules rather than above headings.

### Don't:
- **Don't** place kickers or eyebrows above headings.
- **Don't** use gradient text, emoji UI icons, or `border-left` / `border-right` stripes thicker than `1px`.
- **Don't** use neutral grays (`#666`, `#888`) on indigo backgrounds—always use `#b8c0eb` or `#8a94cc`.
- **Don't** add login walls, mock auth modals, or external runtime font dependencies.
