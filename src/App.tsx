import { useCallback, useEffect, useState } from 'react';
import {
  Eye,
  FileText,
  Globe,
  Lock,
  LogOut,
  MessageSquare,
  Moon,
  ShieldAlert,
  Sun,
  User,
  Users,
  Wallet,
} from 'lucide-react';
import {
  addPaymentCheck,
  addScamScan,
  getPaymentChecks,
  getProfile,
  getScamScans,
  saveProfile,
  setActiveVaultOwner,
  type PaymentCheckRecord,
  type ScamScanRecord,
  type UserProfile,
} from './db';
import { getAuthVoiceCopy } from './data/authVoiceCopy';
import { getLangMeta, type LangCode } from './data/langMeta';
import { UI_COPY, getCopy } from './i18n';
import {
  fetchPublicStats,
  incrementSchemeCheckCount,
  isFirebaseConfigured,
  signOutFirebase,
  subscribeFirebaseAuth,
  type PublicStats,
} from './lib/firebase';
import { LANG_STORAGE_KEY, THEME_STORAGE_KEY } from './engine/vaultAuth';
import {
  getStoredState,
  hasCompletedLocationGate,
  markLocationGateDone,
  storeState,
} from './utils/locationMatch';
import { ChatbotTab } from './components/ChatbotTab';
import { CoinLoader } from './components/CoinLoader';
import { GlassCard } from './components/GlassCard';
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

function getInitialState(): string {
  return getStoredState() || 'Karnataka';
}

