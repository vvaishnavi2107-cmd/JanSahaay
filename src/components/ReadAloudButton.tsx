import { useEffect, useState } from 'react';
import { Loader2, Pause, Play, Square, Volume2 } from 'lucide-react';
import type { CivicLang } from '../data/civicSchemes';
import { getCivicStrings } from '../data/civicI18n';
import {
  pauseConversational,
  resumeConversational,
  speakConversational,
  stopConversational,
  subscribeActiveAudio,
  subscribeLoadingAudio,
  subscribePausedAudio,
} from '../engine/ttsClient';

interface ReadAloudButtonProps {
  id: string;
  text: string;
  lang: CivicLang;
  label?: string;
  compact?: boolean;
}

/**
 * Civic-styled Read Aloud button backed by Sarvam AI `/api/tts` proxy
 * with automatic offline fallback to browser `window.speechSynthesis`.
 * Shows clear Pause / Resume and Stop controls while audio is playing.
 */
export function ReadAloudButton({
  id,
  text,
  lang,
  label,
  compact = false,
}: ReadAloudButtonProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [pausedId, setPausedId] = useState<string | null>(null);
  const [unavailable, setUnavailable] = useState(false);

  const s = getCivicStrings(lang).audio;

  useEffect(() => {
    const u1 = subscribeActiveAudio(setActiveId);
    const u2 = subscribeLoadingAudio(setLoadingId);
    const u3 = subscribePausedAudio(setPausedId);
    return () => {
      u1();
      u2();
      u3();
    };
  }, []);

  useEffect(() => {
    setUnavailable(false);
  }, [lang]);

  const isPlaying = activeId === id;
  const isLoading = loadingId === id && !isPlaying;
  const isPaused = pausedId === id && isPlaying;

  const handleListen = () => {
    setUnavailable(false);
    void speakConversational(id, text, lang).then((res) => {
      if (res.status === 'no-voice' || res.status === 'unsupported') {
        setUnavailable(true);
      }
    });
  };

  if (isPlaying) {
    return (
      <span
        style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}
        data-testid={`read-aloud-controls-${id}`}
      >
        <button
          type="button"
          className="cv-btn cv-btn-sm"
          style={compact ? { minHeight: 28, padding: '0 8px', fontSize: 12 } : undefined}
          onClick={() => (isPaused ? resumeConversational() : pauseConversational())}
          aria-label={isPaused ? s.resume : s.pause}
        >
          {isPaused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
          <span>{isPaused ? s.resume : s.pause}</span>
        </button>
        <button
          type="button"
          className="cv-btn cv-btn-sm cv-btn-ghost"
          style={compact ? { minHeight: 28, padding: '0 8px', fontSize: 12 } : undefined}
          onClick={() => stopConversational()}
          aria-label={s.stop}
        >
          <Square size={11} aria-hidden="true" />
          <span>{s.stop}</span>
        </button>
      </span>
    );
  }

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
      <button
        type="button"
        className={`cv-btn cv-btn-sm ${compact ? 'cv-btn-ghost' : ''}`}
        style={compact ? { minHeight: 28, padding: '0 8px', fontSize: 12 } : undefined}
        onClick={() => (isLoading ? stopConversational() : handleListen())}
        aria-busy={isLoading}
        data-testid={`read-aloud-${id}`}
      >
        {isLoading ? (
          <Loader2 size={13} className="mb-speak-spin" aria-hidden="true" />
        ) : (
          <Volume2 size={13} aria-hidden="true" />
        )}
        <span>{isLoading ? s.loading : (label ?? s.listen)}</span>
      </button>
      {unavailable && (
        <span className="cv-meta" role="status">
          {s.unavailable}
        </span>
      )}
    </span>
  );
}
