---
name: Pehla Kadam
description: An approachable career-centre directory for the first job search.
colors:
  ink: "#202520"
  muted: "#596057"
  accent: "#202520"
  accent-dark: "#3b4437"
  signal: "#f1d54a"
  soft: "#eceee8"
  line: "#cdd1c9"
  control-line: "#858d81"
  paper: "#fff"
  canvas: "#f5f6f4"
  note-ink: "#454122"
  note-rule: "#9a8838"
typography:
  display:
    fontFamily: 'Barlow Condensed, "Arial Narrow", sans-serif'
    fontSize: "4.75rem"
    fontWeight: 600
    lineHeight: .98
    letterSpacing: "-.015em"
  display-mobile:
    fontSize: "3.5rem"
  display-narrow:
    fontSize: "3rem"
  headline:
    fontSize: "1.25rem"
    fontWeight: 650
    letterSpacing: "-.025em"
  title:
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.4
  headline-mobile:
    fontSize: "1.125rem"
    fontWeight: 650
  title-mobile:
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: 'Public Sans, Arial, sans-serif'
    fontSize: "1rem"
    lineHeight: 1.65
  body-mobile:
    fontSize: ".9375rem"
    lineHeight: 1.65
  support:
    fontSize: ".875rem"
    lineHeight: 1.7
  detail:
    fontSize: ".875rem"
    lineHeight: 1.6
  metadata:
    fontSize: ".8125rem"
    lineHeight: 1.5
  caption:
    fontSize: ".75rem"
  brand:
    fontSize: "1.125rem"
    fontWeight: 720
    letterSpacing: "-.02em"
  brand-mobile:
    fontSize: "1rem"
  company-mark:
    fontSize: ".875rem"
    fontWeight: 650
  company-mark-mobile:
    fontSize: ".75rem"
    fontWeight: 650
  label:
    fontSize: ".875rem"
    fontWeight: 600
  label-mobile:
    fontSize: ".8125rem"
    fontWeight: 600
  note-symbol:
    fontSize: "2rem"
  note-symbol-mobile:
    fontSize: "1.5rem"
  empty-symbol:
    fontSize: "3rem"
    lineHeight: 1
rounded:
  badge: "3px"
  control: "4px"
  company-mark: "4px"
  panel: "6px"
spacing:
  tight: "8px"
  small: "12px"
  medium: "16px"
  panel: "24px"
  columns: "48px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "13px 20px"
  button-primary-hover:
    backgroundColor: "{colors.accent-dark}"
  button-clear:
    backgroundColor: "transparent"
    textColor: "{colors.accent}"
    padding: "4px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 14px 12px 46px"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
    padding: "8px 14px"
  chip-selected:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
  note-panel:
    backgroundColor: "{colors.signal}"
    rounded: "{rounded.panel}"
    padding: "26px"
  brand-navigation:
    textColor: "{colors.ink}"
  job-row:
    textColor: "{colors.ink}"
    padding: "25px 0"
---

# Design System: Pehla Kadam

## Overview

**Creative North Star: "The Career-Centre Directory"**

Graphite, white, and noticeboard yellow give the directory a practical public-information character. A condensed uppercase headline supplies personality while Public Sans keeps controls and listings readable. This records the implemented direction in `app/layout.jsx` (direction 7, seed `435cb65b`) and the user's subsequent palette and typography refresh.

**Key Characteristics:**

- Clear labels and visible keyboard focus.
- Flat surfaces separated by fine rules and quiet tonal changes.
- Restrained rounded controls and company initials.
- A spacious desktop directory that stacks naturally on phones.

## Colors

The palette combines graphite and near-white neutrals with a noticeboard-yellow signal.

### Primary

- **Graphite (`accent`):** interactive links, primary actions, and focus outlines; intentionally shares the ink value.
- **Graphite Hover (`accent-dark`):** primary-button hover state.
- **Noticeboard Yellow (`signal`):** headline highlight, selected role chips, and the explanatory note.

### Neutral

- **Ink (`ink`):** headings, job titles, and field values.
- **Muted Ink (`muted`):** secondary copy, metadata, placeholders, and status labels.
- **Fine Rule (`line`):** row dividers, panel outlines, header, and footer.
- **Control Rule (`control-line`):** stronger outlines on fields and role chips.
- **Soft Grey (`soft`):** expanded details, experience badges, and chip hover backgrounds.
- **Paper (`paper`):** header, filter panel, fields, and primary-button text.
- **Canvas (`canvas`):** the surrounding page.

Company initials consistently use paper, graphite, and a fine outline. Note ink and note rules are warm dark tones for legibility over yellow.

