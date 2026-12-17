/**
 * Checked principal parts for German strong, mixed and irregular verbs.
 *
 * Format: 'infinitive|3rd person singular present|Präteritum (ich/er)|Partizip II|aux'
 *   - present '-' means the present tense is regular (no vowel change).
 *   - aux 's' = sein, 'h' = haben. Where both are possible, the more common
 *     use is listed (e.g. fahren: "ich bin nach Berlin gefahren").
 *
 * Compounds (aufstehen, bekommen, verstehen, einladen...) are NOT listed here:
 * the conjugator derives them from the base verb. Add a compound only when its
 * forms cannot be derived (e.g. vergessen: there is no verb "gessen").
 * Sources: Duden, canoo.net / Wiktionary conjugation tables.
 */
export const STRONG_VERBS: string[] = [
  'backen|bäckt|backte|gebacken|h',
  'befehlen|befiehlt|befahl|befohlen|h',
  'beginnen|-|begann|begonnen|h',
  'beißen|-|biss|gebissen|h',
  'betrügen|-|betrog|betrogen|h',
  'biegen|-|bog|gebogen|h',
  'bieten|-|bot|geboten|h',
  'binden|-|band|gebunden|h',
  'bitten|-|bat|gebeten|h',
  'blasen|bläst|blies|geblasen|h',
  'bleiben|-|blieb|geblieben|s',
  'braten|brät|briet|gebraten|h',
  'brechen|bricht|brach|gebrochen|h',
  'brennen|-|brannte|gebrannt|h',
  'bringen|-|brachte|gebracht|h',
  'denken|-|dachte|gedacht|h',
  'empfehlen|empfiehlt|empfahl|empfohlen|h',
  'entscheiden|-|entschied|entschieden|h',
  'essen|isst|aß|gegessen|h',
  'fahren|fährt|fuhr|gefahren|s',
  'fallen|fällt|fiel|gefallen|s',
  'fangen|fängt|fing|gefangen|h',
  'finden|-|fand|gefunden|h',
  'fliegen|-|flog|geflogen|s',
  'fliehen|-|floh|geflohen|s',
  'fließen|-|floss|geflossen|s',
  'fressen|frisst|fraß|gefressen|h',
  'frieren|-|fror|gefroren|h',
  'geben|gibt|gab|gegeben|h',
  'gehen|-|ging|gegangen|s',
  'gelingen|-|gelang|gelungen|s',
  'gelten|gilt|galt|gegolten|h',
  'genießen|-|genoss|genossen|h',
  'geschehen|geschieht|geschah|geschehen|s',
  'gewinnen|-|gewann|gewonnen|h',
  'gießen|-|goss|gegossen|h',
  'gleichen|-|glich|geglichen|h',
  'graben|gräbt|grub|gegraben|h',
  'greifen|-|griff|gegriffen|h',
  'halten|hält|hielt|gehalten|h',
  'heben|-|hob|gehoben|h',
  'heißen|-|hieß|geheißen|h',
  'helfen|hilft|half|geholfen|h',
  'kennen|-|kannte|gekannt|h',
  'klingen|-|klang|geklungen|h',
  'kommen|-|kam|gekommen|s',
  'kriechen|-|kroch|gekrochen|s',
  'laden|lädt|lud|geladen|h',
  'lassen|lässt|ließ|gelassen|h',
  'laufen|läuft|lief|gelaufen|s',
  'leiden|-|litt|gelitten|h',
  'leihen|-|lieh|geliehen|h',
  'lesen|liest|las|gelesen|h',
  'liegen|-|lag|gelegen|h',
  'lügen|-|log|gelogen|h',
  'meiden|-|mied|gemieden|h',
  'messen|misst|maß|gemessen|h',
  'nehmen|nimmt|nahm|genommen|h',
  'nennen|-|nannte|genannt|h',
  'pfeifen|-|pfiff|gepfiffen|h',
  'raten|rät|riet|geraten|h',
  'reißen|-|riss|gerissen|h',
  'reiten|-|ritt|geritten|s',
  'rennen|-|rannte|gerannt|s',
  'riechen|-|roch|gerochen|h',
  'rufen|-|rief|gerufen|h',
  'scheiden|-|schied|geschieden|h',
  'scheinen|-|schien|geschienen|h',
  'schieben|-|schob|geschoben|h',
  'schießen|-|schoss|geschossen|h',
  'schlafen|schläft|schlief|geschlafen|h',
  'schlagen|schlägt|schlug|geschlagen|h',
  'schließen|-|schloss|geschlossen|h',
  'schmelzen|schmilzt|schmolz|geschmolzen|s',
  'schneiden|-|schnitt|geschnitten|h',
  'schreiben|-|schrieb|geschrieben|h',
  'schreien|-|schrie|geschrien|h',
  'schweigen|-|schwieg|geschwiegen|h',
  'schwimmen|-|schwamm|geschwommen|s',
  'sehen|sieht|sah|gesehen|h',
  'singen|-|sang|gesungen|h',
  'sinken|-|sank|gesunken|s',
  'sitzen|-|saß|gesessen|h',
  'sprechen|spricht|sprach|gesprochen|h',
  'springen|-|sprang|gesprungen|s',
  'stechen|sticht|stach|gestochen|h',
  'stehen|-|stand|gestanden|h',
  'stehlen|stiehlt|stahl|gestohlen|h',
  'steigen|-|stieg|gestiegen|s',
  'sterben|stirbt|starb|gestorben|s',
  'stoßen|stößt|stieß|gestoßen|h',
  'streiten|-|stritt|gestritten|h',
  'tragen|trägt|trug|getragen|h',
  'treffen|trifft|traf|getroffen|h',
  'treiben|-|trieb|getrieben|h',
  'treten|tritt|trat|getreten|h',
  'trinken|-|trank|getrunken|h',
  'verderben|verdirbt|verdarb|verdorben|h',
  'vergessen|vergisst|vergaß|vergessen|h',
  'verlieren|-|verlor|verloren|h',
  'verschwinden|-|verschwand|verschwunden|s',
  'wachsen|wächst|wuchs|gewachsen|s',
  'waschen|wäscht|wusch|gewaschen|h',
  'weisen|-|wies|gewiesen|h',
  'werben|wirbt|warb|geworben|h',
  'werfen|wirft|warf|geworfen|h',
  'wiegen|-|wog|gewogen|h',
  'ziehen|-|zog|gezogen|h',
  'zwingen|-|zwang|gezwungen|h',
];

