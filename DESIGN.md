---
name: Memo FIN122
description: A calm, pearlescent mobile study companion for financial terminology.
colors:
  ink: "#17292d"
  muted: "#52656b"
  surface: "#f8fbfb"
  accent: "#285c60"
  line: "#dce5e7"
  primary: "#172b2e"
  primary-hover: "#2c484c"
  focus: "#317f88"
  canvas: "#e6edee"
  glass: "#ffffffb3"
  answer-surface: "#ffffffcd"
  white: "#fff"
  category-sage: "#e0eee9"
  category-lilac: "#e9e8f2"
  category-blue: "#e1edf3"
  category-sand: "#f3e9e2"
  success-bg: "#e2efe7"
  success-text: "#244c3b"
  error-bg: "#f5e6e5"
  error-text: "#7c3934"
typography:
  display:
    fontFamily: '"Segoe UI", Arial, sans-serif'
    fontSize: "37px"
    fontWeight: 450
    lineHeight: 1.19
    letterSpacing: "-1.2px"
  headline:
    fontFamily: '"Segoe UI", Arial, sans-serif'
    fontSize: "32px"
    fontWeight: 450
    letterSpacing: "-1px"
  title:
    fontFamily: '"Segoe UI", Arial, sans-serif'
    fontSize: "18px"
    fontWeight: 550
    letterSpacing: "-0.4px"
  body:
    fontFamily: '"Segoe UI", Arial, sans-serif'
    fontSize: "14px"
    fontWeight: 400
  answer:
    fontFamily: '"Segoe UI", Arial, sans-serif'
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: '"Segoe UI", Arial, sans-serif'
    fontSize: "10px"
    fontWeight: 400
rounded:
  badge: "9px"
  field: "12px"
  answer: "13px"
  icon: "14px"
  card: "16px"
  shell: "28px"
  pill: "40px"
spacing:
  tight: "6px"
  small: "10px"
  control-gap: "13px"
  medium: "15px"
  section: "25px"
  large: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "14px 20px"
    width: "100%"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  answer:
    backgroundColor: "{colors.answer-surface}"
    textColor: "{colors.ink}"
    typography: "{typography.answer}"
    rounded: "{rounded.answer}"
    padding: "12px 15px"
  answer-correct:
    backgroundColor: "{colors.success-bg}"
    textColor: "{colors.success-text}"
  answer-wrong:
    backgroundColor: "{colors.error-bg}"
    textColor: "{colors.error-text}"
  topic-list:
    backgroundColor: "{colors.glass}"
    rounded: "{rounded.card}"
    padding: "0 17px"
  field:
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "13px 15px"
    width: "100%"
---

# Design System: Memo FIN122

## Overview

**Creative North Star: "Pearlescent Study Desk"**

A calm study companion with the pale blue, translucent material character of the supplied fintech reference. Soft white, lavender, and warm pearl reflections give the summary and question cards depth; dark ink typography makes the next action unambiguous.

The system is compact and phone-first. Rounded list containers, generous answer targets, thin outline icons, and restrained numeric summaries support repeated study without visual noise. This language records the implemented direction selected under the user's delegated UI brief.

**Key Characteristics:**
- Pale blue atmosphere with restrained pearl and glass surfaces.
- Dark ink typography and full-width primary actions.
- Compact bilingual information with wrapping answer text.
- Quiet category tints and explicit answer feedback.

## Colors

The palette pairs cool atmospheric neutrals with dark teal ink; category and answer colors carry specific meaning. The frontmatter is the normative primitive palette.

### Primary

- **Deep Teal Ink** (`primary`, `primary-hover`): solid next-step buttons, with a lighter hover treatment.
- **Quiet Teal** (`accent`): the field caret; progress bars use the implementation's related muted teal treatment.
- **Focus Teal** (`focus`): visible keyboard focus around controls.

### Secondary

- **Sage, Lilac, Ice Blue, and Sand** (`category-*`): the four topic icon tiles, in category order. These distinguish topics without competing with titles.
- **Answer Sage** (`success-bg`, `success-text`): correct answers.
- **Answer Rose** (`error-bg`, `error-text`): the selected incorrect answer and storage notice text.

### Neutral

- **Reading Ink** (`ink`): main text.
- **Slate Mist** (`muted`): explanatory copy, labels, and secondary statistics.
- **Cool Canvas** (`canvas`): desktop surround.
- **Soft Surface** (`surface`): the declared root surface token.
- **Glass White** (`glass`, `answer-surface`): translucent containers and answer controls.
- **Mist Line** (`line`): quiet separators.

**The Feedback Rule.** Pair answer-state color with a check or cross icon and written feedback.

## Typography

**Display and Body Font:** Segoe UI, with Arial and sans-serif fallbacks. The system uses one family for Mongolian Cyrillic and English text.

