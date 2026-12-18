---
name: Overholt Heating & Air Conditioning
description: The Overholt van wrap as a website. Navy and brand-blue fields, a sweeping red band, the Big O waving you in.
colors:
  navy: "#192e45"
  navy-deep: "#13243a"
  blue: "#0d72b9"
  red: "#d42a27"
  red-press: "#b9221f"
  red-logo: "#ed3532"
  ink: "#14202e"
  slate: "#4f5b69"
  link: "#0b5f9c"
  tint: "#eef4fa"
  line: "#d5e0eb"
  white: "#ffffff"
  on-dark-soft: "#c9d6e4"
  star-gold: "#f6b93b"
typography:
  display:
    fontFamily: "Zilla Slab, Rockwell, Roboto Slab, Georgia, serif"
    fontSize: "clamp(2.5rem, 1.6rem + 3.8vw, 4.4rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Zilla Slab, Rockwell, Roboto Slab, Georgia, serif"
    fontSize: "clamp(2rem, 1.4rem + 2.4vw, 2.9rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Zilla Slab, Rockwell, Roboto Slab, Georgia, serif"
    fontSize: "1.35rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  quote-feature:
    fontFamily: "Zilla Slab, Rockwell, Roboto Slab, Georgia, serif"
    fontSize: "clamp(1.25rem, 1rem + 0.8vw, 1.6rem)"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "Source Sans 3 Variable, Source Sans 3, Segoe UI, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "Source Sans 3 Variable, Source Sans 3, Segoe UI, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Source Sans 3 Variable, Source Sans 3, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.3
  caption:
    fontFamily: "Source Sans 3 Variable, Source Sans 3, Segoe UI, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  focus: "4px"
  field: "10px"
  card: "14px"
  pill: "999px"
spacing:
  s: "1rem"
  m: "1.75rem"
  l: "clamp(3rem, 2rem + 4vw, 5.5rem)"
  xl: "clamp(4rem, 2.5rem + 6vw, 7.5rem)"
  wrap: "72rem"
components:
  button-primary:
    backgroundColor: "{colors.red}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.6rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.red-press}"
    textColor: "{colors.white}"
  button-primary-big:
    backgroundColor: "{colors.red}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0.9rem 1.9rem"
    height: "3.75rem"
  button-ghost-on-dark:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0.8rem 1.6rem"
    height: "3.25rem"
  header-call:
    backgroundColor: "{colors.red}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.15rem"
    height: "2.9rem"
  route-proof:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.navy}"
    rounded: "{rounded.card}"
    padding: "1rem 1.2rem"
  review-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "1.4rem 1.4rem 1.2rem"
  review-card-lead:
    backgroundColor: "{colors.red}"
    textColor: "{colors.white}"
    typography: "{typography.quote-feature}"
    rounded: "{rounded.card}"
    padding: "1.4rem 1.4rem 1.2rem"
  city-pill:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.navy}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 1rem"
  city-pill-home:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 1rem"
  form-panel:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "1.75rem"
  form-field:
    backgroundColor: "#f6f8fa"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0.7rem 0.85rem"
---

# Design System: Overholt Heating & Air Conditioning

## Overview

**Creative North Star: "The Van Wrap, Done Right"**

The system is the Overholt service van turned into a page. Its fields are the wrap's navy and brand blue, its signature is the red swoosh that sweeps across the bottom of the wrap, and its host is the Big O mascot, standing on that band and waving you in. Nothing in it is borrowed from a generic HVAC template: the colors, the slab type, the pill shapes and the mascot all come from the company's own logo and truck.

Density is calm and generous. Dark brand fields (navy hero, navy second-opinion story, red closer) alternate with white and pale wrap-blue reading grounds, so the page reads like panels on the side of a truck: a bold field, then a quiet one. Proof is carried by customers' verbatim Google reviews, set as real typographic objects (tinted quote panels, a red lead card, a large slab pull quote), never by icons or claims. The audience is often older and often on a phone, so body type starts at 18px, tap targets are at least 46px tall, and every text pair clears WCAG AA.

The world rejects the stock HVAC look: smiling stock technicians, blue gradient washes and a row of three icon cards. Real photos (two technicians, the van) and the mascot are the only imagery.

