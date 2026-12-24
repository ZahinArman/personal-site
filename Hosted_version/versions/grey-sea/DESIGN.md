---
name: Zahin Arman, Grey Sea
description: A second version of Zahin Arman's home page, set as an overcast sea you wade into, from sky to deep water, with one amber sun behind the cloud.
colors:
  sun: "#E0A33A"
  sky: "#D9DDDF"
  mist: "#BCC1C5"
  slate: "#4C5257"
  deep: "#16191C"
  foam: "#EEF0F1"
  ink: "#16191C"
  ink-2: "#3E444A"
  muted-slate: "#CDD2D6"
  muted-deep: "#A3AAB0"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(3.4rem, 8vw, 9.4rem)"
    fontWeight: 250
    lineHeight: 1
    letterSpacing: "-0.035em"
    fontVariation: "\"wdth\" 125"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 4.2vw, 3.6rem)"
    fontWeight: 300
    lineHeight: 1.02
    letterSpacing: "-0.02em"
    fontVariation: "\"wdth\" 125"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 2.1vw, 1.9rem)"
    fontWeight: 300
    lineHeight: 1.1
    fontVariation: "\"wdth\" 125"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    letterSpacing: "0.14em"
  label-quiet:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.14em"
  email:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2.3vw, 1.9rem)"
    fontWeight: 300
    fontVariation: "\"wdth\" 112"
  greeting-arabic:
    fontFamily: "Noto Naskh Arabic, Traditional Arabic, serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1
rounded:
  none: "0px"
  dot: "50%"
spacing:
  pad: "clamp(22px, 6vw, 96px)"
  edge: "max(var(--pad), calc(50% - 620px + var(--pad)))"
  content-max: "1240px"
  section-top: "clamp(80px, 12vh, 140px)"
  section-bottom: "clamp(72px, 10vh, 120px)"
  section-phone: "88px"
  row: "26px"
components:
  button-sun:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.deep}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "15px 22px 15px 24px"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "15px 22px 15px 24px"
  button-line-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.foam}"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "6px 0"
  work-row:
    textColor: "{colors.foam}"
    typography: "{typography.title}"
    padding: "13px 0"
  log-row:
    textColor: "{colors.foam}"
    typography: "{typography.title}"
    padding: "22px 16px 22px 0"
  channel-row:
    textColor: "{colors.foam}"
    padding: "20px 4px"
  status-dot:
    backgroundColor: "{colors.sun}"
    rounded: "{rounded.dot}"
    size: "8px"
---

# Design System: Zahin Arman, Grey Sea

## Overview

**Creative North Star: "Wading Out at Cox's Bazar"**

The page is the overcast Bay of Bengal Zahin stands in. It opens on his own seaside photo, full-bleed, with his name set on the photo's horizon line and split around his figure, so he stands between "Zahin" and "Arman". Every section below is one step deeper into the water: sky, mist, slate swell, then deep water twice. Scrolling is wading. The page ends dark because he is a dark-mode advocate.

The world is grey, flat and calm. Depth comes from the ground colour changing, never from cards, shadows or layering. Structure is carried by 1px hairlines: tide-table rows, a list of works, a log of challenges, a list of channels. Corners are square. One warm amber, the low sun behind cloud, is the only colour that is not grey, and it is rationed to the primary action, live markers, the forward arrow on works, the email address and focus on dark water.

Type is one family, Archivo, used across its width axis: expanded and light for the name, headings and row titles (letters as wide as a horizon), normal width for reading text, and small tracked capitals for labels. Noto Naskh Arabic carries the salam greeting. Motion is slow and settling: one authored load moment, then quiet hover responses on a long ease-out.

**Key Characteristics:**
- Depth by ground: sky, mist, slate, deep, each section one step down.
- The name on the horizon, split around his figure, as the one signature.
- One amber accent, rationed; everything else is grey.
- Archivo across its width axis: expanded light display, normal-width body.
- Square corners and 1px hairlines; no cards, no elevation.
- One load animation; all other motion is a response to the pointer.

