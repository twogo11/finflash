# Memo — FIN122 Flashcards

Mobile-first personal study app built with Next.js, React and TypeScript.

## Run

```sh
npm install
npm run dev
```

Open http://localhost:3000. To test on a phone on the same Wi-Fi, run `npm run dev -- --hostname 0.0.0.0` and open `http://<computer-local-IP>:3000` on the phone.

## Features

- All 238 supplied English/Mongolian terms, retaining original IDs and translations.
- Four categories: 44, 87, 27 and 80 terms.
- Each category is shuffled for a full session; each term appears once.
- Four unique Mongolian options per question, drawn from the same category, with exactly one correct translation. Duplicate translations in the source are excluded from distractors.
- Correct/incorrect feedback, explicit next button, score, replay and category navigation.
- Searchable vocabulary with category filter.
- Browser-local progress: distinct seen terms, total answers and accuracy. Progress remains on this browser; it does not sync across devices.
- Keyboard focus, reduced motion and safe-area-aware mobile navigation.

Advanced retry scheduling for incorrect answers is outside this first version.

The supplied translations are preserved as study material; they have not been checked against the lecturer's official wording.

## Checks

```sh
npm run lint
npx tsc --noEmit
npm run build
```

## Files

- `app/page.tsx`: interactive screens and quiz logic.
- `app/words.ts`: category definitions and complete supplied term data.
- `app/globals.css`: responsive styling.
- `app/layout.tsx`: Mongolian language and page metadata.
