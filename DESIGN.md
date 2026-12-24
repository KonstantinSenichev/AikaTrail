---
name: AikaTrail website
description: A tracked week as a woven rag rug on a painted floor.
colors:
  floor: "#cddbd3"
  floor-dark: "#14231e"
  cloth: "#f3f7f4"
  cloth-dark: "#1e312a"
  ink: "#16302a"
  ink-dark: "#e8f1eb"
  ink-2: "#38534a"
  ink-2-dark: "#b0c4ba"
  spruce: "#1b3831"
  spruce-dark: "#0d1814"
  on-spruce: "#eaf3ed"
  peach: "#ffc192"
  take-blue: "#8fb4e2"
  on-take-blue: "#14281f"
  activity-writing: "#78a2d7"
  activity-walking: "#7c82e1"
  activity-guitar: "#48bba3"
  activity-yoga: "#a0dfff"
  activity-reading-work: "#f6927d"
  activity-reading: "#ffc192"
typography:
  display:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "clamp(46px, 7.1vw, 106px)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "clamp(34px, 4.4vw, 60px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "clamp(19px, 1.6vw, 22px)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.55
rounded:
  tag: "4px"
  control: "7px"
  menu: "10px"
  round: "50%"
spacing:
  page-margin: "max(clamp(20px, 2.5vw, 36px), calc((100vw - 1480px) / 2))"
  column-gap: "clamp(28px, 4vw, 64px)"
  band-padding: "clamp(64px, 9vw, 128px)"
components:
  button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.floor}"
    rounded: "{rounded.control}"
    padding: "10px 20px"
  activity-button:
    backgroundColor: "{colors.cloth}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "8px 9px 8px 8px"
  activity-button-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.floor}"
  language-menu:
    backgroundColor: "{colors.cloth}"
    textColor: "{colors.ink}"
    rounded: "{rounded.menu}"
    padding: "6px"
  gallery-step:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.floor}"
    rounded: "{rounded.round}"
    size: "48px"
---

# Design System: AikaTrail website

## Overview

**Creative North Star: "A woven week"**

A tracked week is a Finnish rag rug on a painted floor. Every band is one session, as wide as its minutes. Undyed cotton separates the days, and loose warp threads run on where the week ends.

The page around the rug is plain: a pale green floor, deep spruce text, and sections that are broad flat bands across the page. Color comes from the app, and real app screens sit directly on the bands. In dark mode the floor turns deep green; the rug, screenshots, and colored bands stay the same.

One stylesheet, `assets/site.css`, serves the nine language pages and `privacy.html`. There is no build step.

**Key Characteristics:**
- One woven image made from real sample data, not decoration.
- Full-width color bands instead of card grids.
- The visitor's system font, large and tight in headings.
- Light and dark follow the system setting.

## Colors

Green-tinted neutrals for the room; the app's activity colors for everything bright.

