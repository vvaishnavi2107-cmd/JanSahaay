import type { LangCode } from './langMeta';

export interface MyBenefitsCopy {
  brand: string;
  tagline: string;
  privacyLine: string;
  tabs: {
    profile: string;
    schemes: string;
    payment: string;
    scam: string;
    chat: string;
  };
  header: {
    toLight: string;
    toDark: string;
    lock: string;
    lang: string;
  };
  listen: string;
  stop: string;
  lock: {
    setupTitle: string;
    setupSub: string;
    unlockTitle: string;
    unlockSub: string;
    notice: string;
    savedConfirm: string;
    enterBtn: string;
    unlockBtn: string;
    unlocking: string;
    resetBtn: string;
    resetConfirmTitle: string;
    resetConfirmBody: string;
    cancel: string;
    confirmReset: string;
    wrongCode: string;
    codeLabel: string;
  };
  profile: {
    title: string;
    subtitle: string;
    safetyWarn: string;
    saveBtn: string;
    savedToast: string;
    copyReportBtn: string;
    copied: string;
    schemeDetailsToggle: string;
    nameLabel: string;
    dobLabel: string;
    ageLabel: string;
    stateLabel: string;
    categoryLabel: string;
    incomeLabel: string;
    rationLabel: string;
  };
  schemes: {
    title: string;
    subtitle: string;
    refreshBtn: string;
    filterMatched: string;
    filterAll: string;
    matchedBadge: string;
    benefitHeading: string;
    risksHeading: string;
    planHeading: string;
    when: string;
    how: string;
    where: string;
    emptyNote: string;
    loading: string;
  };
  payment: {
    title: string;
    subtitle: string;
    runBtn: string;
    checking: string;
    downloadCardBtn: string;
    ladderTitle: string;
    historyTitle: string;
    noHistory: string;
  };
  scam: {
    title: string;
    subtitle: string;
    placeholder: string;
    scanBtn: string;
    scanning: string;
    clearBtn: string;
    historyTitle: string;
    noHistory: string;
    redactedNotice: string;
    verdictSafe: string;
    verdictWarn: string;
    verdictBad: string;
  };
  chat: {
    title: string;
    subtitle: string;
    welcome: string;
    placeholder: string;
    sendBtn: string;
    clearBtn: string;
    sensitiveCleared: string;
    you: string;
    assistant: string;
  };
}

