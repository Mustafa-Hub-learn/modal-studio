---
name: Modal Studio
description: Every channel, one studio. A Melbourne studio's poster-loud visual language for small business, in white, flat-pack yellow and ink.
colors:
  stock-white: "#FFFFFF"
  off-white: "#F3F2EE"
  flat-pack-yellow: "#FFD21F"
  deep-yellow: "#F4C300"
  poster-ink: "#121212"
  faded-ink: "#45413A"
  worn-ink: "#8A847A"
  faded-stock: "#D6D3CC"
  alarm-red: "#D42A1E"
  error-red: "#B8170F"
  status-good: "#1E7A49"
  status-warn: "#F28C00"
typography:
  mega:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "clamp(4.5rem, 14.5vw, 13.5rem)"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "-0.005em"
  display:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "clamp(3.25rem, 9vw, 8rem)"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 4rem)"
    fontWeight: 400
    lineHeight: 0.95
  title:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2.125rem)"
    fontWeight: 400
    lineHeight: 1
  lede:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 1.6vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.38
  body:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Hanken Grotesk, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  none: "0"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
  "6": "32px"
  "7": "48px"
  "8": "64px"
  "9": "96px"
  "10": "128px"
  gutter: "clamp(20px, 3.4vw, 48px)"
  section: "clamp(64px, 10vw, 144px)"
components:
  button-primary:
    backgroundColor: "{colors.flat-pack-yellow}"
    textColor: "{colors.poster-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.85em 1.5em"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.poster-ink}"
    textColor: "{colors.flat-pack-yellow}"
  button-ink:
    backgroundColor: "{colors.poster-ink}"
    textColor: "{colors.stock-white}"
    rounded: "{rounded.none}"
    padding: "0.85em 1.5em"
    height: "52px"
  button-ink-hover:
    backgroundColor: "{colors.flat-pack-yellow}"
    textColor: "{colors.poster-ink}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.poster-ink}"
    rounded: "{rounded.none}"
    padding: "0.85em 1.5em"
    height: "52px"
  button-disabled:
    backgroundColor: "{colors.off-white}"
    textColor: "{colors.faded-ink}"
  input:
    backgroundColor: "{colors.stock-white}"
    textColor: "{colors.poster-ink}"
    rounded: "{rounded.none}"
    padding: "0.8em 1em"
    height: "60px"
  stamp:
    backgroundColor: "{colors.flat-pack-yellow}"
    textColor: "{colors.poster-ink}"
    rounded: "{rounded.none}"
    padding: "0.45em 0.7em 0.4em"
  status-good:
    backgroundColor: "{colors.status-good}"
    textColor: "{colors.stock-white}"
  status-warn:
    backgroundColor: "{colors.status-warn}"
    textColor: "{colors.poster-ink}"
  status-bad:
    backgroundColor: "{colors.alarm-red}"
    textColor: "{colors.stock-white}"
---

# Design System: Modal Studio

Source files: `design-system/tokens.css` (all tokens as `--ms-*` custom properties), `design-system/components.css` (base + components, `.ms-*` classes), `design-system/palettes.css` (the Full Yellow version, `data-palette="full"`), `design-system/index.html` (live specimen). Motion, focus and component snippets beyond the frontmatter live in `.impeccable/design.json`.

## Overview

**Creative North Star: "The Shopfront Poster"**

Modal Studio speaks like a poster pasted on a Melbourne shopfront: giant condensed capitals, white stock, black ink, and solid blocks of flat-pack yellow. The poster is a medium every small-business owner already knows: it is how their own street sells things. It is loud for a second, then plain. Headlines shout in stacked Anton caps; everything underneath explains in friendly, specific Hanken Grotesk sentences written for an owner between jobs, not for marketers.

The system is flat and printed. There are no shadows, gradients, glass or rounded corners. Structure comes from 3px ink rules, solid colour fields that own whole sections (white, off-white, ink, yellow), and type scale. Density swings hard: huge type with empty space around it, then tight, dense rows. Motion is print-shop motion: lines pasted up out of a mask, a stamp slapped on, ink flooding a button.

