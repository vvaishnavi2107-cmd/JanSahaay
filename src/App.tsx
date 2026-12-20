import { useCallback, useEffect, useState } from 'react';
import {
  FileText,
  Globe,
  Lock,
  MessageSquare,
  Moon,
  ShieldAlert,
  Sun,
  User,
  Wallet,
} from 'lucide-react';
import {
  addPaymentCheck,
  addScamScan,
  getPaymentChecks,
  getProfile,
  getScamScans,
  saveProfile,
  type PaymentCheckRecord,
  type ScamScanRecord,
  type UserProfile,
} from './db';
import { getLangMeta, type LangCode } from './data/langMeta';
import { UI_COPY, getCopy } from './i18n';
import { shouldSkipSplashByUrl } from './engine/splashConfig';
import { LANG_STORAGE_KEY, THEME_STORAGE_KEY } from './engine/vaultAuth';
import { ChatbotTab } from './components/ChatbotTab';
import { CoinLoader } from './components/CoinLoader';
import { LanguageGate } from './components/LanguageGate';
import { LocalVaultLock } from './components/LocalVaultLock';
import { PaymentTab } from './components/PaymentTab';
import { ProfileTab } from './components/ProfileTab';
import { ScamShieldTab } from './components/ScamShieldTab';
import { SchemesTab } from './components/SchemesTab';
import { SplashScreen } from './components/SplashScreen';

type TabId = 'profile' | 'schemes' | 'payment' | 'scam' | 'chat';
const TAB_ORDER: TabId[] = ['profile', 'schemes', 'payment', 'scam', 'chat'];

function getInitialTheme(): 'dark' | 'light' {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function getInitialLang(): LangCode {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY) as LangCode | null;
    if (saved && saved in UI_COPY) return saved;
  } catch {
    // Ignore storage restriction
  }
  return 'en';
}

