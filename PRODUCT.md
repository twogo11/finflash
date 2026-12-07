# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The user is studying FIN122 financial terminology for personal study, primarily on a phone.

## Product Purpose

Memo helps the learner practise 238 English–Mongolian financial terms through category-based multiple-choice questions and a searchable vocabulary library.

## Operating Context

The existing application uses Next.js, React, and TypeScript. The interface is Mongolian; quiz prompts are English terms and answer choices are Mongolian translations. The learner chooses a category, answers its shuffled deck, sees feedback after each answer, and reviews the round result.

## Capabilities and Constraints

- Four categories: Санхүүгийн систем ба мөнгө (topics 2–3); Санхүүгийн байгууллагууд (4–7); Төв банк ба мөнгөний бодлого (8–9); Санхүүгийн зах зээл (10–13).
- Each question presents four choices, using other translations from the same category as distractors.
- Answering reveals the correct translation and locks the choices until the learner advances.
- A completed category can be played again in a newly shuffled order. There is no separate wrong-answer-only retry mode in the current implementation.
- The vocabulary library supports English or Mongolian text search and category filtering.
- Progress includes unique terms seen, total attempts, answer accuracy, and category coverage. “Seen” measures exposure, not mastery.
- Progress is stored in this browser's local storage. A storage failure displays a notice while allowing play to continue. There is no account or cross-device synchronisation in the current implementation.

## Brand Commitments

The implemented product name is Memo. The user supplied a pale blue, pearlescent glass fintech mobile reference and delegated UI design. Preserve that visual direction when extending this application; exact visual rules belong in DESIGN.md.

## Evidence on Hand

- `app/words.ts`: the implemented 238 English–Mongolian terms and four categories.
- `app/page.tsx`: implemented study, vocabulary, and progress workflows.
- `app/globals.css` and `app/layout.tsx`: current visual implementation and Mongolian document language.

## Product Principles

- Preserve the supplied bilingual terminology and category structure.
- Make the next study action clear on a phone.
- Give immediate, understandable feedback after each answer.
- Report progress according to what was actually measured.
