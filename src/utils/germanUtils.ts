import { Article, GermanWord } from '../types';
import { playGermanAudio, stopAudio, getSavedVoice, saveVoice, getSavedSpeed, saveSpeed } from './germanAudio';

export { playGermanAudio, stopAudio, getSavedVoice, saveVoice, getSavedSpeed, saveSpeed };

/**
 * Native German Speech Pronunciation (tries Studio TTS first, falls back to Web Speech)
 */
export function speakGerman(text: string) {
  playGermanAudio(text);
}

/**
 * Returns Tailwind class names for German definite articles
 */
export function getArticleBadgeClasses(article?: Article | ''): {
  badge: string;
  pill: string;
  border: string;
  glow: string;
  label: string;
} {
  switch (article) {
    case 'der':
      return {
        badge: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800',
        pill: 'bg-sky-600 text-white hover:bg-sky-700',
        border: 'border-sky-200 hover:border-sky-400 dark:border-sky-800',
        glow: 'ring-sky-200 dark:ring-sky-900',
        label: 'Maskulin (der)',
      };
    case 'die':
      return {
        badge: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800',
        pill: 'bg-rose-600 text-white hover:bg-rose-700',
        border: 'border-rose-200 hover:border-rose-400 dark:border-rose-800',
        glow: 'ring-rose-200 dark:ring-rose-900',
        label: 'Feminin (die)',
      };
    case 'das':
      return {
        badge: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
        pill: 'bg-emerald-600 text-white hover:bg-emerald-700',
        border: 'border-emerald-200 hover:border-emerald-400 dark:border-emerald-800',
        glow: 'ring-emerald-200 dark:ring-emerald-900',
        label: 'Neutrum (das)',
      };
    default:
      return {
        badge: 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
        pill: 'bg-slate-600 text-white hover:bg-slate-700',
        border: 'border-slate-200 hover:border-slate-300 dark:border-slate-800',
        glow: 'ring-slate-200 dark:ring-slate-900',
        label: 'Wort',
      };
  }
}

/**
 * Returns Part of Speech label & color badge
 */
export function getPartOfSpeechInfo(pos: string): { label: string; germanLabel: string; bg: string } {
  switch (pos) {
    case 'noun':
      return { label: 'Noun', germanLabel: 'Substantiv', bg: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800' };
    case 'verb':
      return { label: 'Verb', germanLabel: 'Verb', bg: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800' };
    case 'adjective':
      return { label: 'Adjective', germanLabel: 'Adjektiv', bg: 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-teal-950/40 dark:text-teal-300 dark:border-teal-800' };
    case 'adverb':
      return { label: 'Adverb', germanLabel: 'Adverb', bg: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800' };
    case 'preposition':
      return { label: 'Preposition', germanLabel: 'Präposition', bg: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-800' };
    case 'conjunction':
      return { label: 'Conjunction', germanLabel: 'Konjunktion', bg: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/40 dark:text-orange-300 dark:border-orange-800' };
    case 'pronoun':
      return { label: 'Pronoun', germanLabel: 'Pronomen', bg: 'bg-lime-50 text-lime-800 border-lime-200 dark:bg-lime-950/40 dark:text-lime-300 dark:border-lime-800' };
    case 'numeral':
      return { label: 'Number', germanLabel: 'Zahlwort', bg: 'bg-cyan-50 text-cyan-800 border-cyan-200 dark:bg-cyan-950/40 dark:text-cyan-300 dark:border-cyan-800' };
    case 'idiom':
      return { label: 'Idiom', germanLabel: 'Redewendung', bg: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800' };
    case 'expression':
      return { label: 'Phrase', germanLabel: 'Ausdruck', bg: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700' };
    default:
      return { label: pos, germanLabel: pos, bg: 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700' };
  }
}

/**
 * CEFR Level Badge Color
 */
export function getLevelBadgeColor(level: string): string {
  switch (level) {
    case 'A1':
      return 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';
    case 'A2':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800';
    case 'B1':
      return 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800';
    case 'B2':
      return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800';
    case 'C1':
    case 'C2':
      return 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/50 dark:text-violet-300 dark:border-violet-800';
    default:
      return 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';
  }
}

const STORAGE_FAVORITES_KEY = 'wortschatz_favorites_ids';
const STORAGE_CUSTOM_WORDS_KEY = 'wortschatz_custom_words';
const STORAGE_STUDY_STATS_KEY = 'wortschatz_study_stats';

export function loadFavoriteIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_FAVORITES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveFavoriteIds(ids: string[]) {
  try {
    localStorage.setItem(STORAGE_FAVORITES_KEY, JSON.stringify(ids));
  } catch (e) {
    console.error('Failed to save favorites', e);
  }
}

export function loadCustomWords(): GermanWord[] {
  try {
    const raw = localStorage.getItem(STORAGE_CUSTOM_WORDS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveCustomWords(words: GermanWord[]) {
  try {
    localStorage.setItem(STORAGE_CUSTOM_WORDS_KEY, JSON.stringify(words));
  } catch (e) {
    console.error('Failed to save custom words', e);
  }
}

export interface StudyStats {
  quizTotal: number;
  quizCorrect: number;
  flashcardsReviewed: number;
}

export function loadStudyStats(): StudyStats {
  try {
    const raw = localStorage.getItem(STORAGE_STUDY_STATS_KEY);
    return raw ? JSON.parse(raw) : { quizTotal: 0, quizCorrect: 0, flashcardsReviewed: 0 };
  } catch {
    return { quizTotal: 0, quizCorrect: 0, flashcardsReviewed: 0 };
  }
}

export function saveStudyStats(stats: StudyStats) {
  try {
    localStorage.setItem(STORAGE_STUDY_STATS_KEY, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save stats', e);
  }
}

/**
 * Normalizes text for German search to handle umlauts (ä, ö, ü, ß)
 * and alternative spellings (ae, oe, ue, ss, or simple vowels a, o, u)
 */
export function normalizeGermanSearch(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Strips umlauts directly to base vowels (e.g. müde -> mude)
 */
export function stripUmlauts(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/ä/g, 'a')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
    .replace(/ß/g, 's')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Checks if a target German/English string matches the user's search query,
 * supporting exact match, umlaut expansion (ü <-> ue), umlaut stripping (ü <-> u), and substring matching.
 */
export function matchesGermanQuery(target: string | undefined, query: string): boolean {
  if (!target || !query) return false;
  const tLower = target.toLowerCase().trim();
  const qLower = query.toLowerCase().trim();

  // 1. Direct lowercase substring
  if (tLower.includes(qLower)) return true;

  // 2. Normalized German (e.g., "müde" -> "muede" matches query "muede")
  const tNorm = normalizeGermanSearch(target);
  const qNorm = normalizeGermanSearch(query);
  if (tNorm.includes(qNorm)) return true;

  // 3. Stripped umlauts (e.g., "müde" -> "mude" matches query "mude")
  const tStrip = stripUmlauts(target);
  const qStrip = stripUmlauts(query);
  if (tStrip.includes(qStrip)) return true;

  return false;
}

