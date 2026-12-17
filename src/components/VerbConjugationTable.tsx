import React, { useState } from 'react';
import { Sparkles, Layers, BookOpen } from 'lucide-react';
import { GermanWord } from '../types';
import { getVerbConjugation, VerbConjugation, ConjugationRow } from '../utils/germanGrammar';
import { AudioButton } from './AudioButton';

interface VerbConjugationTableProps {
  word: GermanWord;
  className?: string;
  showTitle?: boolean;
}

type TenseTab =
  | 'praesens'
  | 'praeteritum'
  | 'perfekt'
  | 'plusquamperfekt'
  | 'futur1'
  | 'konjunktiv2'
  | 'imperativ'
  | 'all';

export const VerbConjugationTable: React.FC<VerbConjugationTableProps> = ({
  word,
  className = '',
  showTitle = true,
}) => {
  const [activeTab, setActiveTab] = useState<TenseTab>('praesens');

  const conjugation: VerbConjugation | null = getVerbConjugation(word);

  if (!conjugation) {
    return null;
  }

  const imp = conjugation.imperativ;

  const renderConjugationList = (rows: ConjugationRow[], tenseName: string) => (
    <div className="space-y-1.5 font-sans text-sm">
      {rows.map((row, idx) => (
        <div
          key={idx}
          className="flex items-center justify-between py-1.5 px-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
        >
          <div className="flex items-baseline gap-2">
            <span className="text-slate-500 dark:text-slate-400 font-serif italic text-xs w-20 sm:w-24 shrink-0">
              {row.pronoun}
            </span>
            <span className="text-slate-900 dark:text-slate-100 font-mono text-sm">
              <strong className="font-bold text-slate-900 dark:text-white">
                {row.stem}
              </strong>
              {row.ending && (
                <span className="text-rose-600 dark:text-rose-400 font-bold">
                  {row.ending}
                </span>
              )}
              {row.reflexive && (
                <span className="text-amber-600 dark:text-amber-400 font-semibold ml-1.5">
                  {row.reflexive}
                </span>
              )}
              {row.complement && (
                <span className="text-slate-700 dark:text-slate-200 ml-1.5">
                  {row.complement}
                </span>
              )}
              {row.particle && (
                <span className="text-indigo-600 dark:text-indigo-400 font-semibold ml-1.5">
                  {row.particle}
                </span>
              )}
            </span>
          </div>

          <AudioButton
            id={`audio-conj-${tenseName}-${idx}`}
            text={row.fullText}
            size="xs"
            variant="ghost"
            title={`${row.pronoun} ${tenseName} anhören`}
          />
        </div>
      ))}
    </div>
  );

  return (
    <div
      id="verb-conjugation-container"
      className={`bg-white dark:bg-slate-900/90 rounded-xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs ${className}`}
    >
      {/* Title & Characteristics */}
      <div className="border-b border-slate-100 dark:border-slate-800/80 pb-3 mb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          {showTitle && (
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                Konjugationstabelle: {conjugation.infinitive}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Formen über alle Personen und Zeiten (Präsens, Präteritum, Perfekt etc.)
              </p>
            </div>
          )}

          {/* Verb Characteristics Badges */}
          <div className="flex items-center gap-2 flex-wrap text-[11px]">
            <span className="px-2 py-0.5 rounded-md font-semibold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60">
              Hilfsverb: {conjugation.auxiliary}
            </span>
            {conjugation.isSeparable && (
              <span className="px-2 py-0.5 rounded-md font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60">
                Trennbar ({conjugation.separablePrefix}-)
              </span>
            )}
            {!conjugation.verified && (
              <span
                className="px-2 py-0.5 rounded-md font-semibold bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200/60 dark:border-rose-800/60"
                title="Nicht im geprüften Verbverzeichnis: Formen nach Regeln erzeugt"
              >
                Regelbasiert, ungeprüft
              </span>
            )}
            {conjugation.isReflexive && (
              <span className="px-2 py-0.5 rounded-md font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/60">
                Reflexiv (sich)
              </span>
            )}
          </div>
        </div>

        {conjugation.notes.length > 0 && (
          <ul className="mt-3 space-y-1 text-[11px] text-slate-600 dark:text-slate-400 list-disc pl-4">
            {conjugation.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        )}

        {/* Tense Navigation Tabs */}
        <div className="flex items-center gap-1 mt-3 overflow-x-auto pb-1 scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab('praesens')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'praesens'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Präsens (Gegenwart)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('praeteritum')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'praeteritum'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Präteritum (Vergangenheit)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('perfekt')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'perfekt'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Perfekt ({conjugation.auxiliary})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('futur1')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'futur1'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Futur I (Zukunft)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('konjunktiv2')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'konjunktiv2'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Konjunktiv II
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('imperativ')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'imperativ'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Imperativ
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === 'all'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Alle Zeiten
          </button>
        </div>
      </div>

      {/* Active Tab View */}
      {activeTab === 'praesens' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1 border-b border-indigo-100 dark:border-indigo-950/40">
            <h4 className="text-base font-bold text-indigo-700 dark:text-indigo-400">
              Präsens (Present Tense)
            </h4>
            <AudioButton
              id="audio-tense-praesens"
              text={conjugation.praesens.map((r) => r.fullText).join('. ')}
              size="sm"
              variant="subtle"
              label="Ganze Zeitform hören"
              title="Präsens vollständig abspielen"
            />
          </div>
          {renderConjugationList(conjugation.praesens, 'Präsens')}
        </div>
      )}

      {activeTab === 'praeteritum' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1 border-b border-indigo-100 dark:border-indigo-950/40">
            <h4 className="text-base font-bold text-indigo-700 dark:text-indigo-400">
              Präteritum (Simple Past / Imperfekt)
            </h4>
            <AudioButton
              id="audio-tense-praeteritum"
              text={conjugation.praeteritum.map((r) => r.fullText).join('. ')}
              size="sm"
              variant="subtle"
              label="Ganze Zeitform hören"
              title="Präteritum vollständig abspielen"
            />
          </div>
          {renderConjugationList(conjugation.praeteritum, 'Präteritum')}
        </div>
      )}

      {activeTab === 'perfekt' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1 border-b border-indigo-100 dark:border-indigo-950/40">
            <div>
              <h4 className="text-base font-bold text-indigo-700 dark:text-indigo-400">
                Perfekt (Vollendete Gegenwart)
              </h4>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Gebildet mit Hilfsverb <strong className="text-indigo-600 dark:text-indigo-400">{conjugation.auxiliary}</strong> + Partizip II
              </span>
            </div>
            <AudioButton
              id="audio-tense-perfekt"
              text={conjugation.perfekt.map((r) => r.fullText).join('. ')}
              size="sm"
              variant="subtle"
              label="Ganze Zeitform hören"
              title="Perfekt vollständig abspielen"
            />
          </div>
          {renderConjugationList(conjugation.perfekt, 'Perfekt')}
        </div>
      )}

      {activeTab === 'futur1' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1 border-b border-indigo-100 dark:border-indigo-950/40">
            <h4 className="text-base font-bold text-indigo-700 dark:text-indigo-400">
              Futur I (Zukunft)
            </h4>
            <AudioButton
              id="audio-tense-futur1"
              text={conjugation.futur1.map((r) => r.fullText).join('. ')}
              size="sm"
              variant="subtle"
              label="Ganze Zeitform hören"
              title="Futur I vollständig abspielen"
            />
          </div>
          {renderConjugationList(conjugation.futur1, 'Futur I')}
        </div>
      )}

      {activeTab === 'konjunktiv2' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1 border-b border-indigo-100 dark:border-indigo-950/40">
            <div>
              <h4 className="text-base font-bold text-indigo-700 dark:text-indigo-400">
                Konjunktiv II (Höflichkeit &amp; Möglichkeit)
              </h4>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Wünsche, Hypothesen und höfliche Bitten
              </span>
            </div>
            <AudioButton
              id="audio-tense-konjunktiv2"
              text={conjugation.konjunktiv2.map((r) => r.fullText).join('. ')}
              size="sm"
              variant="subtle"
              label="Ganze Zeitform hören"
              title="Konjunktiv II vollständig abspielen"
            />
          </div>
          {renderConjugationList(conjugation.konjunktiv2, 'Konjunktiv II')}
        </div>
      )}

      {activeTab === 'imperativ' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1 border-b border-indigo-100 dark:border-indigo-950/40">
            <h4 className="text-base font-bold text-indigo-700 dark:text-indigo-400">
              Imperativ (Befehlsform)
            </h4>
          </div>

          {imp ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-slate-500 text-xs block font-serif italic">du (informell)</span>
                <span className="font-bold text-slate-900 dark:text-white text-base">
                  {imp.du}
                </span>
              </div>
              <AudioButton
                id="audio-imp-du"
                text={imp.du}
                size="sm"
                variant="subtle"
                title="Imperativ du anhören"
              />
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-slate-500 text-xs block font-serif italic">ihr (Gruppe)</span>
                <span className="font-bold text-slate-900 dark:text-white text-base">
                  {imp.ihr}
                </span>
              </div>
              <AudioButton
                id="audio-imp-ihr"
                text={imp.ihr}
                size="sm"
                variant="subtle"
                title="Imperativ ihr anhören"
              />
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-slate-500 text-xs block font-serif italic">Sie (Höflichkeitsform)</span>
                <span className="font-bold text-slate-900 dark:text-white text-base">
                  {imp.Sie}
                </span>
              </div>
              <AudioButton
                id="audio-imp-sie"
                text={imp.Sie}
                size="sm"
                variant="subtle"
                title="Imperativ Sie anhören"
              />
            </div>
          </div>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">Kein Imperativ.</p>
          )}
        </div>
      )}

      {/* All Tenses Multi-Grid Overview */}
      {activeTab === 'all' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
          {/* Präsens */}
          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-2 pb-1 border-b border-slate-200 dark:border-slate-700">
              <span className="font-bold text-xs uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                Präsens
              </span>
              <AudioButton
                id="all-audio-praesens"
                text={conjugation.praesens.map((r) => r.fullText).join('. ')}
                size="xs"
                variant="ghost"
              />
            </div>
            {renderConjugationList(conjugation.praesens, 'Präsens')}
          </div>

          {/* Präteritum */}
          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-2 pb-1 border-b border-slate-200 dark:border-slate-700">
              <span className="font-bold text-xs uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                Präteritum
              </span>
              <AudioButton
                id="all-audio-praeteritum"
                text={conjugation.praeteritum.map((r) => r.fullText).join('. ')}
                size="xs"
                variant="ghost"
              />
            </div>
            {renderConjugationList(conjugation.praeteritum, 'Präteritum')}
          </div>

          {/* Perfekt */}
          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-2 pb-1 border-b border-slate-200 dark:border-slate-700">
              <span className="font-bold text-xs uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                Perfekt ({conjugation.auxiliary})
              </span>
              <AudioButton
                id="all-audio-perfekt"
                text={conjugation.perfekt.map((r) => r.fullText).join('. ')}
                size="xs"
                variant="ghost"
              />
            </div>
            {renderConjugationList(conjugation.perfekt, 'Perfekt')}
          </div>

          {/* Konjunktiv II */}
          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-2 pb-1 border-b border-slate-200 dark:border-slate-700">
              <span className="font-bold text-xs uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                Konjunktiv II
              </span>
              <AudioButton
                id="all-audio-konj2"
                text={conjugation.konjunktiv2.map((r) => r.fullText).join('. ')}
                size="xs"
                variant="ghost"
              />
            </div>
            {renderConjugationList(conjugation.konjunktiv2, 'Konjunktiv II')}
          </div>
        </div>
      )}
    </div>
  );
};
