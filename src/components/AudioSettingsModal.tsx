import React, { useState } from 'react';
import { X, Volume2, Check, User } from 'lucide-react';
import {
  NativeVoice,
  PlaybackSpeed,
  getSavedVoice,
  saveVoice,
  getSavedSpeed,
  saveSpeed,
} from '../utils/germanAudio';
import { AudioButton } from './AudioButton';

interface AudioSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AudioSettingsModal: React.FC<AudioSettingsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [voice, setVoice] = useState<NativeVoice>(getSavedVoice());
  const [speed, setSpeed] = useState<PlaybackSpeed>(getSavedSpeed());

  if (!isOpen) return null;

  const handleSelectVoice = (newVoice: NativeVoice) => {
    setVoice(newVoice);
    saveVoice(newVoice);
  };

  const handleSelectSpeed = (newSpeed: PlaybackSpeed) => {
    setSpeed(newSpeed);
    saveSpeed(newSpeed);
  };

  return (
    <div
      id="audio-settings-backdrop"
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        id="audio-settings-modal"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <Volume2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Audio &amp; Aussprache
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Deutsche Muttersprachler-Aufnahmen
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Voice Selection */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Muttersprachliche Stimme (Native Speaker)
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleSelectVoice('Kore')}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  voice === 'Kore'
                    ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-sm">Kore</span>
                  {voice === 'Kore' && <Check className="w-4 h-4 text-indigo-600" />}
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Weiblich • Natürlich &amp; Klar
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectVoice('Fenrir')}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  voice === 'Fenrir'
                    ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-sm">Fenrir</span>
                  {voice === 'Fenrir' && <Check className="w-4 h-4 text-indigo-600" />}
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Männlich • Sonor &amp; Deutlich
                </span>
              </button>
            </div>
          </div>

          {/* Speed Selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Sprechgeschwindigkeit
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleSelectSpeed(1.0)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  speed === 1.0
                    ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-sm">1.0x Normal</span>
                  {speed === 1.0 && <Check className="w-4 h-4 text-indigo-600" />}
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Natürliches Alltagstempo
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectSpeed(0.8)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  speed === 0.8
                    ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-sm">0.8x Lernmodus</span>
                  {speed === 0.8 && <Check className="w-4 h-4 text-indigo-600" />}
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Verlangsamt für Akzent &amp; Laute
                </span>
              </button>
            </div>
          </div>

          {/* Audio Test Box */}
          <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
            <div className="text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                Ausspracheprobe testen:
              </span>
              <span className="text-slate-500 dark:text-slate-400 italic">
                „Guten Tag, herzlich willkommen im Wörterbuch!“
              </span>
            </div>
            <AudioButton
              id="test-audio-settings-btn"
              text="Guten Tag, herzlich willkommen im Wörterbuch!"
              size="sm"
              variant="primary"
              label="Hören"
              title="Test-Aussprache abspielen"
            />
          </div>
        </div>

        <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
          <button
            id="close-audio-settings-btn"
            type="button"
            onClick={onClose}
            className="py-2 px-5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-sm cursor-pointer transition-colors"
          >
            Fertig
          </button>
        </div>
      </div>
    </div>
  );
};
