/**
 * Conjugation tests against real German forms (checked against Duden and
 * Wiktionary conjugation tables). Run with: npm test
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getVerbConjugation, type VerbConjugation } from './germanVerbs';
import { INITIAL_WORDS } from '../data/initialWords';
import type { GermanWord, VerbDetails } from '../types';

function conj(german: string, verbDetails?: VerbDetails): VerbConjugation {
  const word: GermanWord = {
    id: german, german, partOfSpeech: 'verb', level: 'A1', english: [], examples: [], category: 'test', verbDetails,
  };
  const c = getVerbConjugation(word);
  assert.ok(c, `no conjugation for ${german}`);
  return c;
}

/** Strip the pronoun: "er / sie / es geht" -> "geht" */
const forms = (rows: VerbConjugation['praesens']) =>
  rows.map((r) => r.fullText.slice(r.pronoun.length + 1));

// infinitive: [ich, du, er, wir, ihr, sie]
const PRESENT: Record<string, string[]> = {
  sein: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'],
  haben: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'],
  werden: ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'],
  wissen: ['weiß', 'weißt', 'weiß', 'wissen', 'wisst', 'wissen'],
  können: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'],
  möchten: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'],
  tun: ['tue', 'tust', 'tut', 'tun', 'tut', 'tun'],
  lernen: ['lerne', 'lernst', 'lernt', 'lernen', 'lernt', 'lernen'],
  wohnen: ['wohne', 'wohnst', 'wohnt', 'wohnen', 'wohnt', 'wohnen'],
  arbeiten: ['arbeite', 'arbeitest', 'arbeitet', 'arbeiten', 'arbeitet', 'arbeiten'],
  finden: ['finde', 'findest', 'findet', 'finden', 'findet', 'finden'],
  öffnen: ['öffne', 'öffnest', 'öffnet', 'öffnen', 'öffnet', 'öffnen'],
  atmen: ['atme', 'atmest', 'atmet', 'atmen', 'atmet', 'atmen'],
  rechnen: ['rechne', 'rechnest', 'rechnet', 'rechnen', 'rechnet', 'rechnen'],
  heißen: ['heiße', 'heißt', 'heißt', 'heißen', 'heißt', 'heißen'],
  tanzen: ['tanze', 'tanzt', 'tanzt', 'tanzen', 'tanzt', 'tanzen'],
  sammeln: ['sammle', 'sammelst', 'sammelt', 'sammeln', 'sammelt', 'sammeln'],
  wandern: ['wandere', 'wanderst', 'wandert', 'wandern', 'wandert', 'wandern'],
  helfen: ['helfe', 'hilfst', 'hilft', 'helfen', 'helft', 'helfen'],
  sprechen: ['spreche', 'sprichst', 'spricht', 'sprechen', 'sprecht', 'sprechen'],
  sehen: ['sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen'],
  lesen: ['lese', 'liest', 'liest', 'lesen', 'lest', 'lesen'],
  essen: ['esse', 'isst', 'isst', 'essen', 'esst', 'essen'],
  fahren: ['fahre', 'fährst', 'fährt', 'fahren', 'fahrt', 'fahren'],
  halten: ['halte', 'hältst', 'hält', 'halten', 'haltet', 'halten'],
  laden: ['lade', 'lädst', 'lädt', 'laden', 'ladet', 'laden'],
  treten: ['trete', 'trittst', 'tritt', 'treten', 'tretet', 'treten'],
  waschen: ['wasche', 'wäschst', 'wäscht', 'waschen', 'wascht', 'waschen'],
  wachsen: ['wachse', 'wächst', 'wächst', 'wachsen', 'wachst', 'wachsen'],
  // separable: prefix goes to the end
  aufstehen: ['stehe auf', 'stehst auf', 'steht auf', 'stehen auf', 'steht auf', 'stehen auf'],
  einladen: ['lade ein', 'lädst ein', 'lädt ein', 'laden ein', 'ladet ein', 'laden ein'],
  zurückkommen: ['komme zurück', 'kommst zurück', 'kommt zurück', 'kommen zurück', 'kommt zurück', 'kommen zurück'],
  fernsehen: ['sehe fern', 'siehst fern', 'sieht fern', 'sehen fern', 'seht fern', 'sehen fern'],
  vorbereiten: ['bereite vor', 'bereitest vor', 'bereitet vor', 'bereiten vor', 'bereitet vor', 'bereiten vor'],
  // inseparable or look-alikes: must NOT be split
  verstehen: ['verstehe', 'verstehst', 'versteht', 'verstehen', 'versteht', 'verstehen'],
  antworten: ['antworte', 'antwortest', 'antwortet', 'antworten', 'antwortet', 'antworten'],
  übersetzen: ['übersetze', 'übersetzt', 'übersetzt', 'übersetzen', 'übersetzt', 'übersetzen'],
  wiederholen: ['wiederhole', 'wiederholst', 'wiederholt', 'wiederholen', 'wiederholt', 'wiederholen'],
  hinterlassen: ['hinterlasse', 'hinterlässt', 'hinterlässt', 'hinterlassen', 'hinterlasst', 'hinterlassen'],
  // reflexive: pronoun after the verb, prefix last
  'sich waschen': ['wasche mich', 'wäschst dich', 'wäscht sich', 'waschen uns', 'wascht euch', 'waschen sich'],
  'sich anziehen': ['ziehe mich an', 'ziehst dich an', 'zieht sich an', 'ziehen uns an', 'zieht euch an', 'ziehen sich an'],
  'sich freuen': ['freue mich', 'freust dich', 'freut sich', 'freuen uns', 'freut euch', 'freuen sich'],
};

