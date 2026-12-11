---
name: GotoDev
description: Luminous midnight indigo learning studio from PHP basics to Laravel mastery.
colors:
  midnight-canvas: "#050a32"
  abyss-ground: "#070d3e"
  abyss-ink: "#060b36"
  deep-well: "#040826"
  lab-panel: "#0e1352"
  royal-indigo-low: "#111659"
  royal-indigo-mid: "#141a64"
  royal-indigo-elevated: "#161d6e"
  royal-indigo-card: "#181e72"
  royal-indigo-hover: "#1b227a"
  royal-indigo-sheen: "#232b8f"
  royal-indigo-bright: "#262f9e"
  coral-accent: "#ec482c"
  coral-hover: "#f7593d"
  coral-soft: "#ff9a85"
  coral-tint: "#ffd0c7"
  amber-beacon: "#ff9f3f"
  amber-soft: "#ffcf8b"
  amber-tint: "#ffe2b8"
  ink-primary: "#ffffff"
  ink-cool: "#dce2ff"
  ink-reading: "#d6dcfa"
  ink-soft: "#e4e9ff"
  ink-bright: "#e6ebff"
  ink-secondary: "#b8c0eb"
  ink-muted: "#8a94cc"
  ink-dim: "#7e89c9"
  syntax-string: "#6ee7b7"
  syntax-variable: "#7dd3fc"
  syntax-method: "#c4b5fd"
  syntax-tag: "#ff7e67"
  syntax-keyword: "#ffc77d"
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
  md: "12px"
  lg: "16px"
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
    rounded: "{rounded.pill}"
    padding: "10px 24px"
  button-primary-hover:
    backgroundColor: "{colors.coral-hover}"
  button-hero:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.midnight-canvas}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.pill}"
    padding: "8px 20px"
  card-phase:
    backgroundColor: "{colors.royal-indigo-card}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "24px"
---

# Design System: GotoDev

## Overview

**Creative North Star: "The Luminous Twilight Studio"**

GotoDev treats learning PHP through Laravel as an atmospheric twilight expedition paired with modern glassmorphic interactive code workspaces. Deep midnight indigo surfaces anchor reading focus and syntax legibility, while luminous gradient cards (`.surface-card-luminous`), frosted glass panels (`.surface-glass-panel`), sunset amber, and coral-orange pill triggers bring tactile clarity to every step from PHP zero to Laravel CRUD.

On the landing surface, the parallax mountain horizon frames a live interactive `roadmap.php` glass card beside crisp white typography, followed by luminous rounded-2xl phase track cards with ambient glow behind each twilight illustration and an overlapping IDE showcase window. Inside the lesson workspace, a calm `68ch` reading column sits beside a sticky frosted PHP sandbox and memory tracer.

**Key Characteristics:**
- Midnight indigo canvas (`#050a32`) layered with translucent twilight glass (`.surface-glass-panel`) and luminous indigo cards (`.surface-card-luminous`, top specular highlight).
- Modern rounded architectural hierarchy: `16px` (`rounded-2xl`) cards and IDE windows, `12px` (`rounded-xl`) inner blocks and code wells, and full pills (`9999px` / `rounded-full`) on primary/secondary buttons, nav capsules, and status badges.
- Indigo-tinted secondary typography (`#b8c0eb`, `#8a94cc`, `#dce2ff`) preserving chromatic harmony alongside semantic PHP/Laravel syntax token highlights (`#ff7e67`, `#ffc77d`, `#7dd3fc`, `#6ee7b7`, `#c4b5fd`).

## Colors

The palette commits to deep midnight indigo surfaces anchored by warm twilight amber, coral CTA pills, and semantic PHP syntax highlighting.

### Primary
- **Coral Signal** (`#ec482c`): Primary CTA pills, active carousel bar gradients, active tab underlines, and validation pass triggers.
- **Coral Signal Hover** (`#f7593d`): Hover glow and lift shift on coral CTAs.

### Secondary
- **Amber Beacon** (`#ff9f3f`, `#ffcf8b`): Hero spark accent, mastery progress highlights, trace variable keys, active step badges, and warm ambient card glow.

### Syntax & Code Semantics
- **PHP Tag Coral** (`#ff7e67`): `<?php`, closing delimiters, operators, and Blade control markers.
- **Keyword Amber** (`#ffc77d`): PHP/Laravel keywords (`class`, `function`, `return`, `if`, `foreach`, `public`).
- **Variable Sky** (`#7dd3fc`): `$variables`, `$this->prop`, and dynamic interpolations.
- **String Mint** (`#6ee7b7`): String literals, Eloquent table names, and runtime output success tokens.
- **Method Lavender** (`#c4b5fd`): Function calls, class types, and Laravel facades.

