import { useMemo, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { getCivicStrings } from '../data/civicI18n';
import { getCivicTabCopy } from '../data/civicTabCopy';
import { translateMissingPrompt } from '../data/eligibilityMissingI18n';
import { getLocalizedScheme } from '../data/civicSchemeTranslations';
import type { CivicLang, CivicScheme } from '../data/civicSchemes';
import {
  evaluateAllSchemes,
  type AboutYouProfile,
  type EligibilityResult,
  type EligibilityStatus,
} from '../engine/civicEligibility';
import { getVoiceScripts } from '../data/voiceScripts';
import { ProfileBuilderCard } from './ProfileBuilderCard';
import { ReadAloudButton } from './ReadAloudButton';

interface CivicSchemesTabProps {
  lang: CivicLang;
  profile: AboutYouProfile;
  onUpdateProfile: (next: AboutYouProfile) => void;
  onStartPaymentCheck: (schemeId: CivicScheme['id']) => void;
}

export function CivicSchemesTab({
  lang,
  profile,
  onUpdateProfile,
  onStartPaymentCheck,
}: CivicSchemesTabProps) {
  const [selected, setSelected] = useState<EligibilityResult | null>(null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | EligibilityStatus>('all');
  const strings = getCivicStrings(lang);
  const tc = getCivicTabCopy(lang).schemes;

  const results = useMemo(() => evaluateAllSchemes(profile), [profile]);
  const counts = useMemo(
    () => ({
      all: results.length,
      qualify: results.filter((r) => r.status === 'qualify').length,
      need_info: results.filter((r) => r.status === 'need_info').length,
      not_qualify: results.filter((r) => r.status === 'not_qualify').length,
    }),
    [results]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return results.filter((r) => {
      if (filter !== 'all' && r.status !== filter) return false;
      if (!q) return true;
      const loc = getLocalizedScheme(r.scheme, lang);
      return (
        r.scheme.shortName.toLowerCase().includes(q) ||
        r.scheme.name.toLowerCase().includes(q) ||
        r.scheme.summary.toLowerCase().includes(q) ||
        loc.name.toLowerCase().includes(q) ||
        loc.summary.toLowerCase().includes(q) ||
        r.scheme.ministry.toLowerCase().includes(q) ||
        r.scheme.nameLocal.hi.toLowerCase().includes(q) ||
        r.scheme.nameLocal.or.toLowerCase().includes(q)
      );
    });
  }, [results, filter, query, lang]);

  const statusTone = (status: EligibilityResult['status']) =>
    status === 'qualify' ? 'good' : status === 'need_info' ? 'warn' : 'muted';

  return (
    <div className="cv-stack" data-testid="tab-schemes">
      <div className="cv-page-head">
        <h1 className="cv-page-title">{strings.nav.schemes}</h1>
        <p className="cv-page-sub">{tc.subtitle(results.length)}</p>
      </div>

      <ProfileBuilderCard
        lang={lang}
        profile={profile}
        onUpdateProfile={onUpdateProfile}
        title={tc.profileTitle}
        subtitle={tc.profileSubtitle}
        defaultOpen={false}
      />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
        <input
          type="search"
          className="cv-input"
          style={{ flex: '1 1 320px', maxWidth: 420 }}
          placeholder={tc.searchPlaceholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={tc.searchPlaceholder}
          data-testid="schemes-search-input"
        />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {(
            [
              ['all', tc.filterAll(counts.all)],
              ['qualify', tc.filterQualify(counts.qualify)],
              ['need_info', tc.filterNeedInfo(counts.need_info)],
              ['not_qualify', tc.filterNotQualify(counts.not_qualify)],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`cv-chip ${filter === key ? 'active' : ''}`}
              style={
                filter === key
                  ? { background: 'var(--accent)', color: 'var(--on-accent)', borderColor: 'var(--accent)' }
                  : undefined
              }
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <section aria-label="Official schemes" className="cv-grid-2">
        {filtered.map((res) => {
          const loc = getLocalizedScheme(res.scheme, lang);
          return (
            <article
              key={res.scheme.id}
              className="cv-card"
              style={{ display: 'flex', flexDirection: 'column' }}
              data-testid={`scheme-card-${res.scheme.id}`}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                <div>
                  <div className="cv-meta" style={{ fontWeight: 600 }}>
                    {res.scheme.shortName} · {res.scheme.ministry}
                  </div>
                  <h3 style={{ margin: '4px 0 0', fontSize: 16, fontWeight: 700, lineHeight: 1.3 }}>
                    {loc.name}
                  </h3>
                </div>
                <span className={`cv-status-text ${statusTone(res.status)}`} style={{ whiteSpace: 'nowrap' }}>
                  {strings.statusLabels[res.status]}
                </span>
              </div>

              <p className="cv-card-sub" style={{ marginTop: 10 }}>{loc.summary}</p>
              <div style={{ marginTop: 10, fontSize: 13.5, fontWeight: 600 }} className="tabular">
                {loc.payoutLabel}
              </div>

              {(res.reasons.length > 0 || res.missing.length > 0) && (
                <div className="cv-meta" style={{ marginTop: 10, lineHeight: 1.45 }}>
                  {res.missing.length > 0
                    ? `${tc.stillNeededPrefix} ${res.missing.map((m) => translateMissingPrompt(m, lang)).join(' · ')}`
                    : res.reasons[0]}
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 'auto', paddingTop: 14 }}>
                <button
                  type="button"
                  className="cv-btn cv-btn-sm cv-btn-primary"
                  onClick={() => setSelected(res)}
                >
                  {tc.viewDetailsBtn}
                </button>
                <a
                  href={res.scheme.statusUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cv-btn cv-btn-sm"
                >
                  <span>{loc.statusLabel}</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </section>

      {selected && (() => {
        const selLoc = getLocalizedScheme(selected.scheme, lang);
        return (
          <div className="cv-modal-backdrop" role="dialog" aria-modal="true" aria-label={selLoc.name}>
            <div className="cv-modal">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                <div>
                  <div className="cv-meta" style={{ fontWeight: 600 }}>{selected.scheme.shortName}</div>
                  <h2 style={{ margin: '4px 0 0', fontSize: 19, fontWeight: 700 }}>
                    {selLoc.name}
                  </h2>
                </div>
                <button
                  type="button"
                  className="cv-btn cv-btn-sm cv-btn-ghost"
                  aria-label={tc.closeLabel}
                  onClick={() => setSelected(null)}
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div style={{ marginTop: 10 }}>
                <ReadAloudButton
                  id={`scheme-${selected.scheme.id}`}
                  lang={lang}
                  text={getVoiceScripts(lang).schemeSummary(
                    selLoc.name,
                    strings.statusLabels[selected.status],
                    selLoc.payoutLabel
                  )}
                />
              </div>

              <div style={{ marginTop: 12 }} className={`cv-notice ${selected.status === 'qualify' ? 'good' : selected.status === 'need_info' ? 'warn' : 'info'}`}>
                <strong>{strings.statusLabels[selected.status]}.</strong>&nbsp;
                <span className="tabular">{selLoc.payoutLabel}</span>
              </div>

              <div className="cv-stack" style={{ marginTop: 16 }}>
                <div>
                  <h3 className="cv-card-title" style={{ fontSize: 14.5 }}>{tc.documentsTitle}</h3>
                  <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: 13.5, color: 'var(--muted)' }}>
                    {selected.scheme.documents.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                </div>

                <div>
                  <h3 className="cv-card-title" style={{ fontSize: 14.5 }}>{tc.exclusionsTitle}</h3>
                  <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: 13.5, color: 'var(--muted)' }}>
                    {selected.scheme.exclusions.map((ex) => <li key={ex}>{ex}</li>)}
                  </ul>
                </div>

                {selected.scheme.risks && selected.scheme.risks.length > 0 && (
                  <div>
                    <h3 className="cv-card-title" style={{ fontSize: 14.5 }}>{tc.risksTitle}</h3>
                    <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: 13.5, color: 'var(--muted)' }}>
                      {selected.scheme.risks.map((rk) => <li key={rk}>{rk}</li>)}
                    </ul>
                  </div>
                )}

                <div>
                  <h3 className="cv-card-title" style={{ fontSize: 14.5 }}>{tc.applyTitle}</h3>
                  <ol style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: 13.5, color: 'var(--muted)' }}>
                    {selected.scheme.applySteps.map((st) => <li key={st}>{st}</li>)}
                  </ol>
                </div>

                <div>
                  <h3 className="cv-card-title" style={{ fontSize: 14.5 }}>{tc.sourcesTitle}</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 6, fontSize: 13 }}>
                    {selected.scheme.sources.map((src) => (
                      <a
                        key={src.label}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cv-link"
                      >
                        {src.label} ↗
                      </a>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingTop: 6 }}>
                  <button
                    type="button"
                    className="cv-btn cv-btn-primary"
                    onClick={() => {
                      onStartPaymentCheck(selected.scheme.id);
                      setSelected(null);
                    }}
                  >
                    {tc.checkDelayBtn}
                  </button>
                  <a
                    href={selected.scheme.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cv-btn"
                  >
                    <span>{selLoc.statusLabel}</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
                <p className="cv-meta" style={{ margin: 0 }}>
                  {tc.officialNote}
                </p>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
