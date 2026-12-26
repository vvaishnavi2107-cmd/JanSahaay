import { useEffect, useState } from 'react';
import { Globe, X } from 'lucide-react';
import { doc, setDoc } from 'firebase/firestore';
import { getCopy } from './i18n';
import type { LangCode } from './data/langMeta';
import { getCivicLangOption, getCivicStrings } from './data/civicI18n';
import { getAccountExtraCopy } from './data/accountI18n';
import type { CivicLang, CivicSchemeId } from './data/civicSchemes';
import { firebaseDb, signOutFirebase } from './lib/firebase';
import { clearLockHash, clearRecoveryConfig, getStoredLockHash } from './engine/vaultAuth';
import {
  detectCivicLangFromCoords,
  detectPreferredCivicLangFromLocale,
} from './utils/locationMatch';
import {
  addActivity,
  createDefaultCivicState,
  isComplaintOverdue,
  loadCivicState,
  saveCivicState,
  wipeCivicState,
  type CivicState,
  type SavedPaymentCheck,
  type SentComplaintRecord,
} from './utils/civicStore';
import { SplashScreen } from './components/SplashScreen';
import { LocalVaultLock } from './components/LocalVaultLock';
import { PhoneAuthPanel, type SignedInPhonePayload } from './components/PhoneAuthPanel';
import {
  CivicBottomNav,
  CivicDesktopNav,
  CivicTopBar,
  type CivicTabId,
} from './components/CivicNav';
import { HomeTab } from './components/HomeTab';
import { CivicSchemesTab } from './components/CivicSchemesTab';
import { PaymentCheckTab } from './components/PaymentCheckTab';
import { NameCheckTab } from './components/NameCheckTab';
import { GuideTab } from './components/GuideTab';
import { AskTab } from './components/AskTab';
import { ScamGuardTab } from './components/ScamGuardTab';
import { AccountTab } from './components/AccountTab';

function toAuthLang(lang: CivicLang): LangCode {
  return lang === 'or' ? 'en' : lang;
}

interface LangSuggestion {
  lang: CivicLang;
  stateName?: string;
}

