import { GermanWord, Article } from '../types';

export interface CaseForm {
  article: string;
  stem: string;
  ending: string;
  fullText: string;
}

export interface NounDeclension {
  singular: {
    nominative: CaseForm;
    genitive: CaseForm;
    dative: CaseForm;
    accusative: CaseForm;
  };
  plural: {
    nominative: CaseForm;
    genitive: CaseForm;
    dative: CaseForm;
    accusative: CaseForm;
  };
}

export interface ConjugationRow {
  pronoun: string;
  stem: string;
  ending: string;
  particle?: string; // e.g. "auf" in "ich stehe auf"
  fullText: string;
}

export interface VerbConjugation {
  infinitive: string;
  auxiliary: 'haben' | 'sein';
  isSeparable: boolean;
  isReflexive: boolean;
  separablePrefix?: string;
  baseVerb: string;
  praesens: ConjugationRow[];
  praeteritum: ConjugationRow[];
  perfekt: ConjugationRow[];
  plusquamperfekt: ConjugationRow[];
  futur1: ConjugationRow[];
  konjunktiv2: ConjugationRow[];
  imperativ: {
    du: string;
    ihr: string;
    Sie: string;
  };
}

// Common German weak masculine nouns (n-Deklination)
const WEAK_MASCULINE_NOUNS = new Set([
  'student', 'mensch', 'herr', 'junge', 'kollege', 'kunde', 'nachbar',
  'polizist', 'präsident', 'tourist', 'assistent', 'biologe', 'philosoph',
  'experte', 'zeuge', 'affe', 'löwe', 'hase', 'bär', 'name'
]);

/**
 * Computes the 4 German cases for a noun in both Singular and Plural
 * Exactly styled as shown in the dictionary reference:
 * Nom. die Gepäckabfertigung | Nom. die Gepäckabfertigungen
 * Gen. der Gepäckabfertigung | Gen. der Gepäckabfertigungen
 * Dat. der Gepäckabfertigung | Dat. den Gepäckabfertigungen
 * Acc. die Gepäckabfertigung | Acc. die Gepäckabfertigungen
 */
