import {
  BookOpen,
  ClipboardCheck,
  FileSearch,
  Home,
  MessageCircle,
  Phone,
  ShieldAlert,
  User,
  Wallet,
} from 'lucide-react';
import { CIVIC_LANG_OPTIONS, getCivicStrings } from '../data/civicI18n';
import type { CivicLang } from '../data/civicSchemes';

export type CivicTabId =
  | 'home'
  | 'schemes'
  | 'check'
  | 'names'
  | 'guide'
  | 'ask'
  | 'scam'
  | 'account';

interface NavMeta {
  id: CivicTabId;
  Icon: typeof Home;
}

const NAV_META: NavMeta[] = [
  { id: 'home', Icon: Home },
  { id: 'schemes', Icon: FileSearch },
  { id: 'check', Icon: Wallet },
  { id: 'names', Icon: ClipboardCheck },
  { id: 'guide', Icon: BookOpen },
  { id: 'ask', Icon: MessageCircle },
  { id: 'scam', Icon: ShieldAlert },
  { id: 'account', Icon: User },
];

interface CivicTopBarProps {
  lang: CivicLang;
  onChangeLang: (lang: CivicLang) => void;
  signedInName: string | null;
  onOpenPhoneSignIn: () => void;
  onGoHome: () => void;
}

export function CivicTopBar({
  lang,
  onChangeLang,
  signedInName,
  onOpenPhoneSignIn,
  onGoHome,
}: CivicTopBarProps) {
  const s = getCivicStrings(lang);

  return (
    <header className="cv-topbar no-print">
      <div className="cv-topbar-inner">
        <button type="button" className="cv-brand" onClick={onGoHome}>
          <span className="cv-brand-mark" aria-hidden="true">
            J
          </span>
          <span>JanSahaay</span>
        </button>

        <div className="cv-top-actions">
          <select
            aria-label="Choose language"
            className="cv-lang-select"
            value={lang}
            onChange={(e) => onChangeLang(e.target.value as CivicLang)}
            data-testid="civic-lang-select"
          >
            {CIVIC_LANG_OPTIONS.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.nativeLabel}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="cv-btn cv-btn-sm"
            onClick={onOpenPhoneSignIn}
            data-testid="topbar-phone-btn"
          >
            <Phone size={14} aria-hidden="true" />
            <span>{signedInName ? signedInName.split(' ')[0] : s.signIn}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

interface CivicNavProps {
  activeTab: CivicTabId;
  lang: CivicLang;
  onSelect: (tab: CivicTabId) => void;
  overdueCount: number;
}

export function CivicDesktopNav({ activeTab, lang, onSelect, overdueCount }: CivicNavProps) {
  const s = getCivicStrings(lang);

  return (
    <nav className="cv-desktop-nav no-print" aria-label="Main sections">
      <div className="cv-desktop-nav-inner" role="tablist">
        {NAV_META.map(({ id, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`cv-dnav-btn ${active ? 'active' : ''}`}
              onClick={() => onSelect(id)}
              data-testid={`nav-${id}`}
            >
              <Icon size={16} aria-hidden="true" />
              <span>{s.nav[id]}</span>
              {id === 'home' && overdueCount > 0 && (
                <span className="cv-status-text bad tabular" aria-label={`${overdueCount} overdue`}>
                  ({overdueCount})
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export function CivicBottomNav({ activeTab, lang, onSelect }: CivicNavProps) {
  const s = getCivicStrings(lang);

  return (
    <nav className="cv-bottom-nav no-print" aria-label="Bottom navigation" role="tablist">
      {NAV_META.map(({ id, Icon }) => {
        const active = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={active}
            className={`cv-bnav-btn ${active ? 'active' : ''}`}
            onClick={() => onSelect(id)}
            data-testid={`bnav-${id}`}
          >
            <Icon size={18} strokeWidth={active ? 2.3 : 1.8} aria-hidden="true" />
            <span>{s.nav[id]}</span>
          </button>
        );
      })}
    </nav>
  );
}
