import { AlertCircle, ArrowRight, ClipboardCheck } from 'lucide-react';
import { getCivicStrings } from '../data/civicI18n';
import { getCivicTabCopy } from '../data/civicTabCopy';
import { SCHEME_BY_ID, type CivicLang } from '../data/civicSchemes';
import {
  isComplaintOverdue,
  type SavedPaymentCheck,
  type SentComplaintRecord,
} from '../utils/civicStore';
import { getVoiceScripts } from '../data/voiceScripts';
import type { CivicTabId } from './CivicNav';
import { ReadAloudButton } from './ReadAloudButton';

interface HomeTabProps {
  lang: CivicLang;
  complaints: SentComplaintRecord[];
  savedChecks: SavedPaymentCheck[];
  nameMismatchFlag: boolean;
  onNavigate: (tab: CivicTabId) => void;
}

export function HomeTab({
  lang,
  complaints,
  savedChecks,
  nameMismatchFlag,
  onNavigate,
}: HomeTabProps) {
  const s = getCivicStrings(lang);
  const hx = getCivicTabCopy(lang).homeExtra;
  const overdue = complaints.filter((c) => isComplaintOverdue(c));

  const readAloudText = getVoiceScripts(lang).homeOverview;

  return (
    <div className="cv-stack" data-testid="tab-home">
      <div className="cv-page-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
        <div>
          <h1 className="cv-page-title">{s.homeTitle}</h1>
          <p className="cv-page-sub">{s.homeSubtitle}</p>
        </div>
        <ReadAloudButton id="home-overview" text={readAloudText} lang={lang} />
      </div>

      {overdue.length > 0 && (
        <div className="cv-notice warn" role="alert" data-testid="overdue-alert">
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
          <div style={{ flex: 1 }}>
            <strong>
              {overdue.length} {s.overdueHeading}
            </strong>
            <div style={{ marginTop: 4, fontSize: 13 }}>
              {overdue
                .slice(0, 2)
                .map((c) => `${SCHEME_BY_ID[c.schemeId].shortName} (${c.office}) — promised ${c.promisedReplyDate}`)
                .join(' · ')}
            </div>
            <button
              type="button"
              className="cv-btn cv-btn-sm"
              style={{ marginTop: 10 }}
              onClick={() => onNavigate('check')}
            >
              <span>{hx.reviewTracker}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {nameMismatchFlag && (
        <div className="cv-notice info" role="status">
          <ClipboardCheck size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
          <div style={{ flex: 1 }}>
            {hx.mismatchNote}
          </div>
          <button
            type="button"
            className="cv-btn cv-btn-sm cv-btn-ghost"
            onClick={() => onNavigate('names')}
          >
            {hx.viewBtn}
          </button>
        </div>
      )}

      {/* How to use section (replaces quick-launch features tile grid) */}
      <section className="cv-card" aria-label={s.howToUseHeading} data-testid="how-to-use-section">
        <div style={{ marginBottom: 14 }}>
          <h2 className="cv-card-title">{s.howToUseHeading}</h2>
          <p className="cv-card-sub">{s.howToUseSub}</p>
        </div>

        <div>
          {s.howToSteps.map((st) => (
            <div key={st.step} className="cv-list-row" style={{ alignItems: 'flex-start' }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', flex: 1 }}>
                <span
                  className="tabular"
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: '999px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 12.5,
                    fontWeight: 700,
                    background: 'var(--accent-soft)',
                    color: 'var(--accent)',
                    flexShrink: 0,
                    marginTop: 1,
                  }}
                >
                  {st.step}
                </span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14.5 }}>{st.title}</div>
                  <div className="cv-meta" style={{ marginTop: 3, lineHeight: 1.5 }}>{st.desc}</div>
                </div>
              </div>
              <button
                type="button"
                className="cv-btn cv-btn-sm cv-btn-ghost"
                onClick={() => onNavigate(st.tab)}
                style={{ flexShrink: 0 }}
              >
                <span>{s.openBtn}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="cv-card" aria-label={s.recentChecksHeading}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <h2 className="cv-card-title">{s.recentChecksHeading}</h2>
          <button
            type="button"
            className="cv-btn cv-btn-sm cv-btn-ghost"
            onClick={() => onNavigate('check')}
          >
            {s.newCheckBtn}
          </button>
        </div>

        {savedChecks.length === 0 ? (
          <p className="cv-card-sub" style={{ margin: 0 }}>
            {hx.emptyChecks}
          </p>
        ) : (
          <div>
            {savedChecks.slice(0, 4).map((item) => (
              <div key={item.id} className="cv-list-row">
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14.5 }}>{item.schemeName}</div>
                  <div className="cv-meta tabular" style={{ marginTop: 2 }}>
                    {item.daysElapsed} days elapsed
                    {item.missedCount > 0 ? ` · ${item.missedCount} missed` : ''}
                    {item.shortfall > 0 ? ` · est. ₹${item.shortfall.toLocaleString('en-IN')}` : ''}
                  </div>
                  <div className="cv-meta" style={{ marginTop: 3 }}>
                    Top cause: {item.topCause}
                  </div>
                </div>
                <span className="cv-meta tabular" style={{ whiteSpace: 'nowrap' }}>
                  {item.createdAt.slice(0, 10)}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
