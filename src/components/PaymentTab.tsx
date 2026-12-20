import { useState, type FormEvent } from 'react';
import { Download, Square, Volume2 } from 'lucide-react';
import type { PaymentCheckRecord, UserProfile } from '../db';
import type { LangCode } from '../data/langMeta';
import type { MyBenefitsCopy } from '../data/myBenefitsI18n';
import {
  diagnosePaymentStatus,
  renderActionCardDataUrl,
  type PaymentDiagnosticInput,
  type PaymentDiagnosticResult,
} from '../engine/paymentDiagnostics';
import { speakText, stopSpeaking } from '../engine/speechHelper';
import { CoinLoader } from './CoinLoader';
import { GlassCard } from './GlassCard';

interface PaymentTabProps {
  copy: MyBenefitsCopy;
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
  const [speaking, setSpeaking] = useState(false);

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
          schemeName: input.schemeName.trim() || 'DBT Benefit Scheme',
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

  const handleListen = () => {
    if (!result) return;
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    const text = `Risk level: ${result.riskLevel}. ${result.flags
      .map((f) => `${f.title}. ${f.summary}`)
      .join(' ')}`;
    speakText(text, lang, () => setSpeaking(true), () => setSpeaking(false));
  };

  return (
    <div className="mb-card-stack">
      <GlassCard>
        <h2>{copy.payment.title}</h2>
        <p className="mb-sub">{copy.payment.subtitle}</p>

        <form onSubmit={handleRunCheck} style={{ marginTop: 18 }}>
          <div className="mb-form-grid">
            <div className="mb-field-full">
              <label htmlFor="pay-scheme" className="mb-label">
                {lang === 'hi' ? 'योजना का नाम' : 'Scheme Name'}
              </label>
              <input
                id="pay-scheme"
                type="text"
                className="mb-input"
                placeholder={lang === 'hi' ? 'जैसे: PMMVY / वृद्धावस्था पेंशन / छात्रवृत्ति' : 'e.g. PMMVY / Old-Age Pension / Scholarship'}
                value={input.schemeName}
                onChange={(e) => setInput((prev) => ({ ...prev, schemeName: e.target.value }))}
              />
            </div>

            <div>
              <label htmlFor="pay-app-date" className="mb-label">
                {lang === 'hi' ? 'आवेदन तिथि' : 'Application Date'}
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
                {lang === 'hi' ? 'अपेक्षित मासिक/किश्त राशि (₹)' : 'Expected Installment Amount (₹)'}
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
                {lang === 'hi' ? 'अब तक मिली किश्तें' : 'Months / Installments Received'}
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
                {lang === 'hi' ? 'छूटी हुई किश्तें' : 'Months / Installments Missed'}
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
                {lang === 'hi' ? 'सामान्य क्रेडिट तिथि' : 'Usual Credit Date (e.g. 5th of month)'}
              </label>
              <input
                id="pay-credit-date"
                type="text"
                className="mb-input"
                placeholder={lang === 'hi' ? 'जैसे: हर महीने की 10 तारीख' : 'e.g. 5th – 10th of month'}
                value={input.usualCreditDate}
                onChange={(e) => setInput((prev) => ({ ...prev, usualCreditDate: e.target.value }))}
              />
            </div>

            <div className="mb-field-full">
              <label htmlFor="pay-sms" className="mb-label">
                {lang === 'hi'
                  ? 'बैंक/डीबीटी एसएमएस या त्रुटि संदेश (संवेदनशील नंबर स्वतः हट जाएंगे)'
                  : 'Error / Status SMS Text (sensitive IDs are automatically redacted)'}
              </label>
              <textarea
                id="pay-sms"
                className="mb-textarea"
                placeholder={
                  lang === 'hi'
                    ? 'जैसे: DBT payment rejected — Aadhaar inactive on NPCI mapper...'
                    : 'e.g. DBT credit failed: inactive Aadhaar / NPCI mapper mismatch / account dormant...'
                }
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
              <span>
                {lang === 'hi'
                  ? 'हाल ही में दूसरा बैंक खाता खुलवाया या e-KYC किया'
                  : 'Opened a new bank account or did e-KYC recently'}
              </span>
            </label>

            <label className="mb-check-row">
              <input
                type="checkbox"
                checked={Boolean(input.isAccountDormantOrNew)}
                onChange={(e) =>
                  setInput((prev) => ({ ...prev, isAccountDormantOrNew: e.target.checked }))
                }
              />
              <span>
                {lang === 'hi'
                  ? 'खाता निष्क्रिय / re-KYC लंबित है'
                  : 'Account may be dormant or missing re-KYC'}
              </span>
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
                {lang === 'hi' ? 'जोखिम स्तर: ' : 'Risk: '}
                {result.riskLevel.toUpperCase()}
              </span>
              {result.hadSensitiveRedacted && (
                <span className="mb-tag neutral">{copy.scam.redactedNotice}</span>
              )}
            </div>

            <div className="mb-btn-group">
              <button type="button" className="mb-btn mb-btn-ghost" onClick={handleListen}>
                {speaking ? <Square size={12} aria-hidden="true" /> : <Volume2 size={13} aria-hidden="true" />}
                <span>{speaking ? copy.stop : copy.listen}</span>
              </button>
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
                    {item.riskLevel.toUpperCase()}
                  </span>
                </div>
                <div className="mb-meta" style={{ marginTop: 4 }}>
                  {new Date(item.createdAt).toLocaleString()} · ₹{item.expectedAmount} ·{' '}
                  {item.monthsReceived} received / {item.monthsMissed} missed
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