export function getNounDeclension(word: GermanWord): NounDeclension | null {
  if (word.partOfSpeech !== 'noun' && !word.article) {
    return null;
  }

  const art: Article = (word.article as Article) || 'der';
  const sing = word.german.trim();

  // Extract clean plural
  let rawPlural = (word.plural || '').trim();
  if (rawPlural.toLowerCase().startsWith('die ')) {
    rawPlural = rawPlural.slice(4).trim();
  }

  // If plural is missing, infer standard plural
  let pluralNoun = rawPlural;
  if (!pluralNoun) {
    if (art === 'die') {
      if (sing.endsWith('e')) pluralNoun = sing + 'n';
      else if (sing.endsWith('in')) pluralNoun = sing + 'nen';
      else if (sing.endsWith('ung') || sing.endsWith('heit') || sing.endsWith('keit') || sing.endsWith('schaft') || sing.endsWith('ion')) {
        pluralNoun = sing + 'en';
      } else pluralNoun = sing + 'en';
    } else if (art === 'das') {
      if (sing.endsWith('chen') || sing.endsWith('lein')) pluralNoun = sing;
      else pluralNoun = sing + 'er';
    } else {
      pluralNoun = sing + 'e';
    }
  }

  // Calculate singular genitive ending for der / das
  const isWeak = WEAK_MASCULINE_NOUNS.has(sing.toLowerCase());
  let singGenEnding = '';
  let singStemGen = sing;
  let singDatEnding = '';
  let singStemDat = sing;
  let singAccEnding = '';
  let singStemAcc = sing;

  if (art === 'die') {
    // Feminine never takes ending in singular
    singGenEnding = '';
    singDatEnding = '';
    singAccEnding = '';
  } else if (isWeak && art === 'der') {
    singGenEnding = sing.toLowerCase() === 'name' ? 'ns' : sing.toLowerCase() === 'herr' ? 'n' : (sing.endsWith('e') ? 'n' : 'en');
    singDatEnding = sing.toLowerCase() === 'herr' ? 'n' : (sing.endsWith('e') ? 'n' : 'en');
    singAccEnding = sing.toLowerCase() === 'herr' ? 'n' : (sing.endsWith('e') ? 'n' : 'en');
  } else {
    // Masculine / Neuter strong declension
    const lowerSing = sing.toLowerCase();
    const endsWithSibilant = /(s|ss|ß|z|tz|x|sch)$/i.test(lowerSing);
    const isShortMonosyllabic = sing.length <= 5 && !/[eio]$/i.test(lowerSing);

    if (endsWithSibilant || isShortMonosyllabic) {
      singGenEnding = 'es';
    } else if (/[aeiou]$/i.test(lowerSing) && !lowerSing.endsWith('ee')) {
      singGenEnding = 's';
    } else {
      singGenEnding = 's';
    }
  }

  // Plural stem and ending calculation
  let plStem = sing;
  let plEnding = '';

  if (pluralNoun.startsWith(sing) && pluralNoun.length > sing.length) {
    plStem = sing;
    plEnding = pluralNoun.slice(sing.length);
  } else {
    plStem = pluralNoun;
    plEnding = '';
  }

  // Dative plural always takes -n unless plural ends in -n or -s
  let plDatEnding = plEnding;
  let plDatStem = plStem;
  if (!pluralNoun.endsWith('n') && !pluralNoun.endsWith('s')) {
    if (plEnding) {
      plDatEnding = plEnding + 'n';
    } else {
      plDatEnding = 'n';
    }
  }

  // Build the 4 cases
  const singNomArt = art;
  const singGenArt = art === 'die' ? 'der' : 'des';
  const singDatArt = art === 'die' ? 'der' : 'dem';
  const singAccArt = art === 'der' ? 'den' : art === 'die' ? 'die' : 'das';

  return {
    singular: {
      nominative: {
        article: singNomArt,
        stem: sing,
        ending: '',
        fullText: `${singNomArt} ${sing}`,
      },
      genitive: {
        article: singGenArt,
        stem: singStemGen,
        ending: singGenEnding,
        fullText: `${singGenArt} ${singStemGen}${singGenEnding}`,
      },
      dative: {
        article: singDatArt,
        stem: singStemDat,
        ending: singDatEnding,
        fullText: `${singDatArt} ${singStemDat}${singDatEnding}`,
      },
      accusative: {
        article: singAccArt,
        stem: singStemAcc,
        ending: singAccEnding,
        fullText: `${singAccArt} ${singStemAcc}${singAccEnding}`,
      },
    },
    plural: {
      nominative: {
        article: 'die',
        stem: plStem,
        ending: plEnding,
        fullText: `die ${plStem}${plEnding}`,
      },
      genitive: {
        article: 'der',
        stem: plStem,
        ending: plEnding,
        fullText: `der ${plStem}${plEnding}`,
      },
      dative: {
        article: 'den',
        stem: plDatStem,
        ending: plDatEnding,
        fullText: `den ${plDatStem}${plDatEnding}`,
      },
      accusative: {
        article: 'die',
        stem: plStem,
        ending: plEnding,
        fullText: `die ${plStem}${plEnding}`,
      },
    },
  };
}

// Common Separable Prefixes in German
const SEPARABLE_PREFIXES = [
  'ab', 'an', 'auf', 'aus', 'bei', 'ein', 'fest', 'fort', 'her', 'hin',
  'los', 'mit', 'nach', 'vor', 'weg', 'weiter', 'zu', 'zurück', 'zusammen'
];

interface VerbParadigm {
  pres1?: string;
  pres2?: string;
  pres3: string;
  past1: string;
  past2?: string;
  past3?: string;
  participle: string;
  aux?: 'haben' | 'sein';
  konj2?: string;
}

