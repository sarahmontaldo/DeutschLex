import React, { useState } from 'react';
import { X, Sparkles, Plus, Check } from 'lucide-react';
import { GermanWord, Article, PartOfSpeech, CEFRLevel } from '../types';
import { CATEGORIES } from '../data/initialWords';

interface AddWordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddWord: (word: GermanWord) => void;
}

export const AddWordModal: React.FC<AddWordModalProps> = ({
  isOpen,
  onClose,
  onAddWord,
}) => {
  const [german, setGerman] = useState('');
  const [article, setArticle] = useState<Article | ''>('');
  const [plural, setPlural] = useState('');
  const [partOfSpeech, setPartOfSpeech] = useState<PartOfSpeech>('noun');
  const [level, setLevel] = useState<CEFRLevel>('A1');
  const [english, setEnglish] = useState('');
  const [category, setCategory] = useState('Daily Life');
  const [exampleDe, setExampleDe] = useState('');
  const [exampleEn, setExampleEn] = useState('');
  const [mnemonic, setMnemonic] = useState('');

  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAiAutoFill = async () => {
    if (!german.trim()) return;
    setIsAiLoading(true);
    setAiError(null);

    try {
      const res = await fetch('/api/dictionary/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word: german.trim() }),
      });

      if (!res.ok) {
        throw new Error('KI-Analyse fehlgeschlagen');
      }

      const data = await res.json();
      if (data.result) {
        const r = data.result;
        setGerman(r.german || german);
        setArticle(r.article || '');
        setPlural(r.plural || '');
        if (r.partOfSpeech) setPartOfSpeech(r.partOfSpeech.toLowerCase() as any);
        if (r.level) setLevel(r.level as any);
        if (r.english && Array.isArray(r.english)) setEnglish(r.english.join(', '));
        if (r.examples && r.examples[0]) {
          setExampleDe(r.examples[0].german);
          setExampleEn(r.examples[0].english);
        }
        if (r.mnemonicOrTip) {
          setMnemonic(r.mnemonicOrTip);
        }
      }
    } catch (err: any) {
      setAiError(err.message || 'Konnte keine KI-Daten abrufen');
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!german.trim() || !english.trim()) return;

    const cleanGerman = german.trim();
    const cleanEnglish = english.split(',').map((s) => s.trim()).filter(Boolean);

    // Ensure every single vocabulary entry always has at least one example sentence with English translation
    let finalExamples = [];
    if (exampleDe.trim()) {
      finalExamples.push({
        german: exampleDe.trim(),
        english: exampleEn.trim() || cleanEnglish[0] || 'Translation',
      });
    } else {
      // Create a contextual German example sentence demonstrating correct usage
      if (article && ['der', 'die', 'das'].includes(article)) {
        const indefinite = article === 'das' ? 'ein' : article === 'der' ? 'einen' : 'eine';
        finalExamples.push({
          german: `Ich sehe hier ${indefinite} ${cleanGerman}.`,
          english: `I see a ${cleanEnglish[0] || 'word'} here.`,
        });
      } else if (partOfSpeech === 'verb') {
        finalExamples.push({
          german: `Wir möchten heute zusammen ${cleanGerman}.`,
          english: `We would like to ${cleanEnglish[0] || 'act'} together today.`,
        });
      } else if (partOfSpeech === 'adjective') {
        finalExamples.push({
          german: `Das ist wirklich sehr ${cleanGerman}.`,
          english: `That is really very ${cleanEnglish[0] || 'good'}.`,
        });
      } else {
        finalExamples.push({
          german: `Das Wort „${cleanGerman}“ wird im Alltag oft verwendet.`,
          english: `The word "${cleanGerman}" is often used in daily life.`,
        });
      }
    }

    const newWord: GermanWord = {
      id: 'custom-' + Date.now(),
      german: cleanGerman,
      article: article || undefined,
      plural: plural.trim() || undefined,
      partOfSpeech,
      level,
      english: cleanEnglish,
      category: category || 'Daily Life',
      examples: finalExamples,
      mnemonicOrTip: mnemonic.trim() || undefined,
      isCustom: true,
      isFavorite: true,
    };

    onAddWord(newWord);
    onClose();
  };

  return (
    <div
      id="add-word-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="add-word-modal"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Neues Wort zum Wortschatz hinzufügen
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Eigenes Vokabular speichern oder per KI automatisch vervollständigen
            </p>
          </div>
          <button
            id="close-add-modal-btn"
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* German Word + AI Auto-Fill button */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Deutsches Wort / Ausdruck *
            </label>
            <div className="flex gap-2">
              <input
                id="add-input-german"
                type="text"
                required
                value={german}
                onChange={(e) => setGerman(e.target.value)}
                placeholder="z. B. Flugzeug, entdecken, wunderschön"
                className="flex-1 py-2 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white focus:outline-hidden focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
              <button
                type="button"
                onClick={handleAiAutoFill}
                disabled={!german.trim() || isAiLoading}
                className="px-3 py-2 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 rounded-lg text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>{isAiLoading ? 'Lädt...' : 'KI-Ausfüllen'}</span>
              </button>
            </div>
            {aiError && <p className="text-xs text-rose-500 mt-1">{aiError}</p>}
          </div>

          {/* Article & Plural for Nouns */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Artikel (Nomen)
              </label>
              <select
                id="add-select-article"
                value={article}
                onChange={(e) => setArticle(e.target.value as any)}
                className="w-full py-2 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-indigo-500"
              >
                <option value="">Kein Artikel / Nicht Nomen</option>
                <option value="der">der (Maskulin)</option>
                <option value="die">die (Feminin)</option>
                <option value="das">das (Neutrum)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Pluralform
              </label>
              <input
                id="add-input-plural"
                type="text"
                value={plural}
                onChange={(e) => setPlural(e.target.value)}
                placeholder="z. B. die Flugzeuge"
                className="w-full py-2 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Part of speech & CEFR level */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Wortart
              </label>
              <select
                id="add-select-pos"
                value={partOfSpeech}
                onChange={(e) => setPartOfSpeech(e.target.value as any)}
                className="w-full py-2 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-indigo-500"
              >
                <option value="noun">Nomen (Substantiv)</option>
                <option value="verb">Verb</option>
                <option value="adjective">Adjektiv</option>
                <option value="adverb">Adverb</option>
                <option value="preposition">Präposition</option>
                <option value="idiom">Redewendung</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Niveau (CEFR)
              </label>
              <select
                id="add-select-level"
                value={level}
                onChange={(e) => setLevel(e.target.value as any)}
                className="w-full py-2 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-indigo-500"
              >
                <option value="A1">A1 (Beginner)</option>
                <option value="A2">A2 (Elementary)</option>
                <option value="B1">B1 (Intermediate)</option>
                <option value="B2">B2 (Upper)</option>
                <option value="C1">C1 (Advanced)</option>
              </select>
            </div>
          </div>

          {/* English Translations */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Englische Übersetzung(en) *
            </label>
            <input
              id="add-input-english"
              type="text"
              required
              value={english}
              onChange={(e) => setEnglish(e.target.value)}
              placeholder="z. B. airplane, plane (mit Komma trennen)"
              className="w-full py-2 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-indigo-500"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Kategorie / Thema
            </label>
            <select
              id="add-select-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full py-2 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-indigo-500"
            >
              {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Example Sentence with English Translation */}
          <div className="bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Beispielsatz &amp; Übersetzung (Demonstration im Satz)
              </label>
              <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-medium">
                Wird bei Bedarf automatisch generiert
              </span>
            </div>
            <input
              id="add-input-ex-de"
              type="text"
              value={exampleDe}
              onChange={(e) => setExampleDe(e.target.value)}
              placeholder="Deutsch: Das Flugzeug landet sicher am Flughafen."
              className="w-full py-2 px-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs mb-2 text-slate-900 dark:text-white focus:outline-hidden focus:border-indigo-500"
            />
            <input
              id="add-input-ex-en"
              type="text"
              value={exampleEn}
              onChange={(e) => setExampleEn(e.target.value)}
              placeholder="Englisch: The airplane lands safely at the airport."
              className="w-full py-2 px-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-indigo-500"
            />
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="py-2 px-4 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
            >
              Abbrechen
            </button>
            <button
              id="submit-add-word-btn"
              type="submit"
              className="py-2 px-5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-sm transition-all"
            >
              <Check className="w-4 h-4" />
              <span>Speichern</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
