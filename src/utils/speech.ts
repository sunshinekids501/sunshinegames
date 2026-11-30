/**
 * Central Voice & Narration Configuration for TinyTots Arcade.
 *
 * Adjust these values in one place to tune the narration style across all games:
 * - rate:   Speech speed (0.1 to 2.0). 0.88 gives a clear, unhurried kindergarten-teacher pace.
 * - pitch:  Voice tone (0.0 to 2.0). 1.08 adds gentle warmth without sounding artificial.
 * - volume: Output level (0.0 to 1.0).
 * - lang:   Preferred BCP-47 language tag ('en-US' for North American English).
 */
export const VOICE_CONFIG = {
  rate: 0.88,
  pitch: 1.08,
  volume: 1.0,
  lang: 'en-US',
  preferredVoiceNames: [
    'Ava',
    'Samantha',
    'Allison',
    'Victoria',
    'Nicky',
    'Joelle',
    'Susan',
    'Google US English',
    'Microsoft Aria',
    'Microsoft Jenny',
    'Microsoft Ana',
    'Microsoft Michelle',
    'Microsoft Zira',
    'Aria',
    'Jenny',
    'Emma',
    'Michelle',
    'Siri',
  ],
  excludedVoiceKeywords: [
    'espeak',
    'festival',
    'speech dispatcher',
    'zarvox',
    'trinoids',
    'boing',
    'bubbles',
    'whisper',
    'bad news',
    'good news',
    'bells',
    'cellos',
    'pipe organ',
    'deranged',
    'hysterical',
    'albert',
    'fred',
    'bahh',
    'jester',
    'wobble',
    'superstar',
    'organ',
    'ralph',
    'junior',
  ],
  maleVoiceKeywords: [
    'alex',
    'aaron',
    'arthur',
    'bruce',
    'daniel',
    'david',
    'eddy',
    'gordon',
    'grandpa',
    'mark',
    'oliver',
    'reed',
    'rishi',
    'rocko',
    'thomas',
    'tom',
  ],
} as const;

export interface SpeakOptions {
  enabled?: boolean;
  rate?: number;
  pitch?: number;
  volume?: number;
  lang?: string;
}

let cachedVoice: SpeechSynthesisVoice | null = null;
let voicesListenerRegistered = false;
let activeUtterance: SpeechSynthesisUtterance | null = null;

function isSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

function scoreVoice(voice: SpeechSynthesisVoice): number {
  const nameLower = (voice.name || '').toLowerCase();
  const langLower = (voice.lang || '').toLowerCase().replace('_', '-');

  if (VOICE_CONFIG.excludedVoiceKeywords.some(keyword => nameLower.includes(keyword))) {
    return -1000;
  }

  let score = 0;

  if (langLower === 'en-us') {
    score += 200;
  } else if (langLower === 'en-ca') {
    score += 150;
  } else if (langLower.startsWith('en')) {
    score += 80;
  } else {
    return -500;
  }

  const preferredIndex = VOICE_CONFIG.preferredVoiceNames.findIndex(preferred =>
    nameLower.includes(preferred.toLowerCase())
  );
  if (preferredIndex !== -1) {
    score += 140 - preferredIndex * 3;
  }

  if (
    nameLower.includes('natural') ||
    nameLower.includes('neural') ||
    nameLower.includes('online') ||
    nameLower.includes('enhanced') ||
    nameLower.includes('premium')
  ) {
    score += 45;
  }

  if (nameLower.includes('female') || nameLower.includes('woman')) {
    score += 30;
  }

  if (VOICE_CONFIG.maleVoiceKeywords.some(keyword => nameLower.includes(keyword))) {
    score -= 70;
  }

  if (voice.localService) {
    score += 5;
  }

  return score;
}

function selectBestVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  let bestVoice: SpeechSynthesisVoice | null = null;
  let bestScore = -Infinity;

  for (const voice of voices) {
    const score = scoreVoice(voice);
    if (score > bestScore) {
      bestScore = score;
      bestVoice = voice;
    }
  }

  if (bestVoice && bestScore > -400) {
    return bestVoice;
  }

  return voices.find(v => v.lang?.toLowerCase().startsWith('en')) || voices[0] || null;
}

function refreshVoice(): void {
  if (!isSupported()) return;
  try {
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length > 0) {
      cachedVoice = selectBestVoice(voices);
    }
  } catch {
    // Ignore browser voice enumeration errors
  }
}

function ensureVoicesInitialized(): void {
  if (!isSupported()) return;
  refreshVoice();
  if (!voicesListenerRegistered) {
    voicesListenerRegistered = true;
    try {
      window.speechSynthesis.addEventListener('voiceschanged', refreshVoice);
    } catch {
      // Fallback for older browsers without EventTarget on speechSynthesis
      window.speechSynthesis.onvoiceschanged = refreshVoice;
    }
  }
}

ensureVoicesInitialized();

/**
 * Immediately stops any active or queued narration.
 */
export function stopSpeech(): void {
  activeUtterance = null;
  if (!isSupported()) return;
  try {
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // Never let speech cancellation disrupt gameplay
  }
}

/**
 * Speaks a short narration phrase using the shared kindergarten-teacher voice.
 * Automatically replaces any previous narration so queues never build up.
 */
export function speak(text: string, options: SpeakOptions = {}): void {
  if (options.enabled === false) {
    stopSpeech();
    return;
  }

  const cleanText = text.trim();
  if (!cleanText || !isSupported()) return;

  try {
    ensureVoicesInitialized();

    const synth = window.speechSynthesis;
    if (synth.speaking || synth.pending) {
      synth.cancel();
    }
    if (synth.paused) {
      synth.resume();
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = options.rate ?? VOICE_CONFIG.rate;
    utterance.pitch = options.pitch ?? VOICE_CONFIG.pitch;
    utterance.volume = options.volume ?? VOICE_CONFIG.volume;

    if (cachedVoice) {
      utterance.voice = cachedVoice;
      utterance.lang = cachedVoice.lang || options.lang || VOICE_CONFIG.lang;
    } else {
      utterance.lang = options.lang || VOICE_CONFIG.lang;
    }

    activeUtterance = utterance;
    utterance.onend = () => {
      if (activeUtterance === utterance) {
        activeUtterance = null;
      }
    };
    utterance.onerror = () => {
      if (activeUtterance === utterance) {
        activeUtterance = null;
      }
    };

    synth.speak(utterance);
  } catch {
    // Speech failures must never interrupt gameplay
  }
}
