// Builds src/data/lexicon/*.ts from the plain-text sources in lexicon/<level>/*.txt.
// Run: node scripts/build-lexicon.mjs (then commit lexicon/ and src/data/lexicon/ together)
//
// Source format (pipe-separated, one entry per line, `#` starts a comment):
//   nouns.txt  article|Singular|Plural|english; meanings|cat|German example|English example
//              Plural "-" means no plural in everyday use.
//   verbs.txt  infinitive|3rd sg present|Präteritum 3rd sg|Partizip II|h or s|english|cat|German example|English example
//              Separable verbs write the particle after the stem ("ruft an"); reflexive verbs start with "sich ".
//   other.txt  pos|word|english|cat|German example|English example
//              pos: adj adv pron conj num expr idiom, or prep:a / prep:d / prep:g / prep:w (case governed)
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(root, 'lexicon');
const outDir = join(root, 'src', 'data', 'lexicon');

export const CATEGORY_CODES = {
  dl: 'Daily Life',
  fd: 'Food & Drink',
  hl: 'Home & Living',
  fp: 'Family & People',
  hb: 'Health & Body',
  tp: 'Travel & Places',
  wo: 'Work & Office',
  sm: 'Shopping & Money',
  tc: 'Time & Calendar',
  nq: 'Numbers & Quantities',
  cl: 'Clothing',
  sl: 'School & Learning',
  lh: 'Leisure & Hobbies',
  ef: 'Emotions & Feelings',
  nw: 'Nature & Weather',
  co: 'Communication',
  dq: 'Descriptions & Qualities',
  ge: 'Grammar Essentials',
  id: 'Idioms & Slang',
};

const POS = {
  adj: 'adjective', adv: 'adverb', pron: 'pronoun', conj: 'conjunction',
  num: 'numeral', expr: 'expression', idiom: 'idiom', prep: 'preposition',
};
const CASES = { a: 'akkusativ', d: 'dativ', g: 'genitiv', w: 'wechselpräposition' };

const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);