## Colors

A cool, low-chroma grey ramp running from overcast sky to deep water, with a single warm amber held back like sun behind cloud.

### Primary
- **Sun Behind Cloud** (sun): the only accent. Fills the primary button ("Watch on YouTube"), draws the 1px underline on the hero channel links, colours the forward arrow on each work row, sets the email address on deep water, fills the live status dots in the Now log, and is the text-selection colour and the focus ring on slate and deep grounds (about 3.2:1 and 7:1). It never sets text on sky or mist grounds; on light grounds it appears only as a fill (under deep text) or as a 1px underline.

### Neutral
- **Overcast Sky** (sky): the first ground below the hero (About), the shore strip's fade target, the phone menu overlay, and the browser theme colour.
- **Sea Mist** (mist): the second ground (Tools). Built at a darker value than the direction contract's #C9CDD0; the build is normative.
- **Slate Swell** (slate): the third ground (Projects) and the hero's fallback behind the photo. Text on it turns to foam.
- **Deep Water** (deep): the last ground (Now and Contact), the body background, and the text colour on the amber button.
- **Foam** (foam): text and strong rules on slate and deep grounds; text on the hairline button's hover fill.
- **Ink** (ink): text on sky and mist and on the hero photo. Same value as deep water; it is deep water read as type.
- **Wet Stone** (ink-2): secondary reading text on light grounds (hero body, About paragraphs, interests, the English greeting).
- **Slate Haze** (muted-slate) and **Deep Haze** (muted-deep): secondary text on slate and deep respectively (section intros, work descriptions and kinds, log goals, channel handles, footer). Each is scoped to its own ground as a local `--muted`.

### Named Rules
**The Sun Behind Cloud Rule.** Amber is the only non-grey colour and stays under a few percent of any viewport. It may fill, underline, mark or point; it never sets text on sky or mist.

**The One Step Deeper Rule.** Section grounds descend in order: sky, mist, slate, deep. A new section takes the next step or repeats deep; it never climbs back up. Two consecutive deep sections are separated by a foam hairline at 14% opacity.

## Typography

**Display Font:** Archivo variable (width 62 to 125, weight 200 to 700), self-hosted, with system-ui fallback
**Body Font:** Archivo at normal width
**Arabic Font:** Noto Naskh Arabic 400, self-hosted, with Traditional Arabic and serif fallback

**Character:** One grotesque stretched across its width axis does all the work. Expanded light letters read as horizon lines; normal-width body keeps reading text compact; tracked capitals mark structure.

### Hierarchy
- **Display** (250, expanded 125, clamp(3.4rem, 8vw, 9.4rem), line-height 1, tracking -0.035em): the name on the horizon only. On portrait screens it grows to clamp(3.2rem, 15vw, 7rem) at line-height 0.96 and stacks.
- **Headline** (300, expanded 125, clamp(2.1rem, 4.2vw, 3.6rem), line-height 1.02, tracking -0.02em, balanced wrapping): section titles. The contact title "Say salam" is the one enlarged headline, clamp(3rem, 7vw, 6rem).
- **Title** (300, expanded 125, roughly 1.3rem to 2rem, line-height 1.1 to 1.15): row titles in lists and tables (work names, challenge names), the hero lead line, and the About quote (up to 2.7rem, 14ch max). The phone menu links use this voice at 40px.
- **Body** (400, normal width, 17px desktop and 16px under 900px, line-height 1.6): reading text, held to about 42ch for intros and 54ch for paragraphs. Tool names and the contact lead run larger at 19px; channel names at 20px.
- **Label** (600, 13px, tracking 0.14em, uppercase): subsection headings, tide-table categories, the interests label, buttons (tracking 0.12em).
- **Label quiet** (500, 12 to 13px, tracking 0.12 to 0.16em, uppercase): nav links, hero channel links, the English greeting, work kinds, log column heads and status.
- **Email** (300, width 112, clamp(1.25rem, 2.3vw, 1.9rem)): the email address, the only intermediate width step.

