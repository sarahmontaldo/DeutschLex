import React, { useState } from 'react';
import { RotateCw, Shuffle, Check, X, Sparkles, BookOpen, Layers } from 'lucide-react';
import { GermanWord } from '../types';
import { getArticleBadgeClasses, getLevelBadgeColor } from '../utils/germanUtils';
import { AudioButton } from './AudioButton';

interface FlashcardsProps {
  words: GermanWord[];
  onFinishRound?: () => void;
}

export const Flashcards: React.FC<FlashcardsProps> = ({ words }) => {
  const [deck, setDeck] = useState<GermanWord[]>([...words]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredCount, setMasteredCount] = useState(0);

  // Re-sync if words changed
  React.useEffect(() => {
    setDeck([...words]);
    setCurrentIndex(0);
    setIsFlipped(false);
    setMasteredCount(0);
  }, [words]);

  const currentWord: GermanWord | undefined = deck[currentIndex];

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = (mastered: boolean) => {
    if (mastered) {
      setMasteredCount((prev) => prev + 1);
    }
    setIsFlipped(false);
    if (currentIndex < deck.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Completed round
      setCurrentIndex(0);
    }
  };

  const handleShuffle = () => {
    const shuffled = [...deck].sort(() => Math.random() - 0.5);
    setDeck(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  if (!currentWord) {
    return (
      <div className="p-12 text-center text-slate-500">
        Keine Wörter für die Karteikarten verfügbar.
      </div>
    );
  }

  const articleClasses = getArticleBadgeClasses(currentWord.article);
  const levelClass = getLevelBadgeColor(currentWord.level);

  return (
    <div id="flashcards-section" className="max-w-xl mx-auto py-4">
      {/* Top Header & Progress */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Karteikarten
          </span>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Wortschatz trainieren
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <button
            id="flashcard-shuffle-btn"
            type="button"
            onClick={handleShuffle}
            className="p-2 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5 text-xs font-medium cursor-pointer"
            title="Karten mischen"
          >
            <Shuffle className="w-4 h-4" />
            <span className="hidden sm:inline">Mischen</span>
          </button>
          <span className="text-xs font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700">
            {currentIndex + 1} / {deck.length}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full mb-6 overflow-hidden">
        <div
          className="bg-indigo-600 h-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / deck.length) * 100}%` }}
        />
      </div>

      {/* 3D Flip Card Container */}
      <div
        id="flashcard-container"
        onClick={handleFlip}
        className="min-h-[320px] sm:min-h-[360px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 rounded-2xl p-6 sm:p-8 shadow-sm cursor-pointer relative flex flex-col justify-between transition-all select-none"
      >
        {/* Top Badges */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 flex-wrap">
            {currentWord.article && (
              <span className={`text-xs font-bold px-2 py-0.5 rounded border ${articleClasses.badge}`}>
                {currentWord.article}
              </span>
            )}
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${levelClass}`}>
              {currentWord.level}
            </span>
            <span className="text-xs text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
              {currentWord.category}
            </span>
          </div>

          <AudioButton
            id="flashcard-speak-btn"
            text={currentWord.article ? `${currentWord.article} ${currentWord.german}` : currentWord.german}
            size="md"
            variant="subtle"
            title="Aussprache anhören (Muttersprachler)"
          />
        </div>

        {/* Card Body (Front vs Back) */}
        <div className="py-6 text-center my-auto">
          {!isFlipped ? (
            /* FRONT: German Word */
            <div className="space-y-3">
              <div className="flex items-baseline justify-center gap-2">
                {currentWord.article && (
                  <span
                    className={`text-2xl sm:text-3xl font-bold ${
                      currentWord.article === 'der'
                        ? 'text-sky-600 dark:text-sky-400'
                        : currentWord.article === 'die'
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {currentWord.article}
                  </span>
                )}
                <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                  {currentWord.german}
                </h3>
              </div>

              {currentWord.ipa && (
                <p className="font-mono text-sm text-slate-400">{currentWord.ipa}</p>
              )}

              {currentWord.plural && currentWord.plural !== 'n/a' && (
                <div className="inline-flex items-center justify-center gap-1.5 text-xs text-slate-500 font-medium">
                  <span>Plural:</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{currentWord.plural}</span>
                  <AudioButton
                    id="flashcard-plural-audio-btn"
                    text={currentWord.plural.startsWith('die ') ? currentWord.plural : `die ${currentWord.plural}`}
                    size="xs"
                    variant="subtle"
                    title={`Plural anhören: „${currentWord.plural}“`}
                  />
                </div>
              )}

              <p className="text-xs text-slate-400 pt-4 flex items-center justify-center gap-1">
                <RotateCw className="w-3.5 h-3.5" />
                <span>Klicken, um die Übersetzung aufzudecken</span>
              </p>
            </div>
          ) : (
            /* BACK: English & Examples */
            <div className="space-y-4 animate-in fade-in duration-150">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Übersetzung (English)
                </span>
                <h4 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {currentWord.english.join(', ')}
                </h4>
              </div>

              {currentWord.examples[0] && (
                <div className="bg-slate-50 dark:bg-slate-800/60 p-3 rounded-lg text-left border-l-2 border-indigo-300 dark:border-indigo-600 border-y border-r border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3">
                  <div className="flex-1 space-y-1">
                    <p className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white">
                      „{currentWord.examples[0].german}“
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {currentWord.examples[0].english}
                    </p>
                  </div>
                  <AudioButton
                    id="flashcard-example-audio-btn"
                    text={currentWord.examples[0].german}
                    size="sm"
                    variant="subtle"
                    title="Beispielsatz anhören (Muttersprachler)"
                  />
                </div>
              )}

              {currentWord.mnemonicOrTip && (
                <p className="text-xs text-indigo-900 dark:text-indigo-200 bg-indigo-50 dark:bg-indigo-950/40 p-2.5 rounded-lg border border-indigo-200 dark:border-indigo-900 text-left">
                  💡 <strong>Tipp:</strong> {currentWord.mnemonicOrTip}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Card Footer Hint */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-400">
          Karte {currentIndex + 1} von {deck.length} • Klick zum Drehen
        </div>
      </div>

      {/* Mastery Action Buttons */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        <button
          id="flashcard-btn-review"
          type="button"
          onClick={() => handleNext(false)}
          className="py-3 px-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
        >
          <RotateCw className="w-4 h-4 text-rose-500" />
          <span>Noch üben</span>
        </button>

        <button
          id="flashcard-btn-mastered"
          type="button"
          onClick={() => handleNext(true)}
          className="py-3 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
        >
          <Check className="w-4 h-4" />
          <span>Gewusst!</span>
        </button>
      </div>
    </div>
  );
};
