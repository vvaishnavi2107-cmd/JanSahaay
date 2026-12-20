import { useState, type FormEvent } from 'react';
import { ShieldAlert, Square, Volume2 } from 'lucide-react';
import type { ScamScanRecord } from '../db';
import type { LangCode } from '../data/langMeta';
import type { MyBenefitsCopy } from '../data/myBenefitsI18n';
import { runScamShieldScan, type ExtendedScamResult } from '../engine/scamShield';
import { speakText, stopSpeaking } from '../engine/speechHelper';
import { CoinLoader } from './CoinLoader';
import { GlassCard } from './GlassCard';

interface ScamShieldTabProps {
  copy: MyBenefitsCopy;
  lang: LangCode;
  history: ScamScanRecord[];
  onSaveScan: (record: Omit<ScamScanRecord, 'id'>) => Promise<void>;
}

const SCAM_PRESETS = [
  {
    id: 'kyc',
    label: 'Fake KYC SMS',
    text: 'URGENT: Your bank account and DBT subsidy will be blocked today. Update KYC immediately at hxxps://kyc-update-bank.xyz/verify or lose Rs 2000.',
  },
  {
    id: 'upi',
    label: 'UPI Collect Trap',
    text: 'Congratulations! Rs 4,500 scholarship refund approved. Scan QR code and enter your UPI PIN to receive money into your account.',
  },
  {
    id: 'dbt',
    label: 'Fake DBT Refund',
    text: 'PM Kisan / Ladli Behna pending subsidy Rs 6,000 claim now! Click bit.ly/dbt-claim-free and pay Rs 99 verification fee.',
  },
  {
    id: 'pension',
    label: 'Pension Life Cert Call',
    text: 'Dear Pensioner, your PPO number is cancelled. Share OTP to renew Jeevan Pramaan Life Certificate online now.',
  },
  {
    id: 'apk',
    label: '.APK Instant Loan',
    text: '0% interest instant loan Rs 50,000 no CIBIL check! Download loan-fast.apk from WhatsApp link and pay processing fee Rs 499.',
  },
];