**Key Characteristics:**
- Navy and brand-blue fields with a red band, all lifted from the van wrap and logo.
- Zilla Slab 700 for headings and big numbers, Source Sans 3 for everything you read.
- Every action is a full pill, echoing the red "HEATING & AIR" lockup in the logo.
- Customers' own words, verbatim and curly-quoted, are the main proof device.
- Flat fields, with one soft shadow reserved for photos and raised panels.
- The Big O appears once per section at most, as a welcome, never a gag.

## Colors

A three-color brand palette (navy, blue, red) on a white and pale-blue reading ground, with blue-tinted neutrals throughout.

### Primary
- **Wrap Navy** (`navy`): the hero field, the second-opinion story, every heading on light grounds, nav links, the home-city pill. The page's dominant brand color.
- **Night Navy** (`navy-deep`): the footer field and the navy button hover. One step darker so the footer reads as the truck's lower panel.

### Secondary
- **Brand Blue** (`blue`): the wrap's light-ray disc behind the mascot, the top swoosh band, the lower end of the visit route line, and the focus ring on light grounds. A graphic color first; it carries text only at large sizes.
- **Link Blue** (`link`): inline links on white and tint (6.7:1 on white). Kept separate from Brand Blue so body links clear AA comfortably.

### Tertiary
- **Call Red** (`red`): every call button, the numbered route stops, the red lead review card, the closer field, the check-mark dots in the promise list, the FAQ chevron, text selection. This is the red that carries white text (5.1:1).
- **Pressed Red** (`red-press`): call-button hover only.
- **Logo Red** (`red-logo`): the hero's red swoosh band and the oversized decorative quote glyph on navy. The exact logo red, used for graphics only.

### Neutral
- **Ink** (`ink`): body text on white and tint.
- **Slate** (`slate`): ledes, captions, review attributions, fact-row text (6.2:1 on tint).
- **Wrap Tint** (`tint`): the reading ground for services and about, the route proof panels, city pills, the form status note.
- **Hairline** (`line`): row dividers in the route, services list and FAQ, card borders, the header's bottom edge.
- **On-Dark Soft** (`on-dark-soft`): secondary text on navy fields (9.4:1 on navy): the H1 place line, the story intro, footer copy.
- **White** (`white`): page ground, text on navy and red, the bottom swoosh band.
- **Star Gold** (`star-gold`): the five-star rows in the hero and on review cards. Never used for text or surfaces.

### Named Rules
**The Wrap Rule.** Every brand color is taken from the logo or the van wrap. New surfaces pick from navy, blue and red; there is no fourth brand hue.

