# Modal Studio: Design Brief

December 2026 · v2 (yellow locked)

## 1. The business

**Modal Studio** is the marketing and digital transformation studio run by Mustafa and Chris in Melbourne. It was split out of **Irithal** on 14 December 2026. Irithal keeps AI integration and adoption work. Modal takes everything else.

**Services**
- Marketing, SEO, AEO (being named in AI answers) and social media management
- Websites and digital transformation: builds, redesigns, Google Business Profile, digital setup
- Sales and lead management, customer service, operational efficiency
- The **free digital health check**: a one-page scorecard of every channel plus three quick wins. It opens every sales conversation.

**The name.** "Modal" means multi-modal: every channel a customer uses to find a business is treated as one system and run by one studio. Most local agencies sell one channel. Modal sells the whole path: **be found, be chosen, be kept**.

## 2. Audience

1. **First:** owner-operators of Australian small businesses (trades, cafés, clinics, shops, local services). They're time-poor and reading on a phone between jobs. They know their online presence is patchy but not what to fix first.
2. **Second:** established SMEs with a marketing person or small team. The brand has to hold up when pitched to them.

## 3. Goal

A small-business owner books the free health check (business name + suburb), then signs an engagement.

## 4. Constraints

- It must **not** read as an AI or tech company; that is Irithal's world. AI appears only as one channel ("AI answers").
- No prices published until confirmed. No invented results, testimonials, client logos or press. Example material is always labelled.
- Plain Australian English, written for the owner, not for marketers.
- WCAG 2.2 AA, mobile-first, respects reduced motion.

## 5. Creative direction: "The Shopfront Poster"

Modal looks like a poster pasted on a Melbourne shopfront. Every small-business owner already knows this medium: it's how their own street sells things. It's loud for a second, then plain.

- Giant stacked **Anton** capitals shout; friendly **Hanken Grotesk** sentences explain.
- White stock, black ink, and solid blocks of **flat-pack yellow**.
- Flat print: square corners, 3px ink rules, no shadows, gradients, glass or rounded corners.
- Services as full-width poster rows, never a grid of icon cards.
- The health-check scorecard is the signature proof component.

**How we got here:** we explored seven directions (riso registration, mixing console, split-flap departures, wordmark, poster, friendly and signal). We chose **Poster** in black and red, tested blue, IKEA-style yellow and primaries, then locked **yellow** with a white ground.

## 6. Palette

| Role | Name | Hex | Use |
|---|---|---|---|
| Brand | Flat-pack Yellow | `#FFD21F` | Buttons, the headline "hit" slab, stamps, ticker, closing section. Always with ink text on it (12.9:1). Never yellow text on white. |
| Ground | Stock White | `#FFFFFF` | Default background |
| Ground | Off-white | `#F3F2EE` | Alternate sections |
| Text | Poster Ink | `#121212` | All text, rules, focus rings, inverse sections |
| Text | Faded Ink | `#45413A` | Secondary text |
| Status | Good | `#1E7A49` | Health check only |
| Status | Fix soon | `#F28C00` | Health check only (orange, so it never reads as brand yellow) |
| Status | Urgent | `#D42A1E` | Health check and errors only |

**Two versions**
- **Yellow on White** (default): the main site and anything with long reading.
- **Full Yellow** (`data-palette="full"`): campaigns, launches and social. The ground goes yellow, and white becomes the splash: headline hits in ink-outlined white, plus white stamps, ticker and logo block.

## 7. Type

- **Anton** (display): always uppercase, stacked tight, line-height 0.88.
- **Hanken Grotesk** (text): 400 to 800.
- No third face, no italics for effect, no eyebrow labels above headings.
- **The One Hit Rule:** every headline stack has exactly one line set as the hit (ink on a yellow slab), and it carries the promise ("Be kept.").

## 8. Components

These ship in `design-system/components.css` as `.ms-*` classes:
- Buttons: primary, ink and line, each with an ink-flood hover
- Fields and the welded **check bar** (business + suburb + button)
- Stamp: a −4° tag, one per viewport
- **Health-check scorecard**: channel, finding, and a status chip with word, icon and colour
- Channel rows
- Ticker
- Navigation
- Logo lockup: a placeholder until a real logo is commissioned

## 9. Motion

Print-shop vocabulary:
- **Line paste:** headline lines rise out of a mask, staggered.
- **Stamp:** drops in with one overshoot.
- **Ink flood:** button and row hovers.
- **Flip:** scorecard chips clip in.
- **Ticker:** 38s loop.

One orchestrated moment per viewport. Content is visible by default, and reduced motion collapses all of this to instant.

## 10. Landing page

`landing/index.html`, Yellow on White, in this order:
1. **Hero:** "Be found. / Be chosen. / Be kept." with the working check bar and an example scorecard. The scorecard header fills in live with the business name as the visitor types.
2. **Ticker** of channels.
3. **The path:** Found / Chosen / Kept rows. The yellow slab follows the scroll, one hit at a time.
4. **Services** on ink: six channel rows.
5. **The free check:** You send → We check → You get, plus example quick wins.
6. **After the check:** a chat → a plan → setup → monthly report.
7. **Who we are:** Mustafa and Chris, Melbourne, built for owners. Irithal is mentioned as the sister studio.
8. **Close:** a yellow "How's your business looking?" section with the check bar again.

The form is two steps (business + suburb, then email or mobile). **It is not yet connected to a backend.**

## 11. Open items

- Commission a real logo (the lockup is a placeholder).
- Shoot or source real photos of owners in their shopfronts for the hero and the Who section.
- Connect the health-check form to an inbox or CRM.
- Self-host the Anton and Hanken Grotesk fonts.
- Confirm the domain, ABN and price bands.

## 12. Files

| File | What it is |
|---|---|
| `PRODUCT.md` | Product truth (audience, services, constraints) |
| `DESIGN.md` | The design system in full (tokens + rules) |
| `design-system/` | `tokens.css`, `components.css`, `palettes.css` (Full Yellow) and the live specimen `index.html` |
| `landing/` | The landing page |
| `.impeccable/` | Design-tool context: the system sidecar, the landing-page surface brief, and the exploration sketches |
