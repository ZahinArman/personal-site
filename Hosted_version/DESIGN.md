---
name: Zahin Arman
description: A tokonoma alcove holding one person. Plaster ground, pine shelf, bronze ink, one iris accent.
colors:
  plaster: "#E8E3D8"
  plaster-deep: "#DDD6C8"
  niche: "#D3CBBB"
  ash: "#B8B09F"
  rule: "#C9C1B1"
  pine: "#5E554B"
  pine-top: "#75695C"
  ink: "#1F1D1A"
  ink-2: "#4A453E"
  ink-3: "#6B6459"
  iris: "#2E4A8C"
  iris-ink: "#F4F1EA"
  iris-soft: "rgba(46, 74, 140, 0.12)"
  paper: "#F3EFE6"
  plaster-evening: "#1C1A17"
  plaster-deep-evening: "#24211D"
  niche-evening: "#12110F"
  ash-evening: "#5A5348"
  rule-evening: "#38332D"
  pine-evening: "#3A322A"
  pine-top-evening: "#4A4035"
  ink-evening: "#ECE6DA"
  ink-2-evening: "#C9C1B3"
  ink-3-evening: "#A39A8B"
  iris-evening: "#8FA8E6"
  iris-ink-evening: "#12110F"
  iris-soft-evening: "rgba(143, 168, 230, 0.14)"
  paper-evening: "#2A2622"
typography:
  display:
    fontFamily: "Gilda Display, Times New Roman, serif"
    fontSize: "clamp(3.4rem, 7.4vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Gilda Display, Times New Roman, serif"
    fontSize: "clamp(2.2rem, 3.8vw, 3.4rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Gilda Display, Times New Roman, serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 1.15
  lead:
    fontFamily: "Gilda Display, Times New Roman, serif"
    fontSize: "clamp(1.4rem, 2vw, 1.75rem)"
    fontWeight: 400
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.22em"
  greeting:
    fontFamily: "Amiri, Traditional Arabic, serif"
    fontSize: "26px"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  none: "0px"
  rod: "3px"
  dot: "50%"
spacing:
  rail: "248px"
  rail-compact: "212px"
  bar: "64px"
  pad: "clamp(24px, 5vw, 88px)"
  pad-phone: "22px"
  content-max: "1180px"
  section-top: "clamp(80px, 12vh, 140px)"
  section-bottom: "clamp(72px, 10vh, 120px)"
  head-gap: "clamp(40px, 6vh, 64px)"
  row: "22px"
components:
  button-solid:
    backgroundColor: "{colors.iris}"
    textColor: "{colors.iris-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "16px 26px 16px 28px"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "16px 26px 16px 28px"
  button-line-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.plaster}"
  nav-link:
    textColor: "{colors.ink-3}"
    typography: "{typography.label}"
  nav-link-active:
    textColor: "{colors.ink}"
  live-dot:
    backgroundColor: "{colors.iris}"
    rounded: "{rounded.dot}"
    size: "7px"
  list-row-hover:
    backgroundColor: "{colors.iris-soft}"
  challenge-span:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    width: "88px"
    height: "72px"
---

# Design System: Zahin Arman

## Overview

**Creative North Star: "The Tokonoma Alcove"**

The page is a plaster wall with one recess in it. A single person stands in that niche on a pine shelf, a narrow Arabic scroll hangs beside him, and everything else is empty wall, hairline joints and a few lines of bronze ink. Composition is placed off-centre and let breathe; empty plaster is a material, not leftover space. The world holds two lights: a warm day plaster and an evening theme that is the same alcove with the lamp off (bronze-dark ground, plaster-coloured ink, iris lifted to stay legible).

Density is low and editorial. Content sits on 1px rules rather than inside boxes: tool groups split by vertical hairlines, projects and challenges stacked as ruled rows, channels as a ruled list. Type does the hierarchy work, with a high-contrast display serif against a quiet grotesque and wide-tracked uppercase labels. The one accent, iris blue, appears only where something can be acted on or is live right now.

The world rejects the dark-neon developer portfolio: gradient headings, skill bars and percentage meters, equal card grids.

