import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Send, ShieldAlert, Trash2 } from 'lucide-react';
import { getLocalizedFaqs } from '../data/faqLocalized';
import type { LangCode } from '../data/langMeta';
import kbData from '../data/knowledgeBase.json';
import type { AppCopy } from '../i18n';
import { answerOfflineFaq, type KnowledgeEntry } from '../engine/faqMatcher';
import { detectSensitiveData } from '../engine/sensitiveGuard';
import { stopSpeaking } from '../engine/speechHelper';
import { GlassCard } from './GlassCard';
import { SpeakButton } from './SpeakButton';

interface ChatbotTabProps {
  copy: AppCopy;
  lang: LangCode;
}

interface ChatItem {
  id: string;
  role: 'user' | 'bot';
  text: string;
  sensitive?: boolean;
}

const KB_ENTRIES = kbData as KnowledgeEntry[];

export function ChatbotTab({ copy, lang }: ChatbotTabProps) {
  const [messages, setMessages] = useState<ChatItem[]>(() => [
    {
      id: 'welcome',
      role: 'bot',
      text: copy.chat.welcome,
    },
  ]);
  const [draft, setDraft] = useState('');
  const [sensitiveAlert, setSensitiveAlert] = useState<string | null>(null);

  const quickFaqs = useMemo(() => getLocalizedFaqs(lang).slice(0, 6), [lang]);

  useEffect(() => {
    // Keep the initial welcome greeting translated when switching languages
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === 'welcome'
        ? [{ id: 'welcome', role: 'bot', text: copy.chat.welcome }]
        : prev
    );
  }, [copy.chat.welcome]);

  const handleDraftChange = (val: string) => {
    const check = detectSensitiveData(val);
    if (check.triggered) {
      setDraft('');
      setSensitiveAlert(copy.chat.sensitiveCleared);
      setMessages((prev) => [
        ...prev,
        {
          id: `sens-${Date.now()}`,
          role: 'bot',
          text: copy.chat.sensitiveCleared,
          sensitive: true,
        },
      ]);
      return;
    }
    setSensitiveAlert(null);
    setDraft(val);
  };

  const askQuestion = (rawQuery: string, directId?: string) => {
    const trimmed = rawQuery.trim();
    if (!trimmed) return;

    const reply = answerOfflineFaq(trimmed, KB_ENTRIES, lang, directId);
    if (reply.mode === 'sensitive') {
      setDraft('');
      setSensitiveAlert(copy.chat.sensitiveCleared);
      setMessages((prev) => [
        ...prev,
        {
          id: `sens-${Date.now()}`,
          role: 'bot',
          text: reply.text,
          sensitive: true,
        },
      ]);
      return;
    }

    setSensitiveAlert(null);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: trimmed },
      { id: `b-${Date.now() + 1}`, role: 'bot', text: reply.text },
    ]);
    setDraft('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    askQuestion(draft);
  };

  const handleClear = () => {
    stopSpeaking();
    setSensitiveAlert(null);
    setDraft('');
    setMessages([{ id: 'welcome', role: 'bot', text: copy.chat.welcome }]);
  };

  return (
    <div className="mb-card-stack">
      <GlassCard>
        <div className="mb-section-head">
          <div>
            <h2>{copy.chat.title}</h2>
            <p className="mb-sub">{copy.chat.subtitle}</p>
          </div>
          <div className="mb-btn-group">
            <SpeakButton
              id="chat-head"
              text={`${copy.chat.title}. ${copy.chat.subtitle}`}
              lang={lang}
              listenLabel={copy.voice.listen}
              stopLabel={copy.voice.stop}
              noVoiceLabel={copy.voice.noVoice}
            />
            <button type="button" className="mb-btn mb-btn-ghost" onClick={handleClear}>
              <Trash2 size={13} aria-hidden="true" />
              <span>{copy.chat.clearBtn}</span>
            </button>
          </div>
        </div>

        {sensitiveAlert && (
          <div className="mb-bad-strip" style={{ marginTop: 14 }} role="alert" data-testid="chat-sensitive-alert">
            <ShieldAlert size={16} style={{ color: 'var(--bad)', flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <span>{sensitiveAlert}</span>
          </div>
        )}

        <div className="mb-chat-log" style={{ marginTop: 16 }} aria-live="polite">
          {messages.map((item) => (
            <div
              key={item.id}
              className={`mb-chat-msg ${item.role} ${item.sensitive ? 'sensitive' : ''}`}
            >
              <div className="mb-chat-head">
                <span>{item.role === 'user' ? copy.chat.you : copy.chat.assistant}</span>
                {item.role === 'bot' && (
                  <SpeakButton
                    id={`chat-${item.id}`}
                    text={item.text}
                    lang={lang}
                    listenLabel={copy.voice.listen}
                    stopLabel={copy.voice.stop}
                    noVoiceLabel={copy.voice.noVoice}
                    compact
                  />
                )}
              </div>
              <div style={{ whiteSpace: 'pre-wrap' }}>{item.text}</div>
            </div>
          ))}
        </div>

        <div className="mb-quick-row" style={{ marginTop: 14 }}>
          {quickFaqs.map((faq) => (
            <button
              key={faq.id}
              type="button"
              className="mb-quick-btn"
              onClick={() => askQuestion(faq.question, faq.id)}
            >
              {faq.question}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mb-chat-form" style={{ marginTop: 14 }}>
          <input
            id="chat-input"
            type="text"
            className="mb-input"
            placeholder={copy.chat.placeholder}
            value={draft}
            onChange={(e) => handleDraftChange(e.target.value)}
            autoComplete="off"
          />
          <button type="submit" className="mb-btn mb-btn-primary" disabled={!draft.trim()}>
            <Send size={14} aria-hidden="true" />
            <span>{copy.chat.sendBtn}</span>
          </button>
        </form>
      </GlassCard>
    </div>
  );
}