export function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [appLocked, setAppLocked] = useState(false);
  const [previewUnlocked, setPreviewUnlocked] = useState(false);
  const [pinUnlockedOnce, setPinUnlockedOnce] = useState(false);
  const [activeTab, setActiveTab] = useState<CivicTabId>('home');
  const [paymentSchemeId, setPaymentSchemeId] = useState<CivicSchemeId>('ignoaps');
  const [phoneModalOpen, setPhoneModalOpen] = useState(false);
  const [phoneNotice, setPhoneNotice] = useState<string | null>(null);
  const [signedInPhoneHash, setSignedInPhoneHash] = useState<string | null>(null);
  const [detectStatus, setDetectStatus] = useState<string | null>(null);
  const [langSuggestion, setLangSuggestion] = useState<LangSuggestion | null>(null);
  const [civic, setCivic] = useState<CivicState>(() => loadCivicState());

  const strings = getCivicStrings(civic.lang);
  const authLang = toAuthLang(civic.lang);
  const splashCopy = getCopy(authLang);
  const requiresPhoneGate = !civic.signedInPhoneName && !pinUnlockedOnce && !previewUnlocked;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', civic.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', civic.theme === 'dark' ? '#0B0908' : '#F5EFE6');
    }
  }, [civic.theme]);

  useEffect(() => {
    document.documentElement.lang = civic.lang;
  }, [civic.lang]);

  useEffect(() => {
    saveCivicState(civic);
  }, [civic]);

  // Non-blocking first-load regional language suggestion via browser locale
  useEffect(() => {
    if (civic.autoDetectDismissed || civic.lang !== 'en') return;
    const inferred = detectPreferredCivicLangFromLocale();
    if (inferred && inferred !== civic.lang) {
      setLangSuggestion({ lang: inferred });
    }
  }, []);

  // Optional non-sensitive Firestore profile sync when signed in with Phone OTP
  const syncNonSensitiveProfileToCloud = (phoneHash: string, stateVal: string, langVal: CivicLang) => {
    if (!firebaseDb || !phoneHash) return;
    void setDoc(
      doc(firebaseDb, 'users', phoneHash),
      {
        state: stateVal,
        lang: langVal,
        lastLoginAt: new Date().toISOString(),
      },
      { merge: true }
    ).catch(() => {
      // Offline / rule fallback — keep localStorage authoritative
    });
  };

  const overdueCount = civic.complaints.filter((c) => isComplaintOverdue(c)).length;

  const handleChangeLang = (lang: CivicLang) => {
    setCivic((prev) => ({ ...prev, lang }));
    setLangSuggestion(null);
    if (signedInPhoneHash) {
      syncNonSensitiveProfileToCloud(signedInPhoneHash, civic.profile.state, lang);
    }
  };

  const handleDetectLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setDetectStatus('Location detection is not supported on this browser. Choose your language above.');
      return;
    }
    setDetectStatus('Checking your approximate state (coordinates are never stored)...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const res = detectCivicLangFromCoords(pos.coords.latitude, pos.coords.longitude);
        if (!res.matched) {
          setDetectStatus('Could not match an Indian state. Please pick your language manually.');
          return;
        }
        setCivic((prev) => ({
          ...prev,
          detectedState: res.state,
          profile: { ...prev.profile, state: res.state },
        }));
        const langMeta = getCivicLangOption(res.lang);
        if (res.lang !== civic.lang) {
          setLangSuggestion({ lang: res.lang, stateName: res.state });
          setDetectStatus(`Detected ${res.state}. Suggested language: ${langMeta.nativeLabel}.`);
        } else {
          setDetectStatus(`Detected ${res.state}. Your current language already matches.`);
        }
      },
      () => {
        setDetectStatus('Location permission declined. You can select your language anytime above.');
      },
      { timeout: 8000, maximumAge: 300000 }
    );
  };

  const handleToggleTheme = () => {
    setCivic((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const handleUpdateProfile = (profile: CivicState['profile']) => {
    setCivic((prev) => ({ ...prev, profile }));
    if (signedInPhoneHash) {
      syncNonSensitiveProfileToCloud(signedInPhoneHash, profile.state, civic.lang);
    }
  };

  const handlePhoneSignedIn = ({ profile, notice }: SignedInPhonePayload) => {
    setSignedInPhoneHash(profile.phoneHash);
    setCivic((prev) => ({
      ...prev,
      signedInPhoneName: profile.name,
      profile: {
        ...prev.profile,
        state: profile.state || prev.profile.state,
        fullName: prev.profile.fullName || profile.name,
      },
      activity: addActivity(prev.activity, `Signed in with phone as ${profile.name}`),
    }));
    setPhoneNotice(notice ?? null);
    setPhoneModalOpen(false);
    setAppLocked(false);
  };

  const handleSignOut = () => {
    void signOutFirebase();
    setSignedInPhoneHash(null);
    setPhoneNotice(null);
    setCivic((prev) => ({
      ...prev,
      signedInPhoneName: null,
      activity: addActivity(prev.activity, 'Signed out of phone session'),
    }));
  };

  const handleDeleteAll = () => {
    void signOutFirebase();
    clearLockHash();
    clearRecoveryConfig();
    wipeCivicState();
    setSignedInPhoneHash(null);
    setPhoneNotice(null);
    setAppLocked(false);
    setCivic(createDefaultCivicState());
    setActiveTab('home');
  };

  const handleSavePaymentCheck = (record: SavedPaymentCheck) => {
    setCivic((prev) => ({
      ...prev,
      savedChecks: [record, ...prev.savedChecks].slice(0, 20),
      activity: addActivity(
        prev.activity,
        `Saved ${record.schemeName} payment check (${record.daysElapsed} days elapsed)`
      ),
    }));
  };

  const handleAddComplaint = (
    item: Omit<SentComplaintRecord, 'id' | 'createdAt' | 'status'>
  ) => {
    const created: SentComplaintRecord = {
      ...item,
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      status: 'open',
      createdAt: new Date().toISOString(),
    };
    setCivic((prev) => ({
      ...prev,
      complaints: [created, ...prev.complaints].slice(0, 30),
      activity: addActivity(prev.activity, `Logged complaint sent to ${item.office}`),
    }));
  };

  const handleToggleComplaintResolved = (id: string) => {
    setCivic((prev) => ({
      ...prev,
      complaints: prev.complaints.map((c) =>
        c.id === id ? { ...c, status: c.status === 'resolved' ? 'open' : 'resolved' } : c
      ),
    }));
  };

  const handleDeleteComplaint = (id: string) => {
    setCivic((prev) => ({
      ...prev,
      complaints: prev.complaints.filter((c) => c.id !== id),
    }));
  };

  const handleToggleGuideStep = (schemeId: CivicSchemeId, step: number) => {
    setCivic((prev) => {
      const curr = new Set(prev.guideProgress[schemeId] ?? []);
      if (curr.has(step)) curr.delete(step);
      else curr.add(step);
      return {
        ...prev,
        guideProgress: {
          ...prev.guideProgress,
          [schemeId]: [...curr].sort((a, b) => a - b),
        },
      };
    });
  };

  // Phase 1: Play intro animation (coin shows strictly during loading beat, unmounts on reveal)
  if (showSplash) {
    return (
      <SplashScreen
        copy={splashCopy}
        onEnter={() => setShowSplash(false)}
        onSkip={() => setShowSplash(false)}
        onOpenLanguagePicker={() => {
          setShowSplash(false);
          setActiveTab('account');
        }}
      />
    );
  }

  // Phone Number (+91) -> Code entry screen immediately after intro, or user-triggered PIN lock
  if (requiresPhoneGate || (appLocked && getStoredLockHash())) {
    return (
      <LocalVaultLock
        copy={splashCopy}
        lang={authLang}
        civicLang={civic.lang}
        selectedState={civic.profile.state}
        initialMode={appLocked ? 'pin' : 'phone'}
        showSkipPreview={!appLocked}
        onPhoneSignedIn={handlePhoneSignedIn}
        onPinUnlocked={() => {
          setAppLocked(false);
          setPinUnlockedOnce(true);
        }}
        onPreviewSchemes={() => {
          setPreviewUnlocked(true);
          setActiveTab('schemes');
        }}
      />
    );
  }

  return (
    <div className="cv-app" data-testid="civic-app">
      <CivicTopBar
        lang={civic.lang}
        onChangeLang={handleChangeLang}
        signedInName={civic.signedInPhoneName}
        onOpenPhoneSignIn={() => setPhoneModalOpen(true)}
        onGoHome={() => setActiveTab('home')}
      />

      <CivicDesktopNav
        activeTab={activeTab}
        lang={civic.lang}
        onSelect={setActiveTab}
        overdueCount={overdueCount}
      />

      <main className="cv-main">
        {/* Dismissible language auto-detection suggestion bar */}
        {langSuggestion && (
          <div className="cv-notice info no-print" style={{ marginBottom: 14, alignItems: 'center' }} role="status" data-testid="lang-suggest-banner">
            <Globe size={17} style={{ flexShrink: 0 }} aria-hidden="true" />
            <span style={{ flex: 1 }}>
              {strings.detectPrompt.switchQuestion(
                getCivicLangOption(langSuggestion.lang).nativeLabel,
                langSuggestion.stateName
              )}
            </span>
            <button
              type="button"
              className="cv-btn cv-btn-primary cv-btn-sm"
              onClick={() => handleChangeLang(langSuggestion.lang)}
            >
              {strings.detectPrompt.switchBtn}
            </button>
            <button
              type="button"
              className="cv-btn cv-btn-sm cv-btn-ghost"
              onClick={() => {
                setLangSuggestion(null);
                setCivic((prev) => ({ ...prev, autoDetectDismissed: true }));
              }}
            >
              {strings.detectPrompt.dismissBtn}
            </button>
          </div>
        )}

        {phoneNotice && (
          <div className="cv-notice info no-print" style={{ marginBottom: 16 }} role="status">
            <span style={{ flex: 1 }}>{phoneNotice}</span>
            <button
              type="button"
              className="cv-btn cv-btn-sm cv-btn-ghost"
              aria-label="Dismiss notice"
              onClick={() => setPhoneNotice(null)}
            >
              <X size={15} />
            </button>
          </div>
        )}

        {activeTab === 'home' && (
          <HomeTab
            lang={civic.lang}
            complaints={civic.complaints}
            savedChecks={civic.savedChecks}
            nameMismatchFlag={civic.nameMismatchFlag}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'schemes' && (
          <CivicSchemesTab
            lang={civic.lang}
            profile={civic.profile}
            onUpdateProfile={handleUpdateProfile}
            onStartPaymentCheck={(id) => {
              setPaymentSchemeId(id);
              setActiveTab('check');
            }}
          />
        )}

        {activeTab === 'check' && (
          <PaymentCheckTab
            key={paymentSchemeId}
            defaultSchemeId={paymentSchemeId}
            uiLang={civic.lang}
            nameMismatchFlag={civic.nameMismatchFlag}
            nameMismatchNote={civic.nameMismatchNote}
            complaints={civic.complaints}
            onSaveCheck={handleSavePaymentCheck}
            onAddComplaint={handleAddComplaint}
            onToggleComplaintResolved={handleToggleComplaintResolved}
            onDeleteComplaint={handleDeleteComplaint}
          />
        )}

        {activeTab === 'names' && (
          <NameCheckTab
            lang={civic.lang}
            names={civic.names}
            onUpdateNames={(names, nameMismatchFlag, nameMismatchNote) =>
              setCivic((prev) => ({ ...prev, names, nameMismatchFlag, nameMismatchNote }))
            }
            onUseInPaymentCheck={() => setActiveTab('check')}
          />
        )}

        {activeTab === 'guide' && (
          <GuideTab
            lang={civic.lang}
            progress={civic.guideProgress}
            onToggleStep={handleToggleGuideStep}
          />
        )}

        {activeTab === 'ask' && (
          <AskTab
            lang={civic.lang}
            autoReadAnswers={civic.autoReadAnswers}
            onChangeLang={handleChangeLang}
            onToggleAutoRead={() =>
              setCivic((prev) => ({ ...prev, autoReadAnswers: !prev.autoReadAnswers }))
            }
          />
        )}

        {activeTab === 'scam' && <ScamGuardTab lang={civic.lang} />}

        {activeTab === 'account' && (
          <AccountTab
            state={civic}
            onUpdateProfile={handleUpdateProfile}
            onChangeLang={handleChangeLang}
            onDetectLocation={handleDetectLocation}
            detectStatus={detectStatus}
            onToggleTheme={handleToggleTheme}
            onSetLocalLockEnabled={(enabled) =>
              setCivic((prev) => ({ ...prev, localLockEnabled: enabled }))
            }
            onLockNow={() => setAppLocked(true)}
            onOpenPhoneSignIn={() => setPhoneModalOpen(true)}
            onSignOut={handleSignOut}
            onDeleteAll={handleDeleteAll}
          />
        )}
      </main>

      <CivicBottomNav
        activeTab={activeTab}
        lang={civic.lang}
        onSelect={setActiveTab}
        overdueCount={overdueCount}
      />

      {phoneModalOpen && (
        <div
          className="cv-modal-backdrop no-print"
          role="dialog"
          aria-modal="true"
          aria-label={getAccountExtraCopy(civic.lang).signInModalLabel}
          data-testid="phone-signin-modal"
        >
          <div className="cv-modal">
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 4 }}>
              <button
                type="button"
                className="cv-btn cv-btn-sm cv-btn-ghost"
                aria-label={getAccountExtraCopy(civic.lang).closeSignInLabel}
                onClick={() => setPhoneModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <PhoneAuthPanel
              lang={authLang}
              civicLang={civic.lang}
              selectedState={civic.profile.state}
              onSignedIn={handlePhoneSignedIn}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
