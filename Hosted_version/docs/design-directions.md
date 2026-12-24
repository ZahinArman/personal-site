# Design directions for Zahin's site

These are the visual worlds offered when the site was redesigned (November 2026). **Ikebana Ma is the one that was built** and is live in `index.html`. The others are here so you can make another version.

Each direction keeps the same content (who you are, tools, projects, challenges, contact). Only the look and the way the page is arranged change.

To build one: ask Claude to "build the [name] direction from docs/design-directions.md as a new version", and say where it should go (for example a `versions/omr-sheet/` folder) so it doesn't replace the live site.

---

## Built: Ikebana Ma

*The tokonoma alcove: a quiet wall niche holding one carefully placed arrangement.*

- **Idea:** calm over chaos as composition. Few elements, lots of charged empty space, one accent colour.
- **Colours:** plaster `#E8E3D8`, pine wood `#5E554B`, bronze ink `#1F1D1A`, iris blue `#2E4A8C` (the only accent, used for buttons and "live" markers). Evening theme: bronze-dark `#1C1A17` with light iris `#8FA8E6`.
- **Type:** Gilda Display (headings), Hanken Grotesk (body and small spaced capitals), Amiri (the Arabic greeting).
- **First screen:** your name large on the left, your photo in a wall niche standing on a pine shelf, the salam greeting hanging as a scroll at top right, a left sidebar whose dot glides to the section you're reading.
- **Full system:** see `DESIGN.md`.

---

## The roll: The OMR Answer Sheet

*Bangladesh board-exam OMR sheets: the form every HSC student has filled in.*

- **Idea:** your life as a filled-in answer sheet. The printed form is in drop-out red; everything you actually did is in pencil graphite.
- **Colours:** paper `#F6EFE6`, drop-out red `#D9415B`, pale red `#F3C6CF`, graphite `#1C1B1F`, grey `#5B5A60`.
- **Materials:** drop-out ink on offset paper, HB pencil bubbles, timing marks down the page edge.
- **First screen:** the sheet header. Name boxes spell ZAHIN ARMAN above pencil-filled bubble columns, your photo in the photo box, "I build. I learn. I edit." on the signature line, your channels as the subject-code row.
- **Rules it carried:**
  - One colour, one job: red is only the printed form, graphite is only what you filled in.
  - Strict reading order: numbered question blocks, top to bottom.
  - Progress shown by how many bubbles are filled, never bars or percentages.
- **Risk:** a light paper page for a dark-mode fan; gimmicky if the form idea is only half done.

---

## Claude's pick: Grey Sea at Cox's Bazar (built as a second version in `versions/grey-sea/`)

*Your own seaside photo and its overcast Bay of Bengal light.*

- **Idea:** "calm over chaos", taken literally. The page is the grey sea you're standing in front of.
- **Colours:** sea mist `#C9CDD0`, slate `#4C5257`, deep grey `#1A1D20`, foam `#EEF0F1`, warm amber `#E0A33A`.
- **Materials:** a full-bleed photograph, silver water light, a quiet sans-serif.
- **First screen:** your photo filling the screen, your name set large across the horizon line, the greeting above, your channels along the shore.
- **Risk:** the most familiar personal-site layout, done well; it's where most designs in this category end up.

---

## Alternate: Portrait Plate

*Studio portrait plates where every item the sitter wears is named in a ruled caption.*

- **Idea:** you on a flat painted backdrop, with every part of your setup and life named in a ruled caption.
- **Colours:** painted green `#2F6B5E`, off-white `#F2EDE4`, brick `#C8553D`, near-black `#1D1D1B`.
- **Materials:** flat painted backdrop, printed plate frame, ruled caption.
- **First screen:** your portrait centred on one flat colour, with captions and leader lines: Ryzen 5600, RTX 4060, Premiere Pro, faith.
- **Why it's an alternate:** very clear about who you are, but the world it borrows from isn't yours.
- **Risk:** your only photo is a seaside shot, not a full-length studio one, so it needs a cut-out of you.

---

## Alternate: Night Instrument Panel

*A small plane's six night-flight gauges, glowing calmly in the dark.*

- **Idea:** nighttime thinker, dark-mode advocate. Your five live challenges become calm gauges on a dark panel.
- **Colours:** matte black `#0B0C0D`, dial white `#F2F2EE`, needle green `#7FE08A`, amber `#E8A33D` (only for "needs attention").
- **Materials:** matte black panel, luminous dial markings.
- **First screen:** a black panel, your name as a placard, the challenge gauges glowing below.
- **Why it's an alternate:** honours dark mode and the challenges; says less about who you are.
- **Risk:** slides into the generic dark-neon portfolio if the gauges turn decorative. The gauges can't show progress numbers you don't actually track.

---

## Turned down (kept for reference)

These lost on both "would your visitors recognise themselves in it" and "does it explain you clearly". Each still gave one idea to the OMR direction.

- **Terminal Wayfinding** (airport yellow sign bands, `#FFD200` / black / white): says where to go, not who you are. Gave: *one colour, one job*.
- **Garden Vistas** (Versailles axial gardens, hedge green / gravel / gilt): grand and foreign next to your calm voice. Gave: *strict top-to-bottom order*.
- **ASCII Render** (your portrait drawn live in text characters, green on black): the coder costume the old site already wore. Gave: *progress shown by density*.

---

## The standard option

*A clean dark personal portfolio, done very well.*

- **Colours:** near-black `#0E0F11`, off-white `#F4F4F2`, amber `#E0A33A`.
- **First screen:** name and intro beside your portrait, then about, projects, challenges and contact.
- **Risk:** looks like many other student portfolios, by design.
