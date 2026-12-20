import { useState, type FormEvent } from 'react';
import { Send, ShieldAlert, Square, Trash2, Volume2 } from 'lucide-react';
import type { LangCode } from '../data/langMeta';
import type { MyBenefitsCopy } from '../data/myBenefitsI18n';
import kbData from '../data/knowledgeBase.json';
import { answerOfflineFaq, type KnowledgeEntry } from '../engine/faqMatcher';
import { detectSensitiveData } from '../engine/sensitiveGuard';
import { speakText, stopSpeaking } from '../engine/speechHelper';
import { GlassCard } from './GlassCard';

interface ChatbotTabProps {
  copy: MyBenefitsCopy;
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
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const isHi = lang === 'hi';

  const handleDraftChange = (val: string) => {
    // Live Sensitive-Data Redactor: immediately clears input on Aadhaar, PAN, IFSC, bank account, OTP, PIN, or CVV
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

  const askQuestion = (rawQuery: string) => {
    const trimmed = rawQuery.trim();
    if (!trimmed) return;

    const reply = answerOfflineFaq(trimmed, KB_ENTRIES, lang);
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

  const handleListen = (item: ChatItem) => {
    if (speakingId === item.id) {
      stopSpeaking();
      setSpeakingId(null);
      return;
    }
    speakText(item.text, lang, () => setSpeakingId(item.id), () => setSpeakingId(null));
  };

  const handleClear = () => {
    stopSpeaking();
    setSpeakingId(null);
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
          <button type="button" className="mb-btn mb-btn-ghost" onClick={handleClear}>
            <Trash2 size={13} aria-hidden="true" />
            <span>{copy.chat.clearBtn}</span>
          </button>
        </div>

        {sensitiveAlert && (
          <div className="mb-bad-strip" style={{ marginTop: 14 }} role="alert" data-testid="chat-sensitive-alert">
            <ShieldAlert size={16} style={{ color: 'var(--bad)', flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <span>{sensitiveAlert}</span>
          </div>
        )}

        <div className="mb-chat-log" style={{ marginTop: 16 }} aria-live="polite">
          {messages.map((item) => {
            const isSpeaking = speakingId === item.id;
            return (
              <div
                key={item.id}
                className={`mb-chat-msg ${item.role} ${item.sensitive ? 'sensitive' : ''}`}
              >
                <div className="mb-chat-head">
                  <span>{item.role === 'user' ? copy.chat.you : copy.chat.assistant}</span>
                  {item.role === 'bot' && (
                    <button
                      type="button"
                      className="mb-btn mb-btn-ghost"
                      style={{ minHeight: 28, padding: '0 8px', fontSize: 10.5 }}
                      onClick={() => handleListen(item)}
                      aria-label={isSpeaking ? copy.stop : copy.listen}
                    >
                      {isSpeaking ? (
                        <Square size={11} aria-hidden="true" />
                      ) : (
                        <Volume2 size={12} aria-hidden="true" />
                      )}
                      <span>{isSpeaking ? copy.stop : copy.listen}</span>
                    </button>
                  )}
                </div>
                <div style={{ whiteSpace: 'pre-wrap' }}>{item.text}</div>
              </div>
            );
          })}
        </div>

        <div className="mb-quick-row" style={{ marginTop: 14 }}>
          {KB_ENTRIES.slice(0, 6).map((entry) => {
            const q = isHi ? entry.questionHi : entry.questionEn;
            return (
              <button
                key={entry.id}
                type="button"
                className="mb-quick-btn"
                onClick={() => askQuestion(q)}
              >
                {q}
              </button>
            );
          })}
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
