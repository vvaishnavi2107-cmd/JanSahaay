import type { LangCode } from './langMeta';

export interface AuthVoiceCopy {
  mandatoryBadge: string;
  mandatoryTitle: string;
  mandatorySub: string;
  phoneSignInBtn: string;
  phonePanelTitle: string;
  phonePanelSub: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  sendOtpBtn: string;
  sendingOtp: string;
  otpLabel: string;
  otpPlaceholder: string;
  verifyBtn: string;
  verifyingOtp: string;
  completeProfileTitle: string;
  completeProfileSub: string;
  createProfileBtn: string;
  creatingProfile: string;
  changeNumberBtn: string;
  backToVaultBtn: string;
  previewSchemesBtn: string;
  previewSchemesDesc: string;
  previewBadge: string;
  previewBanner: string;
  previewLockedTitle: string;
  previewLockedBody: string;
  verifyToAccessBtn: string;
  privacyNote: string;
  unconfiguredNote: string;
  offlineNote: string;
  invalidName: string;
  invalidPhone: string;
  invalidOtp: string;
  otpSentNote: string;
  authFailed: string;
  citizensAssisted: string;
  signOutBtn: string;
  signedInBadge: string;
  loadingVoice: string;
}

const EN: AuthVoiceCopy = {
  mandatoryBadge: '1 Phone = 1 Unique Profile',
  mandatoryTitle: 'Verify Your Mobile Number',
  mandatorySub:
    'Phone Number (+91) OTP verification is required to create or access your profile. Duplicate profiles cannot be created with the same number.',
  phoneSignInBtn: 'Verify with Phone OTP',
  phonePanelTitle: 'Phone OTP Verification',
  phonePanelSub:
    'Enter your +91 mobile number. If it is already registered, you will be signed straight into your existing profile.',
  fullNameLabel: 'Full Name',
  fullNamePlaceholder: 'Enter your full name',
  phoneLabel: 'Phone Number (+91)',
  phonePlaceholder: '98765 43210',
  sendOtpBtn: 'Send OTP',
  sendingOtp: 'Sending OTP...',
  otpLabel: '6-digit OTP',
  otpPlaceholder: '••••••',
  verifyBtn: 'Verify OTP',
  verifyingOtp: 'Verifying & checking profile...',
  completeProfileTitle: 'First-Time Verification Successful',
  completeProfileSub:
    'This phone number is new to JanSahaay. Enter your full name once to create your unique profile.',
  createProfileBtn: 'Create My Unique Profile',
  creatingProfile: 'Creating profile...',
  changeNumberBtn: 'Change number / Resend',
  backToVaultBtn: 'Back',
  previewSchemesBtn: 'Preview Schemes (Read-Only)',
  previewSchemesDesc: 'Browse the 10 official DBT schemes without creating a profile or saving data.',
  previewBadge: 'Read-Only Preview',
  previewBanner:
    'Preview mode only. Verify your +91 phone number via OTP to create or access a personal profile and save checks.',
  previewLockedTitle: 'Phone OTP Verification Required',
  previewLockedBody:
    'To prevent fake or duplicate profiles, creating or accessing a profile and saving payment checks require verified +91 Phone OTP sign-in (1 phone number = 1 unique profile).',
  verifyToAccessBtn: 'Verify Phone Number',
  privacyNote:
    'Only a SHA-256 hash of your verified phone number, name, state, and language are kept in Firestore. Aadhaar, PAN, bank details, and scam SMS logs remain strictly offline on this device.',
  unconfiguredNote:
    'Firebase Phone OTP is not configured in this environment yet (set VITE_FIREBASE_* env vars). Profile access is locked until configured; you can still preview schemes read-only below.',
  offlineNote:
    'You are offline. Phone OTP verification requires an internet connection. You can still preview schemes read-only below.',
  invalidName: 'Please enter your full name (at least 2 characters).',
  invalidPhone: 'Enter a valid 10-digit Indian mobile number.',
  invalidOtp: 'Enter the 6-digit OTP sent to your phone.',
  otpSentNote: 'OTP sent. Enter the 6-digit code below.',
  authFailed: 'Could not verify OTP right now. Check the code or try again.',
  citizensAssisted: 'citizens assisted',
  signOutBtn: 'Sign out',
  signedInBadge: 'Verified',
  loadingVoice: 'Loading voice...',
};

