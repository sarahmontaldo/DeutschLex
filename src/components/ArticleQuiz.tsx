import React, { useState, useEffect } from 'react';
import { RotateCw, CheckCircle2, XCircle, Flame, Award, Lightbulb, ArrowRight } from 'lucide-react';
import { GermanWord, Article } from '../types';
import { StudyStats } from '../utils/germanUtils';
import { AudioButton } from './AudioButton';

interface ArticleQuizProps {
  words: GermanWord[];
  stats: StudyStats;
  onUpdateStats: (newStats: Partial<StudyStats>) => void;
}

export const ArticleQuiz: React.FC<ArticleQuizProps> = ({
  words,
  stats,
  onUpdateStats,
}) => {
  // Only nouns with a valid article
  const nounList = React.useMemo(() => {
    return words.filter((w) => w.partOfSpeech === 'noun' && w.article && ['der', 'die', 'das'].includes(w.article));
  }, [words]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<Article | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [streak, setStreak] = useState(0);
  const [sessionScore, setSessionScore] = useState({ correct: 0, total: 0 });
  const [showHint, setShowHint] = useState(true);

  // Shuffle or advance
  const currentWord: GermanWord | undefined = nounList[currentIndex % nounList.length];

  const handleSelectArticle = (article: Article) => {
    if (isAnswered || !currentWord) return;

    const isCorrect = article === currentWord.article;
    setSelectedAnswer(article);
    setIsAnswered(true);

    const newCorrect = isCorrect ? sessionScore.correct + 1 : sessionScore.correct;
    const newTotal = sessionScore.total + 1;
    setSessionScore({ correct: newCorrect, total: newTotal });

    if (isCorrect) {
      setStreak((prev) => prev + 1);
    } else {
      setStreak(0);
    }

    onUpdateStats({
      quizTotal: stats.quizTotal + 1,
      quizCorrect: isCorrect ? stats.quizCorrect + 1 : stats.quizCorrect,
    });
  };

  const handleNextWord = () => {
    setSelectedAnswer(null);
    setIsAnswered(false);
    setCurrentIndex((prev) => (prev + 1) % nounList.length);
  };

  if (!currentWord) {
    return (
      <div className="p-8 text-center text-slate-500">
        Keine Substantive für das Quiz gefunden.
      </div>
    );
  }

  const isCorrect = selectedAnswer === currentWord.article;

  return (
    <div id="article-quiz-section" className="max-w-xl mx-auto py-4">
      {/* Quiz Header & Stats */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Artikel-Trainer
            </span>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Der, Die oder Das?
            </h2>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold">
            {streak > 1 && (
              <div className="flex items-center gap-1 text-indigo-700 bg-indigo-50 dark:bg-indigo-950/60 dark:text-indigo-300 px-2.5 py-1 rounded-full border border-indigo-200 dark:border-indigo-800">
                <Flame className="w-3.5 h-3.5 fill-indigo-500 text-indigo-500" />
                <span>{streak} Streak!</span>
              </div>
            )}
            <div className="text-slate-600 dark:text-slate-400">
              Richtig:{' '}
              <span className="text-slate-900 dark:text-white font-bold">
                {sessionScore.correct} / {sessionScore.total}
              </span>
            </div>
          </div>
        </div>

        {/* Noun Card */}
        <div className="text-center py-6 px-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200/80 dark:border-slate-800 mb-6 relative">
          <div className="absolute top-3 right-3">
            <AudioButton
              id="quiz-audio-btn"
              text={isAnswered ? `${currentWord.article} ${currentWord.german}` : currentWord.german}
              size="sm"
              variant="subtle"
              title="Aussprache anhören (Muttersprachler)"
            />
          </div>

          <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 mb-2">
            Level {currentWord.level} • {currentWord.category}
          </span>

          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              {isAnswered ? (
                <span
                  className={
                    currentWord.article === 'der'
                      ? 'text-sky-600 dark:text-sky-400'
                      : currentWord.article === 'die'
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-emerald-600 dark:text-emerald-400'
                  }
                >
                  {currentWord.article}{' '}
                </span>
              ) : (
                <span className="text-slate-300 dark:text-slate-600 font-sans mr-1">___ </span>
              )}
              {currentWord.german}
            </span>
          </div>

          {currentWord.plural && (
            <div className="inline-flex items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <span>Plural:</span>
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {currentWord.plural}
              </span>
              <AudioButton
                id="quiz-plural-audio-btn"
                text={currentWord.plural.startsWith('die ') ? currentWord.plural : `die ${currentWord.plural}`}
                size="xs"
                variant="subtle"
                title={`Plural anhören: „${currentWord.plural}“`}
              />
            </div>
          )}

          {/* Dedicated Dual Audio Bar for Singular and Plural */}
          <div className="flex items-center justify-center gap-2 mt-3 pt-3 border-t border-slate-200/70 dark:border-slate-700/70 flex-wrap">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs shadow-2xs">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Singular:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {isAnswered ? `${currentWord.article} ${currentWord.german}` : currentWord.german}
              </span>
              <AudioButton
                id="quiz-singular-bar-audio-btn"
                text={isAnswered ? `${currentWord.article} ${currentWord.german}` : currentWord.german}
                size="xs"
                variant="subtle"
                title={`Singular-Aussprache anhören: „${isAnswered ? `${currentWord.article} ` : ''}${currentWord.german}“`}
              />
            </div>

            {currentWord.plural && currentWord.plural !== 'n/a' && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs shadow-2xs">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Plural:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {currentWord.plural}
                </span>
                <AudioButton
                  id="quiz-plural-bar-audio-btn"
                  text={currentWord.plural.startsWith('die ') ? currentWord.plural : `die ${currentWord.plural}`}
                  size="xs"
                  variant="subtle"
                  title={`Plural-Aussprache anhören: „${currentWord.plural}“`}
                />
              </div>
            )}
          </div>

          {/* Translation clue */}
          <div className="mt-3">
            <button
              id="quiz-toggle-hint"
              type="button"
              onClick={() => setShowHint(!showHint)}
              className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-300 underline underline-offset-2"
            >
              {showHint ? `Bedeutung: "${currentWord.english.join(', ')}"` : 'Hinweis anzeigen'}
            </button>
          </div>
        </div>

        {/* 3 Large Action Buttons: der, die, das */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
          {/* DER */}
          <button
            id="quiz-btn-der"
            type="button"
            disabled={isAnswered}
            onClick={() => handleSelectArticle('der')}
            className={`py-4 sm:py-5 px-3 rounded-xl font-bold text-lg sm:text-xl border-2 transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
              isAnswered
                ? currentWord.article === 'der'
                  ? 'bg-sky-500 text-white border-sky-500 shadow-md scale-102'
                  : selectedAnswer === 'der'
                  ? 'bg-rose-100 text-rose-800 border-rose-300 opacity-60'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-400 border-transparent opacity-40'
                : 'bg-sky-50 text-sky-800 border-sky-200 hover:bg-sky-100 hover:border-sky-400 hover:scale-[1.02] dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-900'
            }`}
          >
            <span className="text-xl sm:text-2xl">der</span>
            <span className="text-[11px] font-normal tracking-wide opacity-80">Maskulin</span>
          </button>

          {/* DIE */}
          <button
            id="quiz-btn-die"
            type="button"
            disabled={isAnswered}
            onClick={() => handleSelectArticle('die')}
            className={`py-4 sm:py-5 px-3 rounded-xl font-bold text-lg sm:text-xl border-2 transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
              isAnswered
                ? currentWord.article === 'die'
                  ? 'bg-rose-500 text-white border-rose-500 shadow-md scale-102'
                  : selectedAnswer === 'die'
                  ? 'bg-rose-100 text-rose-800 border-rose-300 opacity-60'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-400 border-transparent opacity-40'
                : 'bg-rose-50 text-rose-800 border-rose-200 hover:bg-rose-100 hover:border-rose-400 hover:scale-[1.02] dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-900'
            }`}
          >
            <span className="text-xl sm:text-2xl">die</span>
            <span className="text-[11px] font-normal tracking-wide opacity-80">Feminin</span>
          </button>

          {/* DAS */}
          <button
            id="quiz-btn-das"
            type="button"
            disabled={isAnswered}
            onClick={() => handleSelectArticle('das')}
            className={`py-4 sm:py-5 px-3 rounded-xl font-bold text-lg sm:text-xl border-2 transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
              isAnswered
                ? currentWord.article === 'das'
                  ? 'bg-emerald-500 text-white border-emerald-500 shadow-md scale-102'
                  : selectedAnswer === 'das'
                  ? 'bg-rose-100 text-rose-800 border-rose-300 opacity-60'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-400 border-transparent opacity-40'
                : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100 hover:border-emerald-400 hover:scale-[1.02] dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900'
            }`}
          >
            <span className="text-xl sm:text-2xl">das</span>
            <span className="text-[11px] font-normal tracking-wide opacity-80">Neutrum</span>
          </button>
        </div>

        {/* Feedback & Mnemonic Section */}
        {isAnswered && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div
              className={`p-4 rounded-xl border flex items-start gap-3 ${
                isCorrect
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900 text-rose-900 dark:text-rose-200'
              }`}
            >
              {isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div className="text-sm flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="font-bold block">
                    {isCorrect ? 'Ausgezeichnet! Richtig!' : `Nicht ganz! Es heißt: ${currentWord.article} ${currentWord.german}`}
                  </span>
                  <div className="flex items-center gap-1.5 self-start sm:self-auto shrink-0">
                    <AudioButton
                      id="quiz-feedback-singular-audio"
                      text={`${currentWord.article} ${currentWord.german}`}
                      size="xs"
                      variant="pill"
                      label="Singular"
                      title={`Singular anhören: „${currentWord.article} ${currentWord.german}“`}
                    />
                    {currentWord.plural && currentWord.plural !== 'n/a' && (
                      <AudioButton
                        id="quiz-feedback-plural-audio"
                        text={currentWord.plural.startsWith('die ') ? currentWord.plural : `die ${currentWord.plural}`}
                        size="xs"
                        variant="pill"
                        label="Plural"
                        title={`Plural anhören: „${currentWord.plural}“`}
                      />
                    )}
                  </div>
                </div>
                {currentWord.mnemonicOrTip && (
                  <p className="mt-1 text-xs opacity-90">{currentWord.mnemonicOrTip}</p>
                )}
                {currentWord.examples[0] && (
                  <div className="mt-2 pt-2 border-t border-black/10 dark:border-white/10 flex items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <p className="text-xs font-medium">„{currentWord.examples[0].german}“</p>
                      <p className="text-[11px] opacity-80">{currentWord.examples[0].english}</p>
                    </div>
                    <AudioButton
                      id="quiz-example-audio-btn"
                      text={currentWord.examples[0].german}
                      size="xs"
                      variant="ghost"
                      title="Beispielsatz anhören (Muttersprachler)"
                    />
                  </div>
                )}
              </div>
            </div>

            <button
              id="quiz-next-btn"
              type="button"
              onClick={handleNextWord}
              className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2 text-sm shadow-sm transition-all cursor-pointer"
            >
              <span>Nächstes Wort</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
