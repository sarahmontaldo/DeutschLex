# DeutschLex

A German learning app: dictionary with der/die/das, CEFR levels, declension and conjugation tables, flashcards, an article trainer and audio pronunciation.

Originally built in Google AI Studio, now maintained here.

## Run locally

Requires Node.js 20+.

```bash
npm install
cp .env.example .env   # then add your GEMINI_API_KEY
npm run dev            # http://localhost:3000
```

## Production

```bash
npm run build
NODE_ENV=production npm start
```

The Express server serves the built app from `dist/` and three API routes that need `GEMINI_API_KEY`:

- `POST /api/dictionary/lookup` AI dictionary entry for a word
- `POST /api/dictionary/explain-grammar` AI grammar tables
- `GET /api/dictionary/audio` Gemini text-to-speech (the browser voice is used as a fallback)

Without a key the app still runs on the built-in word list, and audio falls back to the browser voice.

## Known issues

- The rule-based conjugator in `src/utils/germanGrammar.ts` gets some verbs wrong (imperatives like "hilf!", separable strong verbs like "einladen", reflexive word order).
- The built-in word list has only 75 entries.
- Progress is stored in the browser (localStorage) only.
