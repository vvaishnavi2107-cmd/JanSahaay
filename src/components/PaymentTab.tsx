import { useState, type FormEvent } from 'react';
import { Download, ExternalLink, ShieldCheck } from 'lucide-react';
import type { PaymentCheckRecord, UserProfile } from '../db';
import type { LangCode } from '../data/langMeta';
import type { AppCopy } from '../i18n';
import {
  diagnosePaymentStatus,
  renderActionCardDataUrl,
  type PaymentDiagnosticInput,
  type PaymentDiagnosticResult,
} from '../engine/paymentDiagnostics';
import { CoinLoader } from './CoinLoader';
import { GlassCard } from './GlassCard';
import { SpeakButton } from './SpeakButton';

interface PaymentTabProps {
  copy: AppCopy;
  lang: LangCode;
  profile: UserProfile | null;
  history: PaymentCheckRecord[];
  onSaveCheck: (record: Omit<PaymentCheckRecord, 'id'>) => Promise<void>;
}

const DEFAULT_INPUT: PaymentDiagnosticInput = {
  schemeName: '',
  applicationDate: '',
  expectedAmount: 2000,
  monthsReceived: 2,
  monthsMissed: 2,
  usualCreditDate: '',
  smsErrorText: '',
  openedNewAccountRecently: false,
  isAccountDormantOrNew: false,
};