### Primary
- **Ink** (`--ink`: #16302a light, #e8f1eb dark): text, solid buttons, the pressed state, and the focus ring.
- **Spruce** (`--spruce`: #1b3831 light, #0d1814 dark): the privacy band, with #eaf3ed text. The zoomed screenshot view uses #0d1814 in both modes.

### Secondary
- **Peach** (`--peach`: #ffc192, both modes): the tracking band. It equals the background of the Today screen's running card, so the crop has no visible edge.
- **Take blue** (#8fb4e2, both modes): the data band, with #14281f text. A lighter relative of the Writing color.

### Tertiary
Activity colors, used in the rug and in the button swatches (`.dye`):

| Activity | Swatch | Rug dye in `weave-rug.mjs` |
|---|---|---|
| Writing | #78a2d7 | `write` 95, 143, 208 |
| Walking | #7c82e1 | `walk` 110, 114, 218 |
| Guitar | #48bba3 | `guitar` 54, 174, 149 |
| Yoga | #a0dfff | `yoga` 143, 214, 251 |
| Reading (work) | #f6927d | `read-work` 242, 130, 107 |
| Reading (personal) | #ffc192 | `read` 255, 181, 122 |

The dyes are deeper versions of the swatches, because the weave adds highlights and shading. The Reading swatch is split in two: two activities share that name, and one button selects both.

### Neutral
- **Floor** (`--floor`: #cddbd3 light, #14231e dark): the page ground.
- **Cloth** (`--cloth`: #f3f7f4 light, #1e312a dark): the plans and questions bands, activity buttons, and the language menu.
- **Second ink** (`--ink-2`: #38534a light, #b0c4ba dark): notes, counts, and the footer, on floor or cloth only.
- **Line** (`--line`: ink at 26% light, 24% dark): rules and hover outlines. Never text.

### Named Rules

**The App Colors Rule.** Band colors come from the app's activity colors. If the app changes one, update the swatch in `site.css` and the dye in `weave-rug.mjs`, then weave again. Do not invent new accents.

**The 4.5 Rule.** Text contrast is at least 4.5:1 in light and dark. The lowest pair now is second ink on floor in light mode, 5.9:1. A band with fixed colors also sets its own `--focus`.

## Typography

**Display and Body Font:** `system-ui, -apple-system, sans-serif`

One family throughout. Size, weight, and tight heading tracking make the hierarchy.

### Hierarchy
- **Display** (700, `clamp(46px, 7.1vw, 106px)`, 0.98, -0.035em): the opening headline. Below 760px wide: `clamp(42px, 13vw, 76px)`. The policy page uses `clamp(42px, 6vw, 76px)`.
- **Headline** (700, `clamp(34px, 4.4vw, 60px)`, 1.08, -0.03em): one per band. Policy headings are 28px.
- **Title** (700, 24px, -0.02em): plan names, question topics, contact.
- **Lead** (400, `clamp(19px, 1.6vw, 22px)`, 1.45, up to 34em): the paragraph under a headline.
- **Body** (400, 18px, 1.55; 17px below 760px wide): notes up to 34em, answers up to 42em.
- **Item headings** (19px): 700 for notes, 600 for questions.
- **Label** (16px, 500): navigation. Small text goes down to 14px for the Premium tag and phone day labels.

### Named Rules

**The System Font Rule.** System font only. No font files, no `@font-face`, no named webfonts.

**The Full-Width Rule.** Chinese, Japanese, and Korean headings have no negative tracking and more line height (1.14 for the display size, 1.25 below it), because their letters already fill their boxes. Japanese and Korean display text is smaller: `clamp(42px, 5.9vw, 88px)`. Section headings in all three are `clamp(30px, 3.8vw, 52px)`. Chinese and Japanese headings break only at a `<wbr>`, a space, or punctuation, so give a long one a `<wbr>` between phrases. Korean breaks only between words. The page's `lang` value picks the system font for each script.

Times, totals, and counts use `tabular-nums`. Headings use `text-wrap: balance`, paragraphs `pretty`.

## Layout

- **Margins:** `--m` is 20 to 36px and grows on wide windows so content stays within 1480px. Band color runs edge to edge.
- **Rhythm:** bands have `clamp(64px, 9vw, 128px)` vertical padding; columns are separated by `--gap`.
- **Bands:** mostly two uneven columns (6:7, 5:7, 7:5), with a crop on one side and text on the other.
- **Opening:** headline and offer on top, the rug below from the left page edge to the phone at the right margin. Day labels, activity buttons, and the note follow the rug.
- **1180px and below:** the offer moves under the headline and the phone moves up beside both, overlapping the rug's warp threads; plans go to two columns.
- **1000px and below:** two-column bands and the gallery stack.
- **759px and below:** the phone follows the offer at 78vw (up to 340px), cut off at a line below its summary card (`--cut`, set per language). Under the line the same week continues as cloth: heading and one-sentence explanation, activity buttons without totals, one horizontal strip per day (`.by-day`), then the week's totals. From 620px the phone (38vw) stands beside the headline and offer. Never put days and activities side by side: they read as one table.
- **Always:** the phone is in view without scrolling at every width, so the page reads as a mobile app at once. Check this on a 390×664 view, about what a phone browser shows.

The Finnish, Swedish, German, and Spanish texts are longer than the English, and Chinese, Japanese, and Korean set headings differently. Check all nine pages at desktop, tablet, and phone widths after a layout change.

## Elevation & Depth

Bands are flat. Only physical objects cast a shadow: the rug, device frames, the shared-image card, and the open language menu. Shadows are tinted with ink in light mode and black in dark mode; the card's is black in both. In dark mode, device frames also get a 1.5px #4a5a53 outline so they stay visible.

### Shadow Vocabulary
- **Rug** (`drop-shadow(0 10px 10px rgba(var(--shade), .26))`): lies close to the floor. Day strips on phones: `0 3px 3px` at .28.
- **Device** (`0 22px 36px rgba(var(--shade), .34), 0 4px 10px rgba(var(--shade), .2)`): framed screenshots.
- **Card** (`0 20px 36px rgba(0, 0, 0, .2)`): the shared Insights image.
- **Menu** (`0 14px 30px rgba(var(--shade), .28)`): the open language menu.

## Shapes

Bands and the rug have square corners. Buttons are gently rounded (7px), the menu 10px, swatches and the Premium tag 4px. Gallery step buttons are circles.

Device frames are drawn in CSS around raw captures. Each frame class sets the screen ratio (`--a`), corner radius (`--r`), and bezel (`--b`). Bezels are a share of the screen, never fixed pixels, so frames stay equally thin at every size: 2% of the short side on iPhone, 1.8% on iPad and the folded iPhone Duo, 1.6% on the open iPhone Duo. Corners on crops follow the app's own cards: the timeline crop uses `5.4% / 15.8%`, the share card 26px.

## Components

### The Rug (signature)
`tools/weave-rug.mjs` draws the images from `tools/rug-weeks.json`. Transparent overlays, one `<i>` per session, sit on top. Each has an activity class, a start (`--s`), and a size (`--w`) in percent of the rug's length. Choosing an activity covers the other bands with 86% floor color.

There are five sample weeks: `en` for English, `fi` for Finnish and Swedish, `de` for German and Spanish, `ja` for Japanese, and `zh` for Korean and both Chinese pages. The Japanese, Korean, and Chinese weeks show other activities, which keep the class of the color they use: `read` and `read-work` are the two study activities, `write` is work documents, `guitar` reading, `yoga` the gym, and `walk` running or a walk. The footer hem reuses the English rug image on every page.

**When the sample week in the screenshots changes:**
1. Update `tools/rug-weeks.json`.
2. Run `node tools/weave-rug.mjs` (needs `cwebp`). It rewrites `assets/rug/` and prints each week's band positions, for the whole rug and for the day strips phones show (`--d`, `--x`, `--k`, `--s`, `--w`).
3. In all affected pages, update the band overlays (`--s`, `--w`, class) and the day labels. A label's `--s` is the start of that day's first band.
4. Update the button totals, the `data-share` percentages, the button order (largest total first), and the note (session count and total time).
5. Compare the numbers with the Week screenshot and the share card in each language.

### Screenshot Crops
`.crop` shows one part of a real screenshot. `--x`, `--y`, `--w`, and `--h` are pixels in the 1320-wide capture, so they work at any display size.

| Crop | Capture | x, y, w, h |
|---|---|---|
| `.timer` | `01-today` | 92, 400, 1136, 806 |
| `.timeline` | `06-day` | 82, 1798, 1156, 396 (Spanish: y 2098; Chinese, Japanese, and Korean: y 1877) |
| `.card` | `09-share` | 62, 514, 1196, 1496 |

Recheck every crop in every language when screenshots change. Content can sit lower in one language, as the timeline does in Spanish, Chinese, Japanese, and Korean.

### Buttons
- **Email button:** solid ink, floor text, 600, at least 48px high. Hover underlines the text.
- **App Store badge:** Apple's localized image, 54px high with automatic width. Do not redraw or recolor it.
- **Activity buttons:** cloth background, 20px swatch, bold name, then total; at least 44px high. Hover adds a 2px inset line. Pressed inverts to ink with floor text. Pressing again shows the whole week.
- **Gallery steps:** 48px ink circles. At either end the button is disabled: no fill, second-ink arrow, thin line.

### Navigation
Section links are plain text that underlines on hover. The language menu is a `<details>` element, so it opens without scripts; its rows are at least 44px high and the current language is bold.

### Gallery
Device tabs, one framed screenshot, its caption, step buttons, and nine thumbnails. At 1000px and below the step buttons come before the caption. They must never move between screenshots, so nothing of varying height may stand above them. The selected tab has a 3px underline and the current thumbnail a 2px ink border. Clicking the screenshot opens a full-window dialog. There the step buttons stand beside the shot, or on upright phones in a bottom row of their own; the caption never shares space with them. Links such as `#duo` and `#ipad-3` must keep working.

### Lists and Questions
Plans and questions are ruled lists with 1px lines, not cards. Questions are native `<details>` with a chevron that turns when open.

### Premium Tag
A small outlined label (14px, 600, 1px border in the text color) after the name of a paid feature.

### Focus and Motion
Keyboard focus is a 3px outline in `--focus`, offset 3px.

**The One Motion Rule.** The page has one motion moment: the last part of the week is woven in on load (1.2s, `cubic-bezier(.16, 1, .3, 1)`). It is off with reduced motion. The only other transitions are state feedback, the band fade (.28s) and the question chevron (.18s), and reduced motion turns those off too.

## Do's and Don'ts

### Do:
- **Do** change all nine language pages together, with the same structure, section IDs, and localized screenshots.
- **Do** check light and dark after any color change, and keep text at 4.5:1 or better.
- **Do** keep the rug true to the data: one band per session, width from its minutes.
- **Do** use real app captures, and recheck `.crop` numbers whenever they change.
- **Do** add new sections as full-width bands using the existing margins, gaps, and colors.
- **Do** put new motion behind `prefers-reduced-motion`.

### Don't:
- **Don't** make third-party requests: no external fonts, scripts, styles, images, or analytics.
- **Don't** add font files.
- **Don't** add a second entrance or scroll animation.
- **Don't** edit files in `assets/rug/` by hand; change the data or the script and weave again.
- **Don't** put section content in grids of icon cards.
- **Don't** use the rug texture as general decoration. It appears at the opening and as the footer hem.