export function App() {
  const [showSplash, setShowSplash] = useState<boolean>(
    () => !shouldSkipSplashByUrl(typeof window !== 'undefined' ? window.location.search : '')
  );
  const [unlocked, setUnlocked] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<TabId>('profile');
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [lang, setLang] = useState<LangCode>(getInitialLang);
  const [langGateOpen, setLangGateOpen] = useState(false);
  const [langGateInitialStep, setLangGateInitialStep] = useState<'permission' | 'manual'>('manual');

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [paymentHistory, setPaymentHistory] = useState<PaymentCheckRecord[]>([]);
  const [scamHistory, setScamHistory] = useState<ScamScanRecord[]>([]);

  const copy = getCopy(lang);
  const langMeta = getLangMeta(lang);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const loadLocalVault = useCallback(async () => {
    try {
      const [p, pays, scans] = await Promise.all([
        getProfile(),
        getPaymentChecks(),
        getScamScans(),
      ]);
      setProfile(p);
      setPaymentHistory(pays);
      setScamHistory(scans);
    } catch {
      // Keep running even if IndexedDB is restricted in a private context
    }
  }, []);

  useEffect(() => {
    if (unlocked) {
      void loadLocalVault();
    }
  }, [unlocked, loadLocalVault]);

  const handleSaveProfile = async (data: Omit<UserProfile, 'id' | 'updatedAt'>) => {
    const saved = await saveProfile(data);
    setProfile(saved);
  };

  const handleSavePaymentCheck = async (record: Omit<PaymentCheckRecord, 'id'>) => {
    await addPaymentCheck(record);
    const updated = await getPaymentChecks();
    setPaymentHistory(updated);
  };

  const handleSaveScamScan = async (record: Omit<ScamScanRecord, 'id'>) => {
    await addScamScan(record);
    const updated = await getScamScans();
    setScamHistory(updated);
  };

  const handleLock = () => {
    setUnlocked(false);
    setActiveTab('profile');
  };

  const handleOpenLangPicker = (initialStep: 'permission' | 'manual' = 'manual') => {
    setLangGateInitialStep(initialStep);
    setLangGateOpen(true);
  };

  const handleSelectLanguage = (code: LangCode) => {
    setLang(code);
    setLangGateOpen(false);
  };

  const activeTabIndex = Math.max(0, TAB_ORDER.indexOf(activeTab));

  // Render splash exclusively for smooth 60fps animation on low-power devices
  if (showSplash && !langGateOpen) {
    return (
      <SplashScreen
        copy={copy}
        onEnter={() => setShowSplash(false)}
        onSkip={() => setShowSplash(false)}
        onOpenLanguagePicker={() => {
          setShowSplash(false);
          handleOpenLangPicker('manual');
        }}
      />
    );
  }

  return (
    <>
      {langGateOpen && (
        <LanguageGate
          mode="reopen"
          initialStep={langGateInitialStep}
          currentLang={lang}
          onSelectLanguage={handleSelectLanguage}
          onClose={() => setLangGateOpen(false)}
        />
      )}

      {!unlocked ? (
        <LocalVaultLock copy={copy} onUnlocked={() => setUnlocked(true)} />
      ) : (
        <div data-testid="app-workspace">
          <div className="mb-privacy-bar">
            <div className="mb-privacy-inner">
              <Lock size={12} aria-hidden="true" />
              <span>{copy.privacyLine}</span>
            </div>
          </div>

          <div className="mb-shell">
            <header className="mb-header">
              <button
                type="button"
                className="mb-brand"
                onClick={() => setActiveTab('profile')}
              >
                <span className="mb-brand-coin" aria-hidden="true">
                  <CoinLoader size="sm" label={copy.brand} />
                </span>
                <span className="mb-brand-name">{copy.brand}</span>
              </button>

              <div className="mb-header-actions">
                <button
                  type="button"
                  className="mb-btn mb-btn-ghost"
                  onClick={() => handleOpenLangPicker('manual')}
                  aria-label={copy.header.lang}
                >
                  <Globe size={14} aria-hidden="true" />
                  <span>{langMeta.shortTag}</span>
                </button>

                <button
                  type="button"
                  className="mb-btn mb-btn-ghost"
                  onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                  aria-label={theme === 'dark' ? copy.header.toLight : copy.header.toDark}
                  data-testid="theme-toggle-btn"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun size={14} aria-hidden="true" />
                      <span>{copy.header.toLight}</span>
                    </>
                  ) : (
                    <>
                      <Moon size={14} aria-hidden="true" />
                      <span>{copy.header.toDark}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  className="mb-btn mb-btn-ghost"
                  onClick={handleLock}
                  aria-label={copy.header.lock}
                >
                  <Lock size={13} aria-hidden="true" />
                  <span>{copy.header.lock}</span>
                </button>
              </div>
            </header>

            <nav className="mb-tab-bar-wrap" aria-label="Primary navigation">
              <div className="mb-tab-bar" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'profile'}
                  className={`mb-tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
                  onClick={() => setActiveTab('profile')}
                >
                  <User size={14} aria-hidden="true" />
                  <span>{copy.tabs.profile}</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'schemes'}
                  className={`mb-tab-btn ${activeTab === 'schemes' ? 'active' : ''}`}
                  onClick={() => setActiveTab('schemes')}
                >
                  <FileText size={14} aria-hidden="true" />
                  <span>{copy.tabs.schemes}</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'payment'}
                  className={`mb-tab-btn ${activeTab === 'payment' ? 'active' : ''}`}
                  onClick={() => setActiveTab('payment')}
                >
                  <Wallet size={14} aria-hidden="true" />
                  <span>{copy.tabs.payment}</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'scam'}
                  className={`mb-tab-btn ${activeTab === 'scam' ? 'active' : ''}`}
                  onClick={() => setActiveTab('scam')}
                >
                  <ShieldAlert size={14} aria-hidden="true" />
                  <span>{copy.tabs.scam}</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'chat'}
                  className={`mb-tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
                  onClick={() => setActiveTab('chat')}
                >
                  <MessageSquare size={14} aria-hidden="true" />
                  <span>{copy.tabs.chat}</span>
                </button>

                <span
                  className="mb-tab-indicator"
                  style={{ transform: `translateX(${activeTabIndex * 100}%)` }}
                  aria-hidden="true"
                />
              </div>
            </nav>

            <main>
              {activeTab === 'profile' && (
                <ProfileTab
                  copy={copy}
                  lang={lang}
                  profile={profile}
                  onSaveProfile={handleSaveProfile}
                />
              )}

              {activeTab === 'schemes' && (
                <SchemesTab copy={copy} lang={lang} profile={profile} />
              )}

              {activeTab === 'payment' && (
                <PaymentTab
                  copy={copy}
                  lang={lang}
                  profile={profile}
                  history={paymentHistory}
                  onSaveCheck={handleSavePaymentCheck}
                />
              )}

              {activeTab === 'scam' && (
                <ScamShieldTab
                  copy={copy}
                  lang={lang}
                  history={scamHistory}
                  onSaveScan={handleSaveScamScan}
                />
              )}

              {activeTab === 'chat' && <ChatbotTab copy={copy} lang={lang} />}
            </main>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