export const AUTH_VOICE_COPY: Record<LangCode, AuthVoiceCopy> = {
  en: EN,
  hi: {
    ...EN,
    mandatoryBadge: '1 फ़ोन = 1 अद्वितीय प्रोफाइल',
    mandatoryTitle: 'अपना मोबाइल नंबर सत्यापित करें',
    mandatorySub:
      'प्रोफाइल बनाने या खोलने के लिए +91 फ़ोन नंबर OTP सत्यापन अनिवार्य है। एक नंबर से दूसरी या नकली प्रोफाइल नहीं बनाई जा सकती।',
    phoneSignInBtn: 'फ़ोन OTP से सत्यापित करें',
    phonePanelTitle: 'फ़ोन OTP सत्यापन',
    phonePanelSub:
      'अपना +91 मोबाइल नंबर दर्ज करें। पहले से पंजीकृत नंबर होने पर आप सीधे अपनी मौजूदा प्रोफाइल में लॉगिन हो जाएंगे।',
    fullNameLabel: 'पूरा नाम',
    fullNamePlaceholder: 'अपना पूरा नाम लिखें',
    phoneLabel: 'फ़ोन नंबर (+91)',
    phonePlaceholder: '98765 43210',
    sendOtpBtn: 'OTP भेजें',
    sendingOtp: 'OTP भेजा जा रहा है...',
    otpLabel: '6 अंकों का OTP',
    otpPlaceholder: '••••••',
    verifyBtn: 'OTP सत्यापित करें',
    verifyingOtp: 'जांच हो रही है...',
    completeProfileTitle: 'पहली बार सत्यापन सफल',
    completeProfileSub: 'यह नया नंबर है। अपनी अद्वितीय प्रोफाइल बनाने के लिए पूरा नाम दर्ज करें।',
    createProfileBtn: 'मेरी प्रोफाइल बनाएं',
    creatingProfile: 'प्रोफाइल बन रही है...',
    changeNumberBtn: 'नंबर बदलें / पुनः भेजें',
    previewSchemesBtn: 'योजनाएं देखें (केवल पढ़ने के लिए)',
    previewSchemesDesc: 'बिना प्रोफाइल बनाए 10 सरकारी डीबीटी योजनाएं देखें।',
    previewBadge: 'केवल अवलोकन',
    previewBanner: 'केवल पढ़ने के लिए मोड। प्रोफाइल बनाने या जांच सेव करने के लिए +91 फ़ोन OTP सत्यापित करें।',
    previewLockedTitle: 'फ़ोन OTP सत्यापन आवश्यक है',
    previewLockedBody:
      'नकली या डुप्लिकेट प्रोफाइल रोकने के लिए प्रोफाइल और भुगतान जांच हेतु +91 फ़ोन OTP अनिवार्य है (1 फ़ोन = 1 प्रोफाइल)।',
    verifyToAccessBtn: 'फ़ोन नंबर सत्यापित करें',
    privacyNote:
      'केवल आपके फ़ोन नंबर का SHA-256 हैश, नाम, राज्य और भाषा Firestore में सेव होते हैं। आधार, पैन, बैंक विवरण और स्कैम संदेश केवल इसी डिवाइस पर ऑफलाइन रहते हैं।',
    unconfiguredNote:
      'इस एनवायरनमेंट में Firebase Phone OTP अभी कॉन्फ़िगर नहीं है। आप नीचे योजनाएं केवल पढ़ने के लिए देख सकते हैं।',
    offlineNote:
      'आप ऑफलाइन हैं। OTP सत्यापन के लिए इंटरनेट चाहिए। आप नीचे योजनाएं देख सकते हैं।',
    invalidName: 'कृपया अपना पूरा नाम लिखें।',
    invalidPhone: 'सही 10 अंकों का भारतीय मोबाइल नंबर डालें।',
    invalidOtp: 'फ़ोन पर आया 6 अंकों का OTP दर्ज करें।',
    otpSentNote: 'OTP भेज दिया गया है। नीचे 6 अंकों का कोड डालें।',
    authFailed: 'OTP सत्यापन नहीं हो सका। कोड जांचकर पुनः प्रयास करें।',
    citizensAssisted: 'नागरिकों की सहायता की गई',
    signOutBtn: 'साइन आउट',
    signedInBadge: 'सत्यापित',
    loadingVoice: 'आवाज़ लोड हो रही है...',
  },
  kn: {
    ...EN,
    mandatoryBadge: '1 ಫೋನ್ = 1 ಅನನ್ಯ ಪ್ರೊಫೈಲ್',
    mandatoryTitle: 'ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ಪರಿಶೀಲಿಸಿ',
    phoneSignInBtn: 'ಫೋನ್ OTP ಪರಿಶೀಲಿಸಿ',
    phonePanelTitle: 'ಫೋನ್ OTP ಪರಿಶೀಲನೆ',
    fullNameLabel: 'ಪೂರ್ಣ ಹೆಸರು',
    fullNamePlaceholder: 'ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
    phoneLabel: 'ಫೋನ್ ಸಂಖ್ಯೆ (+91)',
    sendOtpBtn: 'OTP ಕಳುಹಿಸಿ',
    verifyBtn: 'OTP ಪರಿಶೀಲಿಸಿ',
    previewSchemesBtn: 'ಯೋಜನೆಗಳನ್ನು ನೋಡಿ (ಓದಲು ಮಾತ್ರ)',
    verifyToAccessBtn: 'ಫೋನ್ ಸಂಖ್ಯೆ ಪರಿಶೀಲಿಸಿ',
    citizensAssisted: 'ನಾಗರಿಕರಿಗೆ ನೆರವು ನೀಡಲಾಗಿದೆ',
    signOutBtn: 'ಸೈನ್ ಔಟ್',
    loadingVoice: 'ಧ್ವನಿ ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
  },
  te: {
    ...EN,
    mandatoryBadge: '1 ఫోన్ = 1 ప్రత్యేక ప్రొఫైల్',
    mandatoryTitle: 'మీ మొబైల్ నంబర్‌ను ధృవీకరించండి',
    phoneSignInBtn: 'ఫోన్ OTP ధృవీకరించండి',
    phonePanelTitle: 'ఫోన్ OTP ధృవీకరణ',
    fullNameLabel: 'పూర్తి పేరు',
    phoneLabel: 'ఫోన్ నంబర్ (+91)',
    sendOtpBtn: 'OTP పంపండి',
    verifyBtn: 'OTP ధృవీకరించండి',
    previewSchemesBtn: 'పథకాలను చూడండి (చదవడానికి మాత్రమే)',
    verifyToAccessBtn: 'ఫోన్ నంబర్ ధృవీకరించండి',
    citizensAssisted: 'పౌరులకు సహాయం చేయబడింది',
    signOutBtn: 'సైన్ అవుట్',
    loadingVoice: 'వాయిస్ లోడ్ అవుతోంది...',
  },
  ta: {
    ...EN,
    mandatoryBadge: '1 தொலைபேசி = 1 தனி சுயவிவரம்',
    mandatoryTitle: 'உங்கள் மொபைல் எண்ணைச் சரிபார்க்கவும்',
    phoneSignInBtn: 'தொலைபேசி OTP சரிபார்க்கவும்',
    phonePanelTitle: 'தொலைபேசி OTP சரிபார்ப்பு',
    fullNameLabel: 'முழுப் பெயர்',
    phoneLabel: 'தொலைபேசி எண் (+91)',
    sendOtpBtn: 'OTP அனுப்பு',
    verifyBtn: 'OTP சரிபார்',
    previewSchemesBtn: 'திட்டங்களைக் காண்க (படிக்க மட்டும்)',
    verifyToAccessBtn: 'தொலைபேசி எண்ணைச் சரிபார்க்கவும்',
    citizensAssisted: 'குடிமக்களுக்கு உதவப்பட்டது',
    signOutBtn: 'வெளியேறு',
    loadingVoice: 'குரல் ஏற்றப்படுகிறது...',
  },
  mr: {
    ...EN,
    mandatoryBadge: '1 फोन = 1 अद्वितीय प्रोफाइल',
    mandatoryTitle: 'तुमचा मोबाइल नंबर पडताळा',
    phoneSignInBtn: 'फोन OTP पडताळा',
    phonePanelTitle: 'फोन OTP पडताळणी',
    fullNameLabel: 'पूर्ण नाव',
    phoneLabel: 'फोन नंबर (+91)',
    sendOtpBtn: 'OTP पाठवा',
    verifyBtn: 'OTP पडताळा',
    previewSchemesBtn: 'योजना पहा (फक्त वाचण्यासाठी)',
    verifyToAccessBtn: 'फोन नंबर पडताळा',
    citizensAssisted: 'नागरिकांना मदत केली',
    signOutBtn: 'साइन आउट',
    loadingVoice: 'आवाज लोड होत आहे...',
  },
  bn: {
    ...EN,
    mandatoryBadge: '১ ফোন = ১টি অনন্য প্রোফাইল',
    mandatoryTitle: 'আপনার মোবাইল নম্বর যাচাই করুন',
    phoneSignInBtn: 'ফোন OTP যাচাই করুন',
    phonePanelTitle: 'ফোন OTP যাচাইকরণ',
    fullNameLabel: 'পূর্ণ নাম',
    phoneLabel: 'ফোন নম্বর (+91)',
    sendOtpBtn: 'OTP পাঠান',
    verifyBtn: 'OTP যাচাই করুন',
    previewSchemesBtn: 'প্রকল্প দেখুন (শুধু পড়ার জন্য)',
    verifyToAccessBtn: 'ফোন নম্বর যাচাই করুন',
    citizensAssisted: 'নাগরিকদের সহায়তা করা হয়েছে',
    signOutBtn: 'সাইন আউট',
    loadingVoice: 'কণ্ঠস্বর লোড হচ্ছে...',
  },
  gu: {
    ...EN,
    mandatoryBadge: '1 ફોન = 1 અનન્ય પ્રોફાઇલ',
    mandatoryTitle: 'તમારો મોબાઇલ નંબર ચકાસો',
    phoneSignInBtn: 'ફોન OTP ચકાસો',
    phonePanelTitle: 'ફોન OTP ચકાસણી',
    fullNameLabel: 'પૂરું નામ',
    phoneLabel: 'ફોન નંબર (+91)',
    sendOtpBtn: 'OTP મોકલો',
    verifyBtn: 'OTP ચકાસો',
    previewSchemesBtn: 'યોજનાઓ જુઓ (ફક્ત વાંચવા માટે)',
    verifyToAccessBtn: 'ફોન નંબર ચકાસો',
    citizensAssisted: 'નાગરિકોને મદદ મળી',
    signOutBtn: 'સાઇન આઉટ',
    loadingVoice: 'અવાજ લોડ થઈ રહ્યો છે...',
  },
  ml: {
    ...EN,
    mandatoryBadge: '1 ഫോൺ = 1 അദ്വിതീയ പ്രൊഫൈൽ',
    mandatoryTitle: 'നിങ്ങളുടെ മൊബൈൽ നമ്പർ സ്ഥിരീകരിക്കുക',
    phoneSignInBtn: 'ഫോൺ OTP സ്ഥിരീകരിക്കുക',
    phonePanelTitle: 'ഫോൺ OTP സ്ഥിരീകരണം',
    fullNameLabel: 'പൂർണ്ണമായ പേര്',
    phoneLabel: 'ഫോൺ നമ്പർ (+91)',
    sendOtpBtn: 'OTP അയക്കുക',
    verifyBtn: 'OTP സ്ഥിരീകരിക്കുക',
    previewSchemesBtn: 'പദ്ധതികൾ കാണുക (വായിക്കാൻ മാത്രം)',
    verifyToAccessBtn: 'ഫോൺ നമ്പർ സ്ഥിരീകരിക്കുക',
    citizensAssisted: 'പൗരന്മാർക്ക് സഹായം നൽകി',
    signOutBtn: 'സൈൻ ഔട്ട്',
    loadingVoice: 'ശബ്ദം ലോഡ് ചെയ്യുന്നു...',
  },
  pa: {
    ...EN,
    mandatoryBadge: '1 ਫ਼ੋਨ = 1 ਵਿਲੱਖਣ ਪ੍ਰੋਫਾਈਲ',
    mandatoryTitle: 'ਆਪਣਾ ਮੋਬਾਈਲ ਨੰਬਰ ਤਸਦੀਕ ਕਰੋ',
    phoneSignInBtn: 'ਫ਼ੋਨ OTP ਤਸਦੀਕ ਕਰੋ',
    phonePanelTitle: 'ਫ਼ੋਨ OTP ਤਸਦੀਕ',
    fullNameLabel: 'ਪੂਰਾ ਨਾਮ',
    phoneLabel: 'ਫ਼ੋਨ ਨੰਬਰ (+91)',
    sendOtpBtn: 'OTP ਭੇਜੋ',
    verifyBtn: 'OTP ਤਸਦੀਕ ਕਰੋ',
    previewSchemesBtn: 'ਯੋਜਨਾਵਾਂ ਵੇਖੋ (ਸਿਰਫ਼ ਪੜ੍ਹਨ ਲਈ)',
    verifyToAccessBtn: 'ਫ਼ੋਨ ਨੰਬਰ ਤਸਦੀਕ ਕਰੋ',
    citizensAssisted: 'ਨਾਗਰਿਕਾਂ ਦੀ ਮਦਦ ਕੀਤੀ ਗਈ',
    signOutBtn: 'ਸਾਈਨ ਆਊਟ',
    loadingVoice: 'ਆਵਾਜ਼ ਲੋਡ ਹੋ ਰਹੀ ਹੈ...',
  },
};

export function getAuthVoiceCopy(lang: LangCode): AuthVoiceCopy {
  return AUTH_VOICE_COPY[lang] ?? EN;
}