const PAST: Record<string, string[]> = {
  sein: ['war', 'warst', 'war', 'waren', 'wart', 'waren'],
  haben: ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'],
  werden: ['wurde', 'wurdest', 'wurde', 'wurden', 'wurdet', 'wurden'],
  lernen: ['lernte', 'lerntest', 'lernte', 'lernten', 'lerntet', 'lernten'],
  arbeiten: ['arbeitete', 'arbeitetest', 'arbeitete', 'arbeiteten', 'arbeitetet', 'arbeiteten'],
  gehen: ['ging', 'gingst', 'ging', 'gingen', 'gingt', 'gingen'],
  finden: ['fand', 'fandest', 'fand', 'fanden', 'fandet', 'fanden'],
  essen: ['aß', 'aßest', 'aß', 'aßen', 'aßt', 'aßen'],
  schreien: ['schrie', 'schriest', 'schrie', 'schrien', 'schriet', 'schrien'],
  bringen: ['brachte', 'brachtest', 'brachte', 'brachten', 'brachtet', 'brachten'],
  wissen: ['wusste', 'wusstest', 'wusste', 'wussten', 'wusstet', 'wussten'],
  können: ['konnte', 'konntest', 'konnte', 'konnten', 'konntet', 'konnten'],
  aufstehen: ['stand auf', 'standest auf', 'stand auf', 'standen auf', 'standet auf', 'standen auf'],
  einladen: ['lud ein', 'ludest ein', 'lud ein', 'luden ein', 'ludet ein', 'luden ein'],
  'sich waschen': ['wusch mich', 'wuschst dich', 'wusch sich', 'wuschen uns', 'wuscht euch', 'wuschen sich'],
};

// infinitive: [ich-Perfekt, auxiliary]
const PERFEKT: Record<string, [string, 'haben' | 'sein']> = {
  sein: ['bin gewesen', 'sein'],
  werden: ['bin geworden', 'sein'],
  gehen: ['bin gegangen', 'sein'],
  fahren: ['bin gefahren', 'sein'],
  bleiben: ['bin geblieben', 'sein'],
  reisen: ['bin gereist', 'sein'],
  aufstehen: ['bin aufgestanden', 'sein'],
  einschlafen: ['bin eingeschlafen', 'sein'],
  aufwachen: ['bin aufgewacht', 'sein'],
  umziehen: ['bin umgezogen', 'sein'],
  'sich umziehen': ['habe mich umgezogen', 'haben'],
  stehen: ['habe gestanden', 'haben'],
  bekommen: ['habe bekommen', 'haben'],
  verstehen: ['habe verstanden', 'haben'],
  gefallen: ['habe gefallen', 'haben'],
  einladen: ['habe eingeladen', 'haben'],
  anrufen: ['habe angerufen', 'haben'],
  mitbringen: ['habe mitgebracht', 'haben'],
  vorbereiten: ['habe vorbereitet', 'haben'],
  anerkennen: ['habe anerkannt', 'haben'],
  arbeiten: ['habe gearbeitet', 'haben'],
  öffnen: ['habe geöffnet', 'haben'],
  besuchen: ['habe besucht', 'haben'],
  erzählen: ['habe erzählt', 'haben'],
  studieren: ['habe studiert', 'haben'],
  ausprobieren: ['habe ausprobiert', 'haben'],
  frieren: ['habe gefroren', 'haben'],
  übersetzen: ['habe übersetzt', 'haben'],
  unterschreiben: ['habe unterschrieben', 'haben'],
  antworten: ['habe geantwortet', 'haben'],
  kennenlernen: ['habe kennengelernt', 'haben'],
  'sich waschen': ['habe mich gewaschen', 'haben'],
  'sich anziehen': ['habe mich angezogen', 'haben'],
};

