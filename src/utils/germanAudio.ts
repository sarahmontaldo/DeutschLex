/**
 * German Native Speaker Audio Pronunciation Utility
 * Provides studio-quality native German speaker audio with automatic browser TTS fallback
 */

export type NativeVoice = 'Kore' | 'Fenrir';
export type PlaybackSpeed = 1.0 | 0.8 | 0.75;

interface AudioState {
  currentText: string | null;
  isPlaying: boolean;
  isLoading: boolean;
}

type AudioListener = (state: AudioState) => void;

let currentAudio: HTMLAudioElement | null = null;
let currentUtterance: SpeechSynthesisUtterance | null = null;
let activeText: string | null = null;
let isLoadingAudio = false;
let isAudioPlaying = false;

const listeners = new Set<AudioListener>();

const STORAGE_VOICE_KEY = 'wortschatz_native_voice';
const STORAGE_SPEED_KEY = 'wortschatz_audio_speed';

export function getSavedVoice(): NativeVoice {
  try {
    const saved = localStorage.getItem(STORAGE_VOICE_KEY);
    return saved === 'Fenrir' ? 'Fenrir' : 'Kore';
  } catch {
    return 'Kore';
  }
}

export function saveVoice(voice: NativeVoice) {
  try {
    localStorage.setItem(STORAGE_VOICE_KEY, voice);
  } catch (e) {
    console.error('Failed to save voice preference', e);
  }
}

export function getSavedSpeed(): PlaybackSpeed {
  try {
    const saved = localStorage.getItem(STORAGE_SPEED_KEY);
    if (saved === '0.8') return 0.8;
    if (saved === '0.75') return 0.75;
    return 1.0;
  } catch {
    return 1.0;
  }
}

export function saveSpeed(speed: PlaybackSpeed) {
  try {
    localStorage.setItem(STORAGE_SPEED_KEY, speed.toString());
  } catch (e) {
    console.error('Failed to save speed preference', e);
  }
}

function notifyListeners() {
  const state: AudioState = {
    currentText: activeText,
    isPlaying: isAudioPlaying,
    isLoading: isLoadingAudio,
  };
  listeners.forEach((listener) => {
    try {
      listener(state);
    } catch (e) {
      console.error('Audio listener error:', e);
    }
  });
}

export function subscribeToAudioState(listener: AudioListener): () => void {
  listeners.add(listener);
  listener({
    currentText: activeText,
    isPlaying: isAudioPlaying,
    isLoading: isLoadingAudio,
  });
  return () => {
    listeners.delete(listener);
  };
}

export function stopAudio() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  currentUtterance = null;
  activeText = null;
  isLoadingAudio = false;
  isAudioPlaying = false;
  notifyListeners();
}

/**
 * Fallback to browser Web Speech API with German voice
 */
function playWebSpeech(cleanText: string, speed: number = 0.9) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    stopAudio();
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'de-DE';
    utterance.rate = speed * 0.95;

    // Pick best German voice
    const voices = window.speechSynthesis.getVoices();
    const germanVoice = voices.find(
      (v) => v.lang === 'de-DE' || v.lang.startsWith('de') || v.lang.includes('DE')
    );
    if (germanVoice) {
      utterance.voice = germanVoice;
    }

    utterance.onstart = () => {
      isLoadingAudio = false;
      isAudioPlaying = true;
      notifyListeners();
    };

    utterance.onend = () => {
      stopAudio();
    };

    utterance.onerror = (e) => {
      console.warn('SpeechSynthesis error:', e);
      stopAudio();
    };

    currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.error('Web Speech fallback failed:', err);
    stopAudio();
  }
}

/**
 * Play authentic audio recording of German text by native speaker.
 * Automatically tries server TTS first, with Web Speech fallback.
 */
export async function playGermanAudio(
  text: string,
  options?: {
    voice?: NativeVoice;
    speed?: PlaybackSpeed;
  }
) {
  if (!text || typeof text !== 'string') return;

  const cleanText = text.replace(/\[.*?\]/g, '').trim();
  if (!cleanText) return;

  // Toggle off if currently playing this exact text
  if (activeText === cleanText && (isAudioPlaying || isLoadingAudio)) {
    stopAudio();
    return;
  }

  // Stop any ongoing playback
  stopAudio();

  activeText = cleanText;
  isLoadingAudio = true;
  isAudioPlaying = false;
  notifyListeners();

  const voice = options?.voice || getSavedVoice();
  const speed = options?.speed || getSavedSpeed();

  try {
    const encodedText = encodeURIComponent(cleanText);
    const audioUrl = `/api/dictionary/audio?text=${encodedText}&voice=${voice}`;

    const audio = new Audio(audioUrl);
    audio.playbackRate = speed;
    currentAudio = audio;

    // Timeout: if network takes > 3.5 seconds, fallback to Web Speech
    let didTimeout = false;
    const timeoutId = setTimeout(() => {
      if (isLoadingAudio && currentAudio === audio) {
        didTimeout = true;
        console.warn('Audio fetch timeout, falling back to Web Speech');
        playWebSpeech(cleanText, speed);
      }
    }, 3500);

    audio.oncanplay = () => {
      clearTimeout(timeoutId);
      if (didTimeout) return;
      isLoadingAudio = false;
      isAudioPlaying = true;
      notifyListeners();
    };

    audio.onended = () => {
      clearTimeout(timeoutId);
      stopAudio();
    };

    audio.onerror = () => {
      clearTimeout(timeoutId);
      console.warn('Server audio playback error, falling back to Web Speech');
      playWebSpeech(cleanText, speed);
    };

    await audio.play();
  } catch (err) {
    console.warn('HTML5 audio play rejected, attempting fallback:', err);
    playWebSpeech(cleanText, speed);
  }
}

export function isTextPlaying(text: string): boolean {
  if (!text || !activeText) return false;
  const clean = text.replace(/\[.*?\]/g, '').trim();
  return activeText === clean && (isAudioPlaying || isLoadingAudio);
}