const EN_COPY: MyBenefitsCopy = {
  brand: 'my_benefits',
  tagline: 'Private offline DBT & government scheme guide',
  privacyLine: 'Offline-only vault · Never enter Aadhaar, PAN, bank account, IFSC, OTP, PIN, or CVV',
  tabs: {
    profile: 'My Profile',
    schemes: 'Eligible Schemes',
    payment: 'Payment Status',
    scam: 'Scam Shield',
    chat: 'Help Chatbot',
  },
  header: {
    toLight: 'Light',
    toDark: 'Dark',
    lock: 'Lock',
    lang: 'Language',
  },
  listen: 'Listen',
  stop: 'Stop',
  lock: {
    setupTitle: 'Create your offline local vault',
    setupSub: 'Note down this randomly generated 6-digit access code before continuing. Only its SHA-256 hash is stored on this device.',
    unlockTitle: 'Unlock local vault',
    unlockSub: 'Enter your 6-digit local access code to view your saved profile and check history.',
    notice: 'No SMS server used — this code locks your profile locally on this device only.',
    savedConfirm: 'I have noted this code',
    enterBtn: 'Save & Open MyBenefits',
    unlockBtn: 'Unlock Vault',
    unlocking: 'Unlocking vault...',
    resetBtn: 'Reset Local Vault',
    resetConfirmTitle: 'Clear all local vault data?',
    resetConfirmBody: 'This permanently deletes your saved profile, payment checks, scam scan history, and local lock code from this browser.',
    cancel: 'Cancel',
    confirmReset: 'Yes, reset vault',
    wrongCode: 'That 6-digit code does not match this device vault. Try again or reset the vault.',
    codeLabel: '6-digit access code',
  },
  profile: {
    title: 'My Profile',
    subtitle: 'Saved privately inside IndexedDB on this device to match Indian DBT schemes.',
    safetyWarn: 'Do not enter Aadhaar number, PAN number, bank account number, IFSC, OTP, PIN, or CVV anywhere in this app.',
    saveBtn: 'Save Profile Locally',
    savedToast: 'Profile saved to local device vault.',
    copyReportBtn: 'Copy Ready-to-Share Profile Report',
    copied: 'Copied safe report',
    schemeDetailsToggle: 'Scheme-Specific Details',
    nameLabel: 'Government Name (or display name)',
    dobLabel: 'Date of Birth',
    ageLabel: 'Auto-calculated Age',
    stateLabel: 'State / UT',
    categoryLabel: 'Category',
    incomeLabel: 'Annual Household Income Band',
    rationLabel: 'Ration Card Type',
  },
  schemes: {
    title: 'Eligible Schemes',
    subtitle: 'Matched offline against your saved profile from the bundled directory of 10 Indian DBT schemes.',
    refreshBtn: 'Re-check Matches',
    filterMatched: 'Matched',
    filterAll: 'All 10 Schemes',
    matchedBadge: 'Good match',
    benefitHeading: 'Benefit',
    risksHeading: 'Common Risks & Pitfalls',
    planHeading: 'Step-by-Step Application Plan',
    when: 'When',
    how: 'How',
    where: 'Where',
    emptyNote: 'Save your profile details to see personalized matches, or view all 10 schemes.',
    loading: 'Matching schemes locally...',
  },
  payment: {
    title: 'Payment Status Diagnostics',
    subtitle: 'Check why a DBT installment may be missing or delayed and build a ready-to-print CSC / Bank Action Card.',
    runBtn: 'Run Diagnostic Check',
    checking: 'Analyzing payment signals...',
    downloadCardBtn: 'Download CSC / Bank Action Card (PNG)',
    ladderTitle: 'Escalation Ladder',
    historyTitle: 'Past Diagnostic Checks',
    noHistory: 'No saved payment checks yet.',
  },
  scam: {
    title: 'Scam Shield',
    subtitle: 'Inspect fake KYC SMS, UPI collect requests, fake DBT/subsidy refund links, pension calls, and malicious APK loan links offline.',
    placeholder: 'Paste a suspicious SMS, WhatsApp offer, or link here to inspect safely...',
    scanBtn: 'Scan Message',
    scanning: 'Scanning message locally...',
    clearBtn: 'Clear',
    historyTitle: 'Recent Redacted Scans',
    noHistory: 'No past scans saved on this device.',
    redactedNotice: 'Sensitive numbers were automatically stripped before saving the verdict.',
    verdictSafe: 'Likely Safe',
    verdictWarn: 'Suspicious',
    verdictBad: 'High Scam Risk',
  },
  chat: {
    title: 'Help Chatbot',
    subtitle: 'Offline deterministic FAQ for DBT, NPCI mapping, Annexure-I, and scam safety.',
    welcome: 'Ask anything about NPCI DBT mapping, missed payments, Annexure-I bank forms, or suspicious SMS links. Sensitive IDs are automatically cleared for your safety.',
    placeholder: 'Type your DBT or safety question...',
    sendBtn: 'Ask',
    clearBtn: 'Clear Chat',
    sensitiveCleared: 'For your safety, sensitive details (Aadhaar, PAN, IFSC, bank account, OTP, PIN, or CVV) were immediately cleared and never stored.',
    you: 'You',
    assistant: 'MyBenefits Guide',
  },
};

