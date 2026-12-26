import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { getCivicTabCopy } from '../data/civicTabCopy';
import type { CivicLang } from '../data/civicSchemes';
import {
  NAME_MATCH_THRESHOLD,
  evaluateNames,
  type NameFieldKey,
  type NameFields,
} from '../engine/nameCheck';

interface NameCheckTabProps {
  lang?: CivicLang;
  names: NameFields;
  onUpdateNames: (next: NameFields, mismatchFlag: boolean, mismatchNote: string) => void;
  onUseInPaymentCheck: () => void;
}

const KEYS: NameFieldKey[] = ['aadhaar', 'bank', 'card', 'scheme'];

export function NameCheckTab({
  lang = 'en',
  names,
  onUpdateNames,
  onUseInPaymentCheck,
}: NameCheckTabProps) {
  const tc = getCivicTabCopy(lang).names;
  const fieldLabel: Record<NameFieldKey, string> = {
    aadhaar: tc.aadhaar,
    bank: tc.bank,
    card: tc.card,
    scheme: tc.scheme,
  };
  const report = evaluateNames(names);

  const handleChange = (key: NameFieldKey, raw: string) => {
    const next = { ...names, [key]: raw };
    const nextReport = evaluateNames(next);
    onUpdateNames(
      next,
      !nextReport.hasDigits && nextReport.needsReview,
      nextReport.summaryForPayment
    );
  };

  return (
    <div className="cv-stack" data-testid="tab-names">
      <div className="cv-page-head">
        <h1 className="cv-page-title">{tc.title}</h1>
        <p className="cv-page-sub">{tc.subtitle}</p>
      </div>

      <section className="cv-card">
        <div className="cv-grid-2">
          {KEYS.map((key) => (
            <div key={key}>
              <label htmlFor={`name-${key}`} className="cv-label">
                {fieldLabel[key]}
              </label>
              <input
                id={`name-${key}`}
                type="text"
                className="cv-input"
                placeholder={fieldLabel[key]}
                value={names[key]}
                onChange={(e) => handleChange(key, e.target.value)}
                data-testid={`name-input-${key}`}
              />
            </div>
          ))}
        </div>
        <p className="cv-meta" style={{ margin: '10px 0 0' }}>
          {tc.hint}
        </p>
      </section>

      {report.hasDigits && (
        <div className="cv-notice bad" role="alert" data-testid="name-digit-error">
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
          <div>{tc.digitsError}</div>
        </div>
      )}

      {!report.hasDigits && report.filledCount >= 2 && (
        <section className="cv-card" aria-label={tc.resultTitle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <div>
              <h2 className="cv-card-title">{tc.resultTitle}</h2>
              <div className="cv-meta tabular" style={{ marginTop: 3 }}>
                {tc.lowestMatch}: <strong>{report.overallScore}%</strong> · {tc.threshold} {NAME_MATCH_THRESHOLD}%
              </div>
            </div>
            <span className={`cv-status-text ${report.needsReview ? 'warn' : 'good'}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              {report.needsReview ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
              <span>{report.needsReview ? tc.reviewRecommended : tc.looksConsistent}</span>
            </span>
          </div>

          <div style={{ marginTop: 14 }}>
            {report.pairs.map((p) => (
              <div key={`${p.a}-${p.b}`} className="cv-list-row">
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>
                    {fieldLabel[p.a]} vs {fieldLabel[p.b]}
                  </div>
                  <div className="cv-bar-track" style={{ marginTop: 7, maxWidth: 280 }}>
                    <div
                      className={`cv-bar-fill ${p.status === 'match' ? '' : p.status === 'review' ? 'warn' : 'bad'}`}
                      style={{ width: `${p.score}%` }}
                    />
                  </div>
                  {p.notes.length > 0 && (
                    <div className="cv-meta" style={{ marginTop: 5 }}>
                      {tc.notesLabel}: {p.notes.join(' · ')}
                    </div>
                  )}
                </div>
                <span className={`cv-status-text tabular ${p.status === 'match' ? 'good' : p.status === 'review' ? 'warn' : 'bad'}`}>
                  {p.score}%
                </span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 16 }}>
            <button
              type="button"
              className="cv-btn cv-btn-primary"
              onClick={onUseInPaymentCheck}
              data-testid="use-in-payment-btn"
            >
              <span>{tc.useInCheckBtn}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
