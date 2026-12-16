import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Loader2 } from 'lucide-react';
import { playGermanAudio, stopAudio, subscribeToAudioState } from '../utils/germanAudio';

interface AudioButtonProps {
  id?: string;
  text: string;
  label?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: 'subtle' | 'primary' | 'pill' | 'ghost';
  className?: string;
  title?: string;
}

export const AudioButton: React.FC<AudioButtonProps> = ({
  id,
  text,
  label,
  size = 'sm',
  variant = 'subtle',
  className = '',
  title = 'Aussprache anhören (Muttersprachler)',
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const cleanTarget = text.replace(/\[.*?\]/g, '').trim();

  useEffect(() => {
    const unsubscribe = subscribeToAudioState((state) => {
      const match = state.currentText === cleanTarget;
      setIsPlaying(match && state.isPlaying);
      setIsLoading(match && state.isLoading);
    });
    return unsubscribe;
  }, [cleanTarget]);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying || isLoading) {
      stopAudio();
    } else {
      playGermanAudio(text);
    }
  };

  // Size configurations
  const sizeClasses = {
    xs: 'p-1 text-xs gap-1',
    sm: 'p-1.5 text-xs gap-1.5',
    md: 'p-2 text-sm gap-2',
    lg: 'p-2.5 text-base gap-2.5',
  };

  const iconSizes = {
    xs: 'w-3 h-3',
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  // Variant configurations
  const variantClasses = {
    subtle: isPlaying
      ? 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 ring-2 ring-indigo-400'
      : 'text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800',
    primary: isPlaying
      ? 'bg-indigo-700 text-white shadow-sm ring-2 ring-indigo-300'
      : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs',
    pill: isPlaying
      ? 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border-indigo-400 ring-1 ring-indigo-400'
      : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 border border-slate-200 dark:border-slate-700',
    ghost: isPlaying
      ? 'text-indigo-600 dark:text-indigo-400 scale-110'
      : 'text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400',
  };

  return (
    <button
      id={id || `audio-btn-${cleanTarget.replace(/\s+/g, '-').toLowerCase()}`}
      type="button"
      onClick={handleClick}
      aria-label={isPlaying ? `Stop pronunciation of ${cleanTarget}` : `Listen to native pronunciation of ${cleanTarget}`}
      title={title}
      className={`inline-flex items-center justify-center rounded-lg transition-all cursor-pointer select-none ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {isLoading ? (
        <Loader2 className={`${iconSizes[size]} animate-spin text-indigo-600 dark:text-indigo-400`} />
      ) : isPlaying ? (
        <span className="relative flex items-center justify-center">
          <Volume2 className={`${iconSizes[size]} animate-pulse text-indigo-600 dark:text-indigo-300`} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
        </span>
      ) : (
        <Volume2 className={iconSizes[size]} />
      )}

      {label && <span className="font-medium">{label}</span>}
    </button>
  );
};
