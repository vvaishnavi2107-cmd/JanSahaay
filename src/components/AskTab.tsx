import { useState, type FormEvent } from 'react';
import { Mic, Send, Volume2 } from 'lucide-react';
import { CIVIC_LANG_OPTIONS, getCivicStrings } from '../data/civicI18n';
import { getCivicTabCopy } from '../data/civicTabCopy';
import type { CivicLang, SourceLink } from '../data/civicSchemes';
import { askOfflineAssistant, getQuickReplyChips } from '../engine/tfidfQa';
import { speakConversational } from '../engine/ttsClient';
import { ReadAloudButton } from './ReadAloudButton';

interface AskTabProps {
  lang: CivicLang;
  autoReadAnswers: boolean;
  onChangeLang: (lang: CivicLang) => void;
  onToggleAutoRead: () => void;
}

interface ChatMsg {
  id: string;
  role: 'user' | 'bot';
  text: string;
  blocked?: boolean;
  sources?: SourceLink[];
}

interface BrowserSpeechRec {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

function getSpeechRecCtor(): (new () => BrowserSpeechRec) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => BrowserSpeechRec;
    webkitSpeechRecognition?: new () => BrowserSpeechRec;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function getSpeechLocale(lang: CivicLang): string {
  return CIVIC_LANG_OPTIONS.find((o) => o.code === lang)?.speechLocale ?? 'en-IN';
}

export function AskTab({
  lang,
  autoReadAnswers,
  onChangeLang,
  onToggleAutoRead,
}: AskTabProps) {
  const strings = getCivicStrings(lang);
  const tc = getCivicTabCopy(lang).ask;
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'welcome',
      role: 'bot',
      text: tc.welcome,
    },
  ]);

  const submitQuestion = (rawText: string) => {
    const q = rawText.trim();
    if (!q) return;
    const userMsg: ChatMsg = { id: `u_${Date.now()}`, role: 'user', text: q };
    const result = askOfflineAssistant(q, lang);
    const botId = `b_${Date.now() + 1}`;
    const botMsg: ChatMsg = {
      id: botId,
      role: 'bot',
      text: result.answer,
      blocked: result.blocked,
      sources: result.sources,
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
    if (autoReadAnswers && !result.blocked) {
      void speakConversational(botId, result.answer, lang);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submitQuestion(input);
  };

  const handleMic = () => {
    const Ctor = getSpeechRecCtor();
    if (!Ctor) {
      setVoiceNote('Voice input is not supported in this browser. You can type below.');
      return;
    }
    setVoiceNote(null);
    const rec = new Ctor();
    rec.lang = getSpeechLocale(lang);
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setListening(true);
    rec.onresult = (ev) => {
      const transcript = ev.results?.[0]?.[0]?.transcript ?? '';
      if (transcript) setInput(transcript);
    };
    rec.onerror = () => {
      setVoiceNote('Could not capture voice. Please try typing your question.');
      setListening(false);
    };
    rec.onend = () => setListening(false);
    try {
      rec.start();
    } catch {
      setListening(false);
    }
  };

  return (
    <div className="cv-stack" data-testid="tab-ask">
      <div className="cv-page-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <h1 className="cv-page-title">{strings.nav.ask}</h1>
          <p className="cv-page-sub">{tc.subtitle}</p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              fontSize: 13,
              cursor: 'pointer',
              padding: '6px 10px',
              borderRadius: 10,
              background: 'var(--surface-subtle)',
            }}
          >
            <input
              type="checkbox"
              checked={autoReadAnswers}
              onChange={onToggleAutoRead}
              style={{ width: 15, height: 15, accentColor: 'var(--accent)' }}
              data-testid="auto-read-toggle"
            />
            <Volume2 size={14} aria-hidden="true" />
            <span>{strings.autoReadLabel}</span>
          </label>

          <select
            aria-label="Assistant language"
            className="cv-select"
            style={{ width: 'auto', minWidth: 120 }}
            value={lang}
            onChange={(e) => onChangeLang(e.target.value as CivicLang)}
          >
            {CIVIC_LANG_OPTIONS.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.nativeLabel}
              </option>
            ))}
          </select>
        </div>
      </div>

      <section className="cv-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ maxHeight: 380, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {messages.map((m) => (
            <div
              key={m.id}
              style={{
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '88%',
                padding: '11px 14px',
                borderRadius: 14,
                background: m.blocked
                  ? 'var(--bad-soft)'
                  : m.role === 'user'
                    ? 'var(--accent)'
                    : 'var(--surface-subtle)',
                color: m.blocked
                  ? 'var(--bad)'
                  : m.role === 'user'
                    ? 'var(--on-accent)'
                    : 'var(--fg)',
                fontSize: 14,
                lineHeight: 1.5,
              }}
            >
              <div>{m.text}</div>
              {m.role === 'bot' && (
                <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginTop: 8 }}>
                  <ReadAloudButton id={m.id} text={m.text} lang={lang} compact />
                  {m.sources && m.sources.length > 0 && (
                    <span className="cv-meta" style={{ display: 'inline-flex', gap: 10, flexWrap: 'wrap' }}>
                      {m.sources.map((src) => (
                        <a
                          key={src.url}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cv-link"
                        >
                          {src.label} ↗
                        </a>
                      ))}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
          {getQuickReplyChips(lang).map((chip) => (
            <button
              key={chip}
              type="button"
              className="cv-chip"
              onClick={() => submitQuestion(chip)}
            >
              {chip}
            </button>
          ))}
        </div>

        {voiceNote && <div className="cv-meta">{voiceNote}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="cv-btn"
            style={{ width: 44, padding: 0, flexShrink: 0 }}
            onClick={handleMic}
            aria-label="Speak question"
          >
            <Mic size={17} style={{ color: listening ? 'var(--bad)' : 'var(--accent)' }} />
          </button>
          <input
            type="text"
            className="cv-input"
            placeholder={tc.placeholder}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            data-testid="ask-input"
          />
          <button
            type="submit"
            className="cv-btn cv-btn-primary"
            style={{ width: 44, padding: 0, flexShrink: 0 }}
            aria-label="Send question"
            data-testid="ask-send-btn"
          >
            <Send size={16} />
          </button>
        </form>
      </section>
    </div>
  );
}
