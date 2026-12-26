import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Printer,
  Trash2,
} from 'lucide-react';
import { getCivicTabCopy } from '../data/civicTabCopy';
import { getLocalizedScheme } from '../data/civicSchemeTranslations';
import { getPaymentCheckStrings } from '../data/paymentCheckI18n';
import {
  CIVIC_SCHEMES,
  SCHEME_BY_ID,
  type CivicLang,
  type CivicSchemeId,
} from '../data/civicSchemes';
import {
  buildComplaintLetter,
  diagnosePaymentDelay,
  type PaymentCheckInput,
} from '../engine/paymentCheck';
import {
  isComplaintOverdue,
  type SavedPaymentCheck,
  type SentComplaintRecord,
} from '../utils/civicStore';
import { getVoiceScripts } from '../data/voiceScripts';
import { ReadAloudButton } from './ReadAloudButton';

interface PaymentCheckTabProps {
  defaultSchemeId: CivicSchemeId;
  uiLang: CivicLang;
  nameMismatchFlag: boolean;
  nameMismatchNote: string;
  complaints: SentComplaintRecord[];
  onSaveCheck: (record: SavedPaymentCheck) => void;
  onAddComplaint: (record: Omit<SentComplaintRecord, 'id' | 'createdAt' | 'status'>) => void;
  onToggleComplaintResolved: (id: string) => void;
  onDeleteComplaint: (id: string) => void;
}

function defaultAppliedDate(): string {
  const d = new Date();
  d.setDate(d.getDate() - 75);
  return d.toISOString().slice(0, 10);
}

function defaultPromisedDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 15);
  return d.toISOString().slice(0, 10);
}