/**
 * Verbs whose present tense is irregular in more than one person, or that have
 * no imperative. Forms: ich, du, er/sie/es, wir, ihr, sie/Sie.
 */
export interface SpecialVerb {
  present: [string, string, string, string, string, string];
  past: string;
  participle: string;
  aux: 'haben' | 'sein';
  konj2: string;
  /** du / ihr / Sie imperative verb forms; null = no imperative (modal verbs) */
  imperative: [string, string, string] | null;
  /** infinitive used for Futur I / würde-forms if different (möchten -> wollen) */
  futureInfinitive?: string;
  note?: string;
}

export const SPECIAL_VERBS: Record<string, SpecialVerb> = {
  sein: {
    present: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'],
    past: 'war', participle: 'gewesen', aux: 'sein', konj2: 'wäre',
    imperative: ['sei', 'seid', 'seien'],
  },
  haben: {
    present: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'],
    past: 'hatte', participle: 'gehabt', aux: 'haben', konj2: 'hätte',
    imperative: ['hab', 'habt', 'haben'],
  },
  werden: {
    present: ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'],
    past: 'wurde', participle: 'geworden', aux: 'sein', konj2: 'würde',
    imperative: ['werde', 'werdet', 'werden'],
  },
  wissen: {
    present: ['weiß', 'weißt', 'weiß', 'wissen', 'wisst', 'wissen'],
    past: 'wusste', participle: 'gewusst', aux: 'haben', konj2: 'wüsste',
    imperative: ['wisse', 'wisst', 'wissen'],
  },
  tun: {
    present: ['tue', 'tust', 'tut', 'tun', 'tut', 'tun'],
    past: 'tat', participle: 'getan', aux: 'haben', konj2: 'täte',
    imperative: ['tu', 'tut', 'tun'],
  },
  können: {
    present: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'],
    past: 'konnte', participle: 'gekonnt', aux: 'haben', konj2: 'könnte', imperative: null,
  },
  müssen: {
    present: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'],
    past: 'musste', participle: 'gemusst', aux: 'haben', konj2: 'müsste', imperative: null,
  },
  dürfen: {
    present: ['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen'],
    past: 'durfte', participle: 'gedurft', aux: 'haben', konj2: 'dürfte', imperative: null,
  },
  sollen: {
    present: ['soll', 'sollst', 'soll', 'sollen', 'sollt', 'sollen'],
    past: 'sollte', participle: 'gesollt', aux: 'haben', konj2: 'sollte', imperative: null,
  },
  wollen: {
    present: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'],
    past: 'wollte', participle: 'gewollt', aux: 'haben', konj2: 'wollte', imperative: null,
  },
  mögen: {
    present: ['mag', 'magst', 'mag', 'mögen', 'mögt', 'mögen'],
    past: 'mochte', participle: 'gemocht', aux: 'haben', konj2: 'möchte', imperative: null,
  },
  möchten: {
    present: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'],
    past: 'wollte', participle: 'gewollt', aux: 'haben', konj2: 'möchte', imperative: null,
    futureInfinitive: 'wollen',
    note: '„möchten“ ist eigentlich der Konjunktiv II von „mögen“. Für Vergangenheit und Zukunft nimmt man „wollen“: ich wollte, ich habe … gewollt, ich werde … wollen.',
  },
};

/**
 * Konjunktiv II one-word forms that are actually used in everyday German.
 * For every other verb the table shows "würde + Infinitiv", which is what
 * native speakers say (forms like "hülfe" or "begönne" are archaic).
 */
export const KONJ2_IN_USE: Record<string, string> = {
  kommen: 'käme',
  gehen: 'ginge',
  geben: 'gäbe',
  finden: 'fände',
  lassen: 'ließe',
  bleiben: 'bliebe',
  halten: 'hielte',
  heißen: 'hieße',
  liegen: 'läge',
};

/** Compounds whose auxiliary differs from their base verb. */
export const AUX_OVERRIDES: Record<string, 'haben' | 'sein'> = {
  aufstehen: 'sein',
  entstehen: 'sein',
  einschlafen: 'sein',
  aufwachen: 'sein',
  umziehen: 'sein',
  einziehen: 'sein',
  abbiegen: 'sein',
  erscheinen: 'sein',
  zurückkehren: 'sein',
  umkehren: 'sein',
  auftauchen: 'sein',
  eintreten: 'sein',
  auftreten: 'sein',
  zurücktreten: 'sein',
  gefallen: 'haben',
  erfahren: 'haben',
  verreisen: 'sein',
  erwachen: 'sein',
};

/** Regular (weak) verbs that form the Perfekt with "sein". */
export const WEAK_SEIN_VERBS = new Set([
  'reisen', 'wandern', 'folgen', 'passieren', 'landen', 'begegnen', 'joggen',
  'klettern', 'segeln', 'stolpern', 'scheitern', 'explodieren', 'rasen', 'eilen',
  'flüchten', 'rudern', 'spazieren',
]);