// Irregular / Strong German verbs database with exact stems
const IRREGULAR_VERBS: Record<string, VerbParadigm> = {
  sein: {
    pres1: 'bin', pres2: 'bist', pres3: 'ist',
    past1: 'war', past2: 'warst', past3: 'war',
    participle: 'gewesen', aux: 'sein', konj2: 'wäre'
  },
  haben: {
    pres1: 'habe', pres2: 'hast', pres3: 'hat',
    past1: 'hatte', past2: 'hattest', past3: 'hatte',
    participle: 'gehabt', aux: 'haben', konj2: 'hätte'
  },
  werden: {
    pres1: 'werde', pres2: 'wirst', pres3: 'wird',
    past1: 'wurde', past2: 'wurdest', past3: 'wurde',
    participle: 'geworden', aux: 'sein', konj2: 'würde'
  },
  sprechen: {
    pres1: 'spreche', pres2: 'sprichst', pres3: 'spricht',
    past1: 'sprach', participle: 'gesprochen', aux: 'haben', konj2: 'spräche'
  },
  sehen: {
    pres1: 'sehe', pres2: 'siehst', pres3: 'sieht',
    past1: 'sah', participle: 'gesehen', aux: 'haben', konj2: 'sähe'
  },
  gehen: {
    pres1: 'gehe', pres2: 'gehst', pres3: 'geht',
    past1: 'ging', participle: 'gegangen', aux: 'sein', konj2: 'ginge'
  },
  fahren: {
    pres1: 'fahre', pres2: 'fährst', pres3: 'fährt',
    past1: 'fuhr', participle: 'gefahren', aux: 'sein', konj2: 'führe'
  },
  kommen: {
    pres1: 'komme', pres2: 'kommst', pres3: 'kommt',
    past1: 'kam', participle: 'gekommen', aux: 'sein', konj2: 'käme'
  },
  nehmen: {
    pres1: 'nehme', pres2: 'nimmst', pres3: 'nimmt',
    past1: 'nahm', participle: 'genommen', aux: 'haben', konj2: 'nähme'
  },
  geben: {
    pres1: 'gebe', pres2: 'gibst', pres3: 'gibt',
    past1: 'gab', participle: 'gegeben', aux: 'haben', konj2: 'gäbe'
  },
  lesen: {
    pres1: 'lese', pres2: 'liest', pres3: 'liest',
    past1: 'las', participle: 'gelesen', aux: 'haben', konj2: 'läse'
  },
  schreiben: {
    pres1: 'schreibe', pres2: 'schreibst', pres3: 'schreibt',
    past1: 'schrieb', participle: 'geschrieben', aux: 'haben', konj2: 'schriebe'
  },
  finden: {
    pres1: 'finde', pres2: 'findest', pres3: 'findet',
    past1: 'fand', participle: 'gefunden', aux: 'haben', konj2: 'fände'
  },
  stehen: {
    pres1: 'stehe', pres2: 'stehst', pres3: 'steht',
    past1: 'stand', participle: 'gestanden', aux: 'haben', konj2: 'stünde'
  },
  verstehen: {
    pres1: 'verstehe', pres2: 'verstehst', pres3: 'versteht',
    past1: 'verstand', participle: 'verstanden', aux: 'haben', konj2: 'verstände'
  },
  bringen: {
    pres1: 'bringe', pres2: 'bringst', pres3: 'bringt',
    past1: 'brachte', participle: 'gebracht', aux: 'haben', konj2: 'brächte'
  },
  denken: {
    pres1: 'denke', pres2: 'denkst', pres3: 'denkt',
    past1: 'dachte', participle: 'gedacht', aux: 'haben', konj2: 'dächte'
  },
  wissen: {
    pres1: 'weiß', pres2: 'weißt', pres3: 'weiß',
    past1: 'wusste', participle: 'gewusst', aux: 'haben', konj2: 'wüsste'
  },
  können: {
    pres1: 'kann', pres2: 'kannst', pres3: 'kann',
    past1: 'konnte', participle: 'gekonnt', aux: 'haben', konj2: 'könnte'
  },
  müssen: {
    pres1: 'muss', pres2: 'musst', pres3: 'muss',
    past1: 'musste', participle: 'gemusst', aux: 'haben', konj2: 'müsste'
  },
  wollen: {
    pres1: 'will', pres2: 'willst', pres3: 'will',
    past1: 'wollte', participle: 'gewollt', aux: 'haben', konj2: 'wollte'
  },
  dürfen: {
    pres1: 'darf', pres2: 'darfst', pres3: 'darf',
    past1: 'durfte', participle: 'gedurft', aux: 'haben', konj2: 'dürfte'
  },
  sollen: {
    pres1: 'soll', pres2: 'sollst', pres3: 'soll',
    past1: 'sollte', participle: 'gesollt', aux: 'haben', konj2: 'sollte'
  },
  essen: {
    pres1: 'esse', pres2: 'isst', pres3: 'isst',
    past1: 'aß', participle: 'gegessen', aux: 'haben', konj2: 'äße'
  },
  trinken: {
    pres1: 'trinke', pres2: 'trinkst', pres3: 'trinkt',
    past1: 'trank', participle: 'getrunken', aux: 'haben', konj2: 'tränke'
  },
  laufen: {
    pres1: 'laufe', pres2: 'läufst', pres3: 'läuft',
    past1: 'lief', participle: 'gelaufen', aux: 'sein', konj2: 'liefe'
  },
  schlafen: {
    pres1: 'schlafe', pres2: 'schläfst', pres3: 'schläft',
    past1: 'schlief', participle: 'geschlafen', aux: 'haben', konj2: 'schliefe'
  },
  helfen: {
    pres1: 'helfe', pres2: 'hilfst', pres3: 'hilft',
    past1: 'half', participle: 'geholfen', aux: 'haben', konj2: 'hülfe'
  },
  bleiben: {
    pres1: 'bleibe', pres2: 'bleibst', pres3: 'bleibt',
    past1: 'blieb', participle: 'geblieben', aux: 'sein', konj2: 'bliebe'
  },
  treffen: {
    pres1: 'treffe', pres2: 'triffst', pres3: 'trifft',
    past1: 'traf', participle: 'getroffen', aux: 'haben', konj2: 'träfe'
  },
  beginnen: {
    pres1: 'beginne', pres2: 'beginnst', pres3: 'beginnt',
    past1: 'begann', participle: 'begonnen', aux: 'haben', konj2: 'begänne'
  },
  arbeiten: {
    pres1: 'arbeite', pres2: 'arbeitest', pres3: 'arbeitet',
    past1: 'arbeitete', participle: 'gearbeitet', aux: 'haben', konj2: 'arbeitete'
  },
  lernen: {
    pres1: 'lerne', pres2: 'lernst', pres3: 'lernt',
    past1: 'lernte', participle: 'gelernt', aux: 'haben', konj2: 'lernte'
  },
  kaufen: {
    pres1: 'kaufe', pres2: 'kaufst', pres3: 'kauft',
    past1: 'kaufte', participle: 'gekauft', aux: 'haben', konj2: 'kaufte'
  },
  wohnen: {
    pres1: 'wohne', pres2: 'wohnst', pres3: 'wohnt',
    past1: 'wohnte', participle: 'gewohnt', aux: 'haben', konj2: 'wohnte'
  },
};

