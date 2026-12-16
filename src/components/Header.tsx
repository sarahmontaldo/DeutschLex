import React from 'react';
import {
  BookOpen,
  HelpCircle,
  Sparkles,
  Flame,
  Bookmark,
  Layers,
  GraduationCap,
  Plus,
  Volume2,
} from 'lucide-react';
import { ViewMode } from '../types';

interface HeaderProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
  favoritesCount: number;
  onOpenGenderGuide: () => void;
  onOpenAddModal: () => void;
  onOpenAudioSettings?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onViewChange,
  favoritesCount,
  onOpenGenderGuide,
  onOpenAddModal,
  onOpenAudioSettings,
}) => {
  return (
    <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo & Brand Mark */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onViewChange('dictionary')}>
            <div className="w-10 h-10 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-xl shadow-sm transition-transform hover:scale-105">
              <span>D</span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg sm:text-xl text-slate-900 dark:text-white tracking-tight">
                  DeutschLex
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                  DE-EN
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
                Professional German Vocabulary &amp; Reference
              </p>
            </div>
          </div>

          {/* Center Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
            <button
              id="nav-dict"
              type="button"
              onClick={() => onViewChange('dictionary')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all ${
                currentView === 'dictionary'
                  ? 'bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Wörterbuch</span>
            </button>

            <button
              id="nav-quiz"
              type="button"
              onClick={() => onViewChange('article-quiz')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all ${
                currentView === 'article-quiz'
                  ? 'bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-indigo-500" />
              <span>Artikel-Trainer</span>
            </button>

            <button
              id="nav-cards"
              type="button"
              onClick={() => onViewChange('flashcards')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all ${
                currentView === 'flashcards'
                  ? 'bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Karteikarten</span>
            </button>

            <button
              id="nav-vocab"
              type="button"
              onClick={() => onViewChange('my-vocabulary')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all ${
                currentView === 'my-vocabulary'
                  ? 'bg-white dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Mein Wortschatz</span>
              {favoritesCount > 0 && (
                <span className="text-[10px] font-bold bg-indigo-100 dark:bg-indigo-950/80 text-indigo-800 dark:text-indigo-300 px-1.5 rounded-full">
                  {favoritesCount}
                </span>
              )}
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2">
            {onOpenAudioSettings && (
              <button
                id="btn-audio-settings"
                type="button"
                onClick={onOpenAudioSettings}
                className="p-2 sm:px-3 sm:py-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Muttersprachler Audio & Aussprache-Optionen"
              >
                <Volume2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span className="hidden sm:inline">Native Audio</span>
              </button>
            )}

            <button
              id="btn-gender-guide"
              type="button"
              onClick={onOpenGenderGuide}
              className="p-2 sm:px-3 sm:py-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors"
              title="Der, Die, Das Regeln ansehen"
            >
              <HelpCircle className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span className="hidden sm:inline">Artikel-Regeln</span>
            </button>

            <button
              id="btn-add-word"
              type="button"
              onClick={onOpenAddModal}
              className="py-2 px-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Neues Wort</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Bar */}
        <div className="md:hidden flex items-center justify-around border-t border-slate-100 dark:border-slate-800 py-2">
          <button
            type="button"
            onClick={() => onViewChange('dictionary')}
            className={`py-1 px-2.5 rounded-lg text-xs font-semibold flex flex-col items-center gap-0.5 ${
              currentView === 'dictionary'
                ? 'text-indigo-600 dark:text-indigo-400 font-bold'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Wörterbuch</span>
          </button>
          <button
            type="button"
            onClick={() => onViewChange('article-quiz')}
            className={`py-1 px-2.5 rounded-lg text-xs font-semibold flex flex-col items-center gap-0.5 ${
              currentView === 'article-quiz'
                ? 'text-indigo-600 dark:text-indigo-400 font-bold'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <Flame className="w-4 h-4" />
            <span>Trainer</span>
          </button>
          <button
            type="button"
            onClick={() => onViewChange('flashcards')}
            className={`py-1 px-2.5 rounded-lg text-xs font-semibold flex flex-col items-center gap-0.5 ${
              currentView === 'flashcards'
                ? 'text-indigo-600 dark:text-indigo-400 font-bold'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Karten</span>
          </button>
          <button
            type="button"
            onClick={() => onViewChange('my-vocabulary')}
            className={`py-1 px-2.5 rounded-lg text-xs font-semibold flex flex-col items-center gap-0.5 ${
              currentView === 'my-vocabulary'
                ? 'text-indigo-600 dark:text-indigo-400 font-bold'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>Wortschatz ({favoritesCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
};
