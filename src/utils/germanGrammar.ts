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

export { getVerbConjugation } from './germanVerbs';
export type { ConjugationRow, VerbConjugation } from './germanVerbs';