// infinitive: [du, ihr, Sie]
const IMPERATIVE: Record<string, [string, string, string]> = {
  helfen: ['Hilf!', 'Helft!', 'Helfen Sie!'],
  arbeiten: ['Arbeite!', 'Arbeitet!', 'Arbeiten Sie!'],
  sprechen: ['Sprich!', 'Sprecht!', 'Sprechen Sie!'],
  nehmen: ['Nimm!', 'Nehmt!', 'Nehmen Sie!'],
  geben: ['Gib!', 'Gebt!', 'Geben Sie!'],
  lesen: ['Lies!', 'Lest!', 'Lesen Sie!'],
  essen: ['Iss!', 'Esst!', 'Essen Sie!'],
  sehen: ['Sieh!', 'Seht!', 'Sehen Sie!'],
  vergessen: ['Vergiss!', 'Vergesst!', 'Vergessen Sie!'],
  treten: ['Tritt!', 'Tretet!', 'Treten Sie!'],
  fahren: ['Fahr!', 'Fahrt!', 'Fahren Sie!'],
  schlafen: ['Schlaf!', 'Schlaft!', 'Schlafen Sie!'],
  kommen: ['Komm!', 'Kommt!', 'Kommen Sie!'],
  finden: ['Finde!', 'Findet!', 'Finden Sie!'],
  öffnen: ['Öffne!', 'Öffnet!', 'Öffnen Sie!'],
  sammeln: ['Sammle!', 'Sammelt!', 'Sammeln Sie!'],
  sein: ['Sei!', 'Seid!', 'Seien Sie!'],
  haben: ['Hab!', 'Habt!', 'Haben Sie!'],
  werden: ['Werde!', 'Werdet!', 'Werden Sie!'],
  aufstehen: ['Steh auf!', 'Steht auf!', 'Stehen Sie auf!'],
  einladen: ['Lade ein!', 'Ladet ein!', 'Laden Sie ein!'],
  mitnehmen: ['Nimm mit!', 'Nehmt mit!', 'Nehmen Sie mit!'],
  'sich waschen': ['Wasch dich!', 'Wascht euch!', 'Waschen Sie sich!'],
  'sich anziehen': ['Zieh dich an!', 'Zieht euch an!', 'Ziehen Sie sich an!'],
};

test('Präsens', () => {
  for (const [inf, expected] of Object.entries(PRESENT)) {
    assert.deepEqual(forms(conj(inf).praesens), expected, inf);
  }
});

test('Präteritum', () => {
  for (const [inf, expected] of Object.entries(PAST)) {
    assert.deepEqual(forms(conj(inf).praeteritum), expected, inf);
  }
});

test('Perfekt and auxiliary', () => {
  for (const [inf, [ich, aux]] of Object.entries(PERFEKT)) {
    const c = conj(inf);
    assert.equal(forms(c.perfekt)[0], ich, inf);
    assert.equal(c.auxiliary, aux, inf);
  }
});

test('Plusquamperfekt', () => {
  assert.deepEqual(forms(conj('gehen').plusquamperfekt)[1], 'warst gegangen');
  assert.deepEqual(forms(conj('sich freuen').plusquamperfekt)[3], 'hatten uns gefreut');
});

