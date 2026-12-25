import { useEffect, useState } from 'react';
import { Loader2, Square, Volume2 } from 'lucide-react';
import type { LangCode } from '../data/langMeta';
import { getAuthVoiceCopy } from '../data/authVoiceCopy';
import {
  speakConversational,
  stopConversational,
  subscribeActiveAudio,
  subscribeLoadingAudio,
} from '../engine/ttsClient';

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
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [missingNote, setMissingNote] = useState(false);

  const authCopy = getAuthVoiceCopy(lang);

  useEffect(() => {
    const unsubActive = subscribeActiveAudio(setActiveId);
    const unsubLoading = subscribeLoadingAudio(setLoadingId);
    return () => {
      unsubActive();
      unsubLoading();
    };
  }, []);

  useEffect(() => {
    setMissingNote(false);
  }, [lang]);

  const isSpeaking = activeId === id;
  const isLoading = loadingId === id && !isSpeaking;

  const handleClick = () => {
    if (isSpeaking || isLoading) {
      stopConversational();
      return;
    }

    setMissingNote(false);
    void speakConversational(id, text, lang).then((res) => {
      if (res.status === 'no-voice' || res.status === 'unsupported') {
        setMissingNote(true);
      }
    });
  };

  const label = isLoading
    ? authCopy.loadingVoice
    : isSpeaking
      ? stopLabel
      : listenLabel;

  return (
    <span className="mb-speak-wrap">
      <button
        type="button"
        className={`mb-btn mb-btn-ghost ${compact ? 'mb-speak-compact' : ''}`}
        onClick={handleClick}
        aria-label={ariaLabel ?? label}
        aria-pressed={isSpeaking}
        aria-busy={isLoading}
      >
        {isLoading ? (
          <Loader2
            size={compact ? 11 : 12}
            className="mb-speak-spin"
            aria-hidden="true"
          />
        ) : isSpeaking ? (
          <Square size={compact ? 11 : 12} aria-hidden="true" />
        ) : (
          <Volume2 size={compact ? 12 : 13} aria-hidden="true" />
        )}
        <span>{label}</span>
      </button>

      {missingNote && (
        <span className="mb-voice-note" role="status">
          {noVoiceLabel}
        </span>
      )}
    </span>
  );
}
