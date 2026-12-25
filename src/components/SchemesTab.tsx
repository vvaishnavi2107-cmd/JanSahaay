import { useMemo, useState } from 'react';
import { ExternalLink, RefreshCw, ShieldCheck } from 'lucide-react';
import type { UserProfile } from '../db';
import type { LangCode } from '../data/langMeta';
import schemesData from '../data/schemes.json';
import { getLocalizedScheme } from '../data/schemesLocalized';
import type { AppCopy } from '../i18n';
import { matchSchemesToProfile, type SchemeEntry } from '../engine/schemeMatcher';
import { CoinLoader } from './CoinLoader';
import { GlassCard } from './GlassCard';
import { SpeakButton } from './SpeakButton';

interface SchemesTabProps {
  copy: AppCopy;
  lang: LangCode;
  profile: UserProfile | null;
  onSchemeCheck?: () => void;
}

const ALL_SCHEMES = schemesData as SchemeEntry[];

export function SchemesTab({ copy, lang, profile, onSchemeCheck }: SchemesTabProps) {
  const [filter, setFilter] = useState<'matched' | 'all'>(() => (profile ? 'matched' : 'all'));
  const [checking, setChecking] = useState(false);

  const matches = useMemo(
    () => matchSchemesToProfile(profile, ALL_SCHEMES),
    [profile]
  );

  const matchedCount = matches.filter((m) => m.matched).length;
  const visible =
    filter === 'matched' ? matches.filter((m) => m.matched) : matches;

  const handleRefresh = () => {
    if (checking) return;
    onSchemeCheck?.();
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    setChecking(true);
    window.setTimeout(() => setChecking(false), 520);
  };

  return (
    <div className="mb-card-stack">
      <GlassCard>
        <div className="mb-section-head">
          <div>
            <h2>{copy.schemes.title}</h2>
            <p className="mb-sub">{copy.schemes.subtitle}</p>
          </div>
          <div className="mb-btn-group">
            <SpeakButton
              id="schemes-head"
              text={`${copy.schemes.title}. ${copy.schemes.subtitle}`}
              lang={lang}
              listenLabel={copy.voice.listen}
              stopLabel={copy.voice.stop}
              noVoiceLabel={copy.voice.noVoice}
            />

            <div className="mb-segmented" role="group" aria-label={copy.schemes.title}>
              <button
                type="button"
                className={`mb-seg-btn ${filter === 'matched' ? 'active' : ''}`}
                onClick={() => setFilter('matched')}
              >
                {copy.schemes.filterMatched} ({matchedCount})
              </button>
              <button
                type="button"
                className={`mb-seg-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                {copy.schemes.filterAll}
              </button>
            </div>

            <button
              type="button"
              className="mb-btn mb-btn-ghost"
              onClick={handleRefresh}
              disabled={checking}
            >
              <RefreshCw size={13} aria-hidden="true" />
              <span>{copy.schemes.refreshBtn}</span>
            </button>
          </div>
        </div>

        {!profile && (
          <div className="mb-warn-strip" style={{ marginTop: 14 }}>
            <span>{copy.schemes.emptyNote}</span>
          </div>
        )}
      </GlassCard>

      {checking ? (
        <div className="mb-loading-panel" role="status" aria-live="polite">
          <CoinLoader size="md" label={copy.schemes.loading} />
          <span className="mb-meta">{copy.schemes.loading}</span>
        </div>
      ) : visible.length === 0 ? (
        <GlassCard>
          <p className="mb-sub" style={{ margin: 0 }}>
            {copy.schemes.emptyNote}
          </p>
          <div style={{ marginTop: 14 }}>
            <button
              type="button"
              className="mb-btn mb-btn-primary"
              onClick={() => setFilter('all')}
            >
              {copy.schemes.filterAll}
            </button>
          </div>
        </GlassCard>
      ) : (
        <div className="mb-scheme-grid">
          {visible.map(({ scheme, matched, score }, idx) => {
            const meta = getLocalizedScheme(scheme, lang);
            const speechSummary = `${meta.name}. ${meta.benefitBadge}. ${copy.schemes.whoLabel} ${meta.whoFor}. ${copy.schemes.how}: ${meta.plan.how}`;

            return (
              <GlassCard key={scheme.id} staggerMs={Math.min(idx * 40, 240)}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {/* Compact Calm Summary Row */}
                  <div className="mb-section-head">
                    <div style={{ flex: 1, minWidth: 160 }}>
                      <h3>{meta.name}</h3>
                      <p className="mb-meta" style={{ margin: '3px 0 0' }}>
                        {meta.authority}
                      </p>
                    </div>
                    <SpeakButton
                      id={`scheme-${scheme.id}`}
                      text={speechSummary}
                      lang={lang}
                      listenLabel={copy.voice.listen}
                      stopLabel={copy.voice.stop}
                      noVoiceLabel={copy.voice.noVoice}
                      compact
                    />
                  </div>

                  {/* Benefit Amount Badge + Match Tag */}
                  <div className="mb-btn-group">
                    <span className="mb-benefit-badge">{meta.benefitBadge}</span>
                    {matched && (
                      <span className="mb-tag good">
                        {copy.schemes.matchedBadge} · {score}%
                      </span>
                    )}
                  </div>

                  {/* 1-Line Who It's For */}
                  <p className="mb-who-line">
                    <strong style={{ color: 'var(--accent2)' }}>{copy.schemes.whoLabel}</strong>{' '}
                    {meta.whoFor}
                  </p>

                  {/* Smooth Collapsible Accordion Toggles */}
                  <details className="mb-accordion">
                    <summary className="mb-accordion-summary">
                      <span>{copy.schemes.risksToggle}</span>
                    </summary>
                    <div className="mb-accordion-body">
                      <ul className="mb-scheme-list" style={{ marginTop: 0 }}>
                        {meta.risks.map((r, rIdx) => (
                          <li key={rIdx}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  </details>

                  <details className="mb-accordion">
                    <summary className="mb-accordion-summary">
                      <span>{copy.schemes.planToggle}</span>
                    </summary>
                    <div className="mb-accordion-body mb-scheme-plan">
                      <div>
                        <strong style={{ color: 'var(--accent2)' }}>{copy.schemes.when}:</strong>{' '}
                        <span>{meta.plan.when}</span>
                      </div>
                      <div>
                        <strong style={{ color: 'var(--accent2)' }}>{copy.schemes.how}:</strong>{' '}
                        <span>{meta.plan.how}</span>
                      </div>
                      <div>
                        <strong style={{ color: 'var(--accent2)' }}>{copy.schemes.where}:</strong>{' '}
                        <span>{meta.plan.where}</span>
                      </div>

                      {meta.applySteps && meta.applySteps.length > 0 && (
                        <div className="mb-apply-steps-wrap">
                          <div className="mb-label" style={{ marginBottom: 6 }}>
                            {copy.portalUi?.howToApplyHeading ?? 'How to Apply (3 Steps)'}
                          </div>
                          <ol className="mb-apply-steps">
                            {meta.applySteps.map((step, sIdx) => (
                              <li key={sIdx}>{step}</li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>
                  </details>

                  {/* Official Government Portal Action */}
                  <div className="mb-apply-block">
                    <div className="mb-apply-row">
                      <a
                        href={scheme.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mb-btn mb-apply-btn"
                        aria-label={`${copy.portalUi?.applyOfficialBtn ?? 'Apply on Official Site'}: ${scheme.officialPortalLabel}`}
                      >
                        <span>{copy.portalUi?.applyOfficialBtn ?? 'Apply on Official Site ↗'}</span>
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                      <span className="mb-gov-badge" title={scheme.officialPortalLabel}>
                        <ShieldCheck size={12} aria-hidden="true" />
                        <span>{copy.portalUi?.govVerifiedBadge ?? '.gov.in verified'}</span>
                      </span>
                    </div>
                    <p className="mb-apply-warn">
                      {copy.portalUi?.applyWarning ??
                        'Opens official government site in a new tab. Never share OTP or PIN with anyone.'}
                    </p>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