### Neutral
- **Midnight Canvas** (`#050a32`): Primary document ground and seamless hero background.
- **Abyss Band / Deep Well** (`#070d3e`, `#060b36`, `#040826`): Code wells, terminal output panes, navbar backdrop, and footer.
- **Lab & Glass Surfaces** (`#0e1352`, `#141a64`, `#111659`, `#181e72`, `#232b8f`): Frosted syllabus cards, glass workspace panels, and luminous phase surfaces.
- **Ink Ramp** (`#ffffff`, `#e6ebff`, `#d6dcfa`, `#b8c0eb`, `#8a94cc`, `#7e89c9`): Solid white display/headings, comfortable reading prose, secondary captions, line numbers, and inline code comments.
- **Indigo Hairline** (`rgba(196, 206, 255, 0.16)`): Subtle translucent borders and top specular highlights.

### Named Rules
**The Tinted Ink Rule.** Secondary and muted text on dark indigo surfaces must always be tinted from the indigo-white family (`#b8c0eb` / `#8a94cc`), never neutral gray.

**The Single-Accent Sparing Rule.** Coral (`#ec482c`) marks primary triggers and active selections only; display headings remain crisp solid white (`#ffffff`) without gradient text fills.

## Typography

**Display Font:** Red Hat Display (weights 600, 700, 800; self-hosted via `@fontsource/red-hat-display`)
**Body Font:** Onest (weights 400, 500, 600, 700; self-hosted via `@fontsource/onest`)
**Code Font:** JetBrains Mono (weights 400, 500, 600; self-hosted via `@fontsource/jetbrains-mono`)

**Character:** Geometric clarity in display headings paired with open Indonesian prose rhythm in Onest and tabular precision in JetBrains Mono strictly for syntax-highlighted code, memory traces, and phase numerals.

### Hierarchy
- **Display** (`800`, `clamp(2.65rem, 5vw, 4.5rem)`, `1.02`): Landing hero headline (`PHP KE LARAVEL*`).
- **Headline** (`700`, `clamp(2.25rem, 4vw, 3rem)`, `1.08`): Major section titles (`Pilih Jalur Penguasaan`, `Studio Praktik & Bedah Kode`).
- **Title** (`700`, `1.25rem`, `1.25`): Phase card titles and interactive module headings.
- **Body** (`400`, `1rem`, `1.75`): Lesson explanations constrained to `68ch` max measure for effortless long-form reading.
- **Code / Monospace** (`400–600`, `0.75rem`, `1.5`): Syntax-highlighted PHP code editor, line numbers, memory snapshots, and SQL output.

### Named Rules
**The Earned Monospace Rule.** `JetBrains Mono` appears strictly in code blocks, memory traces, line numbers, and technical paths—never as decorative eyebrow labels.

## Layout

Content spans a `max-w-7xl` (`1280px`) container with horizontal padding of `24px` (`px-6`) on mobile/tablet and `40px` (`lg:px-10`) on desktop. Sections maintain generous vertical breathing room (`py-20` to `py-24`).

On `/`, sections follow a three-beat cadence: full-bleed parallax atmospheric hero paired with a floating interactive `roadmap.php` live snippet card, a 3-column luminous phase carousel with rounded glass flanking controls and integrated syllabus strip, and an asymmetric overlapping IDE showcase gallery. Inside `/belajar/[phaseSlug]/[lessonSlug]`, desktop splits `7:5` (`lg:grid-cols-12`) between a `68ch` reading column and a sticky glass PHP sandbox panel (`lg:sticky lg:top-20`). Mobile stacks cleanly at `390px` with `overflow-x: clip` and wrapped pill groups.

## Elevation & Depth

GotoDev combines tonal surface stepping (`#050a32` -> `.surface-glass-panel` -> `.surface-card-luminous`) with specular top-edge hairlines (`inset 0 1px 0 rgba(214, 224, 255, 0.14)`), ambient radial twilight glow behind focal artworks, and soft deep-indigo shadows (`0 24px 60px rgba(2, 5, 28, 0.72)`), reinforced by continuous GPU-composited scroll parallax (`translate3d` via `--hero-p`, `--sec-p`, and `--enter-p`).