**Key Characteristics:**
- Grained plaster ground (tiled `plaster.svg` fractal-noise texture over the theme colour) on body, rail and niche.
- A fixed left rail with a vertical stem whose dot glides to the section in view.
- Pine-wood shelf band (grained `pine.svg`) as the hero's floor.
- Square corners everywhere; circles only for dots.
- Iris as the single accent, reserved for actions and live state.
- Day and evening themes swap every colour token; layout, type and motion are shared.

## Colors

Warm, low-chroma earth neutrals (hue around 70 to 86 in OKLCH) with one cool, saturated iris blue as the only chromatic voice. Every token has a day value and an evening value under `[data-theme="evening"]`; components reference the role, never the theme.

### Primary
- **Iris** (`iris` / `iris-evening`): the solid button, the email link, the rail note's action line, focus outlines, text selection, and the live dot. Lifted to a pale periwinkle in evening so it reads on the dark ground.
- **Iris Ink** (`iris-ink` / `iris-ink-evening`): text sitting on iris (solid button, selection). Plaster-pale by day, near-black by evening.
- **Iris Wash** (`iris-soft` / `iris-soft-evening`): 12 to 14% iris tint. Hover fill for ruled list rows (challenges, channels) and the halo ring around live dots.

### Secondary
- **Pine** (`pine` / `pine-evening`): the shelf band, the scroll's rods, and on phones the 10px base under the niche. Wood, not paint: always shown with the pine grain texture where it fills an area.
- **Pine Edge** (`pine-top` / `pine-top-evening`): the lighter 3px top lip of the shelf.

### Neutral
- **Plaster** (`plaster` / `plaster-evening`): page ground, rail ground, the mobile menu overlay. Also mirrored into `theme-color` meta.
- **Deep Plaster** (`plaster-deep` / `plaster-deep-evening`): the fill behind project screenshots while they load.
- **Niche Shadow** (`niche` / `niche-evening`): the recessed back wall of the portrait niche, darker than the wall around it.
- **Rice Paper** (`paper` / `paper-evening`): the hanging scroll's paper.
- **Bronze Ink** (`ink` / `ink-evening`): headings, primary text, the outline button's stroke, the stem dot, the outlined challenge-day box.
- **Ink Second** (`ink-2` / `ink-2-evening`): body paragraphs, intros, descriptions, challenge state text.
- **Ink Third** (`ink-3` / `ink-3-evening`): labels, inactive nav, handles, footer, units. 4.57:1 on day plaster, which is the floor.
- **Earth Rule** (`rule` / `rule-evening`): every 1px hairline: section tops, rail edge, row separators, frames, the stem line.
- **Ash** (`ash` / `ash-evening`): scrollbar thumb only.

### Named Rules
**The One Accent Rule.** Iris is the only chromatic colour, and it means "act here" or "live now". It is never used for decoration, headings, or section colour.

**The Two Lamps Rule.** Every colour is declared twice, day and evening, under the same token name. A new surface that hardcodes a colour outside the token set breaks the evening theme.

**The Ink Floor Rule.** Ink Third is already at the contrast floor on plaster; it does not go on Deep Plaster, Niche or Paper, and nothing lighter than it carries text.

## Typography

**Display Font:** Gilda Display (with Times New Roman, serif)
**Body Font:** Hanken Grotesk (with system-ui, sans-serif), weights 400 and 500 in use
**Script Font:** Amiri (with Traditional Arabic, serif), for Arabic only

**Character:** A high-contrast, calm display serif set at a single weight carries every name, heading and quotation; a neutral grotesque carries reading text and the tracked uppercase labels. Amiri appears only for the salam greeting, in Arabic script.

### Hierarchy
- **Display** (400, clamp 3.4rem to 6rem, line-height 0.98, -0.015em): the name in the hero only. On phones clamp(2.9rem, 14vw, 4.6rem). The contact heading is a sibling at clamp(3rem, 6.4vw, 5.6rem), line-height 1.
- **Headline** (400, clamp 2.2rem to 3.4rem, 1.05, -0.01em, balanced wrap): section headings.
- **Quote** (Gilda, clamp 1.9rem to 2.6rem, 1.2): the About pull-quote.
- **Title** (400, 28px, 1.15): the lead project name; 23px for row projects, 26px for challenge names, 22px for channel names, 21px for the interests list and rail note (all Gilda).
- **Lead** (Gilda, clamp 1.4rem to 1.75rem): the hero's one-line declaration and the email address (clamp 1.4rem to 2rem).
- **Body** (400, 17px, 1.6; 16px under 900px): paragraphs, capped at 40 to 54ch (intro 40ch, hero 46ch, about columns 54ch).
- **Label** (500, 12px, 0.22em, uppercase, Ink Third): group headings inside a section, button text, nav links (0.24em). Smaller siblings at 11px (mark subtitle, theme toggle, units, scroll caption) and tag lines at 12px/0.16 to 0.18em.