Large headings use a relaxed medium-light weight and slightly tight tracking. Supporting copy stays compact; long translations wrap rather than truncate. Progress and scores use tabular numerals.

### Hierarchy

- **Display:** the two-line welcome heading; its desktop variant grows to (40px), and the narrow-phone variant decreases to (33px).
- **Headline:** library and progress page titles.
- **Title:** section headings; category names use a smaller (13px), medium (550) treatment.
- **Body:** the global base; explanatory copy usually uses (12px) with comfortable line height.
- **Answer:** multi-line answer labels.
- **Label:** navigation, card metadata, and category metadata. The English card label uses (9px) with (2px) tracking.
- **Term:** responsive (clamp(21px, 6.9vw, 31px)), weight (450), line height (1.25). Long English terms can wrap anywhere.

## Layout

One centered column has a maximum width of (480px). Phones use horizontal gutters of (25px), reduced to (19px) at widths up to (360px). At (600px) and above, the shell gets (32px) outer margins, (32px) inner gutters, rounded corners, and an ambient shadow; this remains a compact mobile composition rather than expanding into a desktop dashboard.

The header is (93px) tall, increasing to (96px) on the wider presentation. Content reserves (110px) below for fixed bottom navigation. Navigation follows the shell width, respects the bottom safe-area inset, and moves up with the wider shell. It is hidden during a quiz.

Topic rows form one grouped list; answer choices stack with (10px) gaps. Buttons, inputs, and selects have a minimum height of (44px); answers use (64px), and primary actions use (51px). Layout must accommodate wrapping Mongolian text.

## Elevation & Depth

Depth comes from atmospheric gradients, translucent white surfaces, restrained blur, and diffuse shadows. The progress summary has blurred pearl spheres; the word card has a soft elliptical orbit behind its content. These decorations are non-interactive and stay behind readable text.

### Shadow Vocabulary

- **Summary ambient:** `0 15px 28px -23px #48646c`.
- **Question ambient:** `0 17px 30px -25px #36535e`.
- **Wide shell ambient:** `0 25px 80px -35px #5c757d40`.

The summary uses backdrop blur of (12px); navigation uses (18px). The exact gradients, decorative orbit, and shadow values live in the sidecar component snippets and implementation.

## Shapes

Cards share a gently rounded silhouette. Answer controls are slightly tighter than cards; category tiles are rounded squares, primary actions are pills, and back buttons are circular. Lists use thin internal separators instead of a border around every row. Icons are inline (24×24) viewbox strokes with round caps and joins and no fill.

## Components

### Buttons

Primary actions are full-width, dark, and pill-shaped, with centered labels and a trailing outline arrow. Their hover changes the fill. Secondary text actions use an icon and a minimum touch height without a filled background. The back control is a translucent circular button. All controls share an offset (3px) visible focus outline with (4px) offset.

### Chips

The course chip combines FIN122, a dot separator, and Flashcards in a translucent pill. The summary percentage is a smaller white translucent pill. These chips display information; they are not category filters.

### Cards / Containers

Summary and question cards use the shared card radius with pearl gradients. Summary padding is (21px) across the top and sides; question padding is (22px). Topic rows sit inside a translucent white group with horizontal (17px) padding. Vocabulary and category-stat rows use separators and no separate card shell.

### Inputs / Fields

Search and native select fields have a translucent white fill, thin cool-gray border, and the shared field radius. Labels appear above each control. Preserve the native search and select semantics, visible focus outline, and bilingual search placeholder.

### Navigation

Three evenly spaced icon-and-label buttons sit in a fixed translucent bottom bar: Сэдвүүд, Үгийн сан, and Миний ахиц. The active item uses darker ink and a slightly heavier icon stroke; `aria-current` identifies it. Navigation is absent while answering questions.

### Quiz Answers

Each option has an alphabet badge, wrapping translation, and space for a feedback icon. Before selection, hover on devices that support it lightens the surface and reveals a teal border. After selection all choices lock; the correct answer becomes sage, and a selected wrong answer becomes rose. Written feedback and the next-step action appear below.

Question cards enter over (.35s) with a small upward translation and blur settling to sharp. Progress widths transition over (.4s); answer backgrounds and borders transition over (.15s). Reduced-motion preferences disable animations, transitions, and smooth scrolling.

## Do's and Don'ts

### Do:

- **Do** preserve the compact single-column mobile composition.
- **Do** keep text and controls above the pearl decoration.
- **Do** let English terms and Mongolian translations wrap.
- **Do** pair answer-state color with a check or cross icon and written feedback.
- **Do** retain visible keyboard focus and reduced-motion support.

### Don't:

- **Don't** use a category tint to communicate correct or incorrect answers.
- **Don't** turn informational course and percentage chips into implied controls.
- **Don't** hide full answer translations behind ellipses.
- **Don't** place fixed navigation over the quiz answer flow.