export function PaymentTab({ copy, lang, profile, history, onSaveCheck }: PaymentTabProps) {
  const [input, setInput] = useState<PaymentDiagnosticInput>(DEFAULT_INPUT);
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<PaymentDiagnosticResult | null>(null);

  const handleRunCheck = (e: FormEvent) => {
    e.preventDefault();
    if (checking) return;
    setChecking(true);
    setResult(null);

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(
      async () => {
        const out = diagnosePaymentStatus(input, profile);
        setResult(out);
        await onSaveCheck({
          createdAt: new Date().toISOString(),
          schemeName: input.schemeName.trim() || copy.payment.title,
          applicationDate: input.applicationDate,
          expectedAmount: Number(input.expectedAmount) || 0,
          monthsReceived: Number(input.monthsReceived) || 0,
          monthsMissed: Number(input.monthsMissed) || 0,
          usualCreditDate: input.usualCreditDate,
          smsErrorText: out.redactedSms,
          riskLevel: out.riskLevel,
          flags: out.flags,
        });
        setChecking(false);
      },
      reduced ? 0 : 620
    );
  };

  const handleDownloadCard = () => {
    if (!result) return;
    const dataUrl = renderActionCardDataUrl(input, result, profile);
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = 'my_benefits_csc_bank_action_card.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const riskLabel = (level: 'high' | 'medium' | 'low') => copy.payment.riskLabels[level];

  const resultSpeech = result
    ? `${copy.payment.riskPrefix} ${riskLabel(result.riskLevel)}. ${result.flags
        .map((f) => `${f.title}. ${f.summary}`)
        .join(' ')}`
    : '';

  return (
    <div className="mb-card-stack">
      <GlassCard>
        <div className="mb-section-head">
          <div>
            <h2>{copy.payment.title}</h2>
            <p className="mb-sub">{copy.payment.subtitle}</p>
          </div>
          <SpeakButton
            id="payment-head"
            text={`${copy.payment.title}. ${copy.payment.subtitle}`}
            lang={lang}
            listenLabel={copy.voice.listen}
            stopLabel={copy.voice.stop}
            noVoiceLabel={copy.voice.noVoice}
          />
        </div>

        <form onSubmit={handleRunCheck} style={{ marginTop: 18 }}>
          <div className="mb-form-grid">
            <div className="mb-field-full">
              <label htmlFor="pay-scheme" className="mb-label">
                {copy.payment.schemeLabel}
              </label>
              <input
                id="pay-scheme"
                type="text"
                className="mb-input"
                placeholder={copy.payment.schemePlaceholder}
                value={input.schemeName}
                onChange={(e) => setInput((prev) => ({ ...prev, schemeName: e.target.value }))}
              />
            </div>

            <div>
              <label htmlFor="pay-app-date" className="mb-label">
                {copy.payment.appDateLabel}
              </label>
              <input
                id="pay-app-date"
                type="date"
                className="mb-input"
                value={input.applicationDate}
                onChange={(e) => setInput((prev) => ({ ...prev, applicationDate: e.target.value }))}
              />
            </div>

            <div>
              <label htmlFor="pay-amount" className="mb-label">
                {copy.payment.amountLabel}
              </label>
              <input
                id="pay-amount"
                type="number"
                min={0}
                step={50}
                className="mb-input"
                value={input.expectedAmount}
                onChange={(e) =>
                  setInput((prev) => ({ ...prev, expectedAmount: Number(e.target.value) }))
                }
              />
            </div>

            <div>
              <label htmlFor="pay-received" className="mb-label">
                {copy.payment.receivedLabel}
              </label>
              <input
                id="pay-received"
                type="number"
                min={0}
                className="mb-input"
                value={input.monthsReceived}
                onChange={(e) =>
                  setInput((prev) => ({ ...prev, monthsReceived: Number(e.target.value) }))
                }
              />
            </div>

            <div>
              <label htmlFor="pay-missed" className="mb-label">
                {copy.payment.missedLabel}
              </label>
              <input
                id="pay-missed"
                type="number"
                min={0}
                className="mb-input"
                value={input.monthsMissed}
                onChange={(e) =>
                  setInput((prev) => ({ ...prev, monthsMissed: Number(e.target.value) }))
                }
              />
            </div>

            <div className="mb-field-full">
              <label htmlFor="pay-credit-date" className="mb-label">
                {copy.payment.creditDateLabel}
              </label>
              <input
                id="pay-credit-date"
                type="text"
                className="mb-input"
                placeholder={copy.payment.creditDatePlaceholder}
                value={input.usualCreditDate}
                onChange={(e) => setInput((prev) => ({ ...prev, usualCreditDate: e.target.value }))}
              />
            </div>

            <div className="mb-field-full">
              <label htmlFor="pay-sms" className="mb-label">
                {copy.payment.smsLabel}
              </label>
              <textarea
                id="pay-sms"
                className="mb-textarea"
                placeholder={copy.payment.smsPlaceholder}
                value={input.smsErrorText}
                onChange={(e) => setInput((prev) => ({ ...prev, smsErrorText: e.target.value }))}
              />
            </div>

            <label className="mb-check-row">
              <input
                type="checkbox"
                checked={Boolean(input.openedNewAccountRecently)}
                onChange={(e) =>
                  setInput((prev) => ({ ...prev, openedNewAccountRecently: e.target.checked }))
                }
              />
              <span>{copy.payment.newAcctCheck}</span>
            </label>

            <label className="mb-check-row">
              <input
                type="checkbox"
                checked={Boolean(input.isAccountDormantOrNew)}
                onChange={(e) =>
                  setInput((prev) => ({ ...prev, isAccountDormantOrNew: e.target.checked }))
                }
              />
              <span>{copy.payment.dormantCheck}</span>
            </label>
          </div>

          <div style={{ marginTop: 18 }}>
            <button type="submit" className="mb-btn mb-btn-primary" disabled={checking}>
              {checking ? (
                <>
                  <CoinLoader size="xs" label={copy.payment.checking} />
                  <span>{copy.payment.checking}</span>
                </>
              ) : (
                <span>{copy.payment.runBtn}</span>
              )}
            </button>
          </div>
        </form>
      </GlassCard>

      {checking && (
        <div className="mb-loading-panel" role="status" aria-live="polite">
          <CoinLoader size="lg" label={copy.payment.checking} />
          <span className="mb-meta">{copy.payment.checking}</span>
        </div>
      )}

      {result && !checking && (
        <GlassCard>
          <div className="mb-section-head">
            <div className="mb-btn-group">
              <span
                className={`mb-tag ${
                  result.riskLevel === 'high'
                    ? 'bad'
                    : result.riskLevel === 'medium'
                      ? 'warn'
                      : 'good'
                }`}
              >
                {copy.payment.riskPrefix} {riskLabel(result.riskLevel)}
              </span>
              {result.hadSensitiveRedacted && (
                <span className="mb-tag neutral">{copy.scam.redactedNotice}</span>
              )}
            </div>

            <div className="mb-btn-group">
              <SpeakButton
                id="payment-result"
                text={resultSpeech}
                lang={lang}
                listenLabel={copy.voice.listen}
                stopLabel={copy.voice.stop}
                noVoiceLabel={copy.voice.noVoice}
              />
              <button type="button" className="mb-btn mb-btn-primary" onClick={handleDownloadCard}>
                <Download size={14} aria-hidden="true" />
                <span>{copy.payment.downloadCardBtn}</span>
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
            {result.flags.map((flag) => (
              <div
                key={flag.id}
                className={
                  flag.severity === 'bad'
                    ? 'mb-bad-strip'
                    : flag.severity === 'warn'
                      ? 'mb-warn-strip'
                      : 'mb-good-strip'
                }
                style={{ flexDirection: 'column', gap: 4 }}
              >
                <strong>{flag.title}</strong>
                <span>{flag.summary}</span>
              </div>
            ))}
          </div>

          <div className="mb-npci-box" data-testid="npci-seeding-card">
            <div className="mb-section-head">
              <div style={{ flex: 1, minWidth: 200 }}>
                <div className="mb-btn-group" style={{ marginBottom: 4 }}>
                  <strong style={{ fontSize: 12.5 }}>
                    {copy.portalUi?.npciTitle ?? 'Check NPCI / Bank Seeding Status'}
                  </strong>
                  <span className="mb-gov-badge">
                    <ShieldCheck size={12} aria-hidden="true" />
                    <span>{copy.portalUi?.npciBadge ?? 'Official NPCI'}</span>
                  </span>
                </div>
                <p className="mb-meta" style={{ margin: 0 }}>
                  {copy.portalUi?.npciDesc ??
                    'Visit Bharat Aadhaar Seeding Enabler (BASE) on npci.org.in (Consumer → BASE) to verify your active DBT bank account.'}
                </p>
              </div>
              <a
                href="https://www.npci.org.in"
                target="_blank"
                rel="noopener noreferrer"
                className="mb-btn mb-apply-btn"
              >
                <span>{copy.portalUi?.npciBtn ?? 'Open NPCI BASE ↗'}</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
            <p className="mb-apply-warn" style={{ marginTop: 8 }}>
              {copy.portalUi?.npciWarn ??
                'Opens official NPCI site in a new tab. Never share OTP or PIN with anyone.'}
            </p>
          </div>

          <div style={{ marginTop: 20 }}>
            <h3>{copy.payment.ladderTitle}</h3>
            <ol className="mb-ladder">
              {result.escalationLadder.map((step) => (
                <li key={step.step} className="mb-ladder-item">
                  <span className="mb-step-num">{step.step}</span>
                  <div>
                    <strong>{step.level}</strong>{' '}
                    <span className="mb-meta">· {step.timeline}</span>
                    <p style={{ margin: '4px 0 0', fontSize: 12.5, color: 'var(--muted)' }}>
                      {step.action}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </GlassCard>
      )}

      <GlassCard>
        <h3>{copy.payment.historyTitle}</h3>
        {history.length === 0 ? (
          <p className="mb-sub">{copy.payment.noHistory}</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
            {history.slice(0, 6).map((item) => (
              <div key={item.id ?? item.createdAt} className="mb-inner-box">
                <div className="mb-section-head">
                  <strong>{item.schemeName}</strong>
                  <span
                    className={`mb-tag ${
                      item.riskLevel === 'high'
                        ? 'bad'
                        : item.riskLevel === 'medium'
                          ? 'warn'
                          : 'good'
                    }`}
                  >
                    {riskLabel(item.riskLevel)}
                  </span>
                </div>
                <div className="mb-meta" style={{ marginTop: 4 }}>
                  {new Date(item.createdAt).toLocaleString()} · ₹{item.expectedAmount} ·{' '}
                  {item.monthsReceived} / {item.monthsMissed} {copy.payment.historyMeta}
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
