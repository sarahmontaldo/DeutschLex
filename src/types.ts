export type Article = 'der' | 'die' | 'das';

export type PartOfSpeech =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'preposition'
  | 'conjunction'
  | 'pronoun'
  | 'numeral'
  | 'idiom'
  | 'expression';

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface ExampleSentence {
  german: string;
  english: string;
}

export interface VerbDetails {
  present3rd?: string;
  pastPrateritum?: string;
  pastParticiple?: string;
  auxiliary?: 'haben' | 'sein';
  isSeparable?: boolean;
  isReflexive?: boolean;
}

export interface CompoundPart {
  part: string;
  meaning: string;
}

export interface GermanWord {
  id: string;
  german: string;
  article?: Article | '';
  plural?: string;
  partOfSpeech: PartOfSpeech;
  level: CEFRLevel;
  english: string[];
  ipa?: string;
  definitionDe?: string;
  examples: ExampleSentence[];
  category: string;
  verbDetails?: VerbDetails;
  prepositionCase?: 'akkusativ' | 'dativ' | 'genitiv' | 'wechselpräposition';
  compoundParts?: CompoundPart[];
  synonyms?: string[];
  antonyms?: string[];
  mnemonicOrTip?: string;
  isCustom?: boolean;
  isFavorite?: boolean;
  timesPracticed?: number;
  correctCount?: number;
}

export interface GrammarExplanation {
  title: string;
  summary: string;
  tables: Array<{
    heading: string;
    columns: string[];
    rows: string[][];
  }>;
  keyNotes: string[];
}

export type ViewMode = 'dictionary' | 'flashcards' | 'article-quiz' | 'my-vocabulary';
