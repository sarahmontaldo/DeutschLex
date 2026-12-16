import React, { useState } from 'react';
import {
  X,
  Volume2,
  Star,
  BookOpen,
  Sparkles,
  Layers,
  Lightbulb,
  Check,
  Table,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { GermanWord, GrammarExplanation } from '../types';
import {
  getArticleBadgeClasses,
  getLevelBadgeColor,
  getPartOfSpeechInfo,
  speakGerman,
} from '../utils/germanUtils';
import { AudioButton } from './AudioButton';
import { NounDeclensionCard } from './NounDeclensionCard';
import { VerbConjugationTable } from './VerbConjugationTable';

interface WordDetailModalProps {
  word: GermanWord | null;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
}

export const WordDetailModal: React.FC<WordDetailModalProps> = ({
  word,
  isFavorite,
  onClose,
  onToggleFavorite,
}) => {
  const [grammarData, setGrammarData] = useState<GrammarExplanation | null>(null);
  const [loadingGrammar, setLoadingGrammar] = useState(false);
  const [grammarError, setGrammarError] = useState<string | null>(null);

  if (!word) return null;

  const articleClasses = getArticleBadgeClasses(word.article);
  const posInfo = getPartOfSpeechInfo(word.partOfSpeech);
  const levelClass = getLevelBadgeColor(word.level);

  const handleSpeakWord = () => {
    const text = word.article ? `${word.article} ${word.german}` : word.german;
    speakGerman(text);
  };

  const handleSpeakSentence = (sentence: string) => {
    speakGerman(sentence);
  };

  const handleFetchGrammar = async () => {
    if (grammarData || loadingGrammar) return;
    setLoadingGrammar(true);
    setGrammarError(null);

    try {
      const res = await fetch('/api/dictionary/explain-grammar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word: word.german }),
      });

      if (!res.ok) {
        throw new Error('Could not fetch grammar details');
      }

      const data = await res.json();
      if (data.result) {
        setGrammarData(data.result);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (err: any) {
      setGrammarError(err.message || 'Grammar explanation unavailable at the moment');
    } finally {
      setLoadingGrammar(false);
    }
  };

  return (
    <div
      id="word-detail-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="word-detail-modal-container"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close & Favorite Top Bar */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 flex-wrap">
            {word.article && (
              <span
                className={`text-xs font-bold px-2.5 py-0.5 rounded uppercase tracking-wider border ${articleClasses.badge}`}
              >
                {articleClasses.label}
              </span>
            )}
            <span className={`text-xs font-medium px-2.5 py-0.5 rounded border ${posInfo.bg}`}>
              {posInfo.germanLabel} ({posInfo.label})
            </span>
            <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${levelClass}`}>
              CEFR {word.level}
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              {word.category}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              id="modal-fav-btn"
              type="button"
              onClick={() => onToggleFavorite(word.id)}
              className="p-2 text-slate-400 hover:text-amber-500 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={isFavorite ? 'Aus Favoriten entfernen' : 'Zu Favoriten hinzufügen'}
            >
              <Star
                className={`w-5 h-5 ${
                  isFavorite ? 'fill-amber-400 text-amber-500' : 'stroke-current'
                }`}
              />
            </button>
            <button
              id="modal-close-btn"
              type="button"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Word Title & Pronunciation */}
        <div className="border-b border-slate-200 dark:border-slate-800 pb-5 mb-5">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              {word.german}
              {word.article && (
                <span className="text-xl sm:text-2xl font-medium text-slate-500 dark:text-slate-400">
                  , {word.article}
                </span>
              )}
            </h1>

            <AudioButton
              id="modal-speak-btn"
              text={word.article ? `${word.article} ${word.german}` : word.german}
              size="md"
              variant="pill"
              label={word.article ? `Singular (${word.article} ${word.german})` : 'Aussprache'}
              title="Singular anhören (Muttersprachler)"
            />
          </div>

          <div className="flex items-center gap-4 mt-2.5 text-sm text-slate-600 dark:text-slate-300 flex-wrap">
            {word.plural && word.plural !== 'n/a' && (
              <span className="inline-flex items-center gap-2 font-medium">
                <span className="text-xs text-slate-500 dark:text-slate-400">Plural:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  {word.plural.startsWith('die ') ? word.plural : `die ${word.plural}`}
                </span>
                <AudioButton
                  id="modal-plural-speak-btn"
                  text={word.plural.startsWith('die ') ? word.plural : `die ${word.plural}`}
                  size="sm"
                  variant="pill"
                  label="Plural"
                  title={`Plural anhören: „${word.plural.startsWith('die ') ? word.plural : `die ${word.plural}`}“`}
                />
              </span>
            )}
            {word.partOfSpeech === 'verb' && word.verbDetails && (
              <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-600 dark:text-slate-400">
                <span>
                  {word.german} · {word.verbDetails.present3rd || ''} · {word.verbDetails.pastPrateritum || ''} · {word.verbDetails.pastParticiple || ''}
                </span>
                <AudioButton
                  id="modal-verb-forms-speak-btn"
                  text={`${word.german}. ${word.verbDetails.present3rd || ''}. ${word.verbDetails.pastPrateritum || ''}. ${word.verbDetails.pastParticiple || ''}`}
                  size="xs"
                  variant="subtle"
                  title="Stammformen anhören"
                />
              </span>
            )}
            {word.ipa && (
              <span className="font-mono bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-xs text-slate-500">
                {word.ipa}
              </span>
            )}
          </div>
        </div>

        {/* English Translations & Definition */}
        <div className="space-y-5 mb-6">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
              Bedeutung & Übersetzung (English)
            </h4>
            <div className="space-y-2">
              {word.english.map((trans, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span className="w-5 h-5 shrink-0 bg-slate-100 dark:bg-slate-800 rounded text-xs font-bold flex items-center justify-center text-slate-500">
                    {idx + 1}
                  </span>
                  <span className="text-slate-900 dark:text-slate-100 font-medium text-sm">
                    {trans}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {word.definitionDe && (
            <div className="bg-slate-50 dark:bg-slate-800/50 p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300">
              <span className="font-semibold text-slate-900 dark:text-slate-100">Definition: </span>
              {word.definitionDe}
            </div>
          )}

          {/* Declension Table for Nouns (Exactly styled matching the reference) */}
          {(word.partOfSpeech === 'noun' || Boolean(word.article)) && (
            <NounDeclensionCard word={word} />
          )}

          {/* Conjugation Table for Verbs */}
          {word.partOfSpeech === 'verb' && (
            <VerbConjugationTable word={word} />
          )}

          {/* Preposition Case */}
          {word.prepositionCase && (
            <div className="p-3.5 rounded-lg bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900 text-sm">
              <span className="font-bold text-sky-800 dark:text-sky-300">
                Kasus / Case:{' '}
              </span>
              <span className="font-semibold uppercase tracking-wider text-sky-900 dark:text-sky-200">
                +{word.prepositionCase}
              </span>
              {word.prepositionCase === 'wechselpräposition' && (
                <p className="text-xs text-sky-700 dark:text-sky-400 mt-1">
                  Wohin? (Direction/movement) → Akkusativ | Wo? (Location/position) → Dativ
                </p>
              )}
            </div>
          )}

          {/* Compound Breakdown */}
          {word.compoundParts && word.compoundParts.length > 0 && (
            <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                <Layers className="w-4 h-4 text-indigo-600" />
                <span>Zusammengesetztes Nomen (Compound Breakdown)</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {word.compoundParts.map((item, idx) => (
                  <React.Fragment key={idx}>
                    <div className="bg-white dark:bg-slate-800 px-3 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-xs shadow-xs">
                      <span className="font-bold text-slate-900 dark:text-slate-100">{item.part}</span>
                      <span className="text-slate-500 block text-[11px]">{item.meaning}</span>
                    </div>
                    {idx < word.compoundParts!.length - 1 && (
                      <span className="text-slate-400 font-bold">+</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          {/* Example Sentences */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
              Beispielsätze (Context Examples)
            </h4>
            <div className="space-y-2.5">
              {word.examples.map((ex, idx) => (
                <div
                  key={idx}
                  className="border-l-2 border-indigo-200 dark:border-indigo-700 pl-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/40 rounded-r-lg flex items-start justify-between gap-3 group transition-colors"
                >
                  <div className="text-sm flex-1">
                    <p className="font-medium text-slate-800 dark:text-slate-100 mb-0.5">
                      „{ex.german}“
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 text-xs">{ex.english}</p>
                  </div>
                  <AudioButton
                    id={`speak-example-${idx}`}
                    text={ex.german}
                    size="sm"
                    variant="subtle"
                    title="Beispielsatz anhören (Native Speaker)"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Mnemonic or Memory Rule - Executive Indigo Highlight Banner */}
          {word.mnemonicOrTip && (
            <div className="bg-indigo-900 text-white rounded-xl p-5 shadow-sm relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center gap-2 text-indigo-300 text-xs font-semibold mb-1.5">
                <Lightbulb className="w-4 h-4 text-indigo-300 shrink-0" />
                <span>LERNTIPP &amp; REGEL</span>
              </div>
              <p className="text-xs sm:text-sm text-indigo-100 leading-relaxed">
                {word.mnemonicOrTip}
              </p>
            </div>
          )}

          {/* Synonyms & Antonyms */}
          {(word.synonyms?.length || word.antonyms?.length) ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
              {word.synonyms && word.synonyms.length > 0 && (
                <div>
                  <span className="font-semibold text-slate-500 block mb-1">Synonyme:</span>
                  <div className="flex flex-wrap gap-1">
                    {word.synonyms.map((s, i) => (
                      <span key={i} className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded text-slate-700 dark:text-slate-300">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {word.antonyms && word.antonyms.length > 0 && (
                <div>
                  <span className="font-semibold text-slate-500 block mb-1">Gegenteile (Antonyms):</span>
                  <div className="flex flex-wrap gap-1">
                    {word.antonyms.map((a, i) => (
                      <span key={i} className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded text-slate-700 dark:text-slate-300">
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </div>

        {/* AI Grammar & Declension Breakdown */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
          {!grammarData ? (
            <button
              id="fetch-grammar-btn"
              type="button"
              onClick={handleFetchGrammar}
              disabled={loadingGrammar}
              className="w-full py-2.5 px-4 rounded-md border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/80 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-all shadow-xs"
            >
              <Table className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              {loadingGrammar ? (
                <span>Analysiere Grammatik & Deklination/Konjugation...</span>
              ) : (
                <span>Vollständige Grammatik- und Formentabelle anzeigen</span>
              )}
            </button>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Table className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  {grammarData.title}
                </h4>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded border border-slate-200 dark:border-slate-700">
                {grammarData.summary}
              </p>

              {/* Grammar Tables */}
              {grammarData.tables.map((tbl, idx) => (
                <div key={idx} className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-lg">
                  <div className="bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
                    {tbl.heading}
                  </div>
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-700">
                      <tr>
                        {tbl.columns.map((col, cIdx) => (
                          <th key={cIdx} className="p-2 font-semibold text-slate-600 dark:text-slate-300">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {tbl.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                          {row.map((cell, cellIdx) => (
                            <td key={cellIdx} className="p-2 font-mono text-slate-700 dark:text-slate-300">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}

              {grammarData.keyNotes.length > 0 && (
                <ul className="text-xs space-y-1 list-disc list-inside text-slate-600 dark:text-slate-400">
                  {grammarData.keyNotes.map((note, nIdx) => (
                    <li key={nIdx}>{note}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {grammarError && (
            <p className="text-xs text-rose-500 mt-2 text-center">{grammarError}</p>
          )}
        </div>
      </div>
    </div>
  );
};