### Shadow Vocabulary
- **Luminous Card Lift** (`box-shadow: 0 24px 56px rgba(2, 5, 28, 0.65), inset 0 1px 0 rgba(214, 224, 255, 0.18)`): Applied to active `.surface-card-luminous` phase cards with gradient coral-to-amber bottom bar.
- **Overlapping IDE Window Depth** (`box-shadow: 0 28px 68px rgba(2, 4, 24, 0.82)`): Separates interactive IDE preview windows over luminous indigo showcase panels.

### Named Rules
**The Soft Twilight Shadow Rule.** Every shadow carries offset and soft blur against deep midnight navy; zero-blur hard offset shadows are prohibited.

## Shapes

Modern rounded architecture governs the system:
- **Outer cards & IDE windows:** `16px` (`rounded-2xl`) with hairline borders (`rgba(196, 206, 255, 0.16)`) and subtle top inner sheen.
- **Inner blocks, notes & code wells:** `12px` (`rounded-xl` / `rounded-lg`).
- **Buttons, nav capsules, preset tabs & badges:** `9999px` (`rounded-full` pill silhouette).
- **Masked Card Illustrations:** Radial edge masking (`radial-gradient(ellipse 88% 88% at 50% 48%, black 62%, transparent 100%)`) with warm radial amber aura behind selected cards.

## Components

Every interactive component delivers distinct resting, hover lift/glow, and `:focus-visible` states (`2px solid #ff9f3f` with `2px` offset).

### Buttons
- **Shape:** Full pill (`9999px` radius).
- **Primary (`Coral CTA`):** `#ec482c` background, `#ffffff` bold text, `10px 24px` padding, warm coral shadow glow; hover shifts to `#f7593d` with slight upward lift.
- **Hero Light (`White Pill CTA`):** `#ffffff` background, `#050a32` bold text, `14px 28px` padding with `#ec482c` arrow icon and subtle shadow.
- **Outline / Secondary:** Translucent `.surface-glass-panel` with `1px solid rgba(196, 206, 255, 0.24)`, `#ffffff` text; hover illuminates border to `#ff9f3f` or `#ec482c`.

### Cards / Containers
- **Corner Style:** `16px` (`rounded-2xl`) outer surface, `12px` (`rounded-xl`) inner blocks.
- **Background:** `.surface-card-luminous` (`#232b8f` -> `#181e72` -> `#111659`) for highlighted tracks and metrics; `.surface-glass-panel` (`rgba(20, 26, 100, 0.88)` -> `rgba(11, 15, 68, 0.94)`) for curriculum containers, diagrams, and sandbox panes.
- **Border:** `1px solid rgba(196, 206, 255, 0.16)`; active phase card adds a `3px` horizontal coral-to-amber accent bar along the bottom inset.

### Inputs / Fields
- **Style:** `#040826` or `#060b36` background, `1px solid rgba(196, 206, 255, 0.22)` border, `12px` (`rounded-xl`) radius, `#ff9f3f` caret.
- **Focus:** `2px solid #ff9f3f` outline offset `2px`.

### Navigation
- Sticky frosted glass top bar (`bg-[#050a32]/82` with backdrop blur), `Terminal` badge + `GotoDev*` wordmark left, floating glass pill bar containing 4 centered routes with coral indicator line, `rounded-full` localStorage progress pill right, and mobile drawer toggle.

## Do's and Don'ts

### Do:
- **Do** pair `rounded-2xl` outer containers with `rounded-xl` inner wells and `rounded-full` buttons/badges for consistent spatial hierarchy.
- **Do** apply `<PhpSyntaxCode />` highlighting across code blocks, IDE windows, and Laravel bridge cards so beginners visually distinguish PHP tags, variables, strings, and keywords at a glance.
- **Do** keep lesson reading columns constrained to `68ch` with `#d6dcfa` ink and mask phase illustrations smoothly over warm twilight glows.
- **Do** keep horizontal section tags (`• 5 Fase Kurikulum`) beside thin horizontal rules rather than above headings.

### Don't:
- **Don't** place kickers or eyebrows above headings.
- **Don't** use gradient text on headings, emoji UI icons, or `border-left` / `border-right` stripes thicker than `1px`.
- **Don't** use neutral grays (`#666`, `#888`) on indigo backgrounds—always use `#b8c0eb` or `#8a94cc`.
- **Don't** add login walls, mock auth modals, or external runtime font dependencies.
