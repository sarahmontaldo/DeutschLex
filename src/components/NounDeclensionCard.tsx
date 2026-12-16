import React, { useState } from 'react';
import { Volume2, Check } from 'lucide-react';
import { GermanWord } from '../types';
import { getNounDeclension, NounDeclension } from '../utils/germanGrammar';
import { AudioButton } from './AudioButton';

interface NounDeclensionCardProps {
  word: GermanWord;
  className?: string;
  showTitle?: boolean;
}

export const NounDeclensionCard: React.FC<NounDeclensionCardProps> = ({
  word,
  className = '',
  showTitle = true,
}) => {
  const [useIndefinite, setUseIndefinite] = useState(false);

  const declension: NounDeclension | null = getNounDeclension(word);

  if (!declension) {
    return null;
  }

  const { singular, plural } = declension;
  const art = word.article || 'der';

  // Indefinite article mapping
  // der -> ein, eines, einem, einen
  // das -> ein, eines, einem, ein
  // die -> eine, einer, einer, eine
  // plural -> keine, keiner, keinen, keine
  const indefSingular = {
    nom: art === 'die' ? 'eine' : 'ein',
    gen: art === 'die' ? 'einer' : 'eines',
    dat: art === 'die' ? 'einer' : 'einem',
    acc: art === 'der' ? 'einen' : art === 'die' ? 'eine' : 'ein',
  };

  const indefPlural = {
    nom: 'keine',
    gen: 'keiner',
    dat: 'keinen',
    acc: 'keine',
  };

  const singNomText = useIndefinite
    ? `${indefSingular.nom} ${singular.nominative.stem}`
    : singular.nominative.fullText;
  const singGenText = useIndefinite
    ? `${indefSingular.gen} ${singular.genitive.stem}${singular.genitive.ending}`
    : singular.genitive.fullText;
  const singDatText = useIndefinite
    ? `${indefSingular.dat} ${singular.dative.stem}${singular.dative.ending}`
    : singular.dative.fullText;
  const singAccText = useIndefinite
    ? `${indefSingular.acc} ${singular.accusative.stem}${singular.accusative.ending}`
    : singular.accusative.fullText;

  const plNomText = useIndefinite
    ? `${indefPlural.nom} ${plural.nominative.stem}${plural.nominative.ending}`
    : plural.nominative.fullText;
  const plGenText = useIndefinite
    ? `${indefPlural.gen} ${plural.genitive.stem}${plural.genitive.ending}`
    : plural.genitive.fullText;
  const plDatText = useIndefinite
    ? `${indefPlural.dat} ${plural.dative.stem}${plural.dative.ending}`
    : plural.dative.fullText;
  const plAccText = useIndefinite
    ? `${indefPlural.acc} ${plural.accusative.stem}${plural.accusative.ending}`
    : plural.accusative.fullText;

  return (
    <div
      id="noun-declension-container"
      className={`bg-white dark:bg-slate-900/90 rounded-xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-xs ${className}`}
    >
      {/* Header with Title and Indefinite Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-3 mb-4">
        <div>
          {showTitle && (
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              Deklination der Kasus (4 Fälle)
            </h3>
          )}
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Formen im Nominativ, Genitiv, Dativ und Akkusativ
          </p>
        </div>

        {/* Article Mode Switch */}
        <div className="inline-flex rounded-lg p-0.5 bg-slate-100 dark:bg-slate-800 text-xs self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setUseIndefinite(false)}
            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
              !useIndefinite
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            Bestimmter Artikel (der/die/das)
          </button>
          <button
            type="button"
            onClick={() => setUseIndefinite(true)}
            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
              useIndefinite
                ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            Unbestimmt (ein/keine)
          </button>
        </div>
      </div>

      {/* Two Columns: Singular & Plural - Exactly styled matching the reference image */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {/* Singular Column */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 pb-1.5 border-b border-rose-100 dark:border-rose-950/40">
            <h4 className="text-lg sm:text-xl font-bold text-rose-600 dark:text-rose-400 tracking-tight">
              Singular
            </h4>
            <AudioButton
              id="audio-declension-singular-head"
              text={singNomText}
              size="sm"
              variant="subtle"
              title="Singular anhören"
            />
          </div>

          <div className="space-y-1.5 font-sans text-sm">
            {/* Nominative */}
            <div className="flex items-center justify-between py-1 px-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group">
              <div className="flex items-baseline">
                <span className="text-slate-500 dark:text-slate-400 italic font-serif w-11 text-xs">
                  Nom.
                </span>
                <span className="text-slate-900 dark:text-slate-100">
                  <span className="text-slate-600 dark:text-slate-400 mr-1.5">
                    {useIndefinite ? indefSingular.nom : singular.nominative.article}
                  </span>
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    {singular.nominative.stem}
                  </strong>
                </span>
              </div>
              <AudioButton
                id="audio-sing-nom"
                text={singNomText}
                size="xs"
                variant="ghost"
                title="Nominativ Singular anhören"
              />
            </div>

            {/* Genitive */}
            <div className="flex items-center justify-between py-1 px-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group">
              <div className="flex items-baseline">
                <span className="text-slate-500 dark:text-slate-400 italic font-serif w-11 text-xs">
                  Gen.
                </span>
                <span className="text-slate-900 dark:text-slate-100">
                  <span className="text-slate-600 dark:text-slate-400 mr-1.5">
                    {useIndefinite ? indefSingular.gen : singular.genitive.article}
                  </span>
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    {singular.genitive.stem}
                  </strong>
                  {singular.genitive.ending && (
                    <span className="text-rose-600 dark:text-rose-400 font-bold">
                      {singular.genitive.ending}
                    </span>
                  )}
                </span>
              </div>
              <AudioButton
                id="audio-sing-gen"
                text={singGenText}
                size="xs"
                variant="ghost"
                title="Genitiv Singular anhören"
              />
            </div>

            {/* Dative */}
            <div className="flex items-center justify-between py-1 px-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group">
              <div className="flex items-baseline">
                <span className="text-slate-500 dark:text-slate-400 italic font-serif w-11 text-xs">
                  Dat.
                </span>
                <span className="text-slate-900 dark:text-slate-100">
                  <span className="text-slate-600 dark:text-slate-400 mr-1.5">
                    {useIndefinite ? indefSingular.dat : singular.dative.article}
                  </span>
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    {singular.dative.stem}
                  </strong>
                  {singular.dative.ending && (
                    <span className="text-rose-600 dark:text-rose-400 font-bold">
                      {singular.dative.ending}
                    </span>
                  )}
                </span>
              </div>
              <AudioButton
                id="audio-sing-dat"
                text={singDatText}
                size="xs"
                variant="ghost"
                title="Dativ Singular anhören"
              />
            </div>

            {/* Accusative */}
            <div className="flex items-center justify-between py-1 px-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group">
              <div className="flex items-baseline">
                <span className="text-slate-500 dark:text-slate-400 italic font-serif w-11 text-xs">
                  Acc.
                </span>
                <span className="text-slate-900 dark:text-slate-100">
                  <span className="text-slate-600 dark:text-slate-400 mr-1.5">
                    {useIndefinite ? indefSingular.acc : singular.accusative.article}
                  </span>
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    {singular.accusative.stem}
                  </strong>
                  {singular.accusative.ending && (
                    <span className="text-rose-600 dark:text-rose-400 font-bold">
                      {singular.accusative.ending}
                    </span>
                  )}
                </span>
              </div>
              <AudioButton
                id="audio-sing-acc"
                text={singAccText}
                size="xs"
                variant="ghost"
                title="Akkusativ Singular anhören"
              />
            </div>
          </div>
        </div>

        {/* Plural Column */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 pb-1.5 border-b border-rose-100 dark:border-rose-950/40">
            <h4 className="text-lg sm:text-xl font-bold text-rose-600 dark:text-rose-400 tracking-tight">
              Plural
            </h4>
            <AudioButton
              id="audio-declension-plural-head"
              text={plNomText}
              size="sm"
              variant="subtle"
              title="Plural anhören"
            />
          </div>

          <div className="space-y-1.5 font-sans text-sm">
            {/* Nominative Plural */}
            <div className="flex items-center justify-between py-1 px-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group">
              <div className="flex items-baseline">
                <span className="text-slate-500 dark:text-slate-400 italic font-serif w-11 text-xs">
                  Nom.
                </span>
                <span className="text-slate-900 dark:text-slate-100">
                  <span className="text-slate-600 dark:text-slate-400 mr-1.5">
                    {useIndefinite ? indefPlural.nom : plural.nominative.article}
                  </span>
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    {plural.nominative.stem}
                  </strong>
                  {plural.nominative.ending && (
                    <span className="text-rose-600 dark:text-rose-400 font-bold">
                      {plural.nominative.ending}
                    </span>
                  )}
                </span>
              </div>
              <AudioButton
                id="audio-pl-nom"
                text={plNomText}
                size="xs"
                variant="ghost"
                title="Nominativ Plural anhören"
              />
            </div>

            {/* Genitive Plural */}
            <div className="flex items-center justify-between py-1 px-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group">
              <div className="flex items-baseline">
                <span className="text-slate-500 dark:text-slate-400 italic font-serif w-11 text-xs">
                  Gen.
                </span>
                <span className="text-slate-900 dark:text-slate-100">
                  <span className="text-slate-600 dark:text-slate-400 mr-1.5">
                    {useIndefinite ? indefPlural.gen : plural.genitive.article}
                  </span>
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    {plural.genitive.stem}
                  </strong>
                  {plural.genitive.ending && (
                    <span className="text-rose-600 dark:text-rose-400 font-bold">
                      {plural.genitive.ending}
                    </span>
                  )}
                </span>
              </div>
              <AudioButton
                id="audio-pl-gen"
                text={plGenText}
                size="xs"
                variant="ghost"
                title="Genitiv Plural anhören"
              />
            </div>

            {/* Dative Plural */}
            <div className="flex items-center justify-between py-1 px-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group">
              <div className="flex items-baseline">
                <span className="text-slate-500 dark:text-slate-400 italic font-serif w-11 text-xs">
                  Dat.
                </span>
                <span className="text-slate-900 dark:text-slate-100">
                  <span className="text-slate-600 dark:text-slate-400 mr-1.5">
                    {useIndefinite ? indefPlural.dat : plural.dative.article}
                  </span>
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    {plural.dative.stem}
                  </strong>
                  {plural.dative.ending && (
                    <span className="text-rose-600 dark:text-rose-400 font-bold">
                      {plural.dative.ending}
                    </span>
                  )}
                </span>
              </div>
              <AudioButton
                id="audio-pl-dat"
                text={plDatText}
                size="xs"
                variant="ghost"
                title="Dativ Plural anhören"
              />
            </div>

            {/* Accusative Plural */}
            <div className="flex items-center justify-between py-1 px-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group">
              <div className="flex items-baseline">
                <span className="text-slate-500 dark:text-slate-400 italic font-serif w-11 text-xs">
                  Acc.
                </span>
                <span className="text-slate-900 dark:text-slate-100">
                  <span className="text-slate-600 dark:text-slate-400 mr-1.5">
                    {useIndefinite ? indefPlural.acc : plural.accusative.article}
                  </span>
                  <strong className="font-semibold text-slate-900 dark:text-white">
                    {plural.accusative.stem}
                  </strong>
                  {plural.accusative.ending && (
                    <span className="text-rose-600 dark:text-rose-400 font-bold">
                      {plural.accusative.ending}
                    </span>
                  )}
                </span>
              </div>
              <AudioButton
                id="audio-pl-acc"
                text={plAccText}
                size="xs"
                variant="ghost"
                title="Akkusativ Plural anhören"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
