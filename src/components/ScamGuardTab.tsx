import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, ShieldAlert } from 'lucide-react';
import { getCivicTabCopy } from '../data/civicTabCopy';
import type { CivicLang } from '../data/civicSchemes';
import { analyzeScamMessage, type ScamAnalysisResult } from '../engine/scamGuardNb';
import { getVoiceScripts } from '../data/voiceScripts';
import { ReadAloudButton } from './ReadAloudButton';

const EXAMPLES = [
  'Urgent: Your PM-KISAN payment is on hold. Install pm-kisan-update.apk from http://pmkisan-gov-in.xyz and share OTP to release Rs 2000.',
  'Pay Rs 500 processing fee via UPI now to release your pending pension.',
  'Reminder: Check your application status on pmkisan.gov.in or visit your Block Office.',
];

interface ScamGuardTabProps {
  lang?: CivicLang;
}

export function ScamGuardTab({ lang = 'en' }: ScamGuardTabProps) {
  const tc = getCivicTabCopy(lang).scam;
  const [text, setText] = useState('');
  const [result, setResult] = useState<ScamAnalysisResult | null>(null);

  const handleCheck = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setResult(analyzeScamMessage(text));
  };

  return (
    <div className="cv-stack" data-testid="tab-scam">
      <div className="cv-page-head">
        <h1 className="cv-page-title">{tc.title}</h1>
        <p className="cv-page-sub">{tc.subtitle}</p>
      </div>

      <section className="cv-card">
        <form onSubmit={handleCheck} className="cv-stack" style={{ gap: 12 }}>
          <div>
            <label htmlFor="scam-text" className="cv-label">{tc.label}</label>
            <textarea
              id="scam-text"
              className="cv-textarea"
              placeholder={tc.placeholder}
              value={text}
              onChange={(e) => setText(e.target.value)}
              data-testid="scam-input"
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button type="submit" className="cv-btn cv-btn-primary" data-testid="scam-check-btn">
              <ShieldAlert size={15} aria-hidden="true" />
              <span>{tc.checkBtn}</span>
            </button>
            <button
              type="button"
              className="cv-btn cv-btn-sm"
              onClick={() => {
                setText(EXAMPLES[0]);
                setResult(analyzeScamMessage(EXAMPLES[0]));
              }}
            >
              {tc.fakeSample}
            </button>
            <button
              type="button"
              className="cv-btn cv-btn-sm"
              onClick={() => {
                setText(EXAMPLES[2]);
                setResult(analyzeScamMessage(EXAMPLES[2]));
              }}
            >
              {tc.officialSample}
            </button>
          </div>
        </form>
      </section>

      {result && (
        <section className="cv-card" aria-label="Scam check result" data-testid="scam-result">
          <div
            className={`cv-notice ${
              result.level === 'high' ? 'bad' : result.level === 'medium' ? 'warn' : 'good'
            }`}
          >
            {result.level === 'low' ? (
              <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            ) : (
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            )}
            <div>
              <strong style={{ textTransform: 'capitalize' }}>
                {result.level} risk · score {result.score}/100
              </strong>
              <div style={{ marginTop: 4 }}>{result.advice}</div>
            </div>
          </div>

          <div style={{ marginTop: 10 }}>
            <ReadAloudButton
              id="scam-result"
              lang={lang}
              text={getVoiceScripts(lang).scamSummary(
                result.level,
                result.score,
                result.advice,
                result.reasons[0]
              )}
            />
          </div>

          {result.reasons.length > 0 && (
            <div style={{ marginTop: 14 }}>
              <h2 className="cv-card-title" style={{ fontSize: 14.5 }}>{tc.whyFlagged}</h2>
              <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: 13.5, color: 'var(--muted)' }}>
                {result.reasons.map((r) => (
                  <li key={r} style={{ marginBottom: 4 }}>{r}</li>
                ))}
              </ul>
            </div>
          )}

          {result.urlsChecked.length > 0 && (
            <div style={{ marginTop: 14 }}>
              <h2 className="cv-card-title" style={{ fontSize: 14.5 }}>{tc.linksFound}</h2>
              {result.urlsChecked.map((u) => (
                <div key={u.host} className="cv-list-row">
                  <div>
                    <div className="id-mono" style={{ fontWeight: 600 }}>{u.host}</div>
                    {u.reason && <div className="cv-meta">{u.reason}</div>}
                  </div>
                  <span className={`cv-status-text ${u.isOfficialGov ? 'good' : u.suspicious ? 'bad' : 'warn'}`}>
                    {u.isOfficialGov ? tc.officialGov : u.suspicious ? tc.suspicious : tc.unverified}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--divider)', display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <span className="cv-meta">{tc.helplineNote}</span>
            <a
              href="https://cybercrime.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="cv-btn cv-btn-sm"
            >
              <span>cybercrime.gov.in</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>
        </section>
      )}
    </div>
  );
}