The brand must never read as an AI or tech company; that is the sister brand Irithal's territory. AI appears only as one channel among six ("AI answers").

**Two versions, one system.** *Yellow on White* (default) is the everyday version: white ground, yellow arrives as blocks. *Full Yellow* (`<html data-palette="full">`, from `palettes.css`) floods the whole page yellow and flips the splash to white: headline hits become ink-outlined white, stamps and ticker go white, primary buttons go ink, and the closing section goes ink. Use Full Yellow for campaign pages, launches and social; Yellow on White for the main site and anything with long reading.

**Key Characteristics:**
- Stacked Anton caps headlines with exactly one line as the hit (ink on a yellow slab; ink-outlined white in Full Yellow)
- White stock ground, ink rules, square corners, zero shadows
- Yellow arrives as solid blocks, never as text or hairlines on white
- Services as full-width poster rows, never grids of icon cards
- The health-check scorecard is the signature proof component
- The working health-check form (business + suburb) sits in the first viewport

## Colors

White stock, poster ink and flat-pack yellow do all the work. Status colours appear only inside the health check.

### Primary
- **Flat-pack Yellow** (#FFD21F): the brand. Primary buttons, the headline hit slab, stamps, the ticker band, hover floods, the closing call-to-action section. Text on it is always ink (12.9:1). Yellow on white is 1.5:1, so it is never text, an underline-only mark or a thin rule on white.
- **Deep Yellow** (#F4C300): alternate section ground, in Full Yellow only.

### Neutral
- **Stock White** (#FFFFFF): default ground, input wells, and the splash colour in Full Yellow.
- **Off-white** (#F3F2EE): alternate section ground, to separate sections without boxes.
- **Poster Ink** (#121212): all text, all rules, focus rings, inverse section ground, primary buttons in Full Yellow.
- **Faded Ink** (#45413A): secondary text (10.4:1 on white, 7.2:1 on yellow).
- **Faded Stock** (#D6D3CC): secondary text on ink. Ink sections remap `--ms-fg-soft` to it automatically.
- **Worn Ink** (#8A847A): disabled borders and decoration only. Never text under 24px.

### Status (health check only)
- **Good** (#1E7A49) with white text; **Fix soon** (#F28C00, orange so it never reads as the brand yellow) with ink text; **Urgent / Not listed** Alarm Red (#D42A1E) with white text. Error text on white uses #B8170F. Always paired with a word and an icon; never colour alone.

### Named Rules
**The One Hit Rule.** In a headline stack, exactly one line is the hit (ink on a yellow slab; ink-outlined white in Full Yellow), and it is the line that carries the promise ("Be kept."). Two hits and the hit stops meaning anything.

**The Block Not Fleck Rule.** Yellow commits as solid blocks: a slab, a button, a band, a whole section. It is never sprinkled as dots, thin underlines or icon tints on white.

**The Ink Talks Rule.** Text is ink on every ground except ink sections (white there, yellow for the hit). Yellow and white are grounds, not text colours.

## Typography

**Display Font:** Anton (fallbacks Bebas Neue, Oswald, Impact)
**Body Font:** Hanken Grotesk (fallbacks Helvetica Neue, Arial)

**Character:** Anton is the poster: condensed, single-weight, always uppercase, set tight and stacked. Hanken Grotesk is the person behind the counter: warm, plain, legible on a phone in sunlight. There is no third face, no italics for effect, and no monospace.

### Hierarchy
- **Mega** (Anton 400, clamp(72px, 14.5vw, 216px), 0.88): the hero stack and the closing call to action only.
- **Display** (Anton 400, clamp(52px, 9vw, 128px), 0.88): section openers.
- **Headline** (Anton 400, clamp(36px, 5vw, 64px), 0.95): channel row names, sub-sections.
- **Title** (Anton 400, clamp(24px, 2.6vw, 34px), 1.0): scorecard heads, small headings.
- **Lede** (Hanken 400, clamp(20px, 1.6vw, 24px), 1.38): the one explanatory paragraph under a headline. Max 36ch.
- **Body** (Hanken 400, 17px, 1.5): everything else. Max 68ch.
- **Label** (Hanken 800, 13px, +0.08em, uppercase): buttons, field labels, status chips, metadata. Never placed above a heading as an eyebrow.

### Named Rules
**The Shout Then Explain Rule.** Every block is one Anton statement, then Hanken explanation. Never two Anton blocks in a row without explanation, never a Hanken headline.

**The No Eyebrow Rule.** No small tracked labels above headings. The headline carries itself.

## Layout

Max content width 1440px with a fluid gutter of clamp(20px, 3.4vw, 48px). Sections are separated by clamp(64px, 10vw, 144px) of vertical space or by a change of ground colour, never by cards. Spacing runs on a 4px base (4, 8, 12, 16, 24, 32, 48, 64, 96, 128). Groups are tight; sections are far apart; there is more space above a heading than below it.

Section headers use a two-column split on desktop: display headline left, explanatory paragraph right, bottom-aligned. These collapse to one column under 960px. Hero headline stacks may run edge to edge; body copy always stays inside the gutter. The check bar (fields + button welded into one bar) collapses to stacked rows under 760px. Navigation links collapse under 860px. Every layout is built mobile-first: the main visitor is an owner on a phone.

## Elevation & Depth

None. The system is completely flat, like ink on paper. Depth comes from colour fields (white, off-white, ink, yellow), 3px ink rules, overlap (a tilted stamp crossing an edge or a photo), and scale contrast. No `box-shadow` for elevation anywhere. The only inset shadow is the yellow-and-ink bar along the bottom of a focused input (red when invalid), which acts as a focus marker, not depth.

### Named Rules
**The Flat Print Rule.** If something needs to stand out, give it a colour field, a thicker rule, or a bigger size, never a shadow.

## Shapes

Square corners everywhere (`border-radius: 0`): buttons, inputs, chips, images, sections. Borders are 3px solid ink for controls and frames, 1.5px for dividers inside lists. The one non-orthogonal shape is the **stamp**: a yellow, ink-framed rectangle rotated −4°, used at most once per viewport, always overlapping an edge or photo like a sticker. Photos are cropped hard to rectangles; no circles, blobs or masks.

## Components

### Buttons
- **Shape:** square (0), 3px ink border, minimum height 52px (40px small, 64px large).
- **Primary:** Flat-pack Yellow fill, ink Hanken 800 uppercase label, optional arrow icon. In Full Yellow: ink fill, yellow label.
- **Hover:** ink floods in from the left over 320ms (`--ms-ease-in-out`) and the label turns yellow; the arrow nudges 4px right. Leaving drains to the right.
- **Focus:** 3px ink outline offset 3px (yellow on ink sections).
- **Secondary (Ink):** ink fill with white label, floods yellow on hover. **Line:** transparent with 3px ink border, floods ink.
- **Disabled:** Off-white fill, Faded Ink label, Worn Ink border. **Loading:** `aria-busy="true"` adds a pulsing bar after the label and blocks clicks.

### Inputs / Fields
- **Style:** white well, 3px ink border, square, 60px minimum height, 19px Hanken 500 text. Label above in Label style.
- **Focus:** background warms to #FFFDF2 and an 8px yellow bar with an ink edge appears along the bottom.
- **Error:** #B8170F border plus red bar, with a #B8170F message below that names the problem and the fix, led by an alert icon.
- **Disabled:** Off-white fill, Worn Ink border.

### Check bar (primary conversion)
The health-check form welded into one bar: business name, suburb, and the submit button share one 3px ink frame with 72px height. It sits in the first viewport of the landing page as a working form and repeats in the closing yellow section (button switches to ink with a yellow label there; the section goes ink in Full Yellow).

### Navigation
Logo lockup left, links centre/right in Hanken 600, small primary button far right. Hover and current page draw a yellow bar with an ink edge from left to right (white in Full Yellow). Links collapse to a menu button under 860px; the button stays visible.

### Logo
Final logo (from Cris, 17 Dec 2026): an ink M on a yellow panel inside a rounded ink frame, with MODAL over a letterspaced STUDIO. Files live in `brand/` and come from `brand/build-logos.mjs`; use them as they are and never retype the name in a font. Horizontal lockup for the header and footer, stacked for print and anywhere tall, icon alone for favicons and avatars. On ink use the `-on-dark` files: the frame drops away, the panel fills the space and the name goes white. The colour version works on white and on yellow. The frame's rounded corners belong to the logo only; everything else stays square.

### Stamp
Anton caps in a yellow block with an ink frame, rotated −4°. Variants: ink, white, flat (unrotated). White by default in Full Yellow. One per viewport. Enters by dropping from 135% scale with one overshoot.

### Health-check scorecard (signature)
A 3px ink frame with an ink header bar (business name in Anton, "Example" label when illustrative). Each row: channel name in Anton, a one-line finding in Faded Ink, and a status chip (Good / Fix soon / Urgent / Not listed) with icon, word and colour. Status chips flip in from the top one by one (140ms apart). Any scorecard not from a real client is labelled as an example.

### Channel rows
Services as full-width rows between 3px rules: Anton headline name, a one-line description, and an arrow. On hover a yellow field wipes in from the left across the full row and the arrow turns 45°. Works on white and ink grounds. Collapses to name + arrow over description on mobile.

### Ticker
A continuous yellow band of channel names in Anton between 3px ink rules, separated by small ink squares (white band in Full Yellow). 38s linear loop, pauses on hover, static under reduced motion. Decorative (`aria-hidden`).

## Motion

Motion tokens: `--ms-ease-out` cubic-bezier(0.16, 1, 0.3, 1) for reveals and settles; `--ms-ease-in-out` cubic-bezier(0.65, 0, 0.35, 1) for floods and wipes; `--ms-ease-stamp` cubic-bezier(0.34, 1.56, 0.64, 1) for the stamp only. Durations 180 / 320 / 640 / 900ms; 80ms stagger. Under `prefers-reduced-motion` all durations collapse to 1ms and the ticker stops.

The vocabulary is print-shop: **line paste** (headline lines rise out of an overflow mask, staggered), **stamp** (scale drop with one overshoot), **ink flood** (hover fills), **flip** (status chips clip in). Content is visible by default; reveal states only apply once JS adds `.js` to `<html>`. One orchestrated moment per viewport; never the same entrance on every section.

## Do's and Don'ts

### Do:
- **Do** stack headlines in Anton caps with exactly one line as the hit: ink on a yellow slab, or ink-outlined white in Full Yellow.
- **Do** put the working health-check form (business name + suburb) in the first viewport.
- **Do** use real photos of owners in their own shopfronts, cropped hard into rectangles, full colour.
- **Do** separate content with 3px ink rules and section-wide colour fields.
- **Do** keep all text ink; yellow and white are grounds. Pick one version per page, Yellow on White or Full Yellow, never mixed.
- **Do** label every illustrative scorecard, number or business as an example.
- **Do** write in plain Australian English, as if talking to the owner across the counter.

### Don't:
- **Don't** use rounded corners, drop shadows, gradients, glass or blur.
- **Don't** lay services out as a grid of equal icon cards; use channel rows.
- **Don't** put small tracked eyebrow labels above headings, or number sections 01/02/03.
- **Don't** use AI sparkle icons, robots, neon glows or dark tech dashboards; that is Irithal's world.
- **Don't** invent client results, logos, testimonials or prices.
- **Don't** use more than one stamp per viewport, or set yellow text or thin yellow lines on white.
- **Don't** add a third typeface or set Hanken Grotesk as a display headline.
