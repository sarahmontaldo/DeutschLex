async function lookupGermanWord(word) {
  const SUPABASE_URL = "https://wdsniahsynjeszrgghry.supabase.co";
  const SUPABASE_KEY = "sb_publishable_8Gs30V8eHi78ttCNyMwpWQ_lU7Ug-ST"; // Paste your full publishable key here

  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/german_words?word=eq.${encodeURIComponent(word)}`, {
      method: "GET",
      headers: {
        "apikey": SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json"
      }
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching word from Supabase:", error);
    return null;
  }
}import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { WordCard } from './components/WordCard';
import { WordDetailModal } from './components/WordDetailModal';
import { SearchBar } from './components/SearchBar';
import { ArticleQuiz } from './components/ArticleQuiz';
import { Flashcards } from './components/Flashcards';
import { GenderGuideModal } from './components/GenderGuideModal';
import { WordOfTheDay } from './components/WordOfTheDay';
import { AddWordModal } from './components/AddWordModal';
import { AudioSettingsModal } from './components/AudioSettingsModal';
import { GermanWord, ViewMode } from './types';
import { INITIAL_WORDS } from './data/initialWords';
import {
  loadFavoriteIds,
  saveFavoriteIds,
  loadCustomWords,
  saveCustomWords,
  loadStudyStats,
  saveStudyStats,
  StudyStats,
  matchesGermanQuery,
} from './utils/germanUtils';
import {
  BookOpen,
  Bookmark,
  Sparkles,
  Plus,
  HelpCircle,
  Flame,
  GraduationCap,
  Info,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';

export default function App() {
  // Persistence
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => loadFavoriteIds());
  const [customWords, setCustomWords] = useState<GermanWord[]>(() => loadCustomWords());
  const [studyStats, setStudyStats] = useState<StudyStats>(() => loadStudyStats());

  // App state
  const [currentView, setCurrentView] = useState<ViewMode>('dictionary');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedGender, setSelectedGender] = useState('all');
  const [selectedPartOfSpeech, setSelectedPartOfSpeech] = useState('all');
  const [sortBy, setSortBy] = useState<'alpha-asc' | 'alpha-desc' | 'level' | 'default'>('default');

  // Modals
  const [selectedWord, setSelectedWord] = useState<GermanWord | null>(null);
  const [isGenderGuideOpen, setIsGenderGuideOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isAudioSettingsOpen, setIsAudioSettingsOpen] = useState(false);

  // AI Lookup status
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Combined words (initial + custom)
  const allWords = useMemo(() => {
    return [...customWords, ...INITIAL_WORDS];
  }, [customWords]);

  // Featured Word of the Day (picks based on current day of year or initial item)
  const wordOfTheDay = useMemo(() => {
    const today = new Date();
    const dayOfYear = Math.floor(
      (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24
    );
    const wordsWithGoodStories = allWords.filter(
      (w) => w.mnemonicOrTip || (w.compoundParts && w.compoundParts.length > 0)
    );
    return wordsWithGoodStories[dayOfYear % wordsWithGoodStories.length] || allWords[0];
  }, [allWords]);

  // Save changes to localStorage
  useEffect(() => {
    saveFavoriteIds(favoriteIds);
  }, [favoriteIds]);

  useEffect(() => {
    saveCustomWords(customWords);
  }, [customWords]);

  useEffect(() => {
    saveStudyStats(studyStats);
  }, [studyStats]);

  // Clear toast after 4s
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const toggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddCustomWord = (word: GermanWord) => {
    setCustomWords((prev) => [word, ...prev]);
    setToastMessage({
      type: 'success',
      text: `"${word.german}" wurde zu deinem Wortschatz hinzugefügt!`,
    });
    setSelectedWord(word);
  };

  // AI Lookup handler
  const handleAiLookup = async (queryWord: string) => {
    if (!queryWord.trim()) return;

    // Check if word already exists
    const existing = allWords.find(
      (w) =>
        matchesGermanQuery(w.german, queryWord) ||
        w.english.some((e) => matchesGermanQuery(e, queryWord))
    );

    if (existing) {
      setSelectedWord(existing);
      return;
    }

    setIsAiLoading(true);
    setToastMessage(null);

    try {
      const res = await fetch('/api/dictionary/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word: queryWord.trim() }),
      });

      if (!res.ok) {
        throw new Error('Eintrag konnte nicht generiert werden');
      }

      const data = await res.json();
      if (data.result) {
        const r = data.result;
        const newWord: GermanWord = {
          id: 'ai-' + Date.now(),
          german: r.german || queryWord,
          article: r.article || undefined,
          plural: r.plural || undefined,
          partOfSpeech: (r.partOfSpeech?.toLowerCase() as any) || 'noun',
          level: (r.level as any) || 'B1',
          english: Array.isArray(r.english) ? r.english : [r.english],
          ipa: r.ipa || undefined,
          definitionDe: r.definitionDe || undefined,
          category: 'General',
          examples: r.examples || [],
          verbDetails: r.verbDetails,
          prepositionCase: r.prepositionCase,
          compoundParts: r.compoundParts,
          synonyms: r.synonyms,
          antonyms: r.antonyms,
          mnemonicOrTip: r.mnemonicOrTip,
          isCustom: true,
        };

        setCustomWords((prev) => [newWord, ...prev]);
        setSelectedWord(newWord);
        setToastMessage({
          type: 'success',
          text: `KI-Lexikoneintrag für "${newWord.german}" erfolgreich erstellt!`,
        });
      } else {
        throw new Error('Ungültige Antwort');
      }
    } catch (err: any) {
      setToastMessage({
        type: 'error',
        text: 'Keine KI-Verbindung. Verwende das lokale Wörterbuch.',
      });
    } finally {
      setIsAiLoading(false);
    }
  };

  // Filter & Sort Logic
  const filteredWords = useMemo(() => {
    let list = allWords;

    // View mode filter (My Vocabulary)
    if (currentView === 'my-vocabulary') {
      list = list.filter((w) => favoriteIds.includes(w.id) || w.isCustom);
    }

    // Search query with German umlaut & typo normalization
    if (searchQuery.trim()) {
      const q = searchQuery.trim();
      list = list.filter((w) => {
        const matchDe = matchesGermanQuery(w.german, q);
        const matchArticle = w.article && matchesGermanQuery(`${w.article} ${w.german}`, q);
        const matchEn = w.english.some((e) => matchesGermanQuery(e, q));
        const matchPlural = w.plural && matchesGermanQuery(w.plural, q);
        const matchCompounds = w.compoundParts?.some((cp) =>
          matchesGermanQuery(cp.part, q) || matchesGermanQuery(cp.meaning, q)
        );
        const matchSynonyms = w.synonyms?.some((s) => matchesGermanQuery(s, q));
        return matchDe || matchArticle || matchEn || matchPlural || matchCompounds || matchSynonyms;
      });
    }

    // Gender filter
    if (selectedGender !== 'all') {
      list = list.filter((w) => w.article === selectedGender);
    }

    // Category filter
    if (selectedCategory !== 'All') {
      list = list.filter((w) => w.category === selectedCategory);
    }

    // CEFR Level filter
    if (selectedLevel !== 'All') {
      list = list.filter((w) => w.level === selectedLevel);
    }

    // Part of Speech filter
    if (selectedPartOfSpeech !== 'all') {
      list = list.filter((w) => w.partOfSpeech === selectedPartOfSpeech);
    }

    // Sorting
    const sorted = [...list];
    if (sortBy === 'alpha-asc') {
      sorted.sort((a, b) => a.german.localeCompare(b.german, 'de'));
    } else if (sortBy === 'alpha-desc') {
      sorted.sort((a, b) => b.german.localeCompare(a.german, 'de'));
    } else if (sortBy === 'level') {
      const order = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };
      sorted.sort((a, b) => (order[a.level] || 99) - (order[b.level] || 99));
    }

    return sorted;
  }, [
    allWords,
    favoriteIds,
    currentView,
    searchQuery,
    selectedGender,
    selectedCategory,
    selectedLevel,
    selectedPartOfSpeech,
    sortBy,
  ]);

  const hasActiveFilters =
    selectedGender !== 'all' ||
    selectedCategory !== 'All' ||
    selectedLevel !== 'All' ||
    selectedPartOfSpeech !== 'all';

  const resetAllFilters = () => {
    setSelectedGender('all');
    setSelectedCategory('All');
    setSelectedLevel('All');
    setSelectedPartOfSpeech('all');
  };

  // Check if query matches words that were filtered out by category, level, or gender
  const wordsHiddenByFilters = useMemo(() => {
    if (!searchQuery.trim() || !hasActiveFilters) return [];
    const q = searchQuery.trim();
    return allWords.filter((w) => {
      const matchDe = matchesGermanQuery(w.german, q);
      const matchArticle = w.article && matchesGermanQuery(`${w.article} ${w.german}`, q);
      const matchEn = w.english.some((e) => matchesGermanQuery(e, q));
      const matchPlural = w.plural && matchesGermanQuery(w.plural, q);
      const matchCompounds = w.compoundParts?.some((cp) =>
        matchesGermanQuery(cp.part, q) || matchesGermanQuery(cp.meaning, q)
      );
      const matchSynonyms = w.synonyms?.some((s) => matchesGermanQuery(s, q));
      return matchDe || matchArticle || matchEn || matchPlural || matchCompounds || matchSynonyms;
    });
  }, [allWords, searchQuery, hasActiveFilters]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Top Header */}
      <Header
        currentView={currentView}
        onViewChange={setCurrentView}
        favoritesCount={favoriteIds.length}
        onOpenGenderGuide={() => setIsGenderGuideOpen(true)}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        onOpenAudioSettings={() => setIsAudioSettingsOpen(true)}
      />

      {/* Notification Toast */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 animate-in fade-in slide-in-from-top-3 duration-200">
          <div
            className={`p-3.5 rounded-xl shadow-lg border text-xs font-semibold flex items-center gap-2 max-w-sm ${
              toastMessage.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                : 'bg-rose-50 dark:bg-rose-950 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
            }`}
          >
            {toastMessage.type === 'success' ? (
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{toastMessage.text}</span>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* VIEW 1: Dictionary & Search */}
        {currentView === 'dictionary' && (
          <div className="space-y-6">
            {/* 1. TOP: Search and Filters (Promptly accessible first) */}
            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedLevel={selectedLevel}
              onLevelChange={setSelectedLevel}
              selectedGender={selectedGender}
              onGenderChange={setSelectedGender}
              selectedPartOfSpeech={selectedPartOfSpeech}
              onPartOfSpeechChange={setSelectedPartOfSpeech}
              sortBy={sortBy}
              onSortByChange={setSortBy}
              onAiLookup={handleAiLookup}
              isAiLoading={isAiLoading}
              totalResults={filteredWords.length}
            />

            {/* 2. MAIN LAYOUT: Word Cards on Left, Wort des Tages in a smaller box on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left / Main Column: Word Grid or Empty State */}
              <div className="lg:col-span-8 xl:col-span-9 space-y-4">
                {filteredWords.length > 0 ? (
                  <div
                    id="word-grid"
                    className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
                  >
                    {filteredWords.map((word) => (
                      <WordCard
                        key={word.id}
                        word={word}
                        isFavorite={favoriteIds.includes(word.id)}
                        onToggleFavorite={toggleFavorite}
                        onSelectWord={setSelectedWord}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 shadow-xs max-w-2xl mx-auto">
                    <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
                    <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                      Keine Treffer für &ldquo;{searchQuery}&rdquo; {hasActiveFilters ? 'unter den aktuellen Filtern' : ''}
                    </h3>

                    {wordsHiddenByFilters.length > 0 ? (
                      <div className="my-4 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-left">
                        <div className="flex items-start gap-2.5">
                          <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs font-semibold text-amber-900 dark:text-amber-200">
                              {wordsHiddenByFilters.length === 1
                                ? `1 Treffer („${wordsHiddenByFilters[0].german}“) existiert im Wörterbuch, ist aber durch deine aktiven Filter verborgen!`
                                : `${wordsHiddenByFilters.length} Treffer existieren im Wörterbuch (${wordsHiddenByFilters.map((w) => w.german).slice(0, 4).join(', ')}), sind aber durch Filter ausgeblendet!`}
                            </p>
                            <p className="text-[11px] text-amber-700 dark:text-amber-300 mt-1">
                              {selectedGender !== 'all'
                                ? `Du filterst gerade nach Geschlecht „${selectedGender}“ — Adjektive wie „müde“ oder Verben haben jedoch keinen grammatikalischen Artikel (der/die/das).`
                                : 'Ein aktiver Filter (z. B. Niveau oder Kategorie) blendet diese Vokabel aus.'}
                            </p>
                            <button
                              type="button"
                              onClick={resetAllFilters}
                              className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-md text-xs font-medium transition-colors cursor-pointer shadow-xs"
                            >
                              Filter zurücksetzen &amp; Treffer anzeigen
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-4">
                        Möchtest du dieses Wort durch das KI-Modell vollständig mit Artikeln,
                        Deklinationen/Konjugationen, Beispielsätzen und Grammatik analysieren lassen?
                      </p>
                    )}

                    <div className="flex items-center justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => handleAiLookup(searchQuery)}
                        disabled={isAiLoading || !searchQuery.trim()}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer shadow-xs disabled:opacity-50"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>{isAiLoading ? 'Wird analysiert...' : `„${searchQuery.trim()}“ per KI nachschlagen`}</span>
                      </button>
                      {hasActiveFilters && wordsHiddenByFilters.length === 0 && (
                        <button
                          type="button"
                          onClick={resetAllFilters}
                          className="px-3 py-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-medium transition-colors cursor-pointer"
                        >
                          Filter zurücksetzen
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Side: Smaller Box for Wort des Tages */}
              <aside className="lg:col-span-4 xl:col-span-3 space-y-4 lg:sticky lg:top-20 order-first lg:order-last">
                <WordOfTheDay word={wordOfTheDay} onSelectWord={setSelectedWord} />
              </aside>
            </div>
          </div>
        )}

        {/* VIEW 2: My Vocabulary */}
        {currentView === 'my-vocabulary' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  Mein persönlicher Wortschatz
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Deine gespeicherten Vokabeln, Lesezeichen und selbst hinzugefügten Wörter
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentView('flashcards')}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <GraduationCap className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span>Als Karteikarten üben</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(true)}
                  className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Wort eintragen</span>
                </button>
              </div>
            </div>

            {filteredWords.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredWords.map((word) => (
                  <WordCard
                    key={word.id}
                    word={word}
                    isFavorite={favoriteIds.includes(word.id)}
                    onToggleFavorite={toggleFavorite}
                    onSelectWord={setSelectedWord}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 shadow-xs">
                <Bookmark className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-1">
                  Dein Wortschatz ist noch leer
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-4">
                  Klicke auf den Stern bei beliebigen Wörtern im Wörterbuch, um sie hier für gezielte
                  Wiederholungen zu speichern!
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentView('dictionary')}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  Zum Wörterbuch
                </button>
              </div>
            )}
          </div>
        )}

        {/* VIEW 3: Article Quiz Trainer */}
        {currentView === 'article-quiz' && (
          <ArticleQuiz
            words={allWords}
            stats={studyStats}
            onUpdateStats={(newStats) => setStudyStats((prev) => ({ ...prev, ...newStats }))}
          />
        )}

        {/* VIEW 4: Flashcards */}
        {currentView === 'flashcards' && (
          <Flashcards
            words={
              favoriteIds.length > 0
                ? allWords.filter((w) => favoriteIds.includes(w.id))
                : allWords
            }
          />
        )}
      </main>

      {/* Modals */}
      <WordDetailModal
        word={selectedWord}
        isFavorite={selectedWord ? favoriteIds.includes(selectedWord.id) : false}
        onClose={() => setSelectedWord(null)}
        onToggleFavorite={toggleFavorite}
      />

      <GenderGuideModal
        isOpen={isGenderGuideOpen}
        onClose={() => setIsGenderGuideOpen(false)}
      />

      <AddWordModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddWord={handleAddCustomWord}
      />

      <AudioSettingsModal
        isOpen={isAudioSettingsOpen}
        onClose={() => setIsAudioSettingsOpen(false)}
      />

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>WortSchatz • Deutsches Vokabel- und Wörterbuch</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsGenderGuideOpen(true)}
              className="hover:underline text-indigo-600 dark:text-indigo-400 font-medium"
            >
              Artikel-Grammatikregeln
            </button>
            <span>•</span>
            <span>A1 – C2 GER-Stufen</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