### Named Rules
**The Horizon Width Rule.** Width tracks scale: anything set at title size or larger is expanded (wdth 125) and light (250 to 300); reading text stays at normal width and 400. Do not set body copy expanded or headings at normal width.

**The Salam Rule.** The Arabic greeting is always set in Noto Naskh Arabic with `lang="ar" dir="rtl"`, never in Archivo, never faux-styled.

## Layout

A single full-width column of full-height bands. Content sits in a centred wrap capped at 1240px with a fluid side pad of clamp(22px, 6vw, 96px). The full-bleed bars (top bar and the hero's shore strip) use the shared `--edge` gutter, max(pad, 50% - 620px + pad), so their content lines up exactly with the wrap edge at every width.

Sections are at least one viewport tall (100svh) with vertical padding clamp(80px, 12vh, 140px) top and clamp(72px, 10vh, 120px) bottom, content centred vertically. Section heads are a two-column grid (1.1fr title, 0.9fr intro, bottom-aligned, 64px gap). Labelled rows (tide table, interests) use a fixed 220px label column. The work row is a five-column grid: 176px screenshot at 8:5, name, description, 150px kind, 24px arrow.

**The hero's horizon maths.** The photo covers the hero at object-position 47.4% 60%. On landscape screens its horizon falls at 60svh - 11.9vw; the name's baseline is placed there by setting top to that value and translating the line up 86%. "Zahin" is anchored right at 61.5% and "Arman" left at 57.5%, leaving his figure in the gap. These values are fitted to this specific photograph; replacing the photo means re-measuring them. Known limits (from assets/images/provenance.json): the photo is 1008x1008 and is upscaled about 1.43x full-bleed at 1440 wide. It is the only copy of the photo that exists, so the softness is accepted. The Habit Project Tracker screenshot shows that app's sign-in screen, its real first screen.

**Responsive behaviour.**
- At 1100px and below: work rows collapse to screenshot, a stacked text column and the arrow; the hero channel links stack vertically, right-aligned.
- Portrait aspect (max-aspect-ratio 1/1): the photo re-centres to 50% vertical, the name drops its split, stacks left-aligned and sits with its bottom at 57% of the hero, on the sky above his head.
- At 900px and below: body drops to 16px, sections lose their full-height minimum and take 88px padding, every two-column grid becomes one column, the nav becomes a full-screen sky overlay behind a "Menu" text button, hero buttons stretch full width with the arrow pushed to the far edge, hero channel links and channel handles hide, work rows shrink to a 112px screenshot plus text, and the log table re-flows into stacked blocks.

## Elevation & Depth

Flat. Depth is the descent of ground colour, not elevation: no surface sits above another, there are no cards and no resting shadows. The only shadows are two amber light effects, both tied to the sun: a soft glow under the amber button on hover, and a faint halo ring around each live status dot. Row hovers lighten the ground by a few percent of foam instead of lifting.

### Shadow Vocabulary
- **Sun glow** (`box-shadow: 0 10px 24px -12px rgba(224, 163, 58, .8)`): amber button hover only.
- **Dot halo** (`box-shadow: 0 0 0 4px rgba(224, 163, 58, .18)`): the live status dot only.

### Named Rules
**The Still Water Rule.** Nothing floats. Depth comes from the ground colour descending, from hairlines and from translucent foam washes on hover (5 to 6%), never from a resting shadow.

## Shapes

Square corners everywhere: buttons, screenshots, the menu overlay, rows. The one round form is the 8px live status dot. Lines are 1px: solid ink or solid foam where a list or table begins, ink at 20% or foam at 14 to 20% between rows. The forward arrow is a drawn 1.3px-stroke SVG line with an open head, used on buttons, work rows and the email link.

## Components

### Buttons
Square, tracked capitals, an arrow that leans forward. There are exactly two.
- **Shape:** square (0px), 1px border slot, 16px gap between label and arrow.
- **Sun (primary):** amber fill, deep text, label type, padding 15px 22px 15px 24px. One per page, for the primary outbound action.
- **Line (secondary):** transparent with a 1px ink border and ink text; on hover it fills ink with foam text.
- **Hover / Press:** both lift 2px and the arrow slides 4px right over 0.25s on the long ease-out; the sun button also gains the sun glow. Press returns to rest and scales to 0.98.
- **Phone:** stacked, full width, label left and arrow at the right edge.

### Links
- **Nav and hero channel links:** quiet label type with a 1px underline that draws from left to right on hover over 0.45s. Nav underlines are the text colour; hero channel underlines are amber.
- **Email link:** amber, light, width 112, with a permanent 1px amber underline and a larger arrow that slides 6px on hover. Assembled in script so the address is not in the markup.
- **Focus:** a 2px outline offset 3px. Amber on slate and deep grounds; ink on sky, mist, the top bar and the hero strip, where amber would fall under the 3:1 a focus indicator needs. Selection is amber with deep text.

### Navigation
A top bar laid over the hero's sky: the Arabic salam plus a quiet English transliteration on the left (linked to the top), five section links on the right, 34px apart. Under 900px the transliteration hides and a "Menu" / "Close" text button with a two-line SVG opens a full-screen sky overlay listing the sections in expanded light at 40px; Escape closes it, and section links close it before scrolling.

### Lists of record (tide table, works, log, channels)
The page's content containers are hairline lists, not cards.
- **Tide table:** a definition list under a solid ink top rule; 220px tracked-capital category, tools with 26px colour logos at 19px.
- **Works:** each project is a full-width row link under a foam rule; screenshot, expanded-light name, muted description, quiet-label kind, amber arrow. Hover washes the row with foam at 6%, zooms the screenshot 3% over 0.7s and slides the arrow.
- **Log:** a real table with tabular numerals; expanded-light row headings, muted goals, foam status in quiet-label type led by the amber dot. Row hover washes foam at 5%.
- **Channels:** grid rows of logo, name and handle; hover indents the row 10px and washes it with foam at 6%.

### Signature: the name on the horizon
The h1 is two spans laid on the photo's horizon line around his figure, in display type and ink. It is the page's one load moment: each half drifts 2.4vw inward (Zahin from the left, Arman from the right) and settles over 1.8s on the long ease-out. It is visible from the first frame (the animation only translates) and is removed under reduced motion. On portrait screens the halves stack on the sky above his head.

### Motion
One easing for everything: a long ease-out, cubic-bezier(0.16, 1, 0.3, 1). Durations: 0.25s for button state, 0.3s for row washes and the menu fade, 0.35s for the channel indent, 0.4s for arrows, 0.45s for underlines, 0.7s for screenshot zoom, 1.8s for the name. Reduced motion disables all animation, transitions and smooth scrolling.

## Do's and Don'ts

### Do:
- **Do** give each new section the next ground down (sky, mist, slate, deep) or another deep, and separate consecutive deep sections with a foam hairline at 14%.
- **Do** set anything title-sized or larger in Archivo expanded (wdth 125) at weight 250 to 300, and body at normal width, 400.
- **Do** align full-bleed bars to the content using the shared edge gutter, so bar content and wrap content share one left edge.
- **Do** present collections as hairline rows (1px rules, foam or ink at 14 to 20%) with a hover wash, not as cards.
- **Do** keep amber to fills, 1px underlines, arrows, live dots, and focus on dark grounds.
- **Do** re-measure the horizon values if the hero photograph changes.

### Don't:
- **Don't** set amber text on sky or mist grounds.
- **Don't** add a second accent colour or a second amber button on the same page.
- **Don't** round corners; the only circle is the 8px status dot.
- **Don't** add resting shadows or raised cards; the only shadows are the two amber light effects.
- **Don't** add a second load animation; the name settling on the horizon is the only one.
- **Don't** set the Arabic greeting in Archivo or without `lang="ar" dir="rtl"`.