export function ScamShieldTab({ copy, lang, history, onSaveScan }: ScamShieldTabProps) {
  const [message, setMessage] = useState('');
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<ExtendedScamResult | null>(null);
  const [speaking, setSpeaking] = useState(false);

  const handleScan = (e?: FormEvent) => {
    e?.preventDefault();
    if (!message.trim() || scanning) return;
    setScanning(true);
    setResult(null);

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(
      async () => {
        const out = runScamShieldScan(message);
        setResult(out);
        await onSaveScan({
          createdAt: new Date().toISOString(),
          redactedPreview: out.redactedPreview,
          riskScore: out.riskScore,
          verdict: out.verdict,
          scamCategories: out.categories.map((c) => c.label),
          hadSensitiveRedacted: out.hadSensitiveRedacted,
        });
        setScanning(false);
      },
      reduced ? 0 : 620
    );
  };

  const verdictLabel = (v: 'good' | 'warn' | 'bad') =>
    v === 'bad'
      ? copy.scam.verdictBad
      : v === 'warn'
        ? copy.scam.verdictWarn
        : copy.scam.verdictSafe;

  const handleListen = () => {
    if (!result) return;
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    const text = `${verdictLabel(result.verdict)}. Risk score ${result.riskScore} out of 100. ${result.categories
      .map((c) => `${c.label}. ${c.explanation}`)
      .join(' ')}`;
    speakText(text, lang, () => setSpeaking(true), () => setSpeaking(false));
  };

  return (
    <div className="mb-card-stack">
      <GlassCard>
        <h2>{copy.scam.title}</h2>
        <p className="mb-sub">{copy.scam.subtitle}</p>

        <div className="mb-quick-row" style={{ marginTop: 14 }}>
          {SCAM_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className="mb-quick-btn"
              onClick={() => {
                setMessage(preset.text);
                setResult(null);
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleScan} style={{ marginTop: 14 }}>
          <label htmlFor="scam-input" className="mb-label">
            {lang === 'hi' ? 'संदिग्ध संदेश या लिंक' : 'Suspicious SMS, WhatsApp text, or link'}
          </label>
          <textarea
            id="scam-input"
            className="mb-textarea"
            placeholder={copy.scam.placeholder}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <div className="mb-btn-group" style={{ marginTop: 12 }}>
            <button
              type="submit"
              className="mb-btn mb-btn-primary"
              disabled={!message.trim() || scanning}
            >
              {scanning ? (
                <>
                  <CoinLoader size="xs" label={copy.scam.scanning} />
                  <span>{copy.scam.scanning}</span>
                </>
              ) : (
                <span>{copy.scam.scanBtn}</span>
              )}
            </button>

            <button
              type="button"
              className="mb-btn mb-btn-ghost"
              onClick={() => {
                setMessage('');
                setResult(null);
                stopSpeaking();
                setSpeaking(false);
              }}
            >
              {copy.scam.clearBtn}
            </button>
          </div>
        </form>
      </GlassCard>

      {scanning && (
        <div className="mb-loading-panel" role="status" aria-live="polite">
          <CoinLoader size="lg" label={copy.scam.scanning} />
          <span className="mb-meta">{copy.scam.scanning}</span>
        </div>
      )}

      {result && !scanning && (
        <GlassCard>
          <div className="mb-section-head">
            <div className="mb-btn-group">
              <span className={`mb-tag ${result.verdict}`}>
                {verdictLabel(result.verdict)} · {result.riskScore}/100
              </span>
              {result.hadSensitiveRedacted && (
                <span className="mb-tag neutral">{copy.scam.redactedNotice}</span>
              )}
            </div>

            <button type="button" className="mb-btn mb-btn-ghost" onClick={handleListen}>
              {speaking ? <Square size={12} aria-hidden="true" /> : <Volume2 size={13} aria-hidden="true" />}
              <span>{speaking ? copy.stop : copy.listen}</span>
            </button>
          </div>

          {result.categories.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
              {result.categories.map((cat) => (
                <div key={cat.id} className="mb-bad-strip" style={{ flexDirection: 'column', gap: 4 }}>
                  <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <ShieldAlert size={15} aria-hidden="true" />
                    <span>{cat.label}</span>
                  </strong>
                  <span>{cat.explanation}</span>
                </div>
              ))}
            </div>
          )}

          {result.linkReports.length > 0 && (
            <div style={{ marginTop: 16 }}>
              <div className="mb-label">
                {lang === 'hi' ? 'गैर-क्लिक लिंक विश्लेषण' : 'Non-Clickable Link Report'}
              </div>
              <pre className="mb-pre-box">
                {result.linkReports
                  .map((l) => {
                    const defanged = l.raw
                      .replace(/^https?:\/\//i, 'hxxp://')
                      .replace(/\./g, '[.]');
                    const flagList = l.flags.length
                      ? l.flags.map((f) => f.id.replace(/_/g, ' ')).join(', ')
                      : 'none';
                    return `${defanged}\n  Domain: ${l.host || 'unknown'} · Status: ${l.status.toUpperCase()} · Flags: ${flagList}`;
                  })
                  .join('\n\n')}
              </pre>
            </div>
          )}

          <div className="mb-inner-box" style={{ marginTop: 14 }}>
            <div className="mb-label">
              {lang === 'hi' ? 'सुरक्षित सहेजा गया अंश' : 'Redacted Preview Saved Locally'}
            </div>
            <p className="mb-meta" style={{ margin: 0, wordBreak: 'break-word' }}>
              {result.redactedPreview}
            </p>
          </div>
        </GlassCard>
      )}

      <GlassCard>
        <h3>{copy.scam.historyTitle}</h3>
        {history.length === 0 ? (
          <p className="mb-sub">{copy.scam.noHistory}</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
            {history.slice(0, 8).map((item) => (
              <div key={item.id ?? item.createdAt} className="mb-inner-box">
                <div className="mb-section-head">
                  <span className={`mb-tag ${item.verdict}`}>
                    {verdictLabel(item.verdict)} · {item.riskScore}/100
                  </span>
                  <span className="mb-meta">
                    {new Date(item.createdAt).toLocaleString()}
                  </span>
                </div>
                <p style={{ margin: '6px 0 0', fontSize: 12, wordBreak: 'break-word' }}>
                  {item.redactedPreview}
                </p>
                {item.scamCategories.length > 0 && (
                  <div className="mb-meta" style={{ marginTop: 4 }}>
                    {item.scamCategories.join(' · ')}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