export function PaymentCheckTab({
  defaultSchemeId,
  uiLang,
  nameMismatchFlag,
  nameMismatchNote,
  complaints,
  onSaveCheck,
  onAddComplaint,
  onToggleComplaintResolved,
  onDeleteComplaint,
}: PaymentCheckTabProps) {
  const tc = getCivicTabCopy(uiLang).check;
  const pc = getPaymentCheckStrings(uiLang);
  const [schemeId, setSchemeId] = useState<CivicSchemeId>(defaultSchemeId);
  const [appliedDate, setAppliedDate] = useState<string>(defaultAppliedDate);
  const [lastPaidDate, setLastPaidDate] = useState<string>('');
  const [statusText, setStatusText] = useState<PaymentCheckInput['statusText']>('approved_unpaid');
  const [ekycDone, setEkycDone] = useState<'yes' | 'no' | 'unsure'>('unsure');
  const [aadhaarBankSeeded, setAadhaarBankSeeded] = useState<'yes' | 'no' | 'unsure'>('unsure');
  const [biometricFailed, setBiometricFailed] = useState(false);
  const [bankInactiveOrMerged, setBankInactiveOrMerged] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  // Complaint letter state
  const [letterLang, setLetterLang] = useState<CivicLang>(uiLang);
  useEffect(() => {
    setLetterLang(uiLang);
  }, [uiLang]);
  const [applicantName, setApplicantName] = useState('');
  const [villageOrWard, setVillageOrWard] = useState('');
  const [district, setDistrict] = useState('');
  const [referenceId, setReferenceId] = useState('');
  const [extraNotes, setExtraNotes] = useState('');
  const [copied, setCopied] = useState(false);

  // Tracker form state
  const [office, setOffice] = useState('');
  const [diaryRef, setDiaryRef] = useState('');
  const [sentDate, setSentDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [promisedReplyDate, setPromisedReplyDate] = useState<string>(defaultPromisedDate);

  const diagnosis = useMemo(
    () =>
      diagnosePaymentDelay(
        {
          schemeId,
          appliedDate,
          lastPaidDate,
          statusText,
          biometricFailed,
          ekycDone,
          aadhaarBankSeeded,
          bankInactiveOrMerged,
          nameMismatchFlag,
          nameMismatchNote,
        },
        new Date(),
        uiLang
      ),
    [
      schemeId,
      appliedDate,
      lastPaidDate,
      statusText,
      biometricFailed,
      ekycDone,
      aadhaarBankSeeded,
      bankInactiveOrMerged,
      nameMismatchFlag,
      nameMismatchNote,
      uiLang,
    ]
  );

  const topCause = diagnosis.causes[0];
  const missedSummary =
    diagnosis.missedCount > 0
      ? pc.missedSummaryOverdue(diagnosis.daysElapsed, diagnosis.missedCount, diagnosis.estimatedShortfall)
      : pc.missedSummaryElapsed(diagnosis.daysElapsed, Boolean(lastPaidDate));

  const letterResult = useMemo(
    () =>
      buildComplaintLetter({
        lang: letterLang,
        applicantName,
        villageOrWard,
        district,
        schemeId,
        referenceId,
        appliedDate: lastPaidDate || appliedDate,
        missedSummary,
        topCauseTitle: topCause?.title ?? 'Delayed benefit release',
        extraNotes,
      }),
    [
      letterLang,
      applicantName,
      villageOrWard,
      district,
      schemeId,
      referenceId,
      lastPaidDate,
      appliedDate,
      missedSummary,
      topCause?.title,
      extraNotes,
    ]
  );

  const handleSave = () => {
    onSaveCheck({
      id: `${Date.now()}`,
      createdAt: new Date().toISOString(),
      schemeId,
      schemeName: SCHEME_BY_ID[schemeId].shortName,
      daysElapsed: diagnosis.daysElapsed,
      missedCount: diagnosis.missedCount,
      shortfall: diagnosis.estimatedShortfall,
      topCause: topCause?.title ?? 'Payment review needed',
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2600);
  };

  const handleCopy = async () => {
    if (letterResult.blocked || !letterResult.letter) return;
    try {
      await navigator.clipboard.writeText(letterResult.letter);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be blocked in non-HTTPS contexts
    }
  };

  const handleTrackSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!office.trim()) return;
    onAddComplaint({
      schemeId,
      office: office.trim(),
      diaryRef: diaryRef.trim(),
      sentDate,
      promisedReplyDate,
    });
    setOffice('');
    setDiaryRef('');
  };

  const layerLabel = (layer: 'biometric' | 'admin' | 'payment') => pc.layers[layer];

  return (
    <div className="cv-stack" data-testid="tab-check">
      <div className="cv-page-head no-print">
        <h1 className="cv-page-title">{tc.title}</h1>
        <p className="cv-page-sub">{tc.subtitle}</p>
      </div>

      {/* Inputs */}
      <section className="cv-card no-print">
        <div className="cv-grid-3">
          <div>
            <label htmlFor="pc-scheme" className="cv-label">{tc.schemeLabel}</label>
            <select
              id="pc-scheme"
              className="cv-select"
              value={schemeId}
              onChange={(e) => setSchemeId(e.target.value as CivicSchemeId)}
            >
              {CIVIC_SCHEMES.map((s) => (
                <option key={s.id} value={s.id}>{s.shortName} — {getLocalizedScheme(s, uiLang).name}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pc-applied" className="cv-label">{tc.appliedDate}</label>
            <input
              id="pc-applied"
              type="date"
              className="cv-input tabular"
              value={appliedDate}
              onChange={(e) => setAppliedDate(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="pc-lastpaid" className="cv-label">{tc.lastPaidDate}</label>
            <input
              id="pc-lastpaid"
              type="date"
              className="cv-input tabular"
              value={lastPaidDate}
              onChange={(e) => setLastPaidDate(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="pc-status" className="cv-label">{tc.portalStatus}</label>
            <select
              id="pc-status"
              className="cv-select"
              value={statusText}
              onChange={(e) => setStatusText(e.target.value as PaymentCheckInput['statusText'])}
            >
              <option value="approved_unpaid">{pc.statusOptions.approved_unpaid}</option>
              <option value="pending">{pc.statusOptions.pending}</option>
              <option value="ekyc_pending">{pc.statusOptions.ekyc_pending}</option>
              <option value="stopped">{pc.statusOptions.stopped}</option>
              <option value="rejected">{pc.statusOptions.rejected}</option>
            </select>
          </div>

          <div>
            <label htmlFor="pc-ekyc" className="cv-label">{tc.ekycDone}</label>
            <select
              id="pc-ekyc"
              className="cv-select"
              value={ekycDone}
              onChange={(e) => setEkycDone(e.target.value as 'yes' | 'no' | 'unsure')}
            >
              <option value="unsure">{pc.tri.unsure}</option>
              <option value="yes">{pc.tri.yes}</option>
              <option value="no">{pc.tri.no}</option>
            </select>
          </div>

          <div>
            <label htmlFor="pc-npci" className="cv-label">{tc.npciSeeded}</label>
            <select
              id="pc-npci"
              className="cv-select"
              value={aadhaarBankSeeded}
              onChange={(e) => setAadhaarBankSeeded(e.target.value as 'yes' | 'no' | 'unsure')}
            >
              <option value="unsure">{pc.tri.unsure}</option>
              <option value="yes">{pc.tri.yes}</option>
              <option value="no">{pc.tri.no}</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 14, fontSize: 13.5 }}>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={biometricFailed}
              onChange={(e) => setBiometricFailed(e.target.checked)}
              style={{ width: 16, height: 16, accentColor: 'var(--accent)' }}
            />
            <span>{tc.biometricFailed}</span>
          </label>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={bankInactiveOrMerged}
              onChange={(e) => setBankInactiveOrMerged(e.target.checked)}
              style={{ width: 16, height: 16, accentColor: 'var(--accent)' }}
            />
            <span>{tc.bankInactive}</span>
          </label>
        </div>

        {nameMismatchFlag && (
          <div className="cv-notice info" style={{ marginTop: 14 }}>
            <span>{pc.includedNameMismatch} {nameMismatchNote}</span>
          </div>
        )}
      </section>

      {/* Summary Metrics + Ranked Causes */}
      <section className="cv-card no-print">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h2 className="cv-card-title">{tc.delaySummary} · {SCHEME_BY_ID[schemeId].shortName}</h2>
            <p className="cv-card-sub tabular">
              {tc.expectedWindow}: {diagnosis.expectedFirstMinDays}–{diagnosis.expectedFirstMaxDays} {pc.daysUnit}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <ReadAloudButton
              id={`paycheck-${schemeId}`}
              lang={uiLang}
              text={getVoiceScripts(uiLang).paymentCheckSummary(
                getLocalizedScheme(SCHEME_BY_ID[schemeId], uiLang).name,
                diagnosis.daysElapsed,
                diagnosis.missedCount,
                topCause?.title ?? '',
                topCause?.action ?? ''
              )}
            />
            <button type="button" className="cv-btn cv-btn-sm" onClick={handleSave} data-testid="save-payment-check-btn">
              {savedNotice ? <Check size={14} /> : null}
              <span>{savedNotice ? tc.saved : tc.saveCheck}</span>
            </button>
          </div>
        </div>

        <div className="cv-grid-3" style={{ marginTop: 16, paddingBottom: 16, borderBottom: '1px solid var(--divider)' }}>
          <div>
            <div className="cv-meta">{tc.daysElapsed}</div>
            <div className="tabular" style={{ fontSize: 26, fontWeight: 700, marginTop: 2 }}>
              {diagnosis.daysElapsed}
            </div>
          </div>
          <div>
            <div className="cv-meta">{tc.missedCycles}</div>
            <div className="tabular" style={{ fontSize: 26, fontWeight: 700, marginTop: 2 }}>
              {diagnosis.missedCount}
            </div>
          </div>
          <div>
            <div className="cv-meta">{tc.shortfall}</div>
            <div className="tabular" style={{ fontSize: 26, fontWeight: 700, marginTop: 2 }}>
              {diagnosis.estimatedShortfall > 0
                ? `₹${diagnosis.estimatedShortfall.toLocaleString('en-IN')}`
                : tc.inKind}
            </div>
          </div>
        </div>

        <h3 className="cv-card-title" style={{ marginTop: 16, marginBottom: 4 }}>{tc.likelyCauses}</h3>
        <div>
          {diagnosis.causes.map((c) => (
            <div key={c.id} className="cv-list-row" style={{ flexDirection: 'column', gap: 6 }}>
              <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <div>
                  <span className="cv-meta" style={{ fontWeight: 600 }}>{layerLabel(c.layer)}</span>
                  <div style={{ fontWeight: 600, fontSize: 14.5, marginTop: 2 }}>{c.title}</div>
                </div>
                <span className="tabular" style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--accent)', whiteSpace: 'nowrap' }}>
                  {pc.matchText(c.matchPct)}
                </span>
              </div>
              <div className="cv-bar-track">
                <div
                  className={`cv-bar-fill ${c.matchPct >= 75 ? 'warn' : c.matchPct >= 50 ? 'secondary' : ''}`}
                  style={{ width: `${c.matchPct}%` }}
                />
              </div>
              <div className="cv-meta">{c.evidence.join(' ')}</div>
              <div style={{ fontSize: 13, color: 'var(--fg)' }}>{tc.nextStep}: {c.action}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <a
            href="https://www.npci.org.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="cv-btn cv-btn-sm"
          >
            <span>{tc.npciCheckBtn}</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
          <a
            href={SCHEME_BY_ID[schemeId].statusUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cv-btn cv-btn-sm"
          >
            <span>{getLocalizedScheme(SCHEME_BY_ID[schemeId], uiLang).statusLabel}</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Complaint Letter Generator */}
      <section className="cv-card">
        <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <h2 className="cv-card-title">{tc.letterTitle}</h2>
            <p className="cv-card-sub">{tc.letterSubtitle}</p>
          </div>
          <select
            aria-label="Letter language"
            className="cv-select"
            style={{ width: 'auto', minWidth: 140 }}
            value={letterLang}
            onChange={(e) => setLetterLang(e.target.value as CivicLang)}
            data-testid="letter-lang-select"
          >
            <option value="en">English</option>
            <option value="hi">हिंदी (Hindi)</option>
            <option value="or">ଓଡ଼ିଆ (Odia)</option>
            <option value="kn">ಕನ್ನಡ (Kannada)</option>
            <option value="ta">தமிழ் (Tamil)</option>
            <option value="te">తెలుగు (Telugu)</option>
            <option value="mr">मराठी (Marathi)</option>
            <option value="bn">বাংলা (Bengali)</option>
          </select>
        </div>

        <div className="cv-grid-2 no-print" style={{ marginTop: 14 }}>
          <div>
            <label htmlFor="lt-name" className="cv-label">{tc.yourName}</label>
            <input id="lt-name" className="cv-input" value={applicantName} onChange={(e) => setApplicantName(e.target.value)} placeholder="e.g. Meera Devi" />
          </div>
          <div>
            <label htmlFor="lt-ref" className="cv-label">{tc.refId}</label>
            <input id="lt-ref" className="cv-input id-mono" value={referenceId} onChange={(e) => setReferenceId(e.target.value)} placeholder="e.g. OD-NSAP-1024" />
          </div>
          <div>
            <label htmlFor="lt-place" className="cv-label">{tc.place}</label>
            <input id="lt-place" className="cv-input" value={villageOrWard} onChange={(e) => setVillageOrWard(e.target.value)} placeholder="e.g. Ward 4, Puri Block" />
          </div>
          <div>
            <label htmlFor="lt-dist" className="cv-label">{tc.district}</label>
            <input id="lt-dist" className="cv-input" value={district} onChange={(e) => setDistrict(e.target.value)} placeholder="e.g. Puri" />
          </div>
        </div>

        <div className="no-print" style={{ marginTop: 12 }}>
          <label htmlFor="lt-extra" className="cv-label">{tc.extraNotes}</label>
          <textarea
            id="lt-extra"
            className="cv-textarea"
            style={{ minHeight: 74 }}
            value={extraNotes}
            onChange={(e) => setExtraNotes(e.target.value)}
            placeholder="…"
            data-testid="letter-notes-input"
          />
        </div>

        {letterResult.blocked ? (
          <div className="cv-notice bad no-print" role="alert" style={{ marginTop: 14 }} data-testid="letter-sensitive-warning">
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <div>
              <strong>{pc.sensitiveBlocked(letterResult.kinds.join(', '))}</strong>
            </div>
          </div>
        ) : (
          <div style={{ marginTop: 14 }}>
            <pre className="cv-letter-box" data-testid="letter-preview">{letterResult.letter}</pre>
            <div className="no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
              <button type="button" className="cv-btn cv-btn-primary cv-btn-sm" onClick={handleCopy}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? tc.copied : tc.copyLetter}</span>
              </button>
              <button type="button" className="cv-btn cv-btn-sm" onClick={() => window.print()}>
                <Printer size={14} aria-hidden="true" />
                <span>{tc.printBtn}</span>
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Complaints I sent tracker */}
      <section className="cv-card no-print" aria-label={tc.trackerTitle}>
        <h2 className="cv-card-title">{tc.trackerTitle}</h2>
        <p className="cv-card-sub">{tc.trackerSubtitle}</p>

        <form onSubmit={handleTrackSubmit} className="cv-grid-2" style={{ marginTop: 14 }}>
          <div>
            <label htmlFor="tr-office" className="cv-label">{tc.officeLabel}</label>
            <input id="tr-office" className="cv-input" required value={office} onChange={(e) => setOffice(e.target.value)} placeholder="CPGRAMS" />
          </div>
          <div>
            <label htmlFor="tr-diary" className="cv-label">{tc.diaryLabel}</label>
            <input id="tr-diary" className="cv-input id-mono" value={diaryRef} onChange={(e) => setDiaryRef(e.target.value)} placeholder="MORUR/E/2026/0012" />
          </div>
          <div>
            <label htmlFor="tr-sent" className="cv-label">{tc.sentDate}</label>
            <input id="tr-sent" type="date" className="cv-input tabular" value={sentDate} onChange={(e) => setSentDate(e.target.value)} />
          </div>
          <div>
            <label htmlFor="tr-due" className="cv-label">{tc.promisedDate}</label>
            <input id="tr-due" type="date" className="cv-input tabular" value={promisedReplyDate} onChange={(e) => setPromisedReplyDate(e.target.value)} />
          </div>
          <div>
            <button type="submit" className="cv-btn cv-btn-primary cv-btn-sm">
              {tc.addFollowUp}
            </button>
          </div>
        </form>

        <div style={{ marginTop: 16 }}>
          {complaints.length === 0 ? (
            <p className="cv-meta" style={{ margin: 0 }}>{tc.noComplaints}</p>
          ) : (
            complaints.map((c) => {
              const overdue = isComplaintOverdue(c);
              return (
                <div key={c.id} className="cv-list-row">
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>
                      {SCHEME_BY_ID[c.schemeId].shortName} · {c.office}
                    </div>
                    <div className="cv-meta tabular" style={{ marginTop: 2 }}>
                      {c.sentDate} · {c.promisedReplyDate}
                      {c.diaryRef ? (
                        <>
                          {' · '}
                          <span className="id-mono">{c.diaryRef}</span>
                        </>
                      ) : null}
                    </div>
                    {overdue && (
                      <div className="cv-status-text bad" style={{ marginTop: 3 }}>
                        {tc.overdueTag}
                      </div>
                    )}
                    {c.status === 'resolved' && (
                      <div className="cv-status-text good" style={{ marginTop: 3 }}>{tc.resolvedTag}</div>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                    <button
                      type="button"
                      className="cv-btn cv-btn-sm"
                      onClick={() => onToggleComplaintResolved(c.id)}
                    >
                      {c.status === 'resolved' ? tc.reopenBtn : tc.doneBtn}
                    </button>
                    <button
                      type="button"
                      className="cv-btn cv-btn-sm cv-btn-ghost"
                      aria-label="Delete follow-up"
                      onClick={() => onDeleteComplaint(c.id)}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