function slug(s) {
  return s
    .toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function readLines(file) {
  return readFileSync(file, 'utf8')
    .split('\n')
    .map((l, i) => ({ text: l.replace(/\s+#.*$/, '').trim(), line: i + 1 }))
    .filter((l) => l.text && !l.text.startsWith('#'));
}

function category(code, where) {
  const c = CATEGORY_CODES[code];
  if (!c) fail(where, `unknown category code "${code}"`);
  return c;
}

function meanings(s) {
  return s.split(';').map((m) => m.trim()).filter(Boolean);
}

function example(de, en, where) {
  if (!de || !en) fail(where, 'missing example sentence');
  return [{ german: de, english: en }];
}

const levels = readdirSync(srcDir).filter((d) => /^[abc][12]$/.test(d)).sort();
const seen = new Map(); // "german|pos" -> where
const ids = new Set();
const out = {};

for (const lvl of levels) {
  const level = lvl.toUpperCase();
  const words = [];
  const add = (w, where) => {
    const key = `${w.german}|${w.partOfSpeech}`;
    if (seen.has(key)) fail(where, `duplicate of ${seen.get(key)} (${w.german})`);
    seen.set(key, where);
    let id = `lx-${slug(w.german)}`;
    if (w.partOfSpeech !== 'noun' && ids.has(id)) id += `-${w.partOfSpeech}`;
    if (ids.has(id)) id += `-${ids.size}`;
    ids.add(id);
    words.push({ id, ...w });
  };

  const file = (name) => join(srcDir, lvl, name);

  if (existsSync(file('nouns.txt'))) {
    for (const { text, line } of readLines(file('nouns.txt'))) {
      const where = `${lvl}/nouns.txt:${line}`;
      const f = text.split('|').map((x) => x.trim());
      if (f.length !== 7) { fail(where, `expected 7 fields, got ${f.length}`); continue; }
      const [article, german, plural, en, cat, de, ex] = f;
      if (!['der', 'die', 'das'].includes(article)) fail(where, `bad article "${article}"`);
      if (!/^[A-ZÄÖÜ]/.test(german)) fail(where, `noun not capitalised: ${german}`);
      if (plural !== '-' && !/^[A-ZÄÖÜ]/.test(plural)) fail(where, `plural not capitalised: ${plural}`);
      const w = {
        german, article, partOfSpeech: 'noun', level, english: meanings(en),
        category: category(cat, where), examples: example(de, ex, where),
      };
      if (plural !== '-') w.plural = `die ${plural}`;
      add(w, where);
    }
  }

  if (existsSync(file('verbs.txt'))) {
    for (const { text, line } of readLines(file('verbs.txt'))) {
      const where = `${lvl}/verbs.txt:${line}`;
      const f = text.split('|').map((x) => x.trim());
      if (f.length !== 9) { fail(where, `expected 9 fields, got ${f.length}`); continue; }
      const [german, p3, prt, pp, aux, en, cat, de, ex] = f;
      if (!['h', 's'].includes(aux)) fail(where, `aux must be h or s, got "${aux}"`);
      const tokens = p3.split(' ');
      const last = tokens[tokens.length - 1];
      const isSeparable = tokens.length > 1 && last !== 'sich';
      const isReflexive = german.startsWith('sich ');
      if (isSeparable) {
        const inf = german.replace(/^sich /, '');
        if (!inf.startsWith(last)) fail(where, `particle "${last}" does not start "${inf}"`);
        if (!prt.endsWith(` ${last}`)) fail(where, `Präteritum should end with particle "${last}"`);
        if (!pp.startsWith(last)) fail(where, `Partizip should start with particle "${last}"`);
      }
      const verbDetails = {
        present3rd: p3, pastPrateritum: prt, pastParticiple: pp,
        auxiliary: aux === 's' ? 'sein' : 'haben',
      };
      if (isSeparable) verbDetails.isSeparable = true;
      if (isReflexive) verbDetails.isReflexive = true;
      add({
        german, partOfSpeech: 'verb', level, english: meanings(en),
        category: category(cat, where), examples: example(de, ex, where), verbDetails,
      }, where);
    }
  }

  if (existsSync(file('other.txt'))) {
    for (const { text, line } of readLines(file('other.txt'))) {
      const where = `${lvl}/other.txt:${line}`;
      const f = text.split('|').map((x) => x.trim());
      if (f.length !== 6) { fail(where, `expected 6 fields, got ${f.length}`); continue; }
      const [posCode, german, en, cat, de, ex] = f;
      const [p, c] = posCode.split(':');
      const partOfSpeech = POS[p];
      if (!partOfSpeech) { fail(where, `unknown pos "${posCode}"`); continue; }
      const w = {
        german, partOfSpeech, level, english: meanings(en),
        category: category(cat, where), examples: example(de, ex, where),
      };
      if (p === 'prep') {
        if (!CASES[c]) fail(where, `preposition needs a case: prep:a|d|g|w`);
        w.prepositionCase = CASES[c];
      }
      add(w, where);
    }
  }

  out[level] = words;
}

// Words that already exist in the hand-written seed list must not be duplicated.
const seed = readFileSync(join(root, 'src', 'data', 'initialWords.ts'), 'utf8');
for (const m of seed.matchAll(/german: '([^']+)',[\s\S]*?partOfSpeech: '(\w+)'/g)) {
  const key = `${m[1]}|${m[2]}`;
  if (seen.has(key)) fail(seen.get(key), `"${m[1]}" already exists in initialWords.ts`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} error(s); nothing written.`);
  process.exit(1);
}

const header = '// GENERATED by scripts/build-lexicon.mjs from lexicon/. Do not edit by hand.\n';
let total = 0;
for (const [level, words] of Object.entries(out)) {
  total += words.length;
  const name = `${level}_WORDS`;
  writeFileSync(
    join(outDir, `${level.toLowerCase()}.ts`),
    `${header}import { GermanWord } from '../../types';\n\nexport const ${name}: GermanWord[] = ${JSON.stringify(words, null, 2)};\n`,
  );
  const counts = {};
  for (const w of words) counts[w.partOfSpeech] = (counts[w.partOfSpeech] || 0) + 1;
  console.log(level, words.length, JSON.stringify(counts));
}
writeFileSync(
  join(outDir, 'index.ts'),
  `${header}import { GermanWord } from '../../types';\n` +
    Object.keys(out).map((l) => `import { ${l}_WORDS } from './${l.toLowerCase()}';`).join('\n') +
    `\n\nexport const LEXICON_WORDS: GermanWord[] = [${Object.keys(out).map((l) => `...${l}_WORDS`).join(', ')}];\n`,
);
console.log('total', total);
