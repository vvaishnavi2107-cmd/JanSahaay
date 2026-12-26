import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { getCivicTabCopy } from '../data/civicTabCopy';
import { getLocalizedScheme } from '../data/civicSchemeTranslations';
import {
  buildLocalizedHelpDeskChecklist,
  getGuideAriaLabel,
  getLocalizedCpgramsSteps,
  getLocalizedRtiGuidance,
} from '../data/guideI18n';
import {
  CIVIC_SCHEMES,
  SCHEME_BY_ID,
  type CivicLang,
  type CivicSchemeId,
} from '../data/civicSchemes';
import { getVoiceScripts } from '../data/voiceScripts';
import { ReadAloudButton } from './ReadAloudButton';

interface GuideTabProps {
  lang: CivicLang;
  progress: Record<string, number[]>;
  onToggleStep: (schemeId: CivicSchemeId, step: number) => void;
}

export function GuideTab({ lang, progress, onToggleStep }: GuideTabProps) {
  const [schemeId, setSchemeId] = useState<CivicSchemeId>('ignoaps');
  const tc = getCivicTabCopy(lang).guide;
  const scheme = SCHEME_BY_ID[schemeId];
  const steps = buildLocalizedHelpDeskChecklist(scheme, lang);
  const cpgramsSteps = getLocalizedCpgramsSteps(lang);
  const rtiGuidance = getLocalizedRtiGuidance(lang);
  const doneSet = new Set(progress[schemeId] ?? []);
  const pct = Math.round((doneSet.size / steps.length) * 100);
  const guideAudioText = getVoiceScripts(lang).guideSummary(
    getLocalizedScheme(scheme, lang).name,
    doneSet.size,
    steps.length
  );

  return (
    <div className="cv-stack" data-testid="tab-guide">
      <div className="cv-page-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <h1 className="cv-page-title">{tc.title}</h1>
          <p className="cv-page-sub">{tc.subtitle}</p>
        </div>
        <ReadAloudButton id={`guide-${schemeId}`} text={guideAudioText} lang={lang} />
      </div>

      <section className="cv-card">
        <div className="cv-grid-2" style={{ alignItems: 'end' }}>
          <div>
            <label htmlFor="guide-scheme" className="cv-label">{tc.chooseScheme}</label>
            <select
              id="guide-scheme"
              className="cv-select"
              value={schemeId}
              onChange={(e) => setSchemeId(e.target.value as CivicSchemeId)}
            >
              {CIVIC_SCHEMES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.shortName} — {getLocalizedScheme(s, lang).name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
              <span style={{ fontWeight: 600 }}>{tc.progress}</span>
              <span className="tabular cv-meta">
                {doneSet.size} / {steps.length} ({pct}%)
              </span>
            </div>
            <div className="cv-bar-track">
              <div className="cv-bar-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>
      </section>

      <section className="cv-card" aria-label={getGuideAriaLabel(lang)}>
        {steps.map((s) => {
          const checked = doneSet.has(s.step);
          return (
            <label
              key={s.step}
              className="cv-list-row"
              style={{ cursor: 'pointer', alignItems: 'flex-start' }}
            >
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flex: 1 }}>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleStep(schemeId, s.step)}
                  style={{ width: 18, height: 18, marginTop: 2, accentColor: 'var(--accent)', flexShrink: 0 }}
                  data-testid={`guide-step-${s.step}`}
                />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14.5, textDecoration: checked ? 'line-through' : 'none', color: checked ? 'var(--muted)' : 'var(--fg)' }}>
                    <span className="tabular">{s.step}.</span> {s.title}
                  </div>
                  <div className="cv-meta" style={{ marginTop: 3 }}>{s.detail}</div>
                  <div className="cv-meta" style={{ marginTop: 2 }}>{tc.whereLabel}: {s.where}</div>
                </div>
              </div>
            </label>
          );
        })}
      </section>

      <div className="cv-grid-2">
        <section className="cv-card">
          <h2 className="cv-card-title">{tc.cpgramsTitle}</h2>
          <ol style={{ margin: '10px 0 12px', paddingLeft: 18, fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.55 }}>
            {cpgramsSteps.map((line) => (
              <li key={line} style={{ marginBottom: 6 }}>{line}</li>
            ))}
          </ol>
          <a
            href="https://pgportal.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="cv-btn cv-btn-sm"
          >
            <span>{tc.openCpgrams}</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </section>

        <section className="cv-card">
          <h2 className="cv-card-title">{tc.rtiTitle}</h2>
          <ul style={{ margin: '10px 0 12px', paddingLeft: 18, fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.55 }}>
            {rtiGuidance.map((line) => (
              <li key={line} style={{ marginBottom: 6 }}>{line}</li>
            ))}
          </ul>
          <a
            href="https://rtionline.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="cv-btn cv-btn-sm"
          >
            <span>{tc.openRti}</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </section>
      </div>
    </div>
  );
}