### Named Rules
**The One Weight Serif Rule.** Gilda Display is only ever set at 400. Hierarchy comes from size and space, never from bolding the serif.

**The Labels Name Groups Rule.** Tracked uppercase labels head a group of content (a column, a tool group, a list). They do not sit above a section headline as a kicker.

## Layout

A fixed left rail (248px, 212px at 1180px and below) holds identity, navigation and the current note; `main` is offset by the rail width. Inside main, content is centred in a 1180px max container with fluid side padding (clamp 24px to 88px).

Each section is a full-viewport band (min-height 100svh) opened by a 1px top rule and vertically centred, with padding clamp(80px, 12vh, 140px) above and clamp(72px, 10vh, 120px) below. Sections with an intro use a two-column head (1fr / 0.8fr, aligned to the baseline end) so the intro sits to the right of the headline. Grids are deliberately unequal: hero 1.05fr / 1fr, about 0.9fr / 1.1fr, projects 1.25fr / 1fr (one lead piece plus a ruled side list), contact 1.2fr / 1fr. Rows repeat on a 22px rhythm.

The hero is the alcove: text left of centre, the niche and scroll to the right, a pine shelf spanning the full main width at the bottom (clamp 56px to 92px tall).

**At 1180px:** rail narrows to 212px, the four tool groups fold to two columns (with a top rule between rows), projects stack to a single column.

**At 900px:** the rail becomes a 64px top bar with a bottom rule; a "Menu" button opens a full-screen plaster overlay where nav links switch to Gilda at 34px and the stem stays alongside them. Side padding drops to 22px. The hero recomposes as a grid: small scroll and name on the left, the niche (38vw, max 180px) on the right standing on a 10px pine base, then lead, body and full-width stacked buttons. The shelf band is removed. Sections drop their viewport height and use 88px block padding; every two-column layout becomes one column; channel handles hide.

## Elevation & Depth

The system is flat plaster with physical, light-sourced depth only where an object is literally recessed or hung. The light comes from the upper right. Ruled content (lists, groups, frames) carries no shadow at all.

### Shadow Vocabulary
- **Recess** (`box-shadow: inset 22px 26px 30px -18px rgba(0, 0, 0, .34)`): the niche's back wall, shadowed on the top and left only.
- **Hang** (`box-shadow: 0 10px 18px -12px rgba(0, 0, 0, .3)`): the scroll paper lifting off the wall.
- **Shelf** (`box-shadow: inset 0 1px 0 rgba(255, 255, 255, .12), 0 -14px 24px -16px rgba(0, 0, 0, .35)`): highlight on the shelf lip and the shade it throws up onto the wall.
- **Iris Glow** (iris-tinted, `0 8px 20px -10px`): soft halo under the solid button on hover only.
- **Live Halo** (`box-shadow: 0 0 0 4px` Iris Wash): ring around the live dot.

### Named Rules
**The Lit Object Rule.** A shadow is only allowed when it describes the alcove's light on a real object (recess, hanging paper, shelf) or answers a hover on the primary action. Cards, rows and frames stay flat on their hairlines.

## Shapes

Square corners throughout: buttons, frames, the niche, the challenge-day box, the scroll paper. The only curves are true circles for dots (stem dot 9px, live dot 7px, theme toggle 14px half-filled disc) and the 3px rounded ends of the scroll rods. Structure is drawn with 1px Earth Rule hairlines; a 1px Bronze Ink line is used where emphasis is needed (button stroke, top of the challenges list, the filled challenge-day box). Arrows are drawn, not typed: a 22 x 12 stroked SVG line with an open head at stroke 1.3.

## Components

