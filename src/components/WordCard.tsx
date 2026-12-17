import React from 'react';
import { Star, ChevronRight, Layers, MessageSquare } from 'lucide-react';
import { GermanWord } from '../types';
import { getArticleBadgeClasses, getLevelBadgeColor, getPartOfSpeechInfo } from '../utils/germanUtils';
import { AudioButton } from './AudioButton';

interface WordCardProps {
  word: GermanWord;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onSelectWord: (word: GermanWord) => void;
}

export const WordCard: React.FC<WordCardProps> = ({
  word,
  isFavorite,
  onToggleFavorite,
  onSelectWord,
}) => {
  const articleClasses = getArticleBadgeClasses(word.article);
  const posInfo = getPartOfSpeechInfo(word.partOfSpeech);
  const levelClass = getLevelBadgeColor(word.level);

  const spokenWordText = word.article ? `${word.article} ${word.german}` : word.german;
  const primaryExample = word.examples && word.examples.length > 0 ? word.examples[0] : null;

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(word.id);
  };

  return (
    <div
      id={`word-card-${word.id}`}
      onClick={() => onSelectWord(word)}
      className="group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between hover:border-indigo-300 dark:hover:border-indigo-700 shadow-xs"
    >
      <div>
        {/* Top Badges & Favorite */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            {word.article && (
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wide border ${articleClasses.badge}`}
              >
                {word.article}
              </span>
            )}
            <span className={`text-xs font-medium px-2 py-0.5 rounded border ${posInfo.bg}`}>
              {posInfo.germanLabel}
            </span>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${levelClass}`}>
              {word.level}
            </span>
          </div>

          <button
            id={`fav-btn-${word.id}`}
            type="button"
            onClick={handleFavoriteClick}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            className="p-1.5 text-slate-400 hover:text-amber-500 transition-colors rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Star
              className={`w-4 h-4 ${
                isFavorite ? 'fill-amber-400 text-amber-500' : 'stroke-current'
              }`}
            />
          </button>
        </div>

        {/* German Word & Native Pronunciation Audio */}
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-baseline gap-2">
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

          {/* Native German Speaker Audio Button */}
          <AudioButton
            id={`audio-btn-${word.id}`}
            text={spokenWordText}
            size="sm"
            variant="subtle"
            title={`Aussprache von „${spokenWordText}“ anhören (Native Speaker)`}
          />
        </div>

        {/* Plural Form or Verb Principal Parts */}
        {word.plural && word.plural !== 'n/a' && (
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium mb-2">
            <span>Plural:</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">{word.plural}</span>
            <AudioButton
              id={`plural-audio-btn-${word.id}`}
              text={word.plural.startsWith('die ') ? word.plural : `die ${word.plural}`}
              size="xs"
              variant="subtle"
              title={`Plural-Aussprache anhören: „${word.plural}“`}
            />
          </div>
        )}

        {word.verbDetails && (
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-2 font-mono">
            {word.verbDetails.present3rd && `${word.verbDetails.present3rd}, `}
            {word.verbDetails.pastPrateritum && `${word.verbDetails.pastPrateritum}, `}
            {word.verbDetails.pastParticiple && (
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {word.verbDetails.auxiliary ? `${word.verbDetails.auxiliary === 'sein' ? 'ist' : 'hat'} ${word.verbDetails.pastParticiple}` : word.verbDetails.pastParticiple}
              </span>
            )}
          </p>
        )}

        {word.prepositionCase && (
          <div className="mb-2">
            <span className="inline-block text-xs font-semibold px-2 py-0.5 rounded bg-sky-50 text-sky-800 border border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800">
              +{word.prepositionCase.toUpperCase()}
            </span>
          </div>
        )}

        {/* English Translations */}
        <p className="text-sm text-slate-700 dark:text-slate-300 font-medium line-clamp-2 mb-3">
          {word.english.join(', ')}
        </p>

        {/* Compound pill tag if any */}
        {word.compoundParts && word.compoundParts.length > 0 && (
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-3">
            <Layers className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">
              {word.compoundParts.map((p) => p.part).join(' + ')}
            </span>
          </div>
        )}

        {/* Dedicated Example Sentence with English Translation */}
        {primaryExample && (
          <div
            id={`example-box-${word.id}`}
            className="mb-3 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 text-xs"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 space-y-1">
                <p className="font-medium text-slate-800 dark:text-slate-200 leading-snug">
                  „{primaryExample.german}“
                </p>
                <p className="text-slate-500 dark:text-slate-400 text-[11px] leading-snug">
                  {primaryExample.english}
                </p>
              </div>
              <AudioButton
                id={`audio-ex-btn-${word.id}`}
                text={primaryExample.german}
                size="xs"
                variant="ghost"
                title="Beispielsatz anhören (Native Speaker)"
              />
            </div>
          </div>
        )}
      </div>

      {/* Footer Details Callout */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        {word.partOfSpeech === 'noun' || Boolean(word.article) ? (
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
            Deklination (4 Fälle)
          </span>
        ) : word.partOfSpeech === 'verb' ? (
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            Konjugationstabelle
          </span>
        ) : (
          <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
            Grammatik &amp; Details
          </span>
        )}
        <div className="flex items-center gap-1 text-[11px] font-medium text-slate-400 dark:text-slate-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
          <span>Öffnen</span>
          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </div>
    </div>
  );
};
