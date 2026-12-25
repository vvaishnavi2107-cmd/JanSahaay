import type { LangCode } from './langMeta';

export interface AuthVoiceCopy {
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
  changeNumberBtn: string;
  backToVaultBtn: string;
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
  phoneSignInBtn: 'Sign in with Phone Number',
  phonePanelTitle: 'Phone OTP Sign-In',
  phonePanelSub: 'Sign in with your +91 mobile number to keep an isolated profile on this device.',
  fullNameLabel: 'Full Name',
  fullNamePlaceholder: 'Enter your display name',
  phoneLabel: 'Phone Number (+91)',
  phonePlaceholder: '98765 43210',
  sendOtpBtn: 'Send OTP',
  sendingOtp: 'Sending OTP...',
  otpLabel: '6-digit OTP',
  otpPlaceholder: '••••••',
  verifyBtn: 'Verify & Enter',
  verifyingOtp: 'Verifying...',
  changeNumberBtn: 'Change number / Resend',
  backToVaultBtn: 'Use Local Vault Code',
  privacyNote: 'Only a SHA-256 hash of your phone number, name, state, and language are saved.',
  unconfiguredNote: 'Firebase Phone OTP is not configured in this environment yet. You can continue with the offline Local Vault or Guest mode.',
  offlineNote: 'You are offline. Phone OTP requires an internet connection — use Local Vault or Guest mode.',
  invalidName: 'Please enter your full name.',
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
    phoneSignInBtn: 'फ़ोन नंबर से साइन इन करें',
    phonePanelTitle: 'फ़ोन OTP साइन-इन',
    phonePanelSub: 'इस डिवाइस पर अलग सुरक्षित प्रोफाइल रखने के लिए +91 मोबाइल नंबर से जुड़ें।',
    fullNameLabel: 'पूरा नाम',
    fullNamePlaceholder: 'अपना नाम लिखें',
    phoneLabel: 'फ़ोन नंबर (+91)',
    phonePlaceholder: '98765 43210',
    sendOtpBtn: 'OTP भेजें',
    sendingOtp: 'OTP भेजा जा रहा है...',
    otpLabel: '6 अंकों का OTP',
    otpPlaceholder: '••••••',
    verifyBtn: 'सत्यापित करें व प्रवेश करें',
    verifyingOtp: 'जांच हो रही है...',
    changeNumberBtn: 'नंबर बदलें / पुनः भेजें',
    backToVaultBtn: 'लोकल वॉल्ट कोड उपयोग करें',
    privacyNote: 'केवल आपके फ़ोन नंबर का SHA-256 हैश, नाम, राज्य और भाषा सेव होते हैं।',
    unconfiguredNote: 'इस एनवायरनमेंट में Firebase Phone OTP अभी सेटअप नहीं है। आप लोकल वॉल्ट या गेस्ट मोड उपयोग कर सकते हैं।',
    offlineNote: 'आप ऑफलाइन हैं। OTP के लिए इंटरनेट चाहिए — लोकल वॉल्ट या गेस्ट मोड चुनें।',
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
    phoneSignInBtn: 'ಫೋನ್ ಸಂಖ್ಯೆಯೊಂದಿಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ',
    phonePanelTitle: 'ಫೋನ್ OTP ಸೈನ್-ಇನ್',
    phonePanelSub: 'ಈ ಸಾಧನದಲ್ಲಿ ಪ್ರತ್ಯೇಕ ಪ್ರೊಫೈಲ್ ಇರಿಸಲು +91 ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯೊಂದಿಗೆ ಪ್ರವೇಶಿಸಿ.',
    fullNameLabel: 'ಪೂರ್ಣ ಹೆಸರು',
    fullNamePlaceholder: 'ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
    phoneLabel: 'ಫೋನ್ ಸಂಖ್ಯೆ (+91)',
    sendOtpBtn: 'OTP ಕಳುಹಿಸಿ',
    verifyBtn: 'ಪರಿಶೀಲಿಸಿ & ಪ್ರವೇಶಿಸಿ',
    citizensAssisted: 'ನಾಗರಿಕರಿಗೆ ನೆರವು ನೀಡಲಾಗಿದೆ',
    signOutBtn: 'ಸೈನ್ ಔಟ್',
    loadingVoice: 'ಧ್ವನಿ ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
  },
  te: {
    ...EN,
    phoneSignInBtn: 'ఫోన్ నంబర్‌తో సైన్ ఇన్ చేయండి',
    phonePanelTitle: 'ఫోన్ OTP సైన్-ఇన్',
    fullNameLabel: 'పూర్తి పేరు',
    phoneLabel: 'ఫోన్ నంబర్ (+91)',
    sendOtpBtn: 'OTP పంపండి',
    verifyBtn: 'ధృవీకరించి ప్రవేశించండి',
    citizensAssisted: 'పౌరులకు సహాయం చేయబడింది',
    signOutBtn: 'సైన్ అవుట్',
    loadingVoice: 'వాయిస్ లోడ్ అవుతోంది...',
  },
  ta: {
    ...EN,
    phoneSignInBtn: 'தொலைபேசி எண் மூலம் உள்நுழையவும்',
    phonePanelTitle: 'தொலைபேசி OTP உள்நுழைவு',
    fullNameLabel: 'முழுப் பெயர்',
    phoneLabel: 'தொலைபேசி எண் (+91)',
    sendOtpBtn: 'OTP அனுப்பு',
    verifyBtn: 'சரிபார்த்து உள்ளே செல்',
    citizensAssisted: 'குடிமக்களுக்கு உதவப்பட்டது',
    signOutBtn: 'வெளியேறு',
    loadingVoice: 'குரல் ஏற்றப்படுகிறது...',
  },
  mr: {
    ...EN,
    phoneSignInBtn: 'फोन नंबरने साइन इन करा',
    phonePanelTitle: 'फोन OTP साइन-इन',
    fullNameLabel: 'पूर्ण नाव',
    phoneLabel: 'फोन नंबर (+91)',
    sendOtpBtn: 'OTP पाठवा',
    verifyBtn: 'पडताळा आणि प्रवेश करा',
    citizensAssisted: 'नागरिकांना मदत केली',
    signOutBtn: 'साइन आउट',
    loadingVoice: 'आवाज लोड होत आहे...',
  },
  bn: {
    ...EN,
    phoneSignInBtn: 'ফোন নম্বর দিয়ে সাইন ইন করুন',
    phonePanelTitle: 'ফোন OTP সাইন-ইন',
    fullNameLabel: 'পূর্ণ নাম',
    phoneLabel: 'ফোন নম্বর (+91)',
    sendOtpBtn: 'OTP পাঠান',
    verifyBtn: 'যাচাই করে প্রবেশ করুন',
    citizensAssisted: 'নাগরিকদের সহায়তা করা হয়েছে',
    signOutBtn: 'সাইন আউট',
    loadingVoice: 'কণ্ঠস্বর লোড হচ্ছে...',
  },
  gu: {
    ...EN,
    phoneSignInBtn: 'ફોન નંબરથી સાઇન ઇન કરો',
    phonePanelTitle: 'ફોન OTP સાઇન-ઇન',
    fullNameLabel: 'પૂરું નામ',
    phoneLabel: 'ફોન નંબર (+91)',
    sendOtpBtn: 'OTP મોકલો',
    verifyBtn: 'ચકાસો અને પ્રવેશ કરો',
    citizensAssisted: 'નાગરિકોને મદદ મળી',
    signOutBtn: 'સાઇન આઉટ',
    loadingVoice: 'અવાજ લોડ થઈ રહ્યો છે...',
  },
  ml: {
    ...EN,
    phoneSignInBtn: 'ഫോൺ നമ്പർ ഉപയോഗിച്ച് സൈൻ ഇൻ ചെയ്യുക',
    phonePanelTitle: 'ഫോൺ OTP സൈൻ-ഇൻ',
    fullNameLabel: 'പൂർണ്ണമായ പേര്',
    phoneLabel: 'ഫോൺ നമ്പർ (+91)',
    sendOtpBtn: 'OTP അയക്കുക',
    verifyBtn: 'സ്ഥിരീകരിച്ച് പ്രവേശിക്കുക',
    citizensAssisted: 'പൗരന്മാർക്ക് സഹായം നൽകി',
    signOutBtn: 'സൈൻ ഔട്ട്',
    loadingVoice: 'ശബ്ദം ലോഡ് ചെയ്യുന്നു...',
  },
  pa: {
    ...EN,
    phoneSignInBtn: 'ਫ਼ੋਨ ਨੰਬਰ ਨਾਲ ਸਾਈਨ ਇਨ ਕਰੋ',
    phonePanelTitle: 'ਫ਼ੋਨ OTP ਸਾਈਨ-ਇਨ',
    fullNameLabel: 'ਪੂਰਾ ਨਾਮ',
    phoneLabel: 'ਫ਼ੋਨ ਨੰਬਰ (+91)',
    sendOtpBtn: 'OTP ਭੇਜੋ',
    verifyBtn: 'ਤਸਦੀਕ ਕਰਕੇ ਦਾਖਲ ਹੋਵੋ',
    citizensAssisted: 'ਨਾਗਰਿਕਾਂ ਦੀ ਮਦਦ ਕੀਤੀ ਗਈ',
    signOutBtn: 'ਸਾਈਨ ਆਊਟ',
    loadingVoice: 'ਆਵਾਜ਼ ਲੋਡ ਹੋ ਰਹੀ ਹੈ...',
  },
};

export function getAuthVoiceCopy(lang: LangCode): AuthVoiceCopy {
  return AUTH_VOICE_COPY[lang] ?? EN;
}