**The Red Carries Text Rule.** Text set on red sits on Call Red and is white, including captions and attributions. Logo Red fails white body text (4.1:1) and stays graphic-only. Pale pink on red (#FFE3E2, 4.2:1) fails body text, so captions on red never go pink.

## Typography

**Display Font:** Zilla Slab (with Rockwell, Roboto Slab, Georgia)
**Body Font:** Source Sans 3 Variable (with Segoe UI, system-ui)

**Character:** A sturdy, friendly slab with an old-school sign-painter feel, matching the slab wordmark in the logo, over a plain, highly legible humanist sans. The slab speaks; the sans explains.

### Hierarchy
- **Display** (700, step-4 fluid 2.5 to 4.4rem, 1.02): the hero slogan, the closer headline, the 404 headline. Capped near 13 to 14ch so it breaks into sign-like lines.
- **Headline** (700, step-3 fluid 2 to 2.9rem, 1.1): section H2s, balanced wrapping.
- **Title** (700, 1.35rem, 1.2): route stop heads, service names (1.3rem), the footer company name, form heading.
- **Quote Feature** (Zilla Slab 600, 1.25 to 1.6rem, 1.35): the second-opinion pull quote and the red lead review (1.45rem). Slab 600 is reserved for quoted customer words.
- **Body** (400, 1.125rem, 1.6): all reading text, paragraphs capped around 34 to 40rem.
- **Lede** (400, 1.2rem, slate): the paragraph under a section H2.
- **Label** (600 to 700, 1rem): nav links, buttons (700, 1.1rem), FAQ questions (700, 1.15rem), form labels, city pills, the fact row.
- **Caption** (400 to 600, 0.9 to 0.95rem, slate): review attributions, photo note, footer base line.

### Named Rules
**The Slab Speaks Rule.** Zilla Slab is for headings, phone numbers set large (the closer phone, the footer phone) and featured customer quotes. Running text, labels and buttons are always Source Sans 3.

**The Fact Line Rule.** The SEO place line inside the H1 ("Your HVAC company in Willoughby, OH, since 1968.") drops to Source Sans 3 600 in On-Dark Soft, so the slogan stays the display voice.

## Layout

A single centered column (`wrap`, 72rem, with 1.25rem side gutters) holds asymmetric two-column grids: copy on the wider side (1.1 to 1.35fr), proof or imagery on the narrower side. Sections are full-bleed color bands with `xl` vertical padding; inside them, `m` separates a section head from its content. The visit route is a three-column row (3rem number rail, what happens, customer proof) that collapses to two columns at 860px with the proof tucked under the step. Services is a definition list with a 15rem term column beside a sticky photo stack, collapsing at 960px. Reviews flow in CSS columns (3 columns at 18rem minimum) so cards of different lengths pack without gaps.

The header is sticky, white at 97% with a hairline, and always carries the red call pill; nav hides below 1080px and the "Call 24/7" label drops below 520px, leaving just the number. At 520px the hero ghost button hides so the call button stands alone, and the fact row becomes a two-column grid.

## Elevation & Depth

Fields are flat. Depth comes from alternating color bands (navy, white, tint, red) and from the swoosh bands overlapping the hero edge. Shadows appear only on raised objects: photos, the van image, the call buttons and the form panel sitting on the red closer.

### Shadow Vocabulary
- **Photo lift** (`box-shadow: 0 10px 30px -12px rgba(19, 36, 58, 0.35)`): technician photos and the van image.
- **Call glow** (`box-shadow: 0 8px 20px -10px rgba(212, 42, 39, 0.8)`): under every red call pill.
- **Panel on red** (`box-shadow: 0 24px 50px -24px rgba(60, 8, 8, 0.6)`): the request form on the closer.
- **Mascot drop** (`filter: drop-shadow(0 18px 24px rgba(8, 18, 32, 0.45))`): the Big O cut-out in the hero.

### Named Rules
**The Flat Field Rule.** Sections and cards never take shadows. Only photos, the mascot, red call pills and a panel set on a colored field are lifted, and every shadow is soft and tinted (navy or red), never a hard offset.

## Shapes

Two corner values do almost all the work. Every action and chip is a full pill (999px), taken from the red "HEATING & AIR" pill in the logo: call buttons, the ghost button, city pills. Every container is softly rounded (14px): route proof panels, review cards, photos, the van image, the form panel. Form fields and the status note use 10px. Circles mark the route stops (3rem, red, with a 6px white ring that cuts the route line) and the promise check-marks. The hero's signature geometry is curved: a large ray disc behind the mascot and three stacked swoosh bands (blue, red, white) drawn as one SVG along the hero's bottom edge.

### Named Rules
**The Pill Rule.** If you can press it, it is a pill. If it holds content, it has 14px corners. No square buttons, no sharp cards.

## Components

### Buttons
Bold and friendly, like the logo pill.
- **Shape:** full pill (999px), minimum height 3.25rem, 2px transparent border, icon gap 0.6rem.
- **Primary (call):** Call Red with white Source Sans 700 at 1.1rem and the call glow. Always leads with a stroked phone icon (inline SVG) and the real number in the label.
- **Big:** the hero call button at 3.75rem high and 1.25rem type.
- **Hover / Focus:** Pressed Red and a 1px lift over 160ms ease-out. Focus is a 3px outline offset 3px, Brand Blue on light grounds and white on dark fields.
- **Ghost (on dark only):** transparent with a 75% white border, 12% white fill on hover. Secondary routes such as "See how a visit works."
- **Disabled:** grey fill (#c7cfd8) with dark text (#3c4651), no glow, not-allowed cursor.

### Chips
- **City pills:** Wrap Tint with a Hairline border, Navy 600 label. The home city (Willoughby) is first and inverted to solid Navy with white text.

### Cards / Containers
- **Corner Style:** 14px.
- **Review card:** white with a Hairline border, a gold five-star row, the quote in body type, attribution in slate 600 caption.
- **Lead review card:** solid Call Red, no stars, the quote in Zilla Slab 600 at 1.45rem, attribution in white.
- **Route proof panel:** Wrap Tint, quote in navy italic at 1.05rem, slate attribution.
- **Shadow Strategy:** none on cards (see The Flat Field Rule).

### Inputs / Fields
- **Style:** #f6f8fa fill, 1px #b8c6d4 stroke, 10px corners, inherited body type, Navy 600 labels above each field.
- **Focus:** 3px Brand Blue outline offset 3px (the form resets focus to blue even on the red closer).
- **Disabled:** 85% opacity with a not-allowed cursor, paired with a tinted status note that gives the phone number. The form stays in this state until a form key exists.

### Navigation
- **Header:** logo left (170 to 250px wide), five in-page links in Navy 600 at 1rem that turn red with an underline on hover, the red call pill at the right edge. Below 1080px only the logo and call pill remain.
- **Footer:** Night Navy field in three columns (identity with the phone set large in Zilla Slab, in-page links, licence and financing), On-Dark Soft text, hairline base row.

### Signature Hero (the wrap)
Flat Wrap Navy field. Left: the slogan as Display, the Fact Line, a white subline, the big call pill and an optional ghost pill, then the gold-star rating line linking to Google. Right: the Big O cut-out standing on a Brand Blue disc filled with light rays (a repeating conic gradient of #2a8fd6 and Brand Blue, faded at the center). Along the bottom edge, three swoosh bands in Brand Blue, Logo Red and white. Motion: the red and blue bands sweep in from the left (900ms, `cubic-bezier(0.16, 1, 0.3, 1)`) and the mascot settles up from a slight tilt (800ms, 250ms delay). Both are skipped under reduced motion.

### Visit Route
An ordered list of five stops joined by a 3px vertical line fading from Call Red to Brand Blue. Each stop has a red numbered circle, a Title head with a short plain-words explanation, and a route proof panel quoting a customer about that exact step. A red call button closes the route, aligned to the text column.

### Definition-List Services
Services are a `dl`, not cards: a slab service name in a 15rem column beside its description, each row separated by hairlines. Beside it, a sticky stack of two real technician photos (the second offset up and framed in a 6px white border) with a short caption.

### Pull-Quote Story
On a navy field, an intro with a call button sits beside one large customer quote in Quote Feature type, opened by a 9rem Logo Red slab quotation mark.

### FAQ Accordion
Native `details`/`summary` rows divided by hairlines. Questions in Navy 700 at 1.15rem, a red chevron (inline SVG) at the right that rotates 180 degrees over 200ms when open.

### Red Closer
A full Call Red field with the Display headline, a white subline, the phone number set huge in Zilla Slab with a 4px semi-white underline (solid white on hover), and the request form panel beside it.

## Do's and Don'ts

### Do:
- **Do** put the real phone number in every call button and in the header on every page.
- **Do** quote customers verbatim inside curly quotation marks, with the name as shown on Google and "Google review, Month Year" as the attribution.
- **Do** set text on red only on Call Red (#d42a27), in white, captions included.
- **Do** alternate dark brand fields with white or Wrap Tint reading grounds.
- **Do** use the mascot or slogan at most once per section.
- **Do** keep body text at 1.125rem or larger and tap targets at 46px or taller.
- **Do** serve the van-wrap image as a plain JPEG. Its WebP failed to paint in Chromium inside `<picture>`, so it ships without a WebP source until that is re-tested.
- **Do** respect reduced motion: the hero entrance is the only animation and it switches off.

### Don't:
- **Don't** use em dashes or semicolons in any copy a visitor reads.
- **Don't** set copy in all caps. The logo's own "HEATING & AIR" lockup is the only all-caps text, and it stays inside the logo file.
- **Don't** put white or pale-pink text on Logo Red (#ed3532), and don't use #FFE3E2 for captions on red.
- **Don't** use stock technician photos, blue gradient background washes or a row of three icon cards.
- **Don't** add shadows to section fields or cards, and never use a hard offset shadow.
- **Don't** build square buttons or sharp-cornered containers.
- **Don't** paraphrase a review or straighten its quotation marks.
