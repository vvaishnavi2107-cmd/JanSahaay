import type { LangCode } from './langMeta';
import type { RecoveryQuestionId } from '../engine/vaultAuth';

export interface LocationGateCopy {
  kicker: string;
  title: string;
  question: string;
  allowBtn: string;
  chooseManuallyBtn: string;
  locatingTitle: string;
  locatingSub: string;
  privacyNote: string;
  langLabel: string;
  stateLabel: string;
  continueBtn: string;
  retryAutoBtn: string;
  fallbackDenied: string;
  fallbackTimeout: string;
  fallbackUnavailable: string;
  fallbackFrame: string;
  detectedPrefix: string;
  closeAria: string;
  onDeviceBadge: string;
  manualHint: string;
}

export interface VaultRecoveryCopy {
  recoveryOptionalLabel: string;
  recoveryQuestionLabel: string;
  recoveryNoneOption: string;
  recoveryQuestions: Record<RecoveryQuestionId, string>;
  recoveryAnswerLabel: string;
  recoveryAnswerPlaceholder: string;
  recoveryPrivacyNote: string;
  forgotBtn: string;
  hideRecoveryBtn: string;
  recoveryDrawerTitle: string;
  recoveryAnswerHeading: string;
  recoveryAnswerSub: string;
  recoveryVerifyBtn: string;
  recoveryVerifying: string;
  recoveryWrongAnswer: string;
  recoveryNoQuestion: string;
  newCodeTitle: string;
  newCodeSub: string;
  newCodeSaveBtn: string;
  newCodeAckLabel: string;
  guestBtn: string;
  guestDesc: string;
  guestBadge: string;
  guestBanner: string;
  guestUnlockBtn: string;
  guestLockedTitle: string;
  guestLockedBody: string;
  resetSectionLabel: string;
  orLabel: string;
  cryptoError: string;
}

export interface PortalUiCopy {
  howToApplyHeading: string;
  applyOfficialBtn: string;
  govVerifiedBadge: string;
  applyWarning: string;
  npciTitle: string;
  npciBadge: string;
  npciDesc: string;
  npciBtn: string;
  npciWarn: string;
}

export interface ExtendedCopyBundle {
  locationGate: LocationGateCopy;
  vaultRecovery: VaultRecoveryCopy;
  portalUi: PortalUiCopy;
}

