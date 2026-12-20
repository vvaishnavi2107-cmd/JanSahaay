import { useMemo, useState } from 'react';
import { RefreshCw, Square, Volume2 } from 'lucide-react';
import type { UserProfile } from '../db';
import type { LangCode } from '../data/langMeta';
import type { MyBenefitsCopy } from '../data/myBenefitsI18n';
import schemesData from '../data/schemes.json';
import { matchSchemesToProfile, type SchemeEntry } from '../engine/schemeMatcher';
import { speakText, stopSpeaking } from '../engine/speechHelper';
import { CoinLoader } from './CoinLoader';
import { GlassCard } from './GlassCard';

interface SchemesTabProps {
  copy: MyBenefitsCopy;
  lang: LangCode;
  profile: UserProfile | null;
}

const ALL_SCHEMES = schemesData as SchemeEntry[];

export function SchemesTab({ copy, lang, profile }: SchemesTabProps) {
  const [filter, setFilter] = useState<'matched' | 'all'>(() => (profile ? 'matched' : 'all'));
  const [checking, setChecking] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const matches = useMemo(
    () => matchSchemesToProfile(profile, ALL_SCHEMES),
    [profile]
  );

  const matchedCount = matches.filter((m) => m.matched).length;
  const visible =
    filter === 'matched' ? matches.filter((m) => m.matched) : matches;

  const handleRefresh = () => {
    if (checking) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    setChecking(true);
    window.setTimeout(() => setChecking(false), 460);
  };

  const handleListen = (scheme: SchemeEntry) => {
    if (speakingId === scheme.id) {
      stopSpeaking();
      setSpeakingId(null);
      return;
    }
    const isHi = lang === 'hi';
    const text = isHi
      ? `${scheme.nameHi}. ${copy.schemes.benefitHeading}: ${scheme.benefitHi}. ${copy.schemes.planHeading}: ${scheme.planHi.how}`
      : `${scheme.name}. ${copy.schemes.benefitHeading}: ${scheme.benefit}. ${copy.schemes.planHeading}: ${scheme.plan.how}`;
    speakText(text, lang, () => setSpeakingId(scheme.id), () => setSpeakingId(null));
  };

  const isHi = lang === 'hi';

  return (
    <div className="mb-card-stack">
      <GlassCard>
        <div className="mb-section-head">
          <div>
            <h2>{copy.schemes.title}</h2>
            <p className="mb-sub">{copy.schemes.subtitle}</p>
          </div>
          <div className="mb-btn-group">
            <div className="mb-segmented" role="group" aria-label="Scheme filter">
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
          {visible.map(({ scheme, matched, score, reasons }, idx) => {
            const name = isHi ? scheme.nameHi : scheme.name;
            const authority = isHi ? scheme.authorityHi : scheme.authority;
            const benefit = isHi ? scheme.benefitHi : scheme.benefit;
            const risks = isHi ? scheme.risksHi : scheme.risks;
            const plan = isHi ? scheme.planHi : scheme.plan;
            const isSpeaking = speakingId === scheme.id;

            return (
              <GlassCard key={scheme.id} staggerMs={Math.min(idx * 45, 270)}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div className="mb-section-head">
                    <div style={{ flex: 1, minWidth: 180 }}>
                      <h3>{name}</h3>
                      <p className="mb-meta" style={{ margin: '4px 0 0' }}>
                        {authority}
                      </p>
                    </div>
                    <div className="mb-btn-group">
                      {matched && (
                        <span className="mb-tag good">
                          {copy.schemes.matchedBadge} · {score}%
                        </span>
                      )}
                      <button
                        type="button"
                        className="mb-btn mb-btn-ghost"
                        onClick={() => handleListen(scheme)}
                        aria-label={`${isSpeaking ? copy.stop : copy.listen}: ${name}`}
                      >
                        {isSpeaking ? (
                          <Square size={12} aria-hidden="true" />
                        ) : (
                          <Volume2 size={13} aria-hidden="true" />
                        )}
                        <span>{isSpeaking ? copy.stop : copy.listen}</span>
                      </button>
                    </div>
                  </div>

                  <div className="mb-inner-box">
                    <div className="mb-label">{copy.schemes.benefitHeading}</div>
                    <p style={{ margin: 0, fontSize: 12.5 }}>{benefit}</p>
                  </div>

                  <div>
                    <div className="mb-label">{copy.schemes.risksHeading}</div>
                    <ul className="mb-scheme-list">
                      {risks.map((r, rIdx) => (
                        <li key={rIdx}>{r}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-inner-box mb-scheme-plan">
                    <div className="mb-label" style={{ marginBottom: 2 }}>
                      {copy.schemes.planHeading}
                    </div>
                    <div>
                      <strong style={{ color: 'var(--accent2)' }}>{copy.schemes.when}:</strong>{' '}
                      <span>{plan.when}</span>
                    </div>
                    <div>
                      <strong style={{ color: 'var(--accent2)' }}>{copy.schemes.how}:</strong>{' '}
                      <span>{plan.how}</span>
                    </div>
                    <div>
                      <strong style={{ color: 'var(--accent2)' }}>{copy.schemes.where}:</strong>{' '}
                      <span>{plan.where}</span>
                    </div>
                  </div>

                  {matched && reasons.length > 0 && (
                    <div className="mb-meta">
                      {reasons.slice(0, 3).join(' · ')}
                    </div>
                  )}
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