const HI_COPY: MyBenefitsCopy = {
  brand: 'my_benefits',
  tagline: 'निजी ऑफलाइन डीबीटी एवं सरकारी योजना मार्गदर्शक',
  privacyLine: 'पूरी तरह ऑफलाइन · आधार, पैन, बैंक खाता, आईएफएससी, ओटीपी, पिन या सीवीवी कभी न डालें',
  tabs: {
    profile: 'मेरी प्रोफाइल',
    schemes: 'पात्र योजनाएं',
    payment: 'भुगतान स्थिति',
    scam: 'स्कैम शील्ड',
    chat: 'सहायता चैट',
  },
  header: {
    toLight: 'लाइट',
    toDark: 'डार्क',
    lock: 'लॉक',
    lang: 'भाषा',
  },
  listen: 'सुनें',
  stop: 'रोकें',
  lock: {
    setupTitle: 'अपना ऑफलाइन लोकल वॉल्ट बनाएं',
    setupSub: 'आगे बढ़ने से पहले यह 6 अंकों का कोड सुरक्षित लिख लें। इस डिवाइस पर केवल इसका SHA-256 हैश सेव होगा।',
    unlockTitle: 'लोकल वॉल्ट अनलॉक करें',
    unlockSub: 'अपनी प्रोफाइल और जांच इतिहास देखने के लिए 6 अंकों का लोकल कोड दर्ज करें।',
    notice: 'कोई एसएमएस सर्वर उपयोग नहीं होता — यह कोड केवल इसी डिवाइस पर आपकी प्रोफाइल लॉक करता है।',
    savedConfirm: 'मैंने यह कोड लिख लिया है',
    enterBtn: 'सेव करें और खोलें',
    unlockBtn: 'वॉल्ट खोलें',
    unlocking: 'वॉल्ट खुल रहा है...',
    resetBtn: 'लोकल वॉल्ट रीसेट करें',
    resetConfirmTitle: 'क्या सभी लोकल डेटा मिटाएं?',
    resetConfirmBody: 'इससे आपकी सेव प्रोफाइल, भुगतान जांच, स्कैम इतिहास और लोकल लॉक कोड स्थायी रूप से मिट जाएंगे।',
    cancel: 'रद्द करें',
    confirmReset: 'हां, रीसेट करें',
    wrongCode: 'यह 6 अंकों का कोड मेल नहीं खा रहा है। दोबारा प्रयास करें या वॉल्ट रीसेट करें।',
    codeLabel: '6 अंकों का कोड',
  },
  profile: {
    title: 'मेरी प्रोफाइल',
    subtitle: 'भारतीय डीबीटी योजनाओं से मिलान के लिए डेटा केवल आपके डिवाइस के IndexedDB में सुरक्षित रहता है।',
    safetyWarn: 'इस ऐप में कहीं भी आधार नंबर, पैन नंबर, बैंक खाता, आईएफएससी, ओटीपी, पिन या सीवीवी दर्ज न करें।',
    saveBtn: 'प्रोफाइल सेव करें',
    savedToast: 'प्रोफाइल लोकल डिवाइस वॉल्ट में सेव हो गई।',
    copyReportBtn: 'साझा करने योग्य सुरक्षित रिपोर्ट कॉपी करें',
    copied: 'सुरक्षित रिपोर्ट कॉपी हो गई',
    schemeDetailsToggle: 'योजना-विशिष्ट विवरण',
    nameLabel: 'सरकारी नाम (या प्रदर्शन नाम)',
    dobLabel: 'जन्म तिथि',
    ageLabel: 'गणना की गई आयु',
    stateLabel: 'राज्य / केंद्र शासित प्रदेश',
    categoryLabel: 'श्रेणी',
    incomeLabel: 'वार्षिक पारिवारिक आय वर्ग',
    rationLabel: 'राशन कार्ड प्रकार',
  },
  schemes: {
    title: 'पात्र योजनाएं',
    subtitle: 'आपकी प्रोफाइल के आधार पर 10 प्रमुख भारतीय डीबीटी योजनाओं का ऑफलाइन मिलान।',
    refreshBtn: 'दोबारा मिलान करें',
    filterMatched: 'पात्र योजनाएं',
    filterAll: 'सभी 10 योजनाएं',
    matchedBadge: 'उपयुक्त मिलान',
    benefitHeading: 'लाभ',
    risksHeading: 'सामान्य जोखिम एवं सावधानियां',
    planHeading: 'आवेदन की चरण-दर-चरण योजना',
    when: 'कब',
    how: 'कैसे',
    where: 'कहां',
    emptyNote: 'व्यक्तिगत मिलान देखने के लिए अपनी प्रोफाइल सेव करें या सभी 10 योजनाएं देखें।',
    loading: 'योजनाओं का मिलान हो रहा है...',
  },
  payment: {
    title: 'भुगतान स्थिति जांच',
    subtitle: 'डीबीटी किश्त रुकने का कारण जांचें और प्रिंट योग्य सीएससी / बैंक एक्शन कार्ड डाउनलोड करें।',
    runBtn: 'जांच शुरू करें',
    checking: 'भुगतान संकेतों की जांच हो रही है...',
    downloadCardBtn: 'सीएससी / बैंक एक्शन कार्ड (PNG) डाउनलोड करें',
    ladderTitle: 'शिकायत के चरण',
    historyTitle: 'पिछली जांचें',
    noHistory: 'अभी तक कोई भुगतान जांच सेव नहीं है।',
  },
  scam: {
    title: 'स्कैम शील्ड',
    subtitle: 'फर्जी केवाईसी, यूपीआई कलेक्ट, फर्जी डीबीटी रिफंड लिंक, पेंशन कॉल और .apk लोन लिंक की ऑफलाइन जांच करें।',
    placeholder: 'जांच के लिए कोई भी संदिग्ध एसएमएस, व्हाट्सएप संदेश या लिंक यहां पेस्ट करें...',
    scanBtn: 'संदेश जांचें',
    scanning: 'संदेश की जांच हो रही है...',
    clearBtn: 'साफ करें',
    historyTitle: 'हाल की सुरक्षित जांचें',
    noHistory: 'अभी तक कोई स्कैम जांच सेव नहीं है।',
    redactedNotice: 'परिणाम सेव करने से पहले संवेदनशील संख्याएं स्वतः हटा दी गईं।',
    verdictSafe: 'संभवतः सुरक्षित',
    verdictWarn: 'संदिग्ध',
    verdictBad: 'उच्च धोखाधड़ी जोखिम',
  },
  chat: {
    title: 'सहायता चैट',
    subtitle: 'डीबीटी, एनपीसीआई मैपिंग, Annexure-I और धोखाधड़ी सुरक्षा पर ऑफलाइन सहायता।',
    welcome: 'एनपीसीआई डीबीटी मैपिंग, रुके हुए भुगतान, Annexure-I फॉर्म या संदिग्ध लिंक के बारे में पूछें। संवेदनशील नंबर सुरक्षा के लिए तुरंत हटा दिए जाते हैं।',
    placeholder: 'अपना डीबीटी या सुरक्षा प्रश्न लिखें...',
    sendBtn: 'पूछें',
    clearBtn: 'चैट साफ करें',
    sensitiveCleared: 'आपकी सुरक्षा के लिए संवेदनशील जानकारी (आधार, पैन, आईएफएससी, बैंक खाता, ओटीपी, पिन या सीवीवी) तुरंत हटा दी गई।',
    you: 'आप',
    assistant: 'माईबेनिफिट्स गाइड',
  },
};

