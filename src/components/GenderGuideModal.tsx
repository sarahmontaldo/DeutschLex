import React from 'react';
import { X, CheckCircle, ShieldCheck, Sparkles, HelpCircle } from 'lucide-react';
import { GENDER_RULES_TIPS } from '../data/initialWords';

interface GenderGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GenderGuideModal: React.FC<GenderGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="gender-guide-backdrop"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="gender-guide-modal"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative my-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                Der, Die oder Das? – Die goldenen Regeln
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Systematische Signalendungen und Wortgruppen zur einfachen Bestimmung
              </p>
            </div>
          </div>
          <button
            id="close-guide-btn"
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3 Columns for der, die, das */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {GENDER_RULES_TIPS.map((rule, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl border flex flex-col justify-between ${
                  rule.article === 'der'
                    ? 'bg-sky-50/60 dark:bg-sky-950/30 border-sky-200 dark:border-sky-900'
                    : rule.article === 'die'
                    ? 'bg-rose-50/60 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900'
                    : 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`text-xl font-bold ${
                        rule.article === 'der'
                          ? 'text-sky-600 dark:text-sky-400'
                          : rule.article === 'die'
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      {rule.article}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {rule.gender}
                    </span>
                  </div>

                  {/* Suffixes */}
                  <div className="mb-3">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                      Signalendungen (Suffixes):
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {rule.endings.map((ending, eIdx) => (
                        <span
                          key={eIdx}
                          className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-2xs"
                        >
                          {ending}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Semantic groups */}
                  <div className="mb-3">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                      Bedeutungsgruppen:
                    </span>
                    <ul className="text-[11px] text-slate-600 dark:text-slate-400 space-y-1 list-disc list-inside">
                      {rule.categories.map((cat, cIdx) => (
                        <li key={cIdx}>{cat}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 italic">
                  Bsp: {rule.examples}
                </div>
              </div>
            ))}
          </div>

          {/* Golden Compound Word Rule */}
          <div className="p-5 rounded-xl bg-indigo-900 text-white shadow-sm relative overflow-hidden">
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl pointer-events-none" />
            <h4 className="text-sm font-bold text-indigo-100 mb-1 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-300" />
              Die Grundregel für Komposita (Zusammengesetzte Wörter)
            </h4>
            <p className="text-xs text-indigo-200 leading-relaxed">
              Bei zusammengesetzten Wörtern bestimmt <strong className="text-white font-semibold">immer das letzte Wort</strong> das
              Geschlecht (den Artikel) und den Plural des gesamten Wortes:
            </p>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
              <div className="bg-slate-900/80 p-2.5 rounded-lg border border-indigo-700/60 text-slate-200">
                die Hand + <strong className="text-white">der Schuh</strong> = <span className="text-sky-400 font-bold">der Handschuh</span>
              </div>
              <div className="bg-slate-900/80 p-2.5 rounded-lg border border-indigo-700/60 text-slate-200">
                die Bahn + <strong className="text-white">der Hof</strong> = <span className="text-sky-400 font-bold">der Bahnhof</span>
              </div>
              <div className="bg-slate-900/80 p-2.5 rounded-lg border border-indigo-700/60 text-slate-200">
                die Kranken + <strong className="text-white">das Haus</strong> = <span className="text-emerald-400 font-bold">das Krankenhaus</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
