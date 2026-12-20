import { getLangMeta, type LangCode } from '../data/langMeta';

export function speakText(
  text: string,
  lang: LangCode,
  onStart?: () => void,
  onEnd?: () => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return false;
  }
  const synth = window.speechSynthesis;
  synth.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const meta = getLangMeta(lang);
  utterance.lang = meta.speechLang;

  const voices = synth.getVoices();
  const exact = voices.find((v) => v.lang.toLowerCase() === meta.speechLang.toLowerCase());
  const prefix = voices.find((v) => v.lang.toLowerCase().startsWith(lang.toLowerCase()));
  if (exact) utterance.voice = exact;
  else if (prefix) utterance.voice = prefix;

  utterance.onstart = () => onStart?.();
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();

  synth.speak(utterance);
  return true;
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