function makeStub(tabs: MyBenefitsCopy['tabs'], listen: string, stop: string): MyBenefitsCopy {
  return {
    ...EN_COPY,
    tabs,
    listen,
    stop,
  };
}

export const MY_BENEFITS_COPY: Record<LangCode, MyBenefitsCopy> = {
  en: EN_COPY,
  hi: HI_COPY,
  kn: makeStub(
    {
      profile: 'ನನ್ನ ಪ್ರೊಫೈಲ್',
      schemes: 'ಅರ್ಹ ಯೋಜನೆಗಳು',
      payment: 'ಪಾವತಿ ಸ್ಥಿತಿ',
      scam: 'ಸ್ಕ್ಯಾಮ್ ಶೀಲ್ಡ್',
      chat: 'ಸಹಾಯ ಚಾಟ್',
    },
    'ಕೇಳಿ',
    'ನಿಲ್ಲಿಸಿ'
  ),
  te: makeStub(
    {
      profile: 'నా ప్రొఫైల్',
      schemes: 'అర్హమైన పథకాలు',
      payment: 'చెల్లింపు స్థితి',
      scam: 'స్కామ్ షీల్డ్',
      chat: 'సహాయ చాట్',
    },
    'వినండి',
    'ఆపండి'
  ),
  ta: makeStub(
    {
      profile: 'என் சுயவிவரம்',
      schemes: 'தகுதியான திட்டங்கள்',
      payment: 'கட்டண நிலை',
      scam: 'மோசடி கவசம்',
      chat: 'உதவி அரட்டை',
    },
    'கேளுங்கள்',
    'நிறுத்து'
  ),
  mr: makeStub(
    {
      profile: 'माझी प्रोफाइल',
      schemes: 'पात्र योजना',
      payment: 'पेमेंट स्थिती',
      scam: 'स्कॅम शील्ड',
      chat: 'मदत चॅट',
    },
    'ऐका',
    'थांबवा'
  ),
  bn: makeStub(
    {
      profile: 'আমার প্রোফাইল',
      schemes: 'যোগ্য প্রকল্প',
      payment: 'পেমেন্ট স্থিতি',
      scam: 'স্ক্যাম শিল্ড',
      chat: 'সহায়তা চ্যাট',
    },
    'শুনুন',
    'থামান'
  ),
  gu: makeStub(
    {
      profile: 'મારી પ્રોફાઇલ',
      schemes: 'પાત્ર યોજનાઓ',
      payment: 'ચુકવણી સ્થિતિ',
      scam: 'સ્કેમ શીલ્ડ',
      chat: 'મદદ ચેટ',
    },
    'સાંભળો',
    'રોકો'
  ),
  ml: makeStub(
    {
      profile: 'എന്റെ പ്രൊഫൈൽ',
      schemes: 'അർഹമായ പദ്ധതികൾ',
      payment: 'പേയ്‌മെന്റ് നില',
      scam: 'സ്കാം ഷീൽഡ്',
      chat: 'സഹായ ചാറ്റ്',
    },
    'കേൾക്കുക',
    'നിർത്തുക'
  ),
  pa: makeStub(
    {
      profile: 'ਮੇਰੀ ਪ੍ਰੋਫਾਈਲ',
      schemes: 'ਯੋਗ ਸਕੀਮਾਂ',
      payment: 'ਭੁਗਤਾਨ ਸਥਿਤੀ',
      scam: 'ਸਕੈਮ ਸ਼ੀਲਡ',
      chat: 'ਮਦਦ ਚੈਟ',
    },
    'ਸੁਣੋ',
    'ਰੋਕੋ'
  ),
};

export const INDIAN_STATES_UTS = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman & Nicobar Islands',
  'Chandigarh',
  'Dadra & Nagar Haveli and Daman & Diu',
  'Delhi (NCT)',
  'Jammu & Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
];