test('Futur I keeps the reflexive pronoun before the infinitive', () => {
  assert.deepEqual(forms(conj('sich waschen').futur1), [
    'werde mich waschen', 'wirst dich waschen', 'wird sich waschen',
    'werden uns waschen', 'werdet euch waschen', 'werden sich waschen',
  ]);
  assert.equal(forms(conj('aufstehen').futur1)[0], 'werde aufstehen');
  assert.equal(forms(conj('möchten').futur1)[0], 'werde wollen');
});

test('Konjunktiv II: one-word forms only where they are in use', () => {
  assert.deepEqual(forms(conj('sein').konjunktiv2), ['wäre', 'wärst', 'wäre', 'wären', 'wärt', 'wären']);
  assert.deepEqual(forms(conj('haben').konjunktiv2), ['hätte', 'hättest', 'hätte', 'hätten', 'hättet', 'hätten']);
  assert.deepEqual(forms(conj('werden').konjunktiv2)[0], 'würde');
  assert.deepEqual(forms(conj('können').konjunktiv2)[1], 'könntest');
  assert.deepEqual(forms(conj('kommen').konjunktiv2)[0], 'käme');
  assert.deepEqual(forms(conj('ankommen').konjunktiv2)[0], 'käme an');
  // archaic synthetic forms (hülfe, begönne) are not shown
  assert.deepEqual(forms(conj('helfen').konjunktiv2)[0], 'würde helfen');
  assert.deepEqual(forms(conj('lernen').konjunktiv2)[4], 'würdet lernen');
  assert.deepEqual(forms(conj('sich waschen').konjunktiv2)[0], 'würde mich waschen');
});

test('Imperativ', () => {
  for (const [inf, [du, ihr, Sie]] of Object.entries(IMPERATIVE)) {
    assert.deepEqual(conj(inf).imperativ, { du, ihr, Sie }, inf);
  }
  assert.equal(conj('können').imperativ, null);
  assert.equal(conj('regnen').imperativ, null);
});

test('separable prefix detection', () => {
  assert.equal(conj('einladen').separablePrefix, 'ein');
  assert.equal(conj('zurückkommen').separablePrefix, 'zurück');
  assert.equal(conj('umsteigen').separablePrefix, 'um');
  for (const v of ['antworten', 'angeln', 'verstehen', 'übersetzen', 'umarmen', 'wiederholen', 'beantworten']) {
    assert.equal(conj(v).isSeparable, false, v);
  }
  // explicit data wins
  assert.equal(conj('übersetzen', { isSeparable: true }).separablePrefix, 'über');
});

test('rule-generated verbs are flagged as unverified', () => {
  assert.equal(conj('gehen').verified, true);
  assert.equal(conj('verstehen').verified, true);
  assert.equal(conj('lernen').verified, false);
  assert.ok(conj('lernen').notes.some((n) => n.includes('Regeln')));
});

test('forms supplied with a word are used for verbs outside the lexicon', () => {
  // made-up strong verb to prove the hints are applied
  const c = conj('blinken', { present3rd: 'blinkt', pastPrateritum: 'blank', pastParticiple: 'geblunken', auxiliary: 'sein' });
  assert.equal(forms(c.praeteritum)[3], 'blanken');
  assert.equal(forms(c.perfekt)[0], 'bin geblunken');
});

test('every verb in the seed lexicon matches its own principal parts', () => {
  const firstToken = (s?: string) => (s || '').trim().split(/\s+/)[0];
  for (const word of INITIAL_WORDS.filter((w) => w.partOfSpeech === 'verb')) {
    const c = getVerbConjugation(word)!;
    const d = word.verbDetails;
    if (!d) continue;
    const er = c.praesens[2];
    const pastEr = c.praeteritum[2];
    if (d.present3rd) assert.equal(er.stem + er.ending, firstToken(d.present3rd), `${word.german} present3rd`);
    if (d.pastPrateritum) assert.equal(pastEr.stem + pastEr.ending, firstToken(d.pastPrateritum), `${word.german} Präteritum`);
    if (d.pastParticiple) assert.equal(c.perfekt[0].complement, d.pastParticiple, `${word.german} Partizip II`);
    if (d.auxiliary) assert.equal(c.auxiliary, d.auxiliary, `${word.german} auxiliary`);
  }
});
