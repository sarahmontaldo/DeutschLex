# Curated lexicon

The built-in vocabulary (A1 and A2) is written here as plain text, one entry per line, and
compiled into `src/data/lexicon/*.ts`. Edit the `.txt` files, never the generated `.ts` files.

```
node scripts/build-lexicon.mjs      # validate + regenerate src/data/lexicon/
python scripts/verify-nouns.py      # cross-check articles and plurals (needs: pip install german-nouns)
```

The field formats are documented at the top of `scripts/build-lexicon.mjs`. The build fails on
wrong field counts, unknown categories, uncapitalised nouns, malformed separable verbs and
duplicates (including duplicates of the hand-written entries in `src/data/initialWords.ts`).

## Sources and licensing

- Word selection, translations and example sentences were written for this project. No word list
  (Goethe-Institut, telc, Profile Deutsch) was copied; those lists are copyrighted. The selection
  follows the usual A1/A2 topics, so it overlaps with them, as any core vocabulary will.
- CEFR levels are an editorial judgement, not an official classification.
- Noun genders and plurals are checked against German Wiktionary data via the
  [`german-nouns`](https://pypi.org/project/german-nouns/) package (CC BY-SA 4.0). It is used only as
  a verification oracle; no data from it is shipped in the app.
- A plural of `-` means "no plural in everyday use" (Milch, Wetter, months). Many of these have a
  rare technical plural (die Käse, die Weine are fine; die Milche is not something a learner needs).
