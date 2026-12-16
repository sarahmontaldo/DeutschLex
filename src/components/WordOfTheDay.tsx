import React from 'react';
import { Sparkles, ChevronRight } from 'lucide-react';
import { GermanWord } from '../types';
import { AudioButton } from './AudioButton';

interface WordOfTheDayProps {
  word: GermanWord;
  onSelectWord: (word: GermanWord) => void;
  className?: string;
}

export const WordOfTheDay: React.FC<WordOfTheDayProps> = ({
  word,
  onSelectWord,
  className = '',
}) => {
  const spokenWordText = word.article ? `${word.article} ${word.german}` : word.german;
  const primaryExample = word.examples && word.examples.length > 0 ? word.examples[0] : null;

  return (
    <div
      id="word-of-the-day-box"
      onClick={() => onSelectWord(word)}
      className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl relative overflow-hidden group cursor-pointer hover:border-indigo-300 dark:hover:border-indigo-700 transition-all shadow-xs p-4 sm:p-4.5 ${className}`}
    >
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-indigo-600 to-sky-500" />

      {/* Header */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wide uppercase text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 px-2 py-0.5 rounded">
          <Sparkles className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
          Wort des Tages
        </span>
        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
          Level {word.level}
        </span>
      </div>

      {/* Main Word & Speaker */}
      <div className="flex items-baseline justify-between gap-2 mb-1.5">
        <div className="flex items-baseline gap-1.5 flex-wrap">
          {word.article && (
            <span
              className={`text-base font-bold ${
                word.article === 'der'
                  ? 'text-sky-600 dark:text-sky-400'
                  : word.article === 'die'
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {word.article}
            </span>
          )}
          <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {word.german}
          </h3>
        </div>

        <AudioButton
          id="wotd-speak-btn"
          text={spokenWordText}
          size="sm"
          variant="subtle"
          title="Aussprache anhören (Native Speaker)"
        />
      </div>

      {/* English meaning */}
      <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2 line-clamp-1">
        {word.english.join(', ')}
      </p>

      {/* Plural if noun */}
      {word.plural && word.plural !== 'n/a' && (
        <div className="flex items-center justify-between gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-3 bg-slate-50 dark:bg-slate-800/50 px-2 py-1 rounded">
          <span>
            Plural: <span className="font-semibold text-slate-700 dark:text-slate-300">{word.plural}</span>
          </span>
          <AudioButton
            id="wotd-plural-audio-btn"
            text={word.plural.startsWith('die ') ? word.plural : `die ${word.plural}`}
            size="xs"
            variant="subtle"
            title={`Plural anhören: „${word.plural}“`}
          />
        </div>
      )}

      {/* Primary example sentence */}
      {primaryExample && (
        <div
          id="wotd-example-box"
          className="mb-3 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 text-left"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs font-medium text-slate-800 dark:text-slate-200 leading-snug">
              „{primaryExample.german}“
            </p>
            <AudioButton
              id="wotd-example-audio-btn"
              text={primaryExample.german}
              size="sm"
              variant="subtle"
              title="Beispielsatz anhören"
            />
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-tight">
            {primaryExample.english}
          </p>
        </div>
      )}

      {/* Tip / mnemonic */}
      {word.mnemonicOrTip && (
        <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-3 line-clamp-2">
          💡 <span className="text-slate-600 dark:text-slate-300">{word.mnemonicOrTip}</span>
        </p>
      )}

      {/* Footer link to detail modal */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-700 dark:group-hover:text-indigo-300">
        <span>Grammatik &amp; Details</span>
        <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
      </div>
    </div>
  );
};