/**
 * Computes the full conjugation of any German verb across all primary tenses
 */
export function getVerbConjugation(word: GermanWord): VerbConjugation | null {
  if (word.partOfSpeech !== 'verb') {
    return null;
  }

  const rawGerman = word.german.trim();
  const isReflexive = rawGerman.startsWith('sich ') || Boolean(word.verbDetails?.isReflexive);
  const cleanVerb = rawGerman.replace(/^sich\s+/, '').trim();

  // Detect separable prefix
  let isSeparable = Boolean(word.verbDetails?.isSeparable);
  let prefix = '';
  let baseVerb = cleanVerb;

  for (const p of SEPARABLE_PREFIXES) {
    if (cleanVerb.startsWith(p) && cleanVerb.length > p.length + 2) {
      // e.g. aufstehen -> prefix: "auf", baseVerb: "stehen"
      const candidateBase = cleanVerb.slice(p.length);
      if (candidateBase.endsWith('en') || candidateBase.endsWith('eln') || candidateBase.endsWith('ern')) {
        prefix = p;
        baseVerb = candidateBase;
        isSeparable = true;
        break;
      }
    }
  }

  // Check irregular database for baseVerb or cleanVerb
  const baseLower = baseVerb.toLowerCase();
  const fullLower = cleanVerb.toLowerCase();
  const irPattern = IRREGULAR_VERBS[fullLower] || IRREGULAR_VERBS[baseLower];

  // Base stem calculation (e.g. lernen -> lern, arbeiten -> arbeit, sammeln -> sammel)
  let infStem = baseVerb;
  if (baseVerb.endsWith('en')) {
    infStem = baseVerb.slice(0, -2);
  } else if (baseVerb.endsWith('n')) {
    infStem = baseVerb.slice(0, -1);
  }

  const stemEndsWithTOrD = /(t|d|m|n)$/i.test(infStem) && !/(mm|nn)$/i.test(infStem);
  const stemEndsWithSibilant = /(s|ss|ß|z|tz|x)$/i.test(infStem);

  // Auxiliary verb
  const aux: 'haben' | 'sein' =
    word.verbDetails?.auxiliary ||
    irPattern?.aux ||
    (['gehen', 'kommen', 'fahren', 'laufen', 'bleiben', 'aufstehen', 'fliegen', 'sein', 'werden'].some((v) => cleanVerb.includes(v))
      ? 'sein'
      : 'haben');

  // Participle II
  let part2 = word.verbDetails?.pastParticiple;
  if (!part2) {
    if (irPattern?.participle) {
      part2 = prefix ? prefix + irPattern.participle : irPattern.participle;
    } else {
      // Regular weak verb participle: ge-stem-t
      const ge = prefix ? prefix + 'ge' : 'ge';
      const endT = stemEndsWithTOrD ? 'et' : 't';
      part2 = `${ge}${infStem}${endT}`;
    }
  }

  // Helper for reflexive pronouns
  const refl = (pronounKey: string) => {
    if (!isReflexive) return '';
    switch (pronounKey) {
      case 'ich': return 'mich ';
      case 'du': return 'dich ';
      case 'er': return 'sich ';
      case 'wir': return 'uns ';
      case 'ihr': return 'euch ';
      case 'sie': return 'sich ';
      default: return 'sich ';
    }
  };

  // 1. PRÄSENS
  let p1Stem = infStem, p1End = 'e';
  let p2Stem = infStem, p2End = stemEndsWithTOrD ? 'est' : stemEndsWithSibilant ? 't' : 'st';
  let p3Stem = infStem, p3End = stemEndsWithTOrD ? 'et' : 't';
  let p4Stem = infStem, p4End = baseVerb.endsWith('eln') ? 'n' : 'en';
  let p5Stem = infStem, p5End = stemEndsWithTOrD ? 'et' : 't';
  let p6Stem = infStem, p6End = baseVerb.endsWith('eln') ? 'n' : 'en';

  if (irPattern) {
    if (irPattern.pres1) { p1Stem = irPattern.pres1; p1End = ''; }
    if (irPattern.pres2) { p2Stem = irPattern.pres2; p2End = ''; }
    if (irPattern.pres3) { p3Stem = irPattern.pres3; p3End = ''; }
  } else if (word.verbDetails?.present3rd) {
    const raw3rd = word.verbDetails.present3rd.replace(new RegExp(`\\s*${prefix}$`), '');
    p3Stem = raw3rd;
    p3End = '';
  }

  const pSuffix = prefix ? ` ${prefix}` : '';

  const praesens: ConjugationRow[] = [
    { pronoun: 'ich', stem: p1Stem, ending: p1End, particle: prefix, fullText: `ich ${refl('ich')}${p1Stem}${p1End}${pSuffix}`.trim() },
    { pronoun: 'du', stem: p2Stem, ending: p2End, particle: prefix, fullText: `du ${refl('du')}${p2Stem}${p2End}${pSuffix}`.trim() },
    { pronoun: 'er / sie / es', stem: p3Stem, ending: p3End, particle: prefix, fullText: `er / sie / es ${refl('er')}${p3Stem}${p3End}${pSuffix}`.trim() },
    { pronoun: 'wir', stem: p4Stem, ending: p4End, particle: prefix, fullText: `wir ${refl('wir')}${p4Stem}${p4End}${pSuffix}`.trim() },
    { pronoun: 'ihr', stem: p5Stem, ending: p5End, particle: prefix, fullText: `ihr ${refl('ihr')}${p5Stem}${p5End}${pSuffix}`.trim() },
    { pronoun: 'sie / Sie', stem: p6Stem, ending: p6End, particle: prefix, fullText: `sie / Sie ${refl('sie')}${p6Stem}${p6End}${pSuffix}`.trim() },
  ];

  // 2. PRÄTERITUM (Simple Past)
  let pastStem = infStem + (stemEndsWithTOrD ? 'ete' : 'te');
  let isStrongPast = false;

  if (irPattern?.past1) {
    pastStem = irPattern.past1;
    isStrongPast = true;
  } else if (word.verbDetails?.pastPrateritum) {
    const rawPast = word.verbDetails.pastPrateritum.replace(new RegExp(`\\s*${prefix}$`), '');
    pastStem = rawPast;
    isStrongPast = !rawPast.endsWith('te') && !rawPast.endsWith('ete');
  }

  let pastRows: ConjugationRow[];
  if (isStrongPast) {
    // Strong past: ich ging, du gingst, er ging, wir gingen, ihr gingt, sie gingen
    const baseP = pastStem;
    pastRows = [
      { pronoun: 'ich', stem: baseP, ending: '', particle: prefix, fullText: `ich ${refl('ich')}${baseP}${pSuffix}`.trim() },
      { pronoun: 'du', stem: baseP, ending: 'st', particle: prefix, fullText: `du ${refl('du')}${baseP}st${pSuffix}`.trim() },
      { pronoun: 'er / sie / es', stem: baseP, ending: '', particle: prefix, fullText: `er / sie / es ${refl('er')}${baseP}${pSuffix}`.trim() },
      { pronoun: 'wir', stem: baseP, ending: 'en', particle: prefix, fullText: `wir ${refl('wir')}${baseP}en${pSuffix}`.trim() },
      { pronoun: 'ihr', stem: baseP, ending: 't', particle: prefix, fullText: `ihr ${refl('ihr')}${baseP}t${pSuffix}`.trim() },
      { pronoun: 'sie / Sie', stem: baseP, ending: 'en', particle: prefix, fullText: `sie / Sie ${refl('sie')}${baseP}en${pSuffix}`.trim() },
    ];
  } else {
    // Weak past: ich lernte, du lerntest, er lernte, wir lernten, ihr lerntet, sie lernten
    const cleanTe = pastStem.endsWith('te') ? pastStem.slice(0, -2) : pastStem;
    pastRows = [
      { pronoun: 'ich', stem: cleanTe, ending: 'te', particle: prefix, fullText: `ich ${refl('ich')}${cleanTe}te${pSuffix}`.trim() },
      { pronoun: 'du', stem: cleanTe, ending: 'test', particle: prefix, fullText: `du ${refl('du')}${cleanTe}test${pSuffix}`.trim() },
      { pronoun: 'er / sie / es', stem: cleanTe, ending: 'te', particle: prefix, fullText: `er / sie / es ${refl('er')}${cleanTe}te${pSuffix}`.trim() },
      { pronoun: 'wir', stem: cleanTe, ending: 'ten', particle: prefix, fullText: `wir ${refl('wir')}${cleanTe}ten${pSuffix}`.trim() },
      { pronoun: 'ihr', stem: cleanTe, ending: 'tet', particle: prefix, fullText: `ihr ${refl('ihr')}${cleanTe}tet${pSuffix}`.trim() },
      { pronoun: 'sie / Sie', stem: cleanTe, ending: 'ten', particle: prefix, fullText: `sie / Sie ${refl('sie')}${cleanTe}ten${pSuffix}`.trim() },
    ];
  }

  // 3. PERFEKT (Present Perfect)
  const auxForms = aux === 'sein'
    ? { p1: 'bin', p2: 'bist', p3: 'ist', p4: 'sind', p5: 'seid', p6: 'sind' }
    : { p1: 'habe', p2: 'hast', p3: 'hat', p4: 'haben', p5: 'habt', p6: 'haben' };

  const perfekt: ConjugationRow[] = [
    { pronoun: 'ich', stem: auxForms.p1, ending: '', fullText: `ich ${refl('ich')}${auxForms.p1} ${part2}`.trim() },
    { pronoun: 'du', stem: auxForms.p2, ending: '', fullText: `du ${refl('du')}${auxForms.p2} ${part2}`.trim() },
    { pronoun: 'er / sie / es', stem: auxForms.p3, ending: '', fullText: `er / sie / es ${refl('er')}${auxForms.p3} ${part2}`.trim() },
    { pronoun: 'wir', stem: auxForms.p4, ending: '', fullText: `wir ${refl('wir')}${auxForms.p4} ${part2}`.trim() },
    { pronoun: 'ihr', stem: auxForms.p5, ending: '', fullText: `ihr ${refl('ihr')}${auxForms.p5} ${part2}`.trim() },
    { pronoun: 'sie / Sie', stem: auxForms.p6, ending: '', fullText: `sie / Sie ${refl('sie')}${auxForms.p6} ${part2}`.trim() },
  ];

  // 4. PLUSQUAMPERFEKT (Past Perfect)
  const auxPast = aux === 'sein'
    ? { p1: 'war', p2: 'warst', p3: 'war', p4: 'waren', p5: 'wart', p6: 'waren' }
    : { p1: 'hatte', p2: 'hattest', p3: 'hatte', p4: 'hatten', p5: 'hattet', p6: 'hatten' };

  const plusquamperfekt: ConjugationRow[] = [
    { pronoun: 'ich', stem: auxPast.p1, ending: '', fullText: `ich ${refl('ich')}${auxPast.p1} ${part2}`.trim() },
    { pronoun: 'du', stem: auxPast.p2, ending: '', fullText: `du ${refl('du')}${auxPast.p2} ${part2}`.trim() },
    { pronoun: 'er / sie / es', stem: auxPast.p3, ending: '', fullText: `er / sie / es ${refl('er')}${auxPast.p3} ${part2}`.trim() },
    { pronoun: 'wir', stem: auxPast.p4, ending: '', fullText: `wir ${refl('wir')}${auxPast.p4} ${part2}`.trim() },
    { pronoun: 'ihr', stem: auxPast.p5, ending: '', fullText: `ihr ${refl('ihr')}${auxPast.p5} ${part2}`.trim() },
    { pronoun: 'sie / Sie', stem: auxPast.p6, ending: '', fullText: `sie / Sie ${refl('sie')}${auxPast.p6} ${part2}`.trim() },
  ];

  // 5. FUTUR I (werden + Infinitiv)
  const futur1: ConjugationRow[] = [
    { pronoun: 'ich', stem: 'werde', ending: '', fullText: `ich ${refl('ich')}werde ${cleanVerb}`.trim() },
    { pronoun: 'du', stem: 'wirst', ending: '', fullText: `du ${refl('du')}wirst ${cleanVerb}`.trim() },
    { pronoun: 'er / sie / es', stem: 'wird', ending: '', fullText: `er / sie / es ${refl('er')}wird ${cleanVerb}`.trim() },
    { pronoun: 'wir', stem: 'werden', ending: '', fullText: `wir ${refl('wir')}werden ${cleanVerb}`.trim() },
    { pronoun: 'ihr', stem: 'werdet', ending: '', fullText: `ihr ${refl('ihr')}werdet ${cleanVerb}`.trim() },
    { pronoun: 'sie / Sie', stem: 'werden', ending: '', fullText: `sie / Sie ${refl('sie')}werden ${cleanVerb}`.trim() },
  ];

  // 6. KONJUNKTIV II
  let konjBase = irPattern?.konj2;
  if (!konjBase) {
    // Standard conditional with "würde" + infinitive
    konjBase = 'würde';
  }

  let konjunktiv2: ConjugationRow[];
  if (konjBase === 'würde') {
    konjunktiv2 = [
      { pronoun: 'ich', stem: 'würde', ending: '', fullText: `ich ${refl('ich')}würde ${cleanVerb}`.trim() },
      { pronoun: 'du', stem: 'würdest', ending: '', fullText: `du ${refl('du')}würdest ${cleanVerb}`.trim() },
      { pronoun: 'er / sie / es', stem: 'würde', ending: '', fullText: `er / sie / es ${refl('er')}würde ${cleanVerb}`.trim() },
      { pronoun: 'wir', stem: 'würden', ending: '', fullText: `wir ${refl('wir')}würden ${cleanVerb}`.trim() },
      { pronoun: 'ihr', stem: 'würdet', ending: '', fullText: `ihr ${refl('ihr')}würdet ${cleanVerb}`.trim() },
      { pronoun: 'sie / Sie', stem: 'würden', ending: '', fullText: `sie / Sie ${refl('sie')}würden ${cleanVerb}`.trim() },
    ];
  } else {
    // Synthetic forms like wäre, hätte, spräche, etc.
    const kStem = konjBase.endsWith('e') ? konjBase.slice(0, -1) : konjBase;
    konjunktiv2 = [
      { pronoun: 'ich', stem: kStem, ending: 'e', particle: prefix, fullText: `ich ${refl('ich')}${kStem}e${pSuffix}`.trim() },
      { pronoun: 'du', stem: kStem, ending: 'est', particle: prefix, fullText: `du ${refl('du')}${kStem}est${pSuffix}`.trim() },
      { pronoun: 'er / sie / es', stem: kStem, ending: 'e', particle: prefix, fullText: `er / sie / es ${refl('er')}${kStem}e${pSuffix}`.trim() },
      { pronoun: 'wir', stem: kStem, ending: 'en', particle: prefix, fullText: `wir ${refl('wir')}${kStem}en${pSuffix}`.trim() },
      { pronoun: 'ihr', stem: kStem, ending: 'et', particle: prefix, fullText: `ihr ${refl('ihr')}${kStem}et${pSuffix}`.trim() },
      { pronoun: 'sie / Sie', stem: kStem, ending: 'en', particle: prefix, fullText: `sie / Sie ${refl('sie')}${kStem}en${pSuffix}`.trim() },
    ];
  }

  // 7. IMPERATIV
  let impDu = `${infStem}${pSuffix}`.trim();
  if (p2Stem !== infStem && !p2Stem.endsWith('st')) {
    impDu = `${p2Stem}${pSuffix}`.trim();
  }
  const impIhr = `${infStem}t${pSuffix}`.trim();
  const impSie = `${cleanVerb} Sie!`;

  return {
    infinitive: rawGerman,
    auxiliary: aux,
    isSeparable,
    isReflexive,
    separablePrefix: prefix || undefined,
    baseVerb,
    praesens,
    praeteritum: pastRows,
    perfekt,
    plusquamperfekt,
    futur1,
    konjunktiv2,
    imperativ: {
      du: `${impDu}!`,
      ihr: `${impIhr}!`,
      Sie: impSie,
    },
  };
}