**The Signal Rule.** Reserve yellow for the headline highlight, selected role searches, and the explanatory note; use graphite for ordinary actions.

## Typography

**Display Font:** Barlow Condensed (600), with Arial Narrow fallback. **Body and UI Font:** Public Sans variable (100–900), with Arial fallback. Both are self-hosted through `next/font/local`; font files and licenses live in `app/fonts` and use `display: swap`.

Display type is condensed, uppercase, tightly set, and highlighted with a flat yellow strip. Listing titles use Public Sans with a more relaxed line height; metadata remains visually secondary without losing contrast. The normative ramp includes mobile variants and small metadata sizes explicitly.

- **Display:** page introduction; use `display-mobile` up to (680px) and `display-narrow` up to (380px).
- **Headline:** feed and explanatory headings; the mobile feed heading reduces to (1.125rem).
- **Title:** job titles; reduces to (1.0625rem) on phones and wraps long text.
- **Body:** introduction copy. Supporting panels use (.875rem), with line height (1.7).
- **Label:** field labels and action text. Metadata typically uses (.8125rem); posting dates use (.75rem).

## Layout

The centered shell is capped at (1120px), with (20px) side gutters. Search sits in a white outlined panel with two columns in a (1.4:1) ratio. Below it, the flexible feed shares a grid with a (260px) explanatory rail and a (48px) gap.

At widths up to (850px), the rail becomes (220px) and the gap (28px). At widths up to (680px), gutters become (18px), fields stack, the rail moves below the feed, and the secondary introduction note disappears. Mobile chips have a minimum height of (44px); fields keep a minimum height of (54px). Job metadata wraps, and expanded details lose their desktop indentation.

Spacing follows a compact internal rhythm and larger section separation. Preserve the distinction between dense listing metadata and the room around major sections.

## Elevation & Depth

There are no box shadows. Paper, canvas, soft grey, and yellow surfaces establish depth; fine borders define regions. Expanded job information is inset on soft grey rather than floating above the page.

**The Flat Surface Rule.** Use tonal separation and rules for hierarchy, without adding raised cards to the directory.

## Shapes

Fields, buttons, and role chips have small control corners. Larger filter and note panels use the panel radius; company initials use outlined squares with the same small control corners. Experience labels have the smallest badge radius. Job rows remain open and are separated by bottom rules rather than individually enclosed cards.

## Components

### Buttons

Primary actions use graphite fill, white text, and a minimum height of (44px), shifting to the hover graphite on hover. Clear-filter actions are plain graphite text with an underline on hover. Disabled controls use (0.6) opacity and a waiting cursor while the client initializes.

### Chips

Popular-role chips have a paper fill, muted label, and control-strength border. Hover uses soft grey with graphite text and outline; selection uses yellow with graphite text and outline. Selection is exposed through `aria-pressed`, not color alone. Minimum height is (40px) on desktop and (44px) on phones, with mobile padding of (8px 6px).

### Cards / Containers

The discovery panel is paper with a fine outline and panel corners. The explanatory note uses yellow without a shadow. These containers group functions; listings themselves use ruled rows.

### Inputs / Fields

Fields have persistent labels, a leading line icon, native text/select behavior, and a minimum height of (54px). Borders turn graphite on hover. All interactive elements receive a graphite focus outline (3px) offset by (4px).

### Navigation

A restrained header pairs the linked brand with its small caption and a fictional-board label. The brand uses slightly tighter type and an inline mark. The mobile header becomes shorter and allows its descriptive label to wrap. A keyboard-revealed skip link jumps directly to the feed.

### Job rows

Native disclosure rows align a company-initial tile, text, and a plus indicator. Company, title, city, experience, and date establish a consistent hierarchy. Hover underlines titles with a fine rule (1px) and offset (3px); expansion rotates the plus by (45deg) and reveals soft-grey details. Transition durations are short (150–180ms), use `ease-out`, and are removed for reduced-motion users.

Result counts are polite live announcements. Empty states pair a short explanation with a reset action that returns focus to search. Keep fictional-listing disclosures explicit and avoid adding implied application actions.

## Do's and Don'ts

### Do:

- **Do** preserve open ruled rows and the same metadata hierarchy across screen sizes.
- **Do** keep visible labels, native disclosure semantics, keyboard focus, and wrapping text.
- **Do** use Public Sans for UI, Barlow Condensed for display, and the graphite/yellow palette for new related surfaces.
- **Do** stack controls and support content on narrow screens.

### Don't:

- **Don't** replace the directory with a grid of raised job cards.
- **Don't** introduce cycling pastel company badges or pill-shaped controls.
- **Don't** hide focus outlines or use motion when reduced motion is requested.
- **Don't** present the fictional sample links as live application controls.