export const LOCATION_AND_VAULT_COPY: Record<LangCode, ExtendedCopyBundle> = {
  en: {
    locationGate: {
      kicker: 'On-Device Region Setup',
      title: 'Regional language & state',
      question: 'Allow location access to auto-select your regional language and state?',
      allowBtn: 'Allow Location',
      chooseManuallyBtn: 'Choose Manually',
      locatingTitle: 'Matching your state on-device...',
      locatingSub: 'Coordinates stay inside this browser and are discarded right after matching.',
      privacyNote:
        'Your coordinates are processed strictly on this device to match your state and language. Exact location is never saved or sent to any server.',
      langLabel: 'Language (10 Indian languages)',
      stateLabel: 'State / UT',
      continueBtn: 'Continue',
      retryAutoBtn: 'Try Auto-Detect',
      fallbackDenied:
        'Location permission was not granted. Please pick your language and state below.',
      fallbackTimeout:
        'Location lookup timed out. You can pick your language and state below or retry.',
      fallbackUnavailable:
        'Location is unavailable on this browser right now. Please select manually below.',
      fallbackFrame:
        'This preview window cannot access device location. Please select your language and state below.',
      detectedPrefix: 'Matched on-device:',
      closeAria: 'Close language and state picker',
      onDeviceBadge: '100% On-Device',
      manualHint: 'Only your selected language code and state name are saved locally.',
    },
    vaultRecovery: {
      recoveryOptionalLabel: 'Recovery Security Question (Optional)',
      recoveryQuestionLabel: 'Choose a question',
      recoveryNoneOption: 'Skip — do not set a recovery question',
      recoveryQuestions: {
        first_school: 'First school name?',
        favorite_place: 'Favorite city or village?',
        childhood_nickname: 'Childhood nickname?',
        mothers_maiden_place: "Mother's birthplace?",
      },
      recoveryAnswerLabel: 'Your answer',
      recoveryAnswerPlaceholder: 'Type a short memorable answer...',
      recoveryPrivacyNote:
        'Only a SHA-256 hash of your trimmed, lowercase answer is stored locally. Plaintext is never saved.',
      forgotBtn: 'Forgot code?',
      hideRecoveryBtn: 'Hide recovery options',
      recoveryDrawerTitle: 'Offline Unlock Options',
      recoveryAnswerHeading: 'Answer Recovery Question',
      recoveryAnswerSub: 'Verify your saved answer to set a new 6-digit access code.',
      recoveryVerifyBtn: 'Verify Answer',
      recoveryVerifying: 'Verifying...',
      recoveryWrongAnswer: 'That answer does not match. Check spelling and try again.',
      recoveryNoQuestion:
        'No recovery question was saved during setup. You can browse as a Guest without losing data, or reset the vault below.',
      newCodeTitle: 'Set a new 6-digit code',
      newCodeSub:
        'Recovery verified. Note this newly generated 6-digit code — your saved IndexedDB profile stays intact.',
      newCodeSaveBtn: 'Save New Code & Unlock',
      newCodeAckLabel: 'I have noted my new 6-digit code',
      guestBtn: 'Browse Schemes as Guest (Read-Only)',
      guestDesc:
        'Access Eligible Schemes, Official Portal Links, Scam Shield, and Help Chatbot without wiping your locked profile.',
      guestBadge: 'Guest · Read-Only',
      guestBanner:
        'Browsing as Guest (Read-Only). Your locked IndexedDB profile and history are untouched.',
      guestUnlockBtn: 'Unlock Vault',
      guestLockedTitle: 'Locked in Guest Mode',
      guestLockedBody:
        'Unlock your local vault with your 6-digit code or recovery question to view or edit your saved profile and payment history.',
      resetSectionLabel: 'Need a fresh start?',
      orLabel: 'or',
      cryptoError: 'Could not initialize local Web Crypto lock in this browser.',
    },
    portalUi: {
      howToApplyHeading: 'How to Apply (3 Steps)',
      applyOfficialBtn: 'Apply on Official Site ↗',
      govVerifiedBadge: '.gov.in verified',
      applyWarning: 'Opens official government site in a new tab. Never share OTP or PIN with anyone.',
      npciTitle: 'Check NPCI / Bank Seeding Status',
      npciBadge: 'Official NPCI',
      npciDesc:
        'Visit Bharat Aadhaar Seeding Enabler (BASE) on npci.org.in (Consumer → BASE) to verify your active DBT bank account.',
      npciBtn: 'Open NPCI BASE ↗',
      npciWarn: 'Opens official NPCI site in a new tab. Never share OTP or PIN with anyone.',
    },
  },
  hi: {
    locationGate: {
      kicker: 'ऑन-डिवाइस क्षेत्र सेटअप',
      title: 'क्षेत्रीय भाषा और राज्य',
      question: 'क्या अपनी क्षेत्रीय भाषा और राज्य को स्वतः चुनने के लिए लोकेशन की अनुमति दें?',
      allowBtn: 'लोकेशन की अनुमति दें',
      chooseManuallyBtn: 'स्वयं चुनें',
      locatingTitle: 'आपके डिवाइस पर राज्य मिल रहा है...',
      locatingSub: 'निर्देशांक केवल ब्राउज़र में जांचे जाते हैं और तुरंत हटा दिए जाते हैं।',
      privacyNote:
        'आपके निर्देशांक केवल इस डिवाइस पर राज्य और भाषा मिलाने के लिए उपयोग होते हैं। सटीक लोकेशन कभी सेव या किसी सर्वर को नहीं भेजी जाती।',
      langLabel: 'भाषा (10 भारतीय भाषाएं)',
      stateLabel: 'राज्य / केंद्र शासित प्रदेश',
      continueBtn: 'आगे बढ़ें',
      retryAutoBtn: 'स्वतः पहचान प्रयास करें',
      fallbackDenied: 'लोकेशन की अनुमति नहीं मिली। नीचे अपनी भाषा और राज्य स्वयं चुनें।',
      fallbackTimeout: 'लोकेशन खोजने में समय समाप्त हो गया। नीचे स्वयं चुनें या पुनः प्रयास करें।',
      fallbackUnavailable: 'इस ब्राउज़र में लोकेशन उपलब्ध नहीं है। कृपया नीचे स्वयं चुनें।',
      fallbackFrame: 'इस प्रीव्यू विंडो में लोकेशन उपलब्ध नहीं है। कृपया नीचे अपनी भाषा और राज्य चुनें।',
      detectedPrefix: 'डिवाइस पर मिलान:',
      closeAria: 'भाषा और राज्य चयन बंद करें',
      onDeviceBadge: '100% ऑन-डिवाइस',
      manualHint: 'केवल आपकी चुनी हुई भाषा कोड और राज्य का नाम स्थानीय रूप से सेव होता है।',
    },
    vaultRecovery: {
      recoveryOptionalLabel: 'रिकवरी सुरक्षा प्रश्न (वैकल्पिक)',
      recoveryQuestionLabel: 'एक प्रश्न चुनें',
      recoveryNoneOption: 'छोड़ें — रिकवरी प्रश्न न जोड़ें',
      recoveryQuestions: {
        first_school: 'पहले स्कूल का नाम?',
        favorite_place: 'पसंदीदा शहर या गांव?',
        childhood_nickname: 'बचपन का प्यार का नाम?',
        mothers_maiden_place: 'मां का जन्मस्थान?',
      },
      recoveryAnswerLabel: 'आपका उत्तर',
      recoveryAnswerPlaceholder: 'एक छोटा यादगार उत्तर लिखें...',
      recoveryPrivacyNote:
        'आपके उत्तर (छोटे अक्षर, बिना अतिरिक्त स्पेस) का केवल SHA-256 हैश सेव होता है। असली उत्तर कभी सेव नहीं होता।',
      forgotBtn: 'कोड भूल गए?',
      hideRecoveryBtn: 'रिकवरी विकल्प छिपाएं',
      recoveryDrawerTitle: 'ऑफलाइन अनलॉक विकल्प',
      recoveryAnswerHeading: 'रिकवरी प्रश्न का उत्तर दें',
      recoveryAnswerSub: 'नया 6 अंकों का कोड बनाने के लिए अपने सेव उत्तर की पुष्टि करें।',
      recoveryVerifyBtn: 'उत्तर जांचें',
      recoveryVerifying: 'जांच हो रही है...',
      recoveryWrongAnswer: 'यह उत्तर मेल नहीं खाता। वर्तनी जांचकर दोबारा प्रयास करें।',
      recoveryNoQuestion:
        'सेटअप के समय कोई रिकवरी प्रश्न नहीं जोड़ा गया था। आप गेस्ट मोड में योजनाएं देख सकते हैं या नीचे वॉल्ट रीसेट करें।',
      newCodeTitle: 'नया 6 अंकों का कोड सेट करें',
      newCodeSub:
        'सत्यापन सफल रहा। इस नए 6 अंकों के कोड को लिख लें — आपकी सेव प्रोफाइल सुरक्षित है।',
      newCodeSaveBtn: 'नया कोड सेव करें व खोलें',
      newCodeAckLabel: 'मैंने नया 6 अंकों का कोड लिख लिया है',
      guestBtn: 'गेस्ट के रूप में योजनाएं देखें (केवल पढ़ने हेतु)',
      guestDesc:
        'अपनी लॉक प्रोफाइल को मिटाए बिना पात्र योजनाएं, सरकारी लिंक, स्कैम शील्ड और सहायता चैट देखें।',
      guestBadge: 'गेस्ट · केवल पढ़ें',
      guestBanner:
        'आप गेस्ट मोड (केवल पढ़ने हेतु) में हैं। आपकी लॉक की गई प्रोफाइल और इतिहास सुरक्षित हैं।',
      guestUnlockBtn: 'वॉल्ट खोलें',
      guestLockedTitle: 'गेस्ट मोड में लॉक',
      guestLockedBody:
        'अपनी सेव प्रोफाइल और भुगतान इतिहास देखने या बदलने के लिए 6 अंकों के कोड या रिकवरी प्रश्न से वॉल्ट खोलें।',
      resetSectionLabel: 'नए सिरे से शुरू करना है?',
      orLabel: 'या',
      cryptoError: 'इस ब्राउज़र में लोकल Web Crypto लॉक शुरू नहीं हो सका।',
    },
    portalUi: {
      howToApplyHeading: 'आवेदन कैसे करें (3 चरण)',
      applyOfficialBtn: 'आधिकारिक साइट पर आवेदन करें ↗',
      govVerifiedBadge: '.gov.in सत्यापित',
      applyWarning: 'आधिकारिक सरकारी साइट नए टैब में खुलेगी। ओटीपी या पिन कभी साझा न करें।',
      npciTitle: 'एनपीसीआई / बैंक सीडिंग स्थिति जांचें',
      npciBadge: 'आधिकारिक NPCI',
      npciDesc:
        'सक्रिय डीबीटी बैंक खाता जांचने के लिए npci.org.in पर भारत आधार सीडिंग इनेबलर (BASE) (Consumer → BASE) देखें।',
      npciBtn: 'NPCI BASE खोलें ↗',
      npciWarn: 'आधिकारिक NPCI साइट नए टैब में खुलेगी। ओटीपी या पिन कभी साझा न करें।',
    },
  },
  kn: {
    locationGate: {
      kicker: 'ಸಾಧನದಲ್ಲೇ ಪ್ರದೇಶ ಆಯ್ಕೆ',
      title: 'ಪ್ರಾದೇಶಿಕ ಭಾಷೆ ಮತ್ತು ರಾಜ್ಯ',
      question: 'ನಿಮ್ಮ ಪ್ರಾದೇಶಿಕ ಭಾಷೆ ಮತ್ತು ರಾಜ್ಯವನ್ನು ಸ್ವಯಂ ಆಯ್ಕೆಮಾಡಲು ಸ್ಥಳದ ಅನುಮತಿ ನೀಡುತ್ತೀರಾ?',
      allowBtn: 'ಸ್ಥಳಕ್ಕೆ ಅನುಮತಿ ನೀಡಿ',
      chooseManuallyBtn: 'ಸ್ವತಃ ಆಯ್ಕೆಮಾಡಿ',
      locatingTitle: 'ನಿಮ್ಮ ರಾಜ್ಯವನ್ನು ಸಾಧನದಲ್ಲಿ ಗುರುತಿಸಲಾಗುತ್ತಿದೆ...',
      locatingSub: 'ನಿರ್ದೇಶಾಂಕಗಳು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಉಳಿದು ತಕ್ಷಣ ಅಳಿಸಲ್ಪಡುತ್ತವೆ.',
      privacyNote:
        'ನಿಮ್ಮ ರಾಜ್ಯ ಮತ್ತು ಭಾಷೆಯನ್ನು ಹೊಂದಿಸಲು ನಿರ್ದೇಶಾಂಕಗಳನ್ನು ಕೇವಲ ಈ ಸಾಧನದಲ್ಲಿ ಮಾತ್ರ ಸಂಸ್ಕರಿಸಲಾಗುತ್ತದೆ. ನಿಖರ ಸ್ಥಳವನ್ನು ಎಂದಿಗೂ ಉಳಿಸುವುದಿಲ್ಲ ಅಥವಾ ಯಾವುದೇ ಸರ್ವರ್‌ಗೆ ಕಳುಹಿಸುವುದಿಲ್ಲ.',
      langLabel: 'ಭಾಷೆ (10 ಭಾರತೀಯ ಭಾಷೆಗಳು)',
      stateLabel: 'ರಾಜ್ಯ / ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ',
      continueBtn: 'ಮುಂದುವರೆಯಿರಿ',
      retryAutoBtn: 'ಸ್ವಯಂ ಗುರುತಿಸಿ',
      fallbackDenied: 'ಸ್ಥಳದ ಅನುಮತಿ ಸಿಗಲಿಲ್ಲ. ಕೆಳಗೆ ನಿಮ್ಮ ಭಾಷೆ ಮತ್ತು ರಾಜ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      fallbackTimeout: 'ಸ್ಥಳ ಗುರುತಿಸಲು ಸಮಯ ಮೀರಿತು. ಕೆಳಗೆ ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      fallbackUnavailable: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳ ಸೇವೆ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಆಯ್ಕೆಮಾಡಿ.',
      fallbackFrame: 'ಈ ಪ್ರಿವ್ಯೂ ವಿಂಡೋದಲ್ಲಿ ಸ್ಥಳ ಅನುಮತಿ ಇಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಆಯ್ಕೆಮಾಡಿ.',
      detectedPrefix: 'ಸಾಧನದಲ್ಲಿ ಗುರುತಿಸಲಾದದ್ದು:',
      closeAria: 'ಭಾಷೆ ಮತ್ತು ರಾಜ್ಯ ಆಯ್ಕೆ ಮುಚ್ಚಿ',
      onDeviceBadge: '100% ಆನ್-ಡಿವೈಸ್',
      manualHint: 'ಕೇವಲ ನಿಮ್ಮ ಆಯ್ಕೆಯ ಭಾಷಾ ಕೋಡ್ ಮತ್ತು ರಾಜ್ಯದ ಹೆಸರು ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ.',
    },
    vaultRecovery: {
      recoveryOptionalLabel: 'ಮರುಪಡೆಯುವಿಕೆ ಭದ್ರತಾ ಪ್ರಶ್ನೆ (ಐಚ್ಛಿಕ)',
      recoveryQuestionLabel: 'ಪ್ರಶ್ನೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      recoveryNoneOption: 'ಬಿಟ್ಟುಬಿಡಿ — ಭದ್ರತಾ ಪ್ರಶ್ನೆ ಸೇರಿಸಬೇಡಿ',
      recoveryQuestions: {
        first_school: 'ಮೊದಲ ಶಾಲೆಯ ಹೆಸರು?',
        favorite_place: 'ನೆಚ್ಚಿನ ನಗರ ಅಥವಾ ಹಳ್ಳಿ?',
        childhood_nickname: 'ಬಾಲ್ಯದ ಅಡ್ಡಹೆಸರು?',
        mothers_maiden_place: 'ತಾಯಿಯ ಜನ್ಮಸ್ಥಳ?',
      },
      recoveryAnswerLabel: 'ನಿಮ್ಮ ಉತ್ತರ',
      recoveryAnswerPlaceholder: 'ನೆನಪಿಡಲು ಸುಲಭವಾದ ಸಣ್ಣ ಉತ್ತರ ಬರೆಯಿರಿ...',
      recoveryPrivacyNote:
        'ನಿಮ್ಮ ಉತ್ತರದ (ಸಣ್ಣ ಅಕ್ಷರಗಳಲ್ಲಿ) SHA-256 ಹ್ಯಾಶ್ ಮಾತ್ರ ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಯುತ್ತದೆ. ಮೂಲ ಉತ್ತರವನ್ನು ಎಂದಿಗೂ ಉಳಿಸುವುದಿಲ್ಲ.',
      forgotBtn: 'ಕೋಡ್ ಮರೆತಿದೆಯೇ?',
      hideRecoveryBtn: 'ಮರುಪಡೆಯುವಿಕೆ ಆಯ್ಕೆ ಮರೆಮಾಡಿ',
      recoveryDrawerTitle: 'ಆಫ್‌ಲೈನ್ ಅನ್‌ಲಾಕ್ ಆಯ್ಕೆಗಳು',
      recoveryAnswerHeading: 'ಭದ್ರತಾ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರಿಸಿ',
      recoveryAnswerSub: 'ಹೊಸ 6 ಅಂಕಿಯ ಕೋಡ್ ಹೊಂದಿಸಲು ನಿಮ್ಮ ಉಳಿಸಿದ ಉತ್ತರವನ್ನು ದೃಢೀಕರಿಸಿ.',
      recoveryVerifyBtn: 'ಉತ್ತರ ಪರಿಶೀಲಿಸಿ',
      recoveryVerifying: 'ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
      recoveryWrongAnswer: 'ಈ ಉತ್ತರ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ. ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ.',
      recoveryNoQuestion:
        'ಸೆಟಪ್ ಸಮಯದಲ್ಲಿ ಯಾವುದೇ ಭದ್ರತಾ ಪ್ರಶ್ನೆ ಉಳಿಸಲಾಗಿಲ್ಲ. ಡೇಟಾ ಅಳಿಯದೆ ಅತಿಥಿಯಾಗಿ ನೋಡಬಹುದು ಅಥವಾ ಕೆಳಗೆ ವಾಲ್ಟ್ ಮರುಹೊಂದಿಸಿ.',
      newCodeTitle: 'ಹೊಸ 6 ಅಂಕಿಯ ಕೋಡ್ ಹೊಂದಿಸಿ',
      newCodeSub:
        'ಪರಿಶೀಲನೆ ಯಶಸ್ವಿಯಾಗಿದೆ. ಈ ಹೊಸ ಕೋಡ್ ಬರೆದಿಡಿ — ನಿಮ್ಮ IndexedDB ಪ್ರೊಫೈಲ್ ಸುರಕ್ಷಿತವಾಗಿದೆ.',
      newCodeSaveBtn: 'ಹೊಸ ಕೋಡ್ ಉಳಿಸಿ & ತೆರೆಯಿರಿ',
      newCodeAckLabel: 'ನಾನು ಹೊಸ 6 ಅಂಕಿಯ ಕೋಡ್ ಬರೆದಿಟ್ಟಿದ್ದೇನೆ',
      guestBtn: 'ಅತಿಥಿಯಾಗಿ ಯೋಜನೆಗಳನ್ನು ನೋಡಿ (ಓದಲು ಮಾತ್ರ)',
      guestDesc:
        'ನಿಮ್ಮ ಲಾಕ್ ಮಾಡಿದ ಪ್ರೊಫೈಲ್ ಅಳಿಸದೆ ಅರ್ಹ ಯೋಜನೆಗಳು, ಅಧಿಕೃತ ಲಿಂಕ್‌ಗಳು, ಸ್ಕ್ಯಾಮ್ ಶೀಲ್ಡ್ ಮತ್ತು ಸಹಾಯ ಚಾಟ್ ಬಳಸಿ.',
      guestBadge: 'ಅತಿಥಿ · ಓದಲು ಮಾತ್ರ',
      guestBanner:
        'ಅತಿಥಿ ಮೋಡ್ (ಓದಲು ಮಾತ್ರ). ನಿಮ್ಮ ಲಾಕ್ ಆದ IndexedDB ಪ್ರೊಫೈಲ್ ಮತ್ತು ಇತಿಹಾಸ ಸುರಕ್ಷಿತವಾಗಿವೆ.',
      guestUnlockBtn: 'ವಾಲ್ಟ್ ತೆರೆಯಿರಿ',
      guestLockedTitle: 'ಅತಿಥಿ ಮೋಡ್‌ನಲ್ಲಿ ಲಾಕ್ ಆಗಿದೆ',
      guestLockedBody:
        'ನಿಮ್ಮ ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್ ಮತ್ತು ಪಾವತಿ ಇತಿಹಾಸ ನೋಡಲು 6 ಅಂಕಿಯ ಕೋಡ್ ಅಥವಾ ಭದ್ರತಾ ಪ್ರಶ್ನೆ ಬಳಸಿ.',
      resetSectionLabel: 'ಹೊಸದಾಗಿ ಆರಂಭಿಸಬೇಕೇ?',
      orLabel: 'ಅಥವಾ',
      cryptoError: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳೀಯ Web Crypto ಲಾಕ್ ಆರಂಭಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    },
    portalUi: {
      howToApplyHeading: 'ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನ (3 ಹಂತಗಳು)',
      applyOfficialBtn: 'ಅಧಿಕೃತ ಸೈಟ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ↗',
      govVerifiedBadge: '.gov.in ಪರಿಶೀಲಿತ',
      applyWarning: 'ಅಧಿಕೃತ ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್ ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ. OTP ಅಥವಾ PIN ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
      npciTitle: 'NPCI / ಬ್ಯಾಂಕ್ ಸೀಡಿಂಗ್ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ',
      npciBadge: 'ಅಧಿಕೃತ NPCI',
      npciDesc:
        'ಸಕ್ರಿಯ DBT ಬ್ಯಾಂಕ್ ಖಾತೆಯನ್ನು ಪರಿಶೀಲಿಸಲು npci.org.in ನಲ್ಲಿ Bharat Aadhaar Seeding Enabler (BASE) (Consumer → BASE) ನೋಡಿ.',
      npciBtn: 'NPCI BASE ತೆರೆಯಿರಿ ↗',
      npciWarn: 'ಅಧಿಕೃತ NPCI ಸೈಟ್ ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ. OTP ಅಥವಾ PIN ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
    },
  },
  te: {
    locationGate: {
      kicker: 'ఆన్-డివైస్ ప్రాంత సెటప్',
      title: 'ప్రాంతీయ భాష మరియు రాష్ట్రం',
      question: 'మీ ప్రాంతీయ భాష మరియు రాష్ట్రాన్ని ఆటోమేటిక్‌గా ఎంచుకోవడానికి లొకేషన్ అనుమతి ఇస్తారా?',
      allowBtn: 'లొకేషన్ అనుమతించండి',
      chooseManuallyBtn: 'స్వయంగా ఎంచుకోండి',
      locatingTitle: 'మీ రాష్ట్రాన్ని పరికరంలో గుర్తిస్తోంది...',
      locatingSub: 'కోఆర్డినేట్‌లు ఈ బ్రౌజర్‌లోనే ప్రాసెస్ చేసి వెంటనే తొలగించబడతాయి.',
      privacyNote:
        'మీ రాష్ట్రం మరియు భాషను సరిపోల్చడానికి కోఆర్డినేట్‌లు ఈ పరికరంలో మాత్రమే ప్రాసెస్ అవుతాయి. ఖచ్చితమైన స్థానం ఎప్పుడూ సేవ్ చేయబడదు లేదా సర్వర్‌కు పంపబడదు.',
      langLabel: 'భాష (10 భారతీయ భాషలు)',
      stateLabel: 'రాష్ట్రం / కేంద్రపాలిత ప్రాంతం',
      continueBtn: 'కొనసాగండి',
      retryAutoBtn: 'ఆటో-డిటెక్ట్ ప్రయత్నించండి',
      fallbackDenied: 'లొకేషన్ అనుమతి లభించలేదు. కింద మీ భాష మరియు రాష్ట్రాన్ని ఎంచుకోండి.',
      fallbackTimeout: 'లొకేషన్ సమయం ముగిసింది. కింద ఎంచుకోండి లేదా మళ్లీ ప్రయత్నించండి.',
      fallbackUnavailable: 'ఈ బ్రౌజర్‌లో లొకేషన్ అందుబాటులో లేదు. కింద ఎంచుకోండి.',
      fallbackFrame: 'ఈ ప్రివ్యూ విండోలో లొకేషన్ లేదు. కింద ఎంచుకోండి.',
      detectedPrefix: 'పరికరంలో గుర్తించబడింది:',
      closeAria: 'భాష మరియు రాష్ట్ర ఎంపిక మూసివేయండి',
      onDeviceBadge: '100% ఆన్-డివైస్',
      manualHint: 'మీరు ఎంచుకున్న భాష కోడ్ మరియు రాష్ట్రం పేరు మాత్రమే సేవ్ అవుతాయి.',
    },
    vaultRecovery: {
      recoveryOptionalLabel: 'రికవరీ భద్రతా ప్రశ్న (ఐచ్ఛికం)',
      recoveryQuestionLabel: 'ప్రశ్నను ఎంచుకోండి',
      recoveryNoneOption: 'దాటవేయి — ప్రశ్న జోడించవద్దు',
      recoveryQuestions: {
        first_school: 'మొదటి పాఠశాల పేరు?',
        favorite_place: 'ఇష్టమైన నగరం లేదా గ్రామం?',
        childhood_nickname: 'బాల్యపు ముద్దు పేరు?',
        mothers_maiden_place: 'తల్లి జన్మస్థలం?',
      },
      recoveryAnswerLabel: 'మీ సమాధానం',
      recoveryAnswerPlaceholder: 'గుర్తుండిపోయే చిన్న సమాధానం రాయండి...',
      recoveryPrivacyNote:
        'మీ సమాధానం యొక్క SHA-256 హ్యాష్ మాత్రమే స్థానికంగా నిల్వ ఉంటుంది. అసలు సమాధానం సేవ్ చేయబడదు.',
      forgotBtn: 'కోడ్ మర్చిపోయారా?',
      hideRecoveryBtn: 'రికవరీ ఎంపికలను దాచు',
      recoveryDrawerTitle: 'ఆఫ్‌లైన్ అన్‌లాక్ ఎంపికలు',
      recoveryAnswerHeading: 'రికవరీ ప్రశ్నకు సమాధానం ఇవ్వండి',
      recoveryAnswerSub: 'కొత్త 6 అంకెల కోడ్ సెట్ చేయడానికి మీ సేవ్ చేసిన సమాధానాన్ని ధృవీకరించండి.',
      recoveryVerifyBtn: 'సమాధానం ధృవీకరించండి',
      recoveryVerifying: 'ధృవీకరిస్తోంది...',
      recoveryWrongAnswer: 'సమాధానం సరిపోలలేదు. మళ్లీ ప్రయత్నించండి.',
      recoveryNoQuestion:
        'సెటప్ సమయంలో రికవరీ ప్రశ్న సేవ్ కాలేదు. డేటా కోల్పోకుండా గెస్ట్‌గా చూడవచ్చు లేదా వాల్ట్ రీసెట్ చేయండి.',
      newCodeTitle: 'కొత్త 6 అంకెల కోడ్ సెట్ చేయండి',
      newCodeSub: 'ధృవీకరణ పూర్తయింది. ఈ కొత్త కోడ్ రాసుకోండి — మీ IndexedDB ప్రొఫైల్ సురక్షితంగా ఉంది.',
      newCodeSaveBtn: 'కొత్త కోడ్ సేవ్ చేసి తెరవండి',
      newCodeAckLabel: 'నేను కొత్త 6 అంకెల కోడ్ రాసుకున్నాను',
      guestBtn: 'గెస్ట్‌గా పథకాలను చూడండి (చదవడానికి మాత్రమే)',
      guestDesc:
        'లాక్ చేసిన ప్రొఫైల్‌ను తొలగించకుండా అర్హత పథకాలు, అధికారిక లింకులు, స్కామ్ షీల్డ్ మరియు చాట్ ఉపయోగించండి.',
      guestBadge: 'గెస్ట్ · చదవడానికి మాత్రమే',
      guestBanner: 'గెస్ట్ మోడ్ (చదవడానికి మాత్రమే). మీ లాక్ చేసిన ప్రొఫైల్ సురక్షితంగా ఉంది.',
      guestUnlockBtn: 'వాల్ట్ తెరవండి',
      guestLockedTitle: 'గెస్ట్ మోడ్‌లో లాక్ చేయబడింది',
      guestLockedBody: 'మీ ప్రొఫైల్ మరియు చెల్లింపు చరిత్ర చూడటానికి వాల్ట్‌ను అన్‌లాక్ చేయండి.',
      resetSectionLabel: 'కొత్తగా ప్రారంభించాలా?',
      orLabel: 'లేదా',
      cryptoError: 'ఈ బ్రౌజర్‌లో Web Crypto లాక్ ప్రారంభం కాలేదు.',
    },
    portalUi: {
      howToApplyHeading: 'దరఖాస్తు విధానం (3 దశలు)',
      applyOfficialBtn: 'అధికారిక సైట్‌లో దరఖాస్తు చేయండి ↗',
      govVerifiedBadge: '.gov.in ధృవీకరించబడింది',
      applyWarning: 'అధికారిక ప్రభుత్వ సైట్ కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది. OTP లేదా PIN పంచుకోవద్దు.',
      npciTitle: 'NPCI / బ్యాంక్ సీడింగ్ స్థితిని తనిఖీ చేయండి',
      npciBadge: 'అధికారిక NPCI',
      npciDesc: 'మీ DBT బ్యాంక్ ఖాతాను npci.org.in (Consumer → BASE) లో తనిఖీ చేయండి.',
      npciBtn: 'NPCI BASE తెరవండి ↗',
      npciWarn: 'అధికారిక NPCI సైట్ కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది. OTP లేదా PIN పంచుకోవద్దు.',
    },
  },
  ta: {
    locationGate: {
      kicker: 'சாதனத்திலேயே பகுதி அமைப்பு',
      title: 'பிராந்திய மொழி மற்றும் மாநிலம்',
      question: 'உங்கள் பிராந்திய மொழி மற்றும் மாநிலத்தைத் தானாகத் தேர்ந்தெடுக்க இருப்பிட அனுமதி வழங்கலாமா?',
      allowBtn: 'இருப்பிடத்தை அனுமதி',
      chooseManuallyBtn: 'கைமுறையாகத் தேர்ந்தெடு',
      locatingTitle: 'சாதனத்திலேயே மாநிலம் பொருத்தப்படுகிறது...',
      locatingSub: 'ஆயத்தொலைவுகள் உடனடியாக நீக்கப்படும்.',
      privacyNote:
        'மாநிலம் மற்றும் மொழியைப் பொருத்த உங்கள் ஆயத்தொலைவுகள் இந்தச் சாதனத்தில் மட்டுமே செயலாக்கப்படும். துல்லியமான இடம் ஒருபோதும் சேமிக்கப்படாது அல்லது சேவையகத்திற்கு அனுப்பப்படாது.',
      langLabel: 'மொழி (10 இந்திய மொழிகள்)',
      stateLabel: 'மாநிலம் / யூனியன் பிரதேசம்',
      continueBtn: 'தொடர்க',
      retryAutoBtn: 'தானியங்கி முயற்சி',
      fallbackDenied: 'இருப்பிட அனுமதி வழங்கப்படவில்லை. கீழே மொழி மற்றும் மாநிலத்தைத் தேர்ந்தெடுக்கவும்.',
      fallbackTimeout: 'நேரம் முடிந்தது. கீழே தேர்ந்தெடுக்கவும் அல்லது மீண்டும் முயற்சிக்கவும்.',
      fallbackUnavailable: 'இந்த உலாவியில் இருப்பிடம் கிடைக்கவில்லை. கீழே தேர்ந்தெடுக்கவும்.',
      fallbackFrame: 'இந்த முன்னோட்டச் சாளரத்தில் இருப்பிடம் கிடைக்கவில்லை. கீழே தேர்ந்தெடுக்கவும்.',
      detectedPrefix: 'பொருந்தியது:',
      closeAria: 'மொழி மற்றும் மாநிலத் தேர்வை மூடு',
      onDeviceBadge: '100% சாதனத்தில்',
      manualHint: 'நீங்கள் தேர்ந்தெடுத்த மொழி மற்றும் மாநிலம் மட்டுமே உள்ளூரில் சேமிக்கப்படும்.',
    },
    vaultRecovery: {
      recoveryOptionalLabel: 'மீட்பு பாதுகாப்பு கேள்வி (விருப்பத்திற்குரியது)',
      recoveryQuestionLabel: 'கேள்வியைத் தேர்ந்தெடுக்கவும்',
      recoveryNoneOption: 'தவிர் — மீட்பு கேள்வி வேண்டாம்',
      recoveryQuestions: {
        first_school: 'முதல் பள்ளியின் பெயர்?',
        favorite_place: 'பிடித்த நகரம் அல்லது கிராமம்?',
        childhood_nickname: 'சிறுவயது செல்லப்பெயர்?',
        mothers_maiden_place: 'தாயின் பிறந்த ஊர்?',
      },
      recoveryAnswerLabel: 'உங்கள் பதில்',
      recoveryAnswerPlaceholder: 'நினைவில் இருக்கும் சிறிய பதில்...',
      recoveryPrivacyNote:
        'உங்கள் பதிலின் SHA-256 ஹாஷ் மட்டுமே சேமிக்கப்படும். மூல பதில் ஒருபோதும் சேமிக்கப்படாது.',
      forgotBtn: 'குறியீடு மறந்துவிட்டதா?',
      hideRecoveryBtn: 'மீட்பு விருப்பங்களை மறை',
      recoveryDrawerTitle: 'ஆஃப்லைன் திறப்பு விருப்பங்கள்',
      recoveryAnswerHeading: 'மீட்பு கேள்விக்கு பதிலளிக்கவும்',
      recoveryAnswerSub: 'புதிய 6 இலக்க குறியீட்டை அமைக்க உங்கள் பதிலை சரிபார்க்கவும்.',
      recoveryVerifyBtn: 'பதிலைச் சரிபார்',
      recoveryVerifying: 'சரிபார்க்கிறது...',
      recoveryWrongAnswer: 'பதில் பொருந்தவில்லை. மீண்டும் முயற்சிக்கவும்.',
      recoveryNoQuestion:
        'மீட்பு கேள்வி சேமிக்கப்படவில்லை. விருந்தினராக பார்க்கலாம் அல்லது கீழே மீட்டமைக்கலாம்.',
      newCodeTitle: 'புதிய 6 இலக்க குறியீட்டை அமைக்கவும்',
      newCodeSub: 'சரிபார்ப்பு முடிந்தது. புதிய குறியீட்டை குறித்துக்கொள்ளுங்கள் — உங்கள் சுயவிவரம் பாதுகாப்பாக உள்ளது.',
      newCodeSaveBtn: 'சேமித்து திறக்கவும்',
      newCodeAckLabel: 'புதிய 6 இலக்க குறியீட்டைக் குறித்துக்கொண்டேன்',
      guestBtn: 'விருந்தினராக திட்டங்களைப் பார்க்கவும் (படிக்க மட்டும்)',
      guestDesc:
        'பூட்டப்பட்ட சுயவிவரத்தை அழிக்காமல் திட்டங்கள், அரசு இணைப்புகள், மோசடி கவசம் மற்றும் உதவி அரட்டையைப் பயன்படுத்தவும்.',
      guestBadge: 'விருந்தினர் · படிக்க மட்டும்',
      guestBanner: 'விருந்தினர் பயன்முறை (படிக்க மட்டும்). உங்கள் பூட்டப்பட்ட தரவு பாதுகாப்பாக உள்ளது.',
      guestUnlockBtn: 'பெட்டகத்தைத் திற',
      guestLockedTitle: 'விருந்தினர் பயன்முறையில் பூட்டப்பட்டுள்ளது',
      guestLockedBody: 'சுயவிவரம் மற்றும் கட்டண வரலாற்றைக் காண பெட்டகத்தைத் திறக்கவும்.',
      resetSectionLabel: 'புதிதாகத் தொடங்க வேண்டுமா?',
      orLabel: 'அல்லது',
      cryptoError: 'Web Crypto பூட்டைத் தொடங்க முடியவில்லை.',
    },
    portalUi: {
      howToApplyHeading: 'விண்ணப்பிக்கும் முறை (3 படிகள்)',
      applyOfficialBtn: 'அதிகாரப்பூர்வ தளத்தில் விண்ணப்பிக்கவும் ↗',
      govVerifiedBadge: '.gov.in சரிபார்க்கப்பட்டது',
      applyWarning: 'அதிகாரப்பூர்வ அரசு தளம் புதிய தாவலில் திறக்கும். OTP அல்லது PIN பகிர வேண்டாம்.',
      npciTitle: 'NPCI / வங்கி இணைப்பு நிலையைச் சரிபார்க்கவும்',
      npciBadge: 'அதிகாரப்பூர்வ NPCI',
      npciDesc: 'npci.org.in (Consumer → BASE) இல் உங்கள் DBT வங்கி கணக்கைச் சரிபார்க்கவும்.',
      npciBtn: 'NPCI BASE திறக்கவும் ↗',
      npciWarn: 'அதிகாரப்பூர்வ NPCI தளம் புதிய தாவலில் திறக்கும். OTP அல்லது PIN பகிர வேண்டாம்.',
    },
  },
  mr: {
    locationGate: {
      kicker: 'ऑन-डिव्हाइस क्षेत्र सेटअप',
      title: 'प्रादेशिक भाषा आणि राज्य',
      question: 'तुमची प्रादेशिक भाषा आणि राज्य आपोआप निवडण्यासाठी लोकेशन परवानगी द्यायची का?',
      allowBtn: 'लोकेशन परवानगी द्या',
      chooseManuallyBtn: 'स्वतः निवडा',
      locatingTitle: 'तुमच्या डिव्हाइसवर राज्य जुळवत आहे...',
      locatingSub: 'निर्देशांक तात्काळ काढून टाकले जातात.',
      privacyNote:
        'तुमचे राज्य आणि भाषा जुळवण्यासाठी निर्देशांक फक्त या डिव्हाइसवर प्रक्रिया केले जातात. अचूक स्थान कधीही सेव्ह किंवा सर्व्हरवर पाठवले जात नाही.',
      langLabel: 'भाषा (10 भारतीय भाषा)',
      stateLabel: 'राज्य / केंद्रशासित प्रदेश',
      continueBtn: 'पुढे जा',
      retryAutoBtn: 'स्वयं ओळखा',
      fallbackDenied: 'लोकेशन परवानगी मिळाली नाही. खाली भाषा आणि राज्य निवडा.',
      fallbackTimeout: 'वेळ संपली. खाली निवडा किंवा पुन्हा प्रयत्न करा.',
      fallbackUnavailable: 'या ब्राउझरमध्ये लोकेशन उपलब्ध नाही. खाली निवडा.',
      fallbackFrame: 'या प्रिव्ह्यू विंडोमध्ये लोकेशन उपलब्ध नाही. खाली निवडा.',
      detectedPrefix: 'डिव्हाइसवर जुळले:',
      closeAria: 'भाषा निवड बंद करा',
      onDeviceBadge: '100% ऑन-डिव्हाइस',
      manualHint: 'फक्त निवडलेली भाषा आणि राज्याचे नाव स्थानिक पातळीवर जतन होते.',
    },
    vaultRecovery: {
      recoveryOptionalLabel: 'रिकव्हरी सुरक्षा प्रश्न (ऐच्छिक)',
      recoveryQuestionLabel: 'प्रश्न निवडा',
      recoveryNoneOption: 'वगळा — रिकव्हरी प्रश्न नको',
      recoveryQuestions: {
        first_school: 'पहिल्या शाळेचे नाव?',
        favorite_place: 'आवडते शहर किंवा गाव?',
        childhood_nickname: 'लहानपणीचे टोपणनाव?',
        mothers_maiden_place: 'आईचे जन्मस्थान?',
      },
      recoveryAnswerLabel: 'तुमचे उत्तर',
      recoveryAnswerPlaceholder: 'लक्षात राहणारे छोटे उत्तर लिहा...',
      recoveryPrivacyNote:
        'तुमच्या उत्तराचा फक्त SHA-256 हॅश स्थानिक पातळीवर जतन होतो. मूळ उत्तर कधीही जतन होत नाही.',
      forgotBtn: 'कोड विसरलात?',
      hideRecoveryBtn: 'रिकव्हरी पर्याय लपवा',
      recoveryDrawerTitle: 'ऑफलाइन अनलॉक पर्याय',
      recoveryAnswerHeading: 'रिकव्हरी प्रश्नाचे उत्तर द्या',
      recoveryAnswerSub: 'नवीन 6 अंकी कोड सेट करण्यासाठी तुमचे उत्तर सत्यापित करा.',
      recoveryVerifyBtn: 'उत्तर तपासा',
      recoveryVerifying: 'तपासत आहे...',
      recoveryWrongAnswer: 'उत्तर जुळत नाही. पुन्हा प्रयत्न करा.',
      recoveryNoQuestion:
        'कोणताही रिकव्हरी प्रश्न जतन नाही. गेस्ट मोडमध्ये योजना पहा किंवा खाली वॉल्ट रीसेट करा.',
      newCodeTitle: 'नवीन 6 अंकी कोड सेट करा',
      newCodeSub: 'सत्यापन यशस्वी. हा नवीन कोड लिहून ठेवा — तुमची प्रोफाइल सुरक्षित आहे.',
      newCodeSaveBtn: 'नवीन कोड जतन करा व उघडा',
      newCodeAckLabel: 'मी नवीन 6 अंकी कोड लिहून घेतला आहे',
      guestBtn: 'गेस्ट म्हणून योजना पहा (फक्त वाचण्यासाठी)',
      guestDesc:
        'लॉक केलेली प्रोफाइल न मिटवता पात्र योजना, अधिकृत लिंक, स्कॅम शील्ड आणि मदत चॅट वापरा.',
      guestBadge: 'गेस्ट · फक्त वाचन',
      guestBanner: 'गेस्ट मोड (फक्त वाचन). तुमची लॉक प्रोफाइल सुरक्षित आहे.',
      guestUnlockBtn: 'वॉल्ट उघडा',
      guestLockedTitle: 'गेस्ट मोडमध्ये लॉक',
      guestLockedBody: 'तुमची प्रोफाइल आणि पेमेंट इतिहास पाहण्यासाठी वॉल्ट उघडा.',
      resetSectionLabel: 'नव्याने सुरू करायचे का?',
      orLabel: 'किंवा',
      cryptoError: 'Web Crypto लॉक सुरू करता आला नाही.',
    },
    portalUi: {
      howToApplyHeading: 'अर्ज कसा करावा (3 टप्पे)',
      applyOfficialBtn: 'अधिकृत साइटवर अर्ज करा ↗',
      govVerifiedBadge: '.gov.in सत्यापित',
      applyWarning: 'अधिकृत सरकारी साइट नवीन टॅबमध्ये उघडेल. OTP किंवा PIN कधीही शेअर करू नका.',
      npciTitle: 'NPCI / बँक सीडिंग स्थिती तपासा',
      npciBadge: 'अधिकृत NPCI',
      npciDesc: 'सक्रिय DBT बँक खात्यासाठी npci.org.in (Consumer → BASE) पहा.',
      npciBtn: 'NPCI BASE उघडा ↗',
      npciWarn: 'अधिकृत NPCI साइट नवीन टॅबमध्ये उघडेल. OTP किंवा PIN कधीही शेअर करू नका.',
    },
  },
  bn: {
    locationGate: {
      kicker: 'অন-ডিভাইস অঞ্চল সেটআপ',
      title: 'আঞ্চলিক ভাষা ও রাজ্য',
      question: 'আপনার আঞ্চলিক ভাষা ও রাজ্য স্বয়ংক্রিয়ভাবে নির্বাচন করতে লোকেশন অনুমতি দেবেন?',
      allowBtn: 'লোকেশন অনুমতি দিন',
      chooseManuallyBtn: 'নিজে বেছে নিন',
      locatingTitle: 'ডিভাইসে রাজ্য মিলিয়ে দেখা হচ্ছে...',
      locatingSub: 'স্থানাঙ্ক সাথে সাথে মুছে ফেলা হয়।',
      privacyNote:
        'রাজ্য ও ভাষা মেলাতে স্থানাঙ্ক কেবল এই ডিভাইসে প্রক্রিয়া করা হয়। সঠিক অবস্থান কখনো সংরক্ষণ বা কোনো সার্ভারে পাঠানো হয় না।',
      langLabel: 'ভাষা (10টি ভারতীয় ভাষা)',
      stateLabel: 'রাজ্য / কেন্দ্রশাসিত অঞ্চল',
      continueBtn: 'এগিয়ে যান',
      retryAutoBtn: 'স্বয়ংক্রিয় চেষ্টা',
      fallbackDenied: 'লোকেশন অনুমতি পাওয়া যায়নি। নিচে ভাষা ও রাজ্য বেছে নিন।',
      fallbackTimeout: 'সময় শেষ হয়েছে। নিচে বেছে নিন বা আবার চেষ্টা করুন।',
      fallbackUnavailable: 'এই ব্রাউজারে লোকেশন উপলব্ধ নয়। নিচে বেছে নিন।',
      fallbackFrame: 'এই প্রিভিউ উইন্ডোতে লোকেশন নেই। নিচে বেছে নিন।',
      detectedPrefix: 'মিলেছে:',
      closeAria: 'ভাষা নির্বাচন বন্ধ করুন',
      onDeviceBadge: '100% অন-ডিভাইস',
      manualHint: 'কেবল নির্বাচিত ভাষা কোড ও রাজ্যের নাম স্থানীয়ভাবে সংরক্ষিত হয়।',
    },
    vaultRecovery: {
      recoveryOptionalLabel: 'রিকভারি নিরাপত্তা প্রশ্ন (ঐচ্ছিক)',
      recoveryQuestionLabel: 'একটি প্রশ্ন বেছে নিন',
      recoveryNoneOption: 'বাদ দিন — প্রশ্ন যোগ করবেন না',
      recoveryQuestions: {
        first_school: 'প্রথম স্কুলের নাম?',
        favorite_place: 'প্রিয় শহর বা গ্রাম?',
        childhood_nickname: 'ছোটবেলার ডাকনাম?',
        mothers_maiden_place: 'মায়ের জন্মস্থান?',
      },
      recoveryAnswerLabel: 'আপনার উত্তর',
      recoveryAnswerPlaceholder: 'মনে রাখার মতো ছোট উত্তর লিখুন...',
      recoveryPrivacyNote:
        'উত্তরের কেবল SHA-256 হ্যাশ সংরক্ষিত হয়। মূল উত্তর কখনো সংরক্ষণ করা হয় না।',
      forgotBtn: 'কোড ভুলে গেছেন?',
      hideRecoveryBtn: 'রিকভারি অপশন লুকান',
      recoveryDrawerTitle: 'অফলাইন আনলক অপশন',
      recoveryAnswerHeading: 'রিকভারি প্রশ্নের উত্তর দিন',
      recoveryAnswerSub: 'নতুন 6 সংখ্যার কোড সেট করতে আপনার উত্তর যাচাই করুন।',
      recoveryVerifyBtn: 'উত্তর যাচাই করুন',
      recoveryVerifying: 'যাচাই হচ্ছে...',
      recoveryWrongAnswer: 'উত্তর মেলেনি। আবার চেষ্টা করুন।',
      recoveryNoQuestion:
        'কোনো রিকভারি প্রশ্ন সংরক্ষিত নেই। অতিথি হিসেবে দেখুন বা নিচে ভল্ট রিসেট করুন।',
      newCodeTitle: 'নতুন 6 সংখ্যার কোড সেট করুন',
      newCodeSub: 'যাচাই সফল। নতুন কোডটি লিখে রাখুন — আপনার প্রোফাইল নিরাপদ আছে।',
      newCodeSaveBtn: 'নতুন কোড সংরক্ষণ ও খুলুন',
      newCodeAckLabel: 'আমি নতুন 6 সংখ্যার কোড লিখে রেখেছি',
      guestBtn: 'অতিথি হিসেবে প্রকল্প দেখুন (শুধু পড়া)',
      guestDesc:
        'লক করা প্রোফাইল না মুছে প্রকল্প, সরকারি লিংক, স্ক্যাম শিল্ড ও চ্যাট ব্যবহার করুন।',
      guestBadge: 'অতিথি · শুধু পড়া',
      guestBanner: 'অতিথি মোড (শুধু পড়া)। আপনার লক প্রোফাইল সুরক্ষিত আছে।',
      guestUnlockBtn: 'ভল্ট খুলুন',
      guestLockedTitle: 'অতিথি মোডে লক',
      guestLockedBody: 'প্রোফাইল ও পেমেন্ট ইতিহাস দেখতে ভল্ট খুলুন।',
      resetSectionLabel: 'নতুন করে শুরু করবেন?',
      orLabel: 'বা',
      cryptoError: 'Web Crypto লক শুরু করা যায়নি।',
    },
    portalUi: {
      howToApplyHeading: 'আবেদনের নিয়ম (3 ধাপ)',
      applyOfficialBtn: 'অফিসিয়াল সাইটে আবেদন করুন ↗',
      govVerifiedBadge: '.gov.in যাচাইকৃত',
      applyWarning: 'অফিসিয়াল সরকারি সাইট নতুন ট্যাবে খুলবে। OTP বা PIN শেয়ার করবেন না।',
      npciTitle: 'NPCI / ব্যাংক সিডিং স্থিতি দেখুন',
      npciBadge: 'অফিসিয়াল NPCI',
      npciDesc: 'সক্রিয় DBT অ্যাকাউন্ট যাচাই করতে npci.org.in (Consumer → BASE) দেখুন।',
      npciBtn: 'NPCI BASE খুলুন ↗',
      npciWarn: 'অফিসিয়াল NPCI সাইট নতুন ট্যাবে খুলবে। OTP বা PIN শেয়ার করবেন না।',
    },
  },
  gu: {
    locationGate: {
      kicker: 'ઓન-ડિવાઇસ પ્રદેશ સેટઅપ',
      title: 'પ્રાદેશિક ભાષા અને રાજ્ય',
      question: 'તમારી પ્રાદેશિક ભાષા અને રાજ્ય આપમેળે પસંદ કરવા માટે લોકેશન પરવાનગી આપશો?',
      allowBtn: 'લોકેશન પરવાનગી આપો',
      chooseManuallyBtn: 'જાતે પસંદ કરો',
      locatingTitle: 'ઉપકરણ પર રાજ્ય મેળવાઈ રહ્યું છે...',
      locatingSub: 'કોઓર્ડિનેટ્સ તરત દૂર કરી દેવામાં આવે છે.',
      privacyNote:
        'રાજ્ય અને ભાષા મેળવવા માટે કોઓર્ડિનેટ્સ ફક્ત આ ઉપકરણ પર જ પ્રક્રિયા થાય છે. ચોક્કસ સ્થાન ક્યારેય સાચવાતું કે સર્વર પર મોકલાતું નથી.',
      langLabel: 'ભાષા (10 ભારતીય ભાષાઓ)',
      stateLabel: 'રાજ્ય / કેન્દ્રશાસિત પ્રદેશ',
      continueBtn: 'આગળ વધો',
      retryAutoBtn: 'ઓટો-ડિટેક્ટ પ્રયાસ',
      fallbackDenied: 'લોકેશન પરવાનગી મળી નથી. નીચે ભાષા અને રાજ્ય પસંદ કરો.',
      fallbackTimeout: 'સમય સમાપ્ત થયો. નીચે પસંદ કરો અથવા ફરી પ્રયાસ કરો.',
      fallbackUnavailable: 'આ બ્રાઉઝરમાં લોકેશન ઉપલબ્ધ નથી. નીચે પસંદ કરો.',
      fallbackFrame: 'આ પ્રિવ્યુ વિન્ડોમાં લોકેશન નથી. નીચે પસંદ કરો.',
      detectedPrefix: 'મેળ ખાધું:',
      closeAria: 'ભાષા પસંદગી બંધ કરો',
      onDeviceBadge: '100% ઓન-ડિવાઇસ',
      manualHint: 'ફક્ત પસંદ કરેલ ભાષા કોડ અને રાજ્યનું નામ સ્થાનિક રીતે સચવાય છે.',
    },
    vaultRecovery: {
      recoveryOptionalLabel: 'રિકવરી સુરક્ષા પ્રશ્ન (વૈકલ્પિક)',
      recoveryQuestionLabel: 'પ્રશ્ન પસંદ કરો',
      recoveryNoneOption: 'છોડો — પ્રશ્ન ન ઉમેરો',
      recoveryQuestions: {
        first_school: 'પ્રથમ શાળાનું નામ?',
        favorite_place: 'મનપસંદ શહેર અથવા ગામ?',
        childhood_nickname: 'બાળપણનું હુલામણું નામ?',
        mothers_maiden_place: 'માતાનું જન્મસ્થળ?',
      },
      recoveryAnswerLabel: 'તમારો જવાબ',
      recoveryAnswerPlaceholder: 'યાદ રહે તેવો ટૂંકો જવાબ લખો...',
      recoveryPrivacyNote:
        'જવાબનો ફક્ત SHA-256 હેશ સચવાય છે. અસલ જવાબ ક્યારેય સાચવવામાં આવતો નથી.',
      forgotBtn: 'કોડ ભૂલી ગયા?',
      hideRecoveryBtn: 'રિકવરી વિકલ્પો છુપાવો',
      recoveryDrawerTitle: 'ઓફલાઇન અનલોક વિકલ્પો',
      recoveryAnswerHeading: 'રિકવરી પ્રશ્નનો જવાબ આપો',
      recoveryAnswerSub: 'નવો 6 અંકનો કોડ સેટ કરવા તમારો જવાબ ચકાસો.',
      recoveryVerifyBtn: 'જવાબ ચકાસો',
      recoveryVerifying: 'ચકાસી રહ્યું છે...',
      recoveryWrongAnswer: 'જવાબ મેળ ખાતો નથી. ફરી પ્રયાસ કરો.',
      recoveryNoQuestion:
        'કોઈ રિકવરી પ્રશ્ન સચવાયેલ નથી. ગેસ્ટ તરીકે જુઓ અથવા નીચે વોલ્ટ રીસેટ કરો.',
      newCodeTitle: 'નવો 6 અંકનો કોડ સેટ કરો',
      newCodeSub: 'ચકાસણી સફળ. નવો કોડ લખી લો — તમારી પ્રોફાઇલ સુરક્ષિત છે.',
      newCodeSaveBtn: 'નવો કોડ સાચવો & ખોલો',
      newCodeAckLabel: 'મેં નવો 6 અંકનો કોડ લખી લીધો છે',
      guestBtn: 'ગેસ્ટ તરીકે યોજનાઓ જુઓ (ફક્ત વાંચવા માટે)',
      guestDesc:
        'લોક કરેલ પ્રોફાઇલ ભૂંસ્યા વિના યોજનાઓ, સત્તાવાર લિંક, સ્કેમ શીલ્ડ અને ચેટ વાપરો.',
      guestBadge: 'ગેસ્ટ · ફક્ત વાંચન',
      guestBanner: 'ગેસ્ટ મોડ (ફક્ત વાંચન). તમારી લોક પ્રોફાઇલ સુરક્ષિત છે.',
      guestUnlockBtn: 'વોલ્ટ ખોલો',
      guestLockedTitle: 'ગેસ્ટ મોડમાં લોક',
      guestLockedBody: 'પ્રોફાઇલ અને ચુકવણી ઇતિહાસ જોવા વોલ્ટ ખોલો.',
      resetSectionLabel: 'નવેસરથી શરૂ કરવું છે?',
      orLabel: 'અથવા',
      cryptoError: 'Web Crypto લોક શરૂ થઈ શક્યો નથી.',
    },
    portalUi: {
      howToApplyHeading: 'અરજી કેવી રીતે કરવી (3 પગલાં)',
      applyOfficialBtn: 'સત્તાવાર સાઇટ પર અરજી કરો ↗',
      govVerifiedBadge: '.gov.in ચકાસાયેલ',
      applyWarning: 'સત્તાવાર સરકારી સાઇટ નવા ટેબમાં ખુલશે. OTP કે PIN શેર ન કરો.',
      npciTitle: 'NPCI / બેંક સીડિંગ સ્થિતિ તપાસો',
      npciBadge: 'સત્તાવાર NPCI',
      npciDesc: 'સક્રિય DBT ખાતું ચકાસવા npci.org.in (Consumer → BASE) જુઓ.',
      npciBtn: 'NPCI BASE ખોલો ↗',
      npciWarn: 'સત્તાવાર NPCI સાઇટ નવા ટેબમાં ખુલશે. OTP કે PIN શેર ન કરો.',
    },
  },
  ml: {
    locationGate: {
      kicker: 'ഓൺ-ഡിവൈസ് പ്രദേശ സജ്ജീകരണം',
      title: 'പ്രാദേശിക ഭാഷയും സംസ്ഥാനവും',
      question: 'നിങ്ങളുടെ ഭാഷയും സംസ്ഥാനവും സ്വയം തിരഞ്ഞെടുക്കാൻ ലൊക്കേഷൻ അനുമതി നൽകാമോ?',
      allowBtn: 'ലൊക്കേഷൻ അനുവദിക്കുക',
      chooseManuallyBtn: 'സ്വയം തിരഞ്ഞെടുക്കുക',
      locatingTitle: 'ഉപകരണത്തിൽ സംസ്ഥാനം കണ്ടെത്തുന്നു...',
      locatingSub: 'കോർഡിനേറ്റുകൾ ഉടൻ നീക്കം ചെയ്യും.',
      privacyNote:
        'സംസ്ഥാനവും ഭാഷയും പൊരുത്തപ്പെടുത്താൻ കോർഡിനേറ്റുകൾ ഈ ഉപകരണത്തിൽ മാത്രം ഉപയോഗിക്കുന്നു. കൃത്യമായ സ്ഥലം ഒരിക്കലും സംരക്ഷിക്കുകയോ സെർവറിലേക്ക് അയയ്ക്കുകയോ ചെയ്യുന്നില്ല.',
      langLabel: 'ഭാഷ (10 ഇന്ത്യൻ ഭാഷകൾ)',
      stateLabel: 'സംസ്ഥാനം / കേന്ദ്രഭരണ പ്രദേശം',
      continueBtn: 'തുടരുക',
      retryAutoBtn: 'സ്വയം കണ്ടെത്തുക',
      fallbackDenied: 'ലൊക്കേഷൻ അനുമതി ലഭിച്ചില്ല. താഴെ ഭാഷയും സംസ്ഥാനവും തിരഞ്ഞെടുക്കുക.',
      fallbackTimeout: 'സമയം കഴിഞ്ഞു. താഴെ തിരഞ്ഞെടുക്കുകയോ വീണ്ടും ശ്രമിക്കുകയോ ചെയ്യുക.',
      fallbackUnavailable: 'ഈ ബ്രൗസറിൽ ലൊക്കേഷൻ ലഭ്യമല്ല. താഴെ തിരഞ്ഞെടുക്കുക.',
      fallbackFrame: 'ഈ പ്രിവ്യൂ വിൻഡോയിൽ ലൊക്കേഷൻ ലഭ്യമല്ല. താഴെ തിരഞ്ഞെടുക്കുക.',
      detectedPrefix: 'കണ്ടെത്തിയത്:',
      closeAria: 'ഭാഷാ തിരഞ്ഞെടുപ്പ് അടയ്ക്കുക',
      onDeviceBadge: '100% ഓൺ-ഡിവൈസ്',
      manualHint: 'തിരഞ്ഞെടുത്ത ഭാഷാ കോഡും സംസ്ഥാനവും മാത്രമേ പ്രാദേശികമായി സൂക്ഷിക്കൂ.',
    },
    vaultRecovery: {
      recoveryOptionalLabel: 'റിക്കവറി സുരക്ഷാ ചോദ്യം (ഐച്ഛികം)',
      recoveryQuestionLabel: 'ചോദ്യം തിരഞ്ഞെടുക്കുക',
      recoveryNoneOption: 'ഒഴിവാക്കുക — ചോദ്യം വേണ്ട',
      recoveryQuestions: {
        first_school: 'ആദ്യ സ്കൂളിന്റെ പേര്?',
        favorite_place: 'ഇഷ്ടപ്പെട്ട നഗരം അല്ലെങ്കിൽ ഗ്രാമം?',
        childhood_nickname: 'കുട്ടിക്കാലത്തെ വിളിപ്പേര്?',
        mothers_maiden_place: 'അമ്മയുടെ ജന്മസ്ഥലം?',
      },
      recoveryAnswerLabel: 'നിങ്ങളുടെ ഉത്തരം',
      recoveryAnswerPlaceholder: 'ഓർമ്മയുള്ള ചെറിയ ഉത്തരം...',
      recoveryPrivacyNote:
        'ഉത്തരത്തിന്റെ SHA-256 ഹാഷ് മാത്രമേ സൂക്ഷിക്കൂ. യഥാർത്ഥ ഉത്തരം ഒരിക്കലും സേവ് ചെയ്യില്ല.',
      forgotBtn: 'കോഡ് മറന്നോ?',
      hideRecoveryBtn: 'റിക്കവറി ഓപ്ഷനുകൾ മറയ്ക്കുക',
      recoveryDrawerTitle: 'ഓഫ്‌ലൈൻ അൺലോക്ക് ഓപ്ഷനുകൾ',
      recoveryAnswerHeading: 'റിക്കവറി ചോദ്യത്തിന് ഉത്തരം നൽകുക',
      recoveryAnswerSub: 'പുതിയ 6 അക്ക കോഡ് സെറ്റ് ചെയ്യാൻ ഉത്തരം പരിശോധിക്കുക.',
      recoveryVerifyBtn: 'ഉത്തരം പരിശോധിക്കുക',
      recoveryVerifying: 'പരിശോധിക്കുന്നു...',
      recoveryWrongAnswer: 'ഉത്തരം പൊരുത്തപ്പെടുന്നില്ല. വീണ്ടും ശ്രമിക്കുക.',
      recoveryNoQuestion:
        'റിക്കവറി ചോദ്യം സേവ് ചെയ്തിട്ടില്ല. അതിഥിയായി കാണാം അല്ലെങ്കിൽ താഴെ റീസെറ്റ് ചെയ്യുക.',
      newCodeTitle: 'പുതിയ 6 അക്ക കോഡ് സെറ്റ് ചെയ്യുക',
      newCodeSub: 'പരിശോധന വിജയിച്ചു. പുതിയ കോഡ് കുറിച്ചുവയ്ക്കുക — നിങ്ങളുടെ പ്രൊഫൈൽ സുരക്ഷിതമാണ്.',
      newCodeSaveBtn: 'പുതിയ കോഡ് സേവ് ചെയ്ത് തുറക്കുക',
      newCodeAckLabel: 'പുതിയ 6 അക്ക കോഡ് ഞാൻ കുറിച്ചുവച്ചു',
      guestBtn: 'അതിഥിയായി പദ്ധതികൾ കാണുക (വായിക്കാൻ മാത്രം)',
      guestDesc:
        'ലോക്ക് ചെയ്ത പ്രൊഫൈൽ മായ്ക്കാതെ പദ്ധതികൾ, ഔദ്യോഗിക ലിങ്കുകൾ, സ്കാം ഷീൽഡ്, ചാറ്റ് എന്നിവ ഉപയോഗിക്കുക.',
      guestBadge: 'അതിഥി · വായിക്കാൻ മാത്രം',
      guestBanner: 'അതിഥി മോഡ് (വായിക്കാൻ മാത്രം). നിങ്ങളുടെ ലോക്ക് ചെയ്ത പ്രൊഫൈൽ സുരക്ഷിതമാണ്.',
      guestUnlockBtn: 'വോൾട്ട് തുറക്കുക',
      guestLockedTitle: 'അതിഥി മോഡിൽ ലോക്ക് ചെയ്തു',
      guestLockedBody: 'പ്രൊഫൈലും പേയ്‌മെന്റ് ചരിത്രവും കാണാൻ വോൾട്ട് തുറക്കുക.',
      resetSectionLabel: 'പുതുതായി തുടങ്ങണോ?',
      orLabel: 'അല്ലെങ്കിൽ',
      cryptoError: 'Web Crypto ലോക്ക് തുടങ്ങാൻ കഴിഞ്ഞില്ല.',
    },
    portalUi: {
      howToApplyHeading: 'അപേക്ഷിക്കേണ്ട വിധം (3 ഘട്ടങ്ങൾ)',
      applyOfficialBtn: 'ഔദ്യോഗിക സൈറ്റിൽ അപേക്ഷിക്കുക ↗',
      govVerifiedBadge: '.gov.in സ്ഥിരീകരിച്ചത്',
      applyWarning: 'ഔദ്യോഗിക സർക്കാർ സൈറ്റ് പുതിയ ടാബിൽ തുറക്കും. OTP അല്ലെങ്കിൽ PIN പങ്കിടരുത്.',
      npciTitle: 'NPCI / ബാങ്ക് സീഡിംഗ് നില പരിശോധിക്കുക',
      npciBadge: 'ഔദ്യോഗിക NPCI',
      npciDesc: 'npci.org.in (Consumer → BASE) സന്ദർശിച്ച് DBT ബാങ്ക് അക്കൗണ്ട് പരിശോധിക്കുക.',
      npciBtn: 'NPCI BASE തുറക്കുക ↗',
      npciWarn: 'ഔദ്യോഗിക NPCI സൈറ്റ് പുതിയ ടാബിൽ തുറക്കും. OTP അല്ലെങ്കിൽ PIN പങ്കിടരുത്.',
    },
  },
  pa: {
    locationGate: {
      kicker: 'ਆਨ-ਡਿਵਾਈਸ ਖੇਤਰ ਸੈੱਟਅੱਪ',
      title: 'ਖੇਤਰੀ ਭਾਸ਼ਾ ਅਤੇ ਰਾਜ',
      question: 'ਆਪਣੀ ਖੇਤਰੀ ਭਾਸ਼ਾ ਅਤੇ ਰਾਜ ਆਪਣੇ ਆਪ ਚੁਣਨ ਲਈ ਲੋਕੇਸ਼ਨ ਦੀ ਇਜਾਜ਼ਤ ਦੇਵੋਗੇ?',
      allowBtn: 'ਲੋਕੇਸ਼ਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ',
      chooseManuallyBtn: 'ਖੁਦ ਚੁਣੋ',
      locatingTitle: 'ਡਿਵਾਈਸ ਤੇ ਰਾਜ ਮਿਲਾਇਆ ਜਾ ਰਿਹਾ ਹੈ...',
      locatingSub: 'ਕੋਆਰਡੀਨੇਟ ਤੁਰੰਤ ਮਿਟਾ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ।',
      privacyNote:
        'ਰਾਜ ਅਤੇ ਭਾਸ਼ਾ ਮਿਲਾਉਣ ਲਈ ਕੋਆਰਡੀਨੇਟ ਸਿਰਫ਼ ਇਸ ਡਿਵਾਈਸ ਤੇ ਵਰਤੇ ਜਾਂਦੇ ਹਨ। ਸਹੀ ਟਿਕਾਣਾ ਕਦੇ ਵੀ ਸੰਭਾਲਿਆ ਜਾਂ ਕਿਸੇ ਸਰਵਰ ਨੂੰ ਨਹੀਂ ਭੇਜਿਆ ਜਾਂਦਾ।',
      langLabel: 'ਭਾਸ਼ਾ (10 ਭਾਰਤੀ ਭਾਸ਼ਾਵਾਂ)',
      stateLabel: 'ਰਾਜ / ਕੇਂਦਰ ਸ਼ਾਸਿਤ ਪ੍ਰਦੇਸ਼',
      continueBtn: 'ਅੱਗੇ ਵਧੋ',
      retryAutoBtn: 'ਆਟੋ-ਖੋਜ ਕੋਸ਼ਿਸ਼',
      fallbackDenied: 'ਲੋਕੇਸ਼ਨ ਇਜਾਜ਼ਤ ਨਹੀਂ ਮਿਲੀ। ਹੇਠਾਂ ਭਾਸ਼ਾ ਅਤੇ ਰਾਜ ਚੁਣੋ।',
      fallbackTimeout: 'ਸਮਾਂ ਸਮਾਪਤ ਹੋ ਗਿਆ। ਹੇਠਾਂ ਚੁਣੋ ਜਾਂ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      fallbackUnavailable: 'ਇਸ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਲੋਕੇਸ਼ਨ ਉਪਲਬਧ ਨਹੀਂ ਹੈ। ਹੇਠਾਂ ਚੁਣੋ।',
      fallbackFrame: 'ਇਸ ਪ੍ਰਿਵਿਊ ਵਿੰਡੋ ਵਿੱਚ ਲੋਕੇਸ਼ਨ ਨਹੀਂ ਹੈ। ਹੇਠਾਂ ਚੁਣੋ।',
      detectedPrefix: 'ਮਿਲਾਨ ਹੋਇਆ:',
      closeAria: 'ਭਾਸ਼ਾ ਚੋਣ ਬੰਦ ਕਰੋ',
      onDeviceBadge: '100% ਆਨ-ਡਿਵਾਈਸ',
      manualHint: 'ਸਿਰਫ਼ ਚੁਣੀ ਭਾਸ਼ਾ ਕੋਡ ਅਤੇ ਰਾਜ ਦਾ ਨਾਮ ਸਥਾਨਕ ਤੌਰ ਤੇ ਸੰਭਾਲਿਆ ਜਾਂਦਾ ਹੈ।',
    },
    vaultRecovery: {
      recoveryOptionalLabel: 'ਰਿਕਵਰੀ ਸੁਰੱਖਿਆ ਸਵਾਲ (ਵਿਕਲਪਿਕ)',
      recoveryQuestionLabel: 'ਸਵਾਲ ਚੁਣੋ',
      recoveryNoneOption: 'ਛੱਡੋ — ਸਵਾਲ ਨਾ ਜੋੜੋ',
      recoveryQuestions: {
        first_school: 'ਪਹਿਲੇ ਸਕੂਲ ਦਾ ਨਾਮ?',
        favorite_place: 'ਮਨਪਸੰਦ ਸ਼ਹਿਰ ਜਾਂ ਪਿੰਡ?',
        childhood_nickname: 'ਬਚਪਨ ਦਾ ਪਿਆਰ ਦਾ ਨਾਮ?',
        mothers_maiden_place: 'ਮਾਂ ਦਾ ਜਨਮ ਸਥਾਨ?',
      },
      recoveryAnswerLabel: 'ਤੁਹਾਡਾ ਜਵਾਬ',
      recoveryAnswerPlaceholder: 'ਯਾਦ ਰਹਿਣ ਵਾਲਾ ਛੋਟਾ ਜਵਾਬ ਲਿਖੋ...',
      recoveryPrivacyNote:
        'ਤੁਹਾਡੇ ਜਵਾਬ ਦਾ ਸਿਰਫ਼ SHA-256 ਹੈਸ਼ ਸੰਭਾਲਿਆ ਜਾਂਦਾ ਹੈ। ਅਸਲ ਜਵਾਬ ਕਦੇ ਵੀ ਸੇਵ ਨਹੀਂ ਹੁੰਦਾ।',
      forgotBtn: 'ਕੋਡ ਭੁੱਲ ਗਏ?',
      hideRecoveryBtn: 'ਰਿਕਵਰੀ ਵਿਕਲਪ ਲੁਕਾਓ',
      recoveryDrawerTitle: 'ਆਫ਼ਲਾਈਨ ਅਨਲਾਕ ਵਿਕਲਪ',
      recoveryAnswerHeading: 'ਰਿਕਵਰੀ ਸਵਾਲ ਦਾ ਜਵਾਬ ਦਿਓ',
      recoveryAnswerSub: 'ਨਵਾਂ 6 ਅੰਕਾਂ ਦਾ ਕੋਡ ਸੈੱਟ ਕਰਨ ਲਈ ਆਪਣਾ ਜਵਾਬ ਜਾਂਚੋ।',
      recoveryVerifyBtn: 'ਜਵਾਬ ਜਾਂਚੋ',
      recoveryVerifying: 'ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ...',
      recoveryWrongAnswer: 'ਜਵਾਬ ਮੇਲ ਨਹੀਂ ਖਾਂਦਾ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      recoveryNoQuestion:
        'ਕੋਈ ਰਿਕਵਰੀ ਸਵਾਲ ਸੇਵ ਨਹੀਂ ਹੈ। ਗੈਸਟ ਵਜੋਂ ਦੇਖੋ ਜਾਂ ਹੇਠਾਂ ਵਾਲਟ ਰੀਸੈਟ ਕਰੋ।',
      newCodeTitle: 'ਨਵਾਂ 6 ਅੰਕਾਂ ਦਾ ਕੋਡ ਸੈੱਟ ਕਰੋ',
      newCodeSub: 'ਜਾਂਚ ਸਫਲ। ਨਵਾਂ ਕੋਡ ਲਿਖ ਲਓ — ਤੁਹਾਡੀ ਪ੍ਰੋਫਾਈਲ ਸੁਰੱਖਿਅਤ ਹੈ।',
      newCodeSaveBtn: 'ਨਵਾਂ ਕੋਡ ਸੇਵ ਕਰੋ ਤੇ ਖੋਲ੍ਹੋ',
      newCodeAckLabel: 'ਮੈਂ ਨਵਾਂ 6 ਅੰਕਾਂ ਦਾ ਕੋਡ ਲਿਖ ਲਿਆ ਹੈ',
      guestBtn: 'ਗੈਸਟ ਵਜੋਂ ਸਕੀਮਾਂ ਦੇਖੋ (ਸਿਰਫ਼ ਪੜ੍ਹਨ ਲਈ)',
      guestDesc:
        'ਲਾਕ ਪ੍ਰੋਫਾਈਲ ਮਿਟਾਏ ਬਿਨਾਂ ਸਕੀਮਾਂ, ਅਧਿਕਾਰਤ ਲਿੰਕ, ਸਕੈਮ ਸ਼ੀਲਡ ਤੇ ਚੈਟ ਵਰਤੋ।',
      guestBadge: 'ਗੈਸਟ · ਸਿਰਫ਼ ਪੜ੍ਹਨਾ',
      guestBanner: 'ਗੈਸਟ ਮੋਡ (ਸਿਰਫ਼ ਪੜ੍ਹਨਾ)। ਤੁਹਾਡੀ ਲਾਕ ਪ੍ਰੋਫਾਈਲ ਸੁਰੱਖਿਅਤ ਹੈ।',
      guestUnlockBtn: 'ਵਾਲਟ ਖੋਲ੍ਹੋ',
      guestLockedTitle: 'ਗੈਸਟ ਮੋਡ ਵਿੱਚ ਲਾਕ',
      guestLockedBody: 'ਪ੍ਰੋਫਾਈਲ ਤੇ ਭੁਗਤਾਨ ਇਤਿਹਾਸ ਦੇਖਣ ਲਈ ਵਾਲਟ ਖੋਲ੍ਹੋ।',
      resetSectionLabel: 'ਨਵੇਂ ਸਿਰੇ ਤੋਂ ਸ਼ੁਰੂ ਕਰਨਾ ਹੈ?',
      orLabel: 'ਜਾਂ',
      cryptoError: 'Web Crypto ਲਾਕ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋ ਸਕਿਆ।',
    },
    portalUi: {
      howToApplyHeading: 'ਅਰਜ਼ੀ ਕਿਵੇਂ ਦਿਓ (3 ਕਦਮ)',
      applyOfficialBtn: 'ਅਧਿਕਾਰਤ ਸਾਈਟ ਤੇ ਅਰਜ਼ੀ ਦਿਓ ↗',
      govVerifiedBadge: '.gov.in ਪ੍ਰਮਾਣਿਤ',
      applyWarning: 'ਅਧਿਕਾਰਤ ਸਰਕਾਰੀ ਸਾਈਟ ਨਵੇਂ ਟੈਬ ਵਿੱਚ ਖੁੱਲ੍ਹੇਗੀ। OTP ਜਾਂ PIN ਸਾਂਝਾ ਨਾ ਕਰੋ।',
      npciTitle: 'NPCI / ਬੈਂਕ ਸੀਡਿੰਗ ਸਥਿਤੀ ਜਾਂਚੋ',
      npciBadge: 'ਅਧਿਕਾਰਤ NPCI',
      npciDesc: 'ਸਰਗਰਮ DBT ਖਾਤੇ ਲਈ npci.org.in (Consumer → BASE) ਦੇਖੋ।',
      npciBtn: 'NPCI BASE ਖੋਲ੍ਹੋ ↗',
      npciWarn: 'ਅਧਿਕਾਰਤ NPCI ਸਾਈਟ ਨਵੇਂ ਟੈਬ ਵਿੱਚ ਖੁੱਲ੍ਹੇਗੀ। OTP ਜਾਂ PIN ਸਾਂਝਾ ਨਾ ਕਰੋ।',
    },
  },
};
