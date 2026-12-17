import React from 'react';
import {
  Search,
  X,
  Sparkles,
  Filter,
  Layers,
  ChevronDown,
  BookOpen,
} from 'lucide-react';
import { CEFRLevel, Article, PartOfSpeech } from '../types';
import { CATEGORIES, CEFR_LEVELS } from '../data/initialWords';

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedLevel: string;
  onLevelChange: (level: string) => void;
  selectedGender: string;
  onGenderChange: (gender: string) => void;
  selectedPartOfSpeech: string;
  onPartOfSpeechChange: (pos: string) => void;
  sortBy: 'alpha-asc' | 'alpha-desc' | 'level' | 'default';
  onSortByChange: (sort: 'alpha-asc' | 'alpha-desc' | 'level' | 'default') => void;
  onAiLookup: (word: string) => void;
  isAiLoading: boolean;
  totalResults: number;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedLevel,
  onLevelChange,
  selectedGender,
  onGenderChange,
  selectedPartOfSpeech,
  onPartOfSpeechChange,
  sortBy,
  onSortByChange,
  onAiLookup,
  isAiLoading,
  totalResults,
}) => {
  const insertUmlaut = (char: string) => {
    onSearchChange(searchQuery + char);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim().length > 0) {
      // If user presses enter and no exact local match or wants AI analysis
      onAiLookup(searchQuery.trim());
    }
  };

  return (
    <div id="search-filter-section" className="space-y-4 mb-6">
      {/* Search Input Bar with German Umlaut buttons */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            id="dictionary-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Wort auf Deutsch oder Englisch suchen... (z. B. Herausforderung, sprechen, gemütlich)"
            className="w-full pl-11 pr-24 py-2.5 bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 rounded-md text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:bg-white dark:focus:bg-slate-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm shadow-xs transition-all outline-hidden"
          />

          {/* Quick Umlaut buttons inside input */}
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            {searchQuery && (
              <button
                id="clear-search-btn"
                type="button"
                onClick={() => onSearchChange('')}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 mr-1"
                title="Suchfeld leeren"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            <div className="hidden sm:flex items-center gap-0.5 bg-slate-200/60 dark:bg-slate-700/60 p-0.5 rounded border border-slate-200 dark:border-slate-600">
              {['ä', 'ö', 'ü', 'ß'].map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => insertUmlaut(u)}
                  className="w-6 h-6 text-xs font-semibold rounded hover:bg-white dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors"
                  title={`Füge ${u} ein`}
                >
                  {u}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* AI Deep Lookup Action Button */}
        <button
          id="ai-lookup-btn"
          type="button"
          onClick={() => onAiLookup(searchQuery.trim())}
          disabled={!searchQuery.trim() || isAiLoading}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:pointer-events-none text-white font-medium rounded-md text-sm flex items-center justify-center gap-2 shadow-sm transition-all shrink-0 cursor-pointer"
          title="Mit KI analysieren & nachschlagen"
        >
          <Sparkles className="w-4 h-4" />
          <span>{isAiLoading ? 'Sucht...' : 'KI-Nachschlagen'}</span>
        </button>
      </div>

      {/* Mobile Umlaut buttons strip */}
      <div className="sm:hidden flex items-center gap-1.5 justify-end">
        <span className="text-xs text-slate-400 mr-1">Umlaute:</span>
        {['ä', 'ö', 'ü', 'ß'].map((u) => (
          <button
            key={u}
            type="button"
            onClick={() => insertUmlaut(u)}
            className="w-7 h-7 text-xs font-semibold rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
          >
            {u}
          </button>
        ))}
      </div>

      {/* Filter Tabs & Selectors */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        {/* Gender Filters (der / die / das) */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-md border border-slate-200 dark:border-slate-700 text-xs">
          <button
            type="button"
            onClick={() => onGenderChange('all')}
            className={`px-2.5 py-1 rounded font-medium transition-all ${
              selectedGender === 'all'
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs font-bold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Alle Artikel
          </button>
          <button
            type="button"
            onClick={() => onGenderChange('der')}
            className={`px-2.5 py-1 rounded font-bold transition-all ${
              selectedGender === 'der'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-sky-700 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/40'
            }`}
          >
            der
          </button>
          <button
            type="button"
            onClick={() => onGenderChange('die')}
            className={`px-2.5 py-1 rounded font-bold transition-all ${
              selectedGender === 'die'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40'
            }`}
          >
            die
          </button>
          <button
            type="button"
            onClick={() => onGenderChange('das')}
            className={`px-2.5 py-1 rounded font-bold transition-all ${
              selectedGender === 'das'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
            }`}
          >
            das
          </button>
        </div>

        {/* Dropdowns for Level, Category, and Sorting */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Part of Speech */}
          <select
            id="filter-pos-select"
            value={selectedPartOfSpeech}
            onChange={(e) => onPartOfSpeechChange(e.target.value)}
            className="text-xs font-medium py-1.5 px-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md text-slate-700 dark:text-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="all">Wortart (Alle)</option>
            <option value="noun">Nomen / Substantiv</option>
            <option value="verb">Verb</option>
            <option value="adjective">Adjektiv</option>
            <option value="adverb">Adverb</option>
            <option value="preposition">Präposition</option>
            <option value="conjunction">Konjunktion</option>
            <option value="pronoun">Pronomen</option>
            <option value="numeral">Zahlwort</option>
            <option value="expression">Ausdruck</option>
            <option value="idiom">Redewendung</option>
          </select>

          {/* CEFR Level */}
          <select
            id="filter-level-select"
            value={selectedLevel}
            onChange={(e) => onLevelChange(e.target.value)}
            className="text-xs font-medium py-1.5 px-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md text-slate-700 dark:text-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            {CEFR_LEVELS.map((lvl) => (
              <option key={lvl.level} value={lvl.level}>
                {lvl.level === 'All' ? 'Niveau (Alle)' : `${lvl.level} (${lvl.desc})`}
              </option>
            ))}
          </select>

          {/* Category */}
          <select
            id="filter-category-select"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="text-xs font-medium py-1.5 px-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md text-slate-700 dark:text-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-transparent max-w-[150px] truncate"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'Thema (Alle)' : cat}
              </option>
            ))}
          </select>

          {/* Sort */}
          <select
            id="filter-sort-select"
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value as any)}
            className="text-xs font-medium py-1.5 px-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md text-slate-700 dark:text-slate-300 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="default">Standard Sortierung</option>
            <option value="alpha-asc">Alphabetisch (A → Z)</option>
            <option value="alpha-desc">Alphabetisch (Z → A)</option>
            <option value="level">Nach Niveau (A1 → C1)</option>
          </select>
        </div>
      </div>

      {/* Result Count and Active Filters helper */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1">
        <span>{totalResults} Einträge gefunden</span>
        {(selectedGender !== 'all' || selectedCategory !== 'All' || selectedLevel !== 'All' || selectedPartOfSpeech !== 'all' || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onGenderChange('all');
              onCategoryChange('All');
              onLevelChange('All');
              onPartOfSpeechChange('all');
            }}
            className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 font-medium underline"
          >
            Filter zurücksetzen
          </button>
        )}
      </div>
    </div>
  );
};