### Buttons
Two buttons, one of each, both square, tracked and carrying the drawn arrow.
- **Shape:** square corners (0), 1px border, 16px vertical by 26/28px horizontal padding, 18px gap to the arrow.
- **Solid:** iris fill and border with Iris Ink text. The primary action on a screen.
- **Line:** transparent with a 1px Bronze Ink stroke and ink text; on hover it fills with ink and the text turns plaster.
- **Hover / Press:** lift 2px (0.25s, house ease), arrow slides 4px right, solid gains the Iris Glow; press returns to 0 and scales to 0.98. Focus is the global 2px iris outline at 3px offset.
- **Phone:** buttons stack full width, label and arrow pushed to opposite ends.

### Links
- **Project names:** no underline at rest; a 1px current-colour underline draws in from the left on hover or focus (0.45s).
- **Email:** Gilda in iris with a permanent 1px underline; arrow (30 x 16) slides 6px on hover.
- **Rail note:** Gilda title over an iris action line with the arrow, separated from the nav by a top rule.

### Ruled Rows
The house list pattern for projects, challenges and channels.
- **Structure:** full-width rows separated by 1px Earth Rule bottoms, 14 to 22px vertical padding, no fill, no corners.
- **Hover:** Iris Wash fill (challenges, channels); channel rows also indent 4px to 14px left (0.35s). Project rows instead lift 2px with the screenshot scaling to 1.03 inside its frame (0.7s).
- **Project frame:** 8:5 screenshot in a 1px ruled frame on Deep Plaster, cropped from the top.
- **Challenge span:** an 88 x 72 box with a 1px ink border holding the day count in Gilda 32px over an 11px unit label; open-ended challenges show the same box empty with a rule-coloured border.

### Live Dot
A 7px iris circle with a 4px Iris Wash halo, placed before tag lines and challenge states that are current. It marks live state only.

### Navigation
- **Rail:** mark (Gilda 30px, uppercase, 0.14em) over an 11px subtitle; nav links as 12px labels, 22px apart, Ink Third at rest, Bronze Ink when current, hover nudges 3px right.
- **Theme toggle:** a borderless label button with a half-filled disc, reading "Evening" or "Day".
- **Mobile:** 64px top bar with "Menu" and a two-line icon that rotates 90 degrees when open; the overlay fades in over 0.3s and locks page scroll; Escape closes it.

### The Stem (signature)
A 1px rule-coloured vertical line beside the nav with a 9px Bronze Ink dot. As the page scrolls, the section whose top crosses 40% of the viewport becomes current; the dot glides to centre on that link (`transform` over 0.6s on the house ease) and the link takes `aria-current`. At the bottom of the page the last link wins. It persists, at 300px tall, inside the mobile overlay.

### The Alcove (signature)
The hero composition: a tall niche (aspect 0.62, clamp 240px to 320px wide) on Niche Shadow with plaster grain, 14px inner margin and the Recess shadow, holding the portrait (slightly desaturated: 0.85 by day, 0.75 and dimmed by evening); a scroll (Paper between two pine rods) carrying the Arabic greeting, a 24px ink rule and an English caption; and the pine shelf below. On phones the scroll shrinks to Arabic only.

## Do's and Don'ts

### Do:
- **Do** take every colour from the token set so both day and evening themes resolve.
- **Do** separate content with 1px Earth Rule hairlines and space, not boxes or fills.
- **Do** keep iris for actions, links that act, focus and live state, and nothing else.
- **Do** set every heading, name and quotation in Gilda Display at 400; set body and labels in Hanken Grotesk.
- **Do** use the drawn SVG arrow on calls to action and let it slide right on hover.
- **Do** move with the house ease `cubic-bezier(0.16, 1, 0.3, 1)` and honour reduced motion (transitions collapse to near zero, smooth scrolling off).
- **Do** keep layouts unequal and off-centre, with empty plaster as part of the composition.

### Don't:
- **Don't** add gradient headings, skill bars, percentage meters or equal card grids.
- **Don't** round corners on buttons, frames or containers; circles are for dots only.
- **Don't** add drop shadows to cards, rows or frames; shadows describe the alcove's light on real objects.
- **Don't** introduce a second accent colour or use iris decoratively.
- **Don't** bold the display serif or use it in place of the label style for small text.
- **Don't** put a tracked uppercase label above a section headline as a kicker.
- **Don't** set Ink Third text on Deep Plaster, Niche or Paper; it is already at the contrast floor on Plaster.
