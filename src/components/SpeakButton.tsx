import { useEffect, useState } from 'react';
import { Square, Volume2 } from 'lucide-react';
import type { LangCode } from '../data/langMeta';
import {
  getAvailableVoices,
  pickBestVoice,
  speakText,
  stopSpeaking,
  subscribeActiveSpeech,
  subscribeVoicesChanged,
} from '../engine/speechHelper';

interface SpeakButtonProps {
  id: string;
  text: string;
  lang: LangCode;
  listenLabel: string;
  stopLabel: string;
  noVoiceLabel: string;
  compact?: boolean;
  ariaLabel?: string;
}

export function SpeakButton({
  id,
  text,
  lang,
  listenLabel,
  stopLabel,
  noVoiceLabel,
  compact = false,
  ariaLabel,
}: SpeakButtonProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>(() => getAvailableVoices());
  const [missingNote, setMissingNote] = useState(false);

  useEffect(() => {
    const unsubSpeech = subscribeActiveSpeech(setActiveId);
    const unsubVoices = subscribeVoicesChanged(setVoices);
    return () => {
      unsubSpeech();
      unsubVoices();
    };
  }, []);

  useEffect(() => {
    // Reset inline missing-voice warning when switching language
    setMissingNote(false);
  }, [lang]);

  const isSpeaking = activeId === id;

  const handleClick = () => {
    if (isSpeaking) {
      stopSpeaking();
      return;
    }

    const currentVoices = voices.length > 0 ? voices : getAvailableVoices();
    const hasSynth = typeof window !== 'undefined' && 'speechSynthesis' in window;
    if (!hasSynth) {
      setMissingNote(true);
      return;
    }

    // If browser exposes voices and none match this regional language, show inline note
    const matched = pickBestVoice(currentVoices, lang);
    if (currentVoices.length > 0 && !matched) {
      stopSpeaking();
      setMissingNote(true);
      return;
    }

    setMissingNote(false);
    const result = speakText(id, text, lang);
    if (result === 'no-voice' || result === 'unsupported') {
      setMissingNote(true);
    }
  };

  return (
    <span className="mb-speak-wrap">
      <button
        type="button"
        className={`mb-btn mb-btn-ghost ${compact ? 'mb-speak-compact' : ''}`}
        onClick={handleClick}
        aria-label={ariaLabel ?? `${isSpeaking ? stopLabel : listenLabel}`}
        aria-pressed={isSpeaking}
      >
        {isSpeaking ? (
          <Square size={compact ? 11 : 12} aria-hidden="true" />
        ) : (
          <Volume2 size={compact ? 12 : 13} aria-hidden="true" />
        )}
        <span>{isSpeaking ? stopLabel : listenLabel}</span>
      </button>

      {missingNote && (
        <span className="mb-voice-note" role="status">
          {noVoiceLabel}
        </span>
      )}
    </span>
  );
}