export function App() {
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [locationGateDone, setLocationGateDone] = useState<boolean>(() =>
    hasCompletedLocationGate()
  );
  const [unlocked, setUnlocked] = useState<boolean>(false);
  const [isGuest, setIsGuest] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<TabId>('profile');
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [lang, setLang] = useState<LangCode>(getInitialLang);
  const [selectedState, setSelectedState] = useState<string>(getInitialState);
  const [langGateOpen, setLangGateOpen] = useState(false);
  const [langGateInitialStep, setLangGateInitialStep] = useState<'permission' | 'manual'>('manual');

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [paymentHistory, setPaymentHistory] = useState<PaymentCheckRecord[]>([]);
  const [scamHistory, setScamHistory] = useState<ScamScanRecord[]>([]);
  const [authUser, setAuthUser] = useState<{ uid: string; name: string } | null>(null);
  const [publicStats, setPublicStats] = useState<PublicStats | null>(null);

  const copy = getCopy(lang);
  const authCopy = getAuthVoiceCopy(lang);
  const langMeta = getLangMeta(lang);
  const workspaceOpen = unlocked || isGuest;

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
      if (p?.state) {
        setSelectedState(p.state);
      }
    } catch {
      // Keep running even if IndexedDB is restricted in a private context
    }
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    let active = true;
    void fetchPublicStats().then((stats) => {
      if (active && stats) setPublicStats(stats);
    });
    const unsub = subscribeFirebaseAuth((fbUser) => {
      if (!active) return;
      if (fbUser) {
        setActiveVaultOwner(`uid:${fbUser.uid}`);
        setAuthUser((prev) =>
          prev && prev.uid === fbUser.uid
            ? prev
            : { uid: fbUser.uid, name: fbUser.displayName || 'Citizen' }
        );
      } else {
        setAuthUser(null);
      }
    });
    return () => {
      active = false;
      unsub();
    };
  }, []);

  useEffect(() => {
    if (unlocked && !isGuest) {
      void loadLocalVault();
    }
  }, [unlocked, isGuest, authUser?.uid, loadLocalVault]);

  const handleSaveProfile = async (data: Omit<UserProfile, 'id' | 'updatedAt'>) => {
    const saved = await saveProfile(data);
    setProfile(saved);
    setSelectedState(saved.state);
    storeState(saved.state);
  };

  const handleSavePaymentCheck = async (record: Omit<PaymentCheckRecord, 'id'>) => {
    await addPaymentCheck(record);
    const updated = await getPaymentChecks();
    setPaymentHistory(updated);
  };

  const handleSaveScamScan = async (record: Omit<ScamScanRecord, 'id'>) => {
    if (isGuest) return;
    await addScamScan(record);
    const updated = await getScamScans();
    setScamHistory(updated);
  };

  const handleLock = () => {
    if (authUser) {
      void signOutFirebase();
    }
    setActiveVaultOwner('local');
    setAuthUser(null);
    setUnlocked(false);
    setIsGuest(false);
    setProfile(null);
    setPaymentHistory([]);
    setScamHistory([]);
    setActiveTab('profile');
  };

  const handleUnlocked = () => {
    setActiveVaultOwner('local');
    setAuthUser(null);
    setIsGuest(false);
    setUnlocked(true);
    setActiveTab('profile');
  };

  const handlePhoneSignedIn = (user: { uid: string; name: string }) => {
    setActiveVaultOwner(`uid:${user.uid}`);
    setAuthUser(user);
    setIsGuest(false);
    setUnlocked(true);
    setActiveTab('profile');
    void fetchPublicStats().then((stats) => {
      if (stats) setPublicStats(stats);
    });
  };

  const handleSchemeCheck = () => {
    if (authUser) {
      void incrementSchemeCheckCount();
    }
  };

  const handleEnterGuest = () => {
    setActiveVaultOwner('local');
    setAuthUser(null);
    setUnlocked(false);
    setIsGuest(true);
    setProfile(null);
    setPaymentHistory([]);
    setScamHistory([]);
    setActiveTab('schemes');
  };

  const handleOpenLangPicker = (initialStep: 'permission' | 'manual' = 'manual') => {
    setLangGateInitialStep(initialStep);
    setLangGateOpen(true);
  };

  const handleConfirmLocation = ({
    lang: nextLang,
    state: nextState,
  }: {
    lang: LangCode;
    state: string;
  }) => {
    setLang(nextLang);
    setSelectedState(nextState);
    storeState(nextState);
    markLocationGateDone();
    setLocationGateDone(true);
    setLangGateOpen(false);
  };

  const activeTabIndex = Math.max(0, TAB_ORDER.indexOf(activeTab));

  // Phase 1: Animated Splash Screen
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

  // Phase 2: First-time Offline Location & Language Gate (right after splash)
  if (!locationGateDone && !langGateOpen) {
    return (
      <LanguageGate
        mode="first-load"
        initialStep="permission"
        currentLang={lang}
        currentState={selectedState}
        onConfirmSelection={handleConfirmLocation}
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
          currentState={selectedState}
          onConfirmSelection={handleConfirmLocation}
          onClose={() => setLangGateOpen(false)}
        />
      )}

      {!workspaceOpen ? (
        <LocalVaultLock
          copy={copy}
          lang={lang}
          selectedState={selectedState}
          onUnlocked={handleUnlocked}
          onPhoneSignedIn={handlePhoneSignedIn}
          onEnterGuest={handleEnterGuest}
        />
      ) : (
        <div data-testid="app-workspace" data-mode={isGuest ? 'guest' : 'vault'}>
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
                onClick={() => setActiveTab(isGuest ? 'schemes' : 'profile')}
              >
                <span className="mb-brand-coin" aria-hidden="true">
                  <CoinLoader size="sm" label={copy.brand} />
                </span>
                <span className="mb-brand-name">{copy.brand}</span>
              </button>

              <div className="mb-header-actions">
                {publicStats && publicStats.totalUsers > 0 && (
                  <span className="mb-stats-badge" data-testid="live-stats-badge">
                    <Users size={12} aria-hidden="true" />
                    <span>
                      {publicStats.totalUsers.toLocaleString()} {authCopy.citizensAssisted}
                    </span>
                  </span>
                )}

                {authUser && (
                  <span className="mb-user-badge" data-testid="signed-in-user-badge">
                    <User size={12} aria-hidden="true" />
                    <span>{authUser.name}</span>
                  </span>
                )}

                <button
                  type="button"
                  className="mb-btn mb-btn-ghost"
                  onClick={() => handleOpenLangPicker('manual')}
                  aria-label={copy.header.lang}
                  data-testid="header-lang-btn"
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
                  aria-label={
                    isGuest
                      ? copy.vaultRecovery.guestUnlockBtn
                      : authUser
                        ? authCopy.signOutBtn
                        : copy.header.lock
                  }
                  data-testid="header-lock-btn"
                >
                  {authUser ? (
                    <LogOut size={13} aria-hidden="true" />
                  ) : (
                    <Lock size={13} aria-hidden="true" />
                  )}
                  <span>
                    {isGuest
                      ? copy.vaultRecovery.guestUnlockBtn
                      : authUser
                        ? authCopy.signOutBtn
                        : copy.header.lock}
                  </span>
                </button>
              </div>
            </header>

            {isGuest && (
              <div className="mb-guest-banner" role="status" data-testid="guest-mode-banner">
                <div className="mb-btn-group">
                  <span className="mb-tag warn">
                    <Eye size={12} aria-hidden="true" />
                    <span>{copy.vaultRecovery.guestBadge}</span>
                  </span>
                  <span style={{ fontSize: 12 }}>{copy.vaultRecovery.guestBanner}</span>
                </div>
                <button
                  type="button"
                  className="mb-btn mb-btn-primary"
                  style={{ minHeight: 34, padding: '0 12px', fontSize: 11.5 }}
                  onClick={handleLock}
                >
                  <Lock size={12} aria-hidden="true" />
                  <span>{copy.vaultRecovery.guestUnlockBtn}</span>
                </button>
              </div>
            )}

            <nav className="mb-tab-bar-wrap" aria-label="Primary navigation">
              <div className="mb-tab-bar" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'profile'}
                  className={`mb-tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
                  onClick={() => setActiveTab('profile')}
                >
                  {isGuest ? <Lock size={12} aria-hidden="true" /> : <User size={14} aria-hidden="true" />}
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
                  {isGuest ? <Lock size={12} aria-hidden="true" /> : <Wallet size={14} aria-hidden="true" />}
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
                isGuest ? (
                  <div className="mb-card-stack">
                    <GlassCard>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <div className="mb-btn-group">
                          <Lock size={16} style={{ color: 'var(--accent2)' }} aria-hidden="true" />
                          <h2>{copy.vaultRecovery.guestLockedTitle}</h2>
                        </div>
                        <p className="mb-sub" style={{ margin: 0 }}>
                          {copy.vaultRecovery.guestLockedBody}
                        </p>
                        <div className="mb-btn-group" style={{ marginTop: 4 }}>
                          <button type="button" className="mb-btn mb-btn-primary" onClick={handleLock}>
                            <Lock size={14} aria-hidden="true" />
                            <span>{copy.vaultRecovery.guestUnlockBtn}</span>
                          </button>
                          <button type="button" className="mb-btn" onClick={() => setActiveTab('schemes')}>
                            <span>{copy.tabs.schemes}</span>
                          </button>
                        </div>
                      </div>
                    </GlassCard>
                  </div>
                ) : (
                  <ProfileTab
                    copy={copy}
                    lang={lang}
                    profile={profile}
                    defaultState={selectedState}
                    onSaveProfile={handleSaveProfile}
                  />
                )
              )}

              {activeTab === 'schemes' && (
                <SchemesTab
                  copy={copy}
                  lang={lang}
                  profile={isGuest ? null : profile}
                  onSchemeCheck={handleSchemeCheck}
                />
              )}

              {activeTab === 'payment' && (
                isGuest ? (
                  <div className="mb-card-stack">
                    <GlassCard>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <div className="mb-btn-group">
                          <Lock size={16} style={{ color: 'var(--accent2)' }} aria-hidden="true" />
                          <h2>{copy.vaultRecovery.guestLockedTitle}</h2>
                        </div>
                        <p className="mb-sub" style={{ margin: 0 }}>
                          {copy.vaultRecovery.guestLockedBody}
                        </p>
                        <div className="mb-btn-group" style={{ marginTop: 4 }}>
                          <button type="button" className="mb-btn mb-btn-primary" onClick={handleLock}>
                            <Lock size={14} aria-hidden="true" />
                            <span>{copy.vaultRecovery.guestUnlockBtn}</span>
                          </button>
                          <button type="button" className="mb-btn" onClick={() => setActiveTab('schemes')}>
                            <span>{copy.tabs.schemes}</span>
                          </button>
                        </div>
                      </div>
                    </GlassCard>
                  </div>
                ) : (
                  <PaymentTab
                    copy={copy}
                    lang={lang}
                    profile={profile}
                    history={paymentHistory}
                    onSaveCheck={handleSavePaymentCheck}
                  />
                )
              )}

              {activeTab === 'scam' && (
                <ScamShieldTab
                  copy={copy}
                  lang={lang}
                  history={scamHistory}
                  onSaveScan={handleSaveScamScan}
                  isGuest={isGuest}
                />
              )}

              {activeTab === 'chat' && <ChatbotTab copy={copy} lang={lang} />}
            </main>

            <footer className="mb-footer-bar">
              <span>{copy.brand} · {copy.tagline}</span>
              {publicStats && publicStats.totalUsers > 0 && (
                <span className="mb-stats-badge">
                  <Users size={12} aria-hidden="true" />
                  <span>
                    {publicStats.totalUsers.toLocaleString()} {authCopy.citizensAssisted}
                  </span>
                </span>
              )}
            </footer>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
