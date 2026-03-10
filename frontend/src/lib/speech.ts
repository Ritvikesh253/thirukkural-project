/**
 * speech.ts — Thirukkural Audio Playback (React)
 *
 * Plays pre-generated MP3 audio files for all 5 languages.
 * Files are at: /audio/{lang}/kural_{number}.mp3
 * Falls back to Web Speech API when an MP3 is not available.
 */
import type { Language, Kural } from '@/data/kurals';

/* ── Language display labels ────────────────────────────────── */
export const LANG_LABELS: Record<Language, { native: string; font: string }> = {
    ta: { native: 'தமிழ்', font: 'font-tamil' },
    en: { native: 'English', font: 'font-display' },
    hi: { native: 'हिन्दी', font: '' },
    te: { native: 'తెలుగు', font: '' },
    ur: { native: 'اردو', font: '' },
};

/* ── Web Speech API config (fallback) ──────────────────────── */
const LANG_CONFIG: Record<Language, { code: string; pitch: number; rate: number }> = {
    ta: { code: 'ta-IN', pitch: 1.1, rate: 0.7 },
    en: { code: 'en-GB', pitch: 1.0, rate: 0.8 },
    hi: { code: 'hi-IN', pitch: 1.0, rate: 0.75 },
    te: { code: 'te-IN', pitch: 1.1, rate: 0.7 },
    ur: { code: 'ur-PK', pitch: 1.0, rate: 0.7 },
};

/* ── State ──────────────────────────────────────────────────── */
let currentAudio: HTMLAudioElement | null = null;

/* ── Get kural text for a language ─────────────────────────── */
export function getKuralText(kural: Kural, lang: Language): string {
    if (lang === 'ta') {
        return `${kural.tamil.line1}. ${kural.tamil.line2}`;
    }
    return kural.translations[lang] || kural.translations.en;
}

/* ── Play a local MP3 file ─────────────────────────────────── */
function playLocalAudio(lang: Language, kuralNumber: number): Promise<void> {
    return new Promise((resolve, reject) => {
        // Stop any previous audio
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
            currentAudio = null;
        }

        const url = `/audio/${lang}/kural_${kuralNumber}.mp3`;
        const audio = new Audio(url);
        currentAudio = audio;

        audio.onended = () => {
            currentAudio = null;
            resolve();
        };

        audio.onerror = () => {
            currentAudio = null;
            reject(new Error(`MP3 not found: ${url}`));
        };

        audio.play().catch((err) => {
            currentAudio = null;
            reject(err);
        });
    });
}

/* ── Web Speech API (fallback) ─────────────────────────────── */
function findVoice(bcp47: string): SpeechSynthesisVoice | null {
    const voices = speechSynthesis.getVoices();
    const base = bcp47.split('-')[0];
    return voices.find(v => v.lang === bcp47)
        || voices.find(v => v.lang.startsWith(base + '-'))
        || null;
}

function speakWithWebSpeech(text: string, lang: Language) {
    if (!('speechSynthesis' in window)) return;

    speechSynthesis.cancel();
    if (!text.trim()) return;

    const config = LANG_CONFIG[lang];
    const utterance = new SpeechSynthesisUtterance(text.trim());
    utterance.lang = config.code;
    utterance.pitch = config.pitch;
    utterance.rate = config.rate;

    const voice = findVoice(config.code);
    if (voice) utterance.voice = voice;

    utterance.onerror = (e) => console.error('[Audio] WebSpeech error:', e.error);
    speechSynthesis.speak(utterance);
}

/* ── Main: speak a kural ───────────────────────────────────── */
export async function speakKural(kural: Kural, lang: Language) {
    // Primary: try local MP3 file
    try {
        await playLocalAudio(lang, kural.number);
        return;
    } catch {
        console.log(`[Audio] No MP3 for kural ${kural.number} in ${lang}, using Web Speech API`);
    }

    // Fallback: Web Speech API
    speakWithWebSpeech(getKuralText(kural, lang), lang);
}

/* ── Stop all audio ────────────────────────────────────────── */
export function stopSpeaking() {
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
    }
    if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
    }
}

/* ── Check if audio is playing ─────────────────────────────── */
export function isAudioPlaying(): boolean {
    if (currentAudio && !currentAudio.paused) return true;
    if ('speechSynthesis' in window && speechSynthesis.speaking) return true;
    return false;
}

/* ── Pre-load Web Speech voices ────────────────────────────── */
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    speechSynthesis.getVoices();
    speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
}
