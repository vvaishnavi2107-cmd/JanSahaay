import type { CivicLang } from './civicSchemes';

export interface CivicTabCopy {
  schemes: {
    subtitle: (count: number) => string;
    profileTitle: string;
    profileSubtitle: string;
    searchPlaceholder: string;
    filterAll: (n: number) => string;
    filterQualify: (n: number) => string;
    filterNeedInfo: (n: number) => string;
    filterNotQualify: (n: number) => string;
    viewDetailsBtn: string;
    stillNeededPrefix: string;
    documentsTitle: string;
    exclusionsTitle: string;
    risksTitle: string;
    applyTitle: string;
    sourcesTitle: string;
    checkDelayBtn: string;
    closeLabel: string;
    officialNote: string;
  };
  profile: {
    step1: string;
    step2: string;
    step3: string;
    fullName: string;
    namePlaceholder: string;
    dob: string;
    age: string;
    gender: string;
    maritalStatus: string;
    area: string;
    state: string;
    category: string;
    income: string;
    rationCard: string;
    bpl: string;
    widow: string;
    disability: string;
    farm: string;
    tax: string;
    govt: string;
    work: string;
    girlChild: string;
    pregnant: string;
    student: string;
    unorganized: string;
    eshram: string;
    jobCard: string;
    npci: string;
    bankAge: string;
    choose: string;
    yes: string;
    no: string;
    unsure: string;
    rural: string;
    urban: string;
  };
  check: {
    title: string;
    subtitle: string;
    schemeLabel: string;
    appliedDate: string;
    lastPaidDate: string;
    portalStatus: string;
    ekycDone: string;
    npciSeeded: string;
    biometricFailed: string;
    bankInactive: string;
    delaySummary: string;
    expectedWindow: string;
    saveCheck: string;
    saved: string;
    daysElapsed: string;
    missedCycles: string;
    shortfall: string;
    inKind: string;
    likelyCauses: string;
    nextStep: string;
    npciCheckBtn: string;
    letterTitle: string;
    letterSubtitle: string;
    yourName: string;
    refId: string;
    place: string;
    district: string;
    extraNotes: string;
    copyLetter: string;
    copied: string;
    printBtn: string;
    trackerTitle: string;
    trackerSubtitle: string;
    officeLabel: string;
    diaryLabel: string;
    sentDate: string;
    promisedDate: string;
    addFollowUp: string;
    noComplaints: string;
    overdueTag: string;
    resolvedTag: string;
    reopenBtn: string;
    doneBtn: string;
  };
  names: {
    title: string;
    subtitle: string;
    aadhaar: string;
    bank: string;
    card: string;
    scheme: string;
    hint: string;
    resultTitle: string;
    lowestMatch: string;
    threshold: string;
    reviewRecommended: string;
    looksConsistent: string;
    notesLabel: string;
    useInCheckBtn: string;
    digitsError: string;
  };
  guide: {
    title: string;
    subtitle: string;
    chooseScheme: string;
    progress: string;
    whereLabel: string;
    cpgramsTitle: string;
    rtiTitle: string;
    openCpgrams: string;
    openRti: string;
  };
  ask: {
    subtitle: string;
    welcome: string;
    placeholder: string;
  };
  scam: {
    title: string;
    subtitle: string;
    label: string;
    placeholder: string;
    checkBtn: string;
    fakeSample: string;
    officialSample: string;
    whyFlagged: string;
    linksFound: string;
    officialGov: string;
    suspicious: string;
    unverified: string;
    helplineNote: string;
  };
  account: {
    subtitle: string;
    langTitle: string;
    langSubtitle: string;
    detectBtn: string;
    securityTitle: string;
    securitySubtitle: string;
    lockNow: string;
    removePin: string;
    setPin: string;
    confirmPin: string;
    securityQ: string;
    securityA: string;
    saveSecurity: string;
    phoneTitle: string;
    phoneSubtitle: string;
    signInPhone: string;
    managePhone: string;
    signOut: string;
    appearanceTitle: string;
    switchToLight: string;
    switchToDark: string;
    activityTitle: string;
    noActivity: string;
    dataTitle: string;
    dataSubtitle: string;
    downloadData: string;
    downloaded: string;
    signOutAll: string;
    deleteAccount: string;
    deletePrompt: string;
    confirmDelete: string;
  };
  homeExtra: {
    emptyChecks: string;
    mismatchNote: string;
    viewBtn: string;
    reviewTracker: string;
  };
  lock: {
    unlockPin: string;
    unlockQuestion: string;
    unlockPhone: string;
    enterPin: string;
    unlockOffline: string;
    forgotPin: string;
    typeAnswer: string;
    verifyUnlock: string;
    pinError: string;
    answerError: string;
  };
}

const EN: CivicTabCopy = {
  schemes: {
    subtitle: (n) => `Explore all ${n} official government schemes. Your Profile Builder answers automatically highlight which schemes fit you.`,
    profileTitle: 'About you (Profile Builder)',
    profileSubtitle: 'Update any field below — all 15 schemes update immediately. Saved offline on this device.',
    searchPlaceholder: 'Search 15 schemes (PM-JAY, SSY, pension…)',
    filterAll: (n) => `All (${n})`,
    filterQualify: (n) => `Qualify (${n})`,
    filterNeedInfo: (n) => `Need info (${n})`,
    filterNotQualify: (n) => `May not (${n})`,
    viewDetailsBtn: 'View details',
    stillNeededPrefix: 'Still needed:',
    documentsTitle: 'Documents to keep ready',
    exclusionsTitle: 'Who is excluded',
    risksTitle: 'Common delay & safety notes',
    applyTitle: 'How to apply',
    sourcesTitle: 'Official sources',
    checkDelayBtn: 'Check payment delay',
    closeLabel: 'Close',
    officialNote: 'Opens official government site in a new tab. Never share OTP or PIN with anyone.',
  },
  profile: {
    step1: '1 · Personal & household',
    step2: '2 · Cards, family & eligibility checks',
    step3: '3 · Bank DBT readiness (non-sensitive)',
    fullName: 'Full name (no digits)',
    namePlaceholder: 'Optional display name',
    dob: 'Date of birth (optional)',
    age: 'Or enter age directly',
    gender: 'Gender',
    maritalStatus: 'Marital status',
    area: 'Area',
    state: 'State / UT',
    category: 'Primary category',
    income: 'Annual family income',
    rationCard: 'Ration card type',
    bpl: 'BPL / priority household?',
    widow: 'Are you a widow?',
    disability: 'Disability certificate 80%+?',
    farm: 'Family owns farmland?',
    tax: 'Any member pays income tax?',
    govt: 'Govt post or ₹10,000+ pension?',
    work: 'Seeking rural manual wage work?',
    girlChild: 'Have a girl child under 10?',
    pregnant: 'Pregnant or lactating?',
    student: 'Currently enrolled student?',
    unorganized: 'Unorganized worker / artisan?',
    eshram: 'Have an e-Shram card?',
    jobCard: 'Have a rural Job Card?',
    npci: 'Bank account NPCI Aadhaar-seeded?',
    bankAge: 'Bank account age',
    choose: 'Choose',
    yes: 'Yes',
    no: 'No',
    unsure: 'Not sure yet',
    rural: 'Rural (Gram Panchayat)',
    urban: 'Urban (Town / City)',
  },
  check: {
    title: 'Payment Check',
    subtitle: 'See how long your payment has been waiting, ranked reasons across verification and bank layers, and draft a clean written letter.',
    schemeLabel: 'Scheme',
    appliedDate: 'Applied / approved date',
    lastPaidDate: 'Last paid date (optional)',
    portalStatus: 'Portal status',
    ekycDone: 'e-KYC / life check done?',
    npciSeeded: 'Aadhaar DBT seeded (NPCI)?',
    biometricFailed: 'Fingerprint / biometric failed recently',
    bankInactive: 'Bank account inactive, closed, or merged',
    delaySummary: 'Delay summary',
    expectedWindow: 'Expected first payment window',
    saveCheck: 'Save check',
    saved: 'Saved to Home',
    daysElapsed: 'Days elapsed',
    missedCycles: 'Estimated missed cycles',
    shortfall: 'Estimated shortfall',
    inKind: 'In-kind',
    likelyCauses: 'Likely causes',
    nextStep: 'Next step',
    npciCheckBtn: 'Check NPCI bank seeding',
    letterTitle: 'Written complaint letter',
    letterSubtitle: 'Available in English, Hindi, and Odia. Sensitive numbers are blocked automatically.',
    yourName: 'Your name',
    refId: 'Application / card ID',
    place: 'Village / Ward / Block',
    district: 'District',
    extraNotes: 'Extra note (no Aadhaar, phone, account, IFSC, or PAN)',
    copyLetter: 'Copy letter',
    copied: 'Copied',
    printBtn: 'Print',
    trackerTitle: 'Complaints I sent',
    trackerSubtitle: 'Keep track of submitted letters and promised reply dates. Overdue dates appear on Home.',
    officeLabel: 'Office / portal submitted to',
    diaryLabel: 'Diary / receipt ID',
    sentDate: 'Sent date',
    promisedDate: 'Promised reply date',
    addFollowUp: 'Add follow-up',
    noComplaints: 'No complaints logged yet.',
    overdueTag: 'Overdue — consider escalating on CPGRAMS',
    resolvedTag: 'Resolved',
    reopenBtn: 'Reopen',
    doneBtn: 'Done',
  },
  names: {
    title: 'Name Check',
    subtitle: 'Compare how your name is spelled across your four records. Scores under 85% are flagged for review and passed into Payment Check.',
    aadhaar: 'Aadhaar card',
    bank: 'Bank passbook',
    card: 'Ration / job card',
    scheme: 'Scheme record',
    hint: 'Letters, spaces, and initials only. Do not enter Aadhaar, phone, or account numbers.',
    resultTitle: 'Comparison result',
    lowestMatch: 'Lowest match',
    threshold: 'review threshold',
    reviewRecommended: 'Review recommended',
    looksConsistent: 'Looks consistent',
    notesLabel: 'Notes',
    useInCheckBtn: 'Use in Payment Check',
    digitsError: 'Numbers are not allowed in name fields. Remove any digits before comparing.',
  },
  guide: {
    title: 'Help Desk Guide',
    subtitle: 'Follow these 11 steps in order. Your checkmarks stay saved on this device for each scheme.',
    chooseScheme: 'Choose scheme',
    progress: 'Progress',
    whereLabel: 'Where',
    cpgramsTitle: 'CPGRAMS (pgportal.gov.in)',
    rtiTitle: 'Right to Information (RTI)',
    openCpgrams: 'Open CPGRAMS',
    openRti: 'Open RTI Online',
  },
  ask: {
    subtitle: 'Grounded offline answers across all 15 schemes with natural voice playback.',
    welcome: 'Hello! Ask about any of the 15 schemes, payment delays, name checks, CPGRAMS/RTI, or scam safety. Do not share Aadhaar, OTP, or bank numbers.',
    placeholder: 'Type your question…',
  },
  scam: {
    title: 'Scam Guard',
    subtitle: 'Paste a suspicious SMS, WhatsApp message, or website link to check for OTP requests, advance fees, .apk installers, and look-alike domains.',
    label: 'Message or link',
    placeholder: 'Paste the SMS, WhatsApp forward, or URL here…',
    checkBtn: 'Check message',
    fakeSample: 'Try fake link sample',
    officialSample: 'Try official sample',
    whyFlagged: 'Why this was flagged',
    linksFound: 'Links found',
    officialGov: 'Official .gov/.nic',
    suspicious: 'Suspicious',
    unverified: 'Unverified',
    helplineNote: 'Suspect fraud or lost money? Call 1930 immediately.',
  },
  account: {
    subtitle: 'Manage your profile, language detection, offline PIN & security question, theme, and optional phone sign-in.',
    langTitle: 'Language & auto-detect',
    langSubtitle: 'Switch languages anytime or detect your Indian state to suggest the local language (coordinates are never stored).',
    detectBtn: 'Detect my location',
    securityTitle: 'Security · Offline PIN & recovery question',
    securitySubtitle: 'Set a 4-digit or 6-digit PIN and a security question to protect your local profile offline.',
    lockNow: 'Lock now',
    removePin: 'Remove PIN',
    setPin: 'Set PIN (4 or 6 digits)',
    confirmPin: 'Confirm PIN',
    securityQ: 'Security question',
    securityA: 'Your answer (hashed on device)',
    saveSecurity: 'Save PIN & question',
    phoneTitle: 'Phone sign-in',
    phoneSubtitle: 'Verify your +91 mobile number anytime to keep your profile tied to your phone.',
    signInPhone: 'Sign in with Phone',
    managePhone: 'Manage phone',
    signOut: 'Sign out',
    appearanceTitle: 'Appearance',
    switchToLight: 'Switch to Light',
    switchToDark: 'Switch to Dark',
    activityTitle: 'Recent activity',
    noActivity: 'Your saved checks, name comparisons, and tracker updates will appear here.',
    dataTitle: 'Your data',
    dataSubtitle: 'Download a copy of your saved profile, checks, and complaints, or erase everything from this device.',
    downloadData: 'Download my data',
    downloaded: 'Downloaded',
    signOutAll: 'Sign out everywhere',
    deleteAccount: 'Delete my account',
    deletePrompt: 'Type DELETE to permanently clear all saved JanSahaay data on this device.',
    confirmDelete: 'Confirm delete',
  },
  homeExtra: {
    emptyChecks: 'No saved payment checks yet. Open Payment Check to estimate delays and keep a record here.',
    mismatchNote: 'Your latest Name Check flagged a mismatch below 85%. It is automatically included inside Payment Check.',
    viewBtn: 'View',
    reviewTracker: 'Review tracker',
  },
  lock: {
    unlockPin: 'Use PIN',
    unlockQuestion: 'Security Q',
    unlockPhone: 'Phone OTP',
    enterPin: 'Enter your 4-digit or 6-digit PIN',
    unlockOffline: 'Unlock offline',
    forgotPin: 'Forgot PIN? Use Security Question',
    typeAnswer: 'Type your saved answer',
    verifyUnlock: 'Verify & Unlock',
    pinError: 'Incorrect PIN. Enter your 4-digit or 6-digit PIN, or use your security question.',
    answerError: 'That answer does not match. Please check spelling and try again.',
  },
};

export const CIVIC_TAB_COPY: Record<CivicLang, CivicTabCopy> = {
  en: EN,
  hi: {
    schemes: {
      subtitle: (n) => `सभी ${n} सरकारी योजनाओं को जानें। आपकी प्रोफाइल से पात्रता अपने आप दिखती है।`,
      profileTitle: 'आपके बारे में (प्रोफाइल बिल्डर)',
      profileSubtitle: 'कोई भी जानकारी बदलें — सभी 15 योजनाएं तुरंत अपडेट होती हैं।',
      searchPlaceholder: '15 योजनाएं खोजें (PM-JAY, SSY, पेंशन…)',
      filterAll: (n) => `सभी (${n})`,
      filterQualify: (n) => `पात्र (${n})`,
      filterNeedInfo: (n) => `जानकारी चाहिए (${n})`,
      filterNotQualify: (n) => `शायद नहीं (${n})`,
      viewDetailsBtn: 'विवरण देखें',
      stillNeededPrefix: 'और जानकारी चाहिए:',
      documentsTitle: 'तैयार रखने वाले दस्तावेज़',
      exclusionsTitle: 'कौन अपात्र है',
      risksTitle: 'सामान्य देरी और सुरक्षा नोट्स',
      applyTitle: 'आवेदन कैसे करें',
      sourcesTitle: 'आधिकारिक स्रोत',
      checkDelayBtn: 'भुगतान देरी जांचें',
      closeLabel: 'बंद करें',
      officialNote: 'आधिकारिक सरकारी पोर्टल नई टैब में खुलेगा। OTP या पिन कभी साझा न करें।',
    },
    profile: {
      step1: '1 · व्यक्तिगत और परिवार',
      step2: '2 · कार्ड और पात्रता जांच',
      step3: '3 · बैंक DBT तैयारी',
      fullName: 'पूरा नाम (बिना अंक)',
      namePlaceholder: 'वैकल्पिक नाम',
      dob: 'जन्म तिथि',
      age: 'या सीधे आयु लिखें',
      gender: 'लिंग',
      maritalStatus: 'वैवाहिक स्थिति',
      area: 'क्षेत्र',
      state: 'राज्य / केंद्र शासित प्रदेश',
      category: 'मुख्य श्रेणी',
      income: 'वार्षिक पारिवारिक आय',
      rationCard: 'राशन कार्ड प्रकार',
      bpl: 'BPL / प्राथमिकता परिवार?',
      widow: 'क्या आप विधवा हैं?',
      disability: '80%+ दिव्यांगता प्रमाणपत्र?',
      farm: 'परिवार के पास खेती की ज़मीन है?',
      tax: 'कोई सदस्य आयकर देता है?',
      govt: 'सरकारी पद या ₹10,000+ पेंशन?',
      work: 'ग्रामीण मजदूरी काम चाहिए?',
      girlChild: '10 वर्ष से कम की बेटी है?',
      pregnant: 'गर्भवती या स्तनपान कराती हैं?',
      student: 'वर्तमान में नामांकित छात्र?',
      unorganized: 'असंगठित कामगार / कारीगर?',
      eshram: 'ई-श्रम कार्ड है?',
      jobCard: 'ग्रामीण जॉब कार्ड है?',
      npci: 'बैंक खाता NPCI आधार-सीडेड है?',
      bankAge: 'बैंक खाते की उम्र',
      choose: 'चुनें',
      yes: 'हाँ',
      no: 'नहीं',
      unsure: 'पक्का नहीं',
      rural: 'ग्रामीण',
      urban: 'शहरी',
    },
    check: {
      title: 'भुगतान जांच',
      subtitle: 'देखें कि भुगतान कितने दिनों से रुका है, संभावित कारण जानें और शिकायत पत्र तैयार करें।',
      schemeLabel: 'योजना',
      appliedDate: 'आवेदन / स्वीकृति तिथि',
      lastPaidDate: 'अंतिम भुगतान तिथि',
      portalStatus: 'पोर्टल स्थिति',
      ekycDone: 'e-KYC / जीवन प्रमाण पूरा है?',
      npciSeeded: 'आधार DBT सीडेड (NPCI)?',
      biometricFailed: 'फिंगरप्रिंट / बायोमेट्रिक हाल ही में फेल हुआ',
      bankInactive: 'बैंक खाता निष्क्रिय, बंद या विलय हो गया',
      delaySummary: 'देरी का सारांश',
      expectedWindow: 'पहली किस्त की अनुमानित अवधि',
      saveCheck: 'जांच सेव करें',
      saved: 'होम पर सेव हुई',
      daysElapsed: 'बीते दिन',
      missedCycles: 'अनुमानित छूटी किस्तें',
      shortfall: 'अनुमानित बकाया',
      inKind: 'अनाज / सुविधा',
      likelyCauses: 'संभावित कारण',
      nextStep: 'अगला कदम',
      npciCheckBtn: 'NPCI बैंक सीडिंग जांचें',
      letterTitle: 'लिखित शिकायत पत्र',
      letterSubtitle: 'अंग्रेज़ी, हिंदी और उड़िया में उपलब्ध। संवेदनशील नंबर अपने आप रोके जाते हैं।',
      yourName: 'आपका नाम',
      refId: 'आवेदन / कार्ड आईडी',
      place: 'गाँव / वार्ड / ब्लॉक',
      district: 'जिला',
      extraNotes: 'अतिरिक्त नोट (आधार, फ़ोन, खाता, IFSC, PAN न लिखें)',
      copyLetter: 'पत्र कॉपी करें',
      copied: 'कॉपी हो गया',
      printBtn: 'प्रिंट करें',
      trackerTitle: 'मैंने जो शिकायतें भेजीं',
      trackerSubtitle: 'दर्ज शिकायतों और वादा की गई जवाब तारीख पर नज़र रखें।',
      officeLabel: 'कार्यालय / पोर्टल का नाम',
      diaryLabel: 'डायरी / रसीद आईडी',
      sentDate: 'भेजने की तारीख',
      promisedDate: 'जवाब की वादा तारीख',
      addFollowUp: 'फ़ॉलो-अप जोड़ें',
      noComplaints: 'अभी कोई शिकायत दर्ज नहीं है।',
      overdueTag: 'समय सीमा से पार — CPGRAMS पर शिकायत करें',
      resolvedTag: 'सुलझ गया',
      reopenBtn: 'फिर खोलें',
      doneBtn: 'पूर्ण',
    },
    names: {
      title: 'नाम मिलान',
      subtitle: 'चारों दस्तावेज़ों में नाम की वर्तनी मिलाएं। 85% से कम मिलान भुगतान जांच में जुड़ता है।',
      aadhaar: 'आधार कार्ड',
      bank: 'बैंक पासबुक',
      card: 'राशन / जॉब कार्ड',
      scheme: 'योजना रिकॉर्ड',
      hint: 'केवल अक्षर और स्पेस लिखें। आधार, फ़ोन या खाता संख्या न डालें।',
      resultTitle: 'तुलना परिणाम',
      lowestMatch: 'न्यूनतम मिलान',
      threshold: 'समीक्षा सीमा',
      reviewRecommended: 'सुधार की सलाह',
      looksConsistent: 'नाम समान हैं',
      notesLabel: 'नोट्स',
      useInCheckBtn: 'भुगतान जांच में उपयोग करें',
      digitsError: 'नाम में अंक मान्य नहीं हैं। तुलना से पहले अंक हटाएं।',
    },
    guide: {
      title: 'हेल्प डेस्क गाइड',
      subtitle: 'इन 11 चरणों का क्रम से पालन करें। आपके टिक इस डिवाइस पर सेव रहते हैं।',
      chooseScheme: 'योजना चुनें',
      progress: 'प्रगति',
      whereLabel: 'कहाँ जाएं',
      cpgramsTitle: 'CPGRAMS (pgportal.gov.in)',
      rtiTitle: 'सूचना का अधिकार (RTI)',
      openCpgrams: 'CPGRAMS खोलें',
      openRti: 'RTI पोर्टल खोलें',
    },
    ask: {
      subtitle: 'सभी 15 योजनाओं पर सत्यापित ऑफलाइन उत्तर और प्राकृतिक आवाज़ सुविधा।',
      welcome: 'नमस्ते! सभी 15 योजनाओं, भुगतान देरी, नाम मिलान या ठगी सुरक्षा से जुड़ा प्रश्न पूछें। आधार, OTP या खाता संख्या न लिखें।',
      placeholder: 'यहाँ अपना प्रश्न लिखें…',
    },
    scam: {
      title: 'स्कैम गार्ड',
      subtitle: 'OTP मांगने, फीस, .apk फाइल और नकली लिंक पहचानने के लिए संदिग्ध संदेश पेस्ट करें।',
      label: 'संदेश या लिंक',
      placeholder: 'SMS, WhatsApp संदेश या लिंक यहाँ पेस्ट करें…',
      checkBtn: 'संदेश जांचें',
      fakeSample: 'नकली लिंक उदाहरण',
      officialSample: 'आधिकारिक उदाहरण',
      whyFlagged: 'क्यों चेताया गया',
      linksFound: 'मिले लिंक',
      officialGov: 'आधिकारिक .gov/.nic',
      suspicious: 'संदिग्ध',
      unverified: 'असत्यापित',
      helplineNote: 'ठगी होने पर तुरंत 1930 पर कॉल करें।',
    },
    account: {
      subtitle: 'अपनी प्रोफाइल, भाषा, ऑफलाइन पिन, थीम और फ़ोन साइन-इन प्रबंधित करें।',
      langTitle: 'भाषा और स्वतः पहचान',
      langSubtitle: 'भाषा कभी भी बदलें या अपने राज्य के अनुसार भाषा सुझाव पाएं।',
      detectBtn: 'मेरा स्थान पहचानें',
      securityTitle: 'सुरक्षा · ऑफलाइन पिन और प्रश्न',
      securitySubtitle: 'बिना OTP के लॉक खोलने के लिए 4 या 6 अंकों का पिन और सुरक्षा प्रश्न सेट करें।',
      lockNow: 'अभी लॉक करें',
      removePin: 'पिन हटाएं',
      setPin: 'पिन सेट करें (4 या 6 अंक)',
      confirmPin: 'पिन की पुष्टि करें',
      securityQ: 'सुरक्षा प्रश्न',
      securityA: 'आपका उत्तर',
      saveSecurity: 'पिन और प्रश्न सेव करें',
      phoneTitle: 'फ़ोन साइन-इन',
      phoneSubtitle: 'अपनी प्रोफाइल को अपने +91 मोबाइल नंबर से जोड़ें।',
      signInPhone: 'फ़ोन से साइन इन करें',
      managePhone: 'फ़ोन प्रबंधित करें',
      signOut: 'साइन आउट',
      appearanceTitle: 'थीम',
      switchToLight: 'लाइट मोड',
      switchToDark: 'डार्क मोड',
      activityTitle: 'हाल की गतिविधि',
      noActivity: 'आपकी जांच और अपडेट यहाँ दिखेंगे।',
      dataTitle: 'आपका डेटा',
      dataSubtitle: 'अपना डेटा डाउनलोड करें या इस डिवाइस से पूरी तरह हटाएं।',
      downloadData: 'डेटा डाउनलोड करें',
      downloaded: 'डाउनलोड हो गया',
      signOutAll: 'हर जगह साइन आउट',
      deleteAccount: 'मेरा खाता हटाएं',
      deletePrompt: 'इस डिवाइस से सारा डेटा हटाने के लिए DELETE लिखें।',
      confirmDelete: 'हटाने की पुष्टि करें',
    },
    homeExtra: {
      emptyChecks: 'अभी कोई सेव की गई जांच नहीं है।',
      mismatchNote: 'नाम मिलान 85% से कम है। यह भुगतान जांच में शामिल है।',
      viewBtn: 'देखें',
      reviewTracker: 'ट्रैकर देखें',
    },
    lock: {
      unlockPin: 'पिन से खोलें',
      unlockQuestion: 'सुरक्षा प्रश्न',
      unlockPhone: 'फ़ोन OTP',
      enterPin: 'अपना 4 या 6 अंकों का पिन डालें',
      unlockOffline: 'ऑफ़लाइन अनलॉक करें',
      forgotPin: 'पिन भूल गए? सुरक्षा प्रश्न का उपयोग करें',
      typeAnswer: 'अपना उत्तर लिखें',
      verifyUnlock: 'जांचें और खोलें',
      pinError: 'गलत पिन। कृपया फिर प्रयास करें।',
      answerError: 'उत्तर मेल नहीं खाया। कृपया फिर जांचें।',
    },
  },
  or: {
    schemes: {
      subtitle: (n) => `ସମସ୍ତ ${n}ଟି ସରକାରୀ ଯୋଜନା ଦେଖନ୍ତୁ। ଆପଣଙ୍କ ପ୍ରୋଫାଇଲ୍ ଅନୁସାରେ ଯୋଗ୍ୟତା ସ୍ୱୟଂ ଦେଖାଯିବ।`,
      profileTitle: 'ଆପଣଙ୍କ ବିଷୟରେ (ପ୍ରୋଫାଇଲ୍ ବିଲ୍ଡର)',
      profileSubtitle: 'କୌଣସି ତଥ୍ୟ ବଦଳାନ୍ତୁ — ସମସ୍ତ 15ଟି ଯୋଜନା ତୁରନ୍ତ ଅପଡେଟ୍ ହେବ।',
      searchPlaceholder: '15ଟି ଯୋଜନା ଖୋଜନ୍ତୁ…',
      filterAll: (n) => `ସମସ୍ତ (${n})`,
      filterQualify: (n) => `ଯୋଗ୍ୟ (${n})`,
      filterNeedInfo: (n) => `ତଥ୍ୟ ଦରକାର (${n})`,
      filterNotQualify: (n) => `ଯୋଗ୍ୟ ନୁହେଁ (${n})`,
      viewDetailsBtn: 'ବିବରଣୀ ଦେଖନ୍ତୁ',
      stillNeededPrefix: 'ଆହୁରି ଦରକାର:',
      documentsTitle: 'ଆବଶ୍ୟକ କାଗଜପତ୍ର',
      exclusionsTitle: 'କିଏ ଅଯୋଗ୍ୟ',
      risksTitle: 'ବିଳମ୍ବ ଓ ସୁରକ୍ଷା ସୂଚନା',
      applyTitle: 'ଆବେଦନ କିପରି କରିବେ',
      sourcesTitle: 'ସରକାରୀ ସ୍ରୋତ',
      checkDelayBtn: 'ପେମେଣ୍ଟ ବିଳମ୍ବ ଯାଞ୍ଚ',
      closeLabel: 'ବନ୍ଦ କରନ୍ତୁ',
      officialNote: 'ସରକାରୀ ସାଇଟ୍ ନୂଆ ଟ୍ୟାବରେ ଖୋଲିବ। OTP ବା ପିନ୍ କେବେ ସେୟାର କରନ୍ତୁ ନାହିଁ।',
    },
    profile: {
      step1: '1 · ବ୍ୟକ୍ତିଗତ ଓ ପରିବାର',
      step2: '2 · କାର୍ଡ ଓ ଯୋଗ୍ୟତା ଯାଞ୍ଚ',
      step3: '3 · ବ୍ୟାଙ୍କ DBT ପ୍ରସ୍ତୁତି',
      fullName: 'ପୂର୍ଣ୍ଣ ନାମ',
      namePlaceholder: 'ନାମ ଲେଖନ୍ତୁ',
      dob: 'ଜନ୍ମ ତାରିଖ',
      age: 'କିମ୍ବା ବୟସ ଲେଖନ୍ତୁ',
      gender: 'ଲିଙ୍ଗ',
      maritalStatus: 'ବୈବାହିକ ସ୍ଥିତି',
      area: 'ଅଞ୍ଚଳ',
      state: 'ରାଜ୍ୟ',
      category: 'ବର୍ଗ',
      income: 'ବାର୍ଷିକ ଆୟ',
      rationCard: 'ରାସନ କାର୍ଡ ପ୍ରକାର',
      bpl: 'BPL ପରିବାର?',
      widow: 'ବିଧବା?',
      disability: '80%+ ଭିନ୍ନକ୍ଷମ?',
      farm: 'ଚାଷଜମି ଅଛି?',
      tax: 'ଆୟକର ଦିଅନ୍ତି?',
      govt: 'ସରକାରୀ ଚାକିରି / ₹10,000+ ପେନସନ?',
      work: 'ଗ୍ରାମୀଣ ମଜୁରୀ କାମ ଦରକାର?',
      girlChild: '10 ବର୍ଷରୁ କମ୍ କନ୍ୟା?',
      pregnant: 'ଗର୍ଭବତୀ ବା ସ୍ତନ୍ୟପାନ?',
      student: 'ଛାତ୍ରଛାତ୍ରୀ?',
      unorganized: 'ଅସଙ୍ଗଠିତ ଶ୍ରମିକ / କାରିଗର?',
      eshram: 'e-Shram କାର୍ଡ ଅଛି?',
      jobCard: 'ଜବ୍ କାର୍ଡ ଅଛି?',
      npci: 'NPCI ଆଧାର ସିଡିଂ ଅଛି?',
      bankAge: 'ବ୍ୟାଙ୍କ ଖାତା ବୟସ',
      choose: 'ବାଛନ୍ତୁ',
      yes: 'ହଁ',
      no: 'ନା',
      unsure: 'ନିଶ୍ଚିତ ନୁହେଁ',
      rural: 'ଗ୍ରାମୀଣ',
      urban: 'ସହରାଞ୍ଚଳ',
    },
    check: {
      title: 'ପେମେଣ୍ଟ ଯାଞ୍ଚ',
      subtitle: 'ପେମେଣ୍ଟ କେତେ ଦିନରୁ ଅଟକିଛି ଦେଖନ୍ତୁ ଓ ଅଭିଯୋଗ ପତ୍ର ପ୍ରସ୍ତୁତ କରନ୍ତୁ।',
      schemeLabel: 'ଯୋଜନା',
      appliedDate: 'ଆବେଦନ ତାରିଖ',
      lastPaidDate: 'ଶେଷ ପେମେଣ୍ଟ ତାରିଖ',
      portalStatus: 'ପୋର୍ଟାଲ ସ୍ଥିତି',
      ekycDone: 'e-KYC ହୋଇଛି?',
      npciSeeded: 'ଆଧାର DBT ସିଡିଂ (NPCI)?',
      biometricFailed: 'ବାୟୋମେଟ୍ରିକ ଫେଲ୍ ହୋଇଛି',
      bankInactive: 'ବ୍ୟାଙ୍କ ଖାତା ନିଷ୍କ୍ରିୟ / ବନ୍ଦ',
      delaySummary: 'ବିଳମ୍ବ ସାରାଂଶ',
      expectedWindow: 'ପ୍ରଥମ ପେମେଣ୍ଟ ସମୟ',
      saveCheck: 'ଯାଞ୍ଚ ସେଭ୍ କରନ୍ତୁ',
      saved: 'ସେଭ୍ ହୋଇଛି',
      daysElapsed: 'ଅତିକ୍ରମ ଦିନ',
      missedCycles: 'ବାକି କିସ୍ତି',
      shortfall: 'ଆନୁମାନିକ ବକେୟା',
      inKind: 'ଖାଦ୍ୟଶସ୍ୟ',
      likelyCauses: 'ସମ୍ଭାବ୍ୟ କାରଣ',
      nextStep: 'ପରବର୍ତ୍ତୀ ପଦକ୍ଷେପ',
      npciCheckBtn: 'NPCI ଯାଞ୍ଚ କରନ୍ତୁ',
      letterTitle: 'ଲିଖିତ ଅଭିଯୋଗ ପତ୍ର',
      letterSubtitle: 'ଇଂରାଜୀ, ହିନ୍ଦୀ ଓ ଓଡ଼ିଆରେ ଉପଲବ୍ଧ।',
      yourName: 'ଆପଣଙ୍କ ନାମ',
      refId: 'ଆବେଦନ / କାର୍ଡ ଆଇଡି',
      place: 'ଗାଁ / ୱାର୍ଡ / ବ୍ଲକ',
      district: 'ଜିଲ୍ଲା',
      extraNotes: 'ଅତିରିକ୍ତ ନୋଟ୍ (ଆଧାର, ଫୋନ୍, ଖାତା ଦିଅନ୍ତୁ ନାହିଁ)',
      copyLetter: 'କପି କରନ୍ତୁ',
      copied: 'କପି ହୋଇଛି',
      printBtn: 'ପ୍ରିଣ୍ଟ',
      trackerTitle: 'ପଠାଇଥିବା ଅଭିଯୋଗ',
      trackerSubtitle: 'ଅଭିଯୋଗ ତାରିଖ ଓ ଉତ୍ତର ତାରିଖ ଟ୍ରାକ୍ କରନ୍ତୁ।',
      officeLabel: 'କାର୍ଯ୍ୟାଳୟ / ପୋର୍ଟାଲ',
      diaryLabel: 'ଡାଏରୀ / ରସିଦ ନମ୍ବର',
      sentDate: 'ପଠାଇବା ତାରିଖ',
      promisedDate: 'ଉତ୍ତର ତାରିଖ',
      addFollowUp: 'ଯୋଡ଼ନ୍ତୁ',
      noComplaints: 'କୌଣସି ଅଭିଯୋଗ ନାହିଁ।',
      overdueTag: 'ତାରିଖ ଅତିକ୍ରମ — CPGRAMS ରେ ଜଣାନ୍ତୁ',
      resolvedTag: 'ସମାଧାନ ହୋଇଛି',
      reopenBtn: 'ପୁନଃ ଖୋଲନ୍ତୁ',
      doneBtn: 'ଶେଷ',
    },
    names: {
      title: 'ନାମ ମିଳାନ',
      subtitle: 'ଚାରୋଟି କାଗଜପତ୍ରରେ ନାମ ବନାନ ଯାଞ୍ଚ କରନ୍ତୁ।',
      aadhaar: 'ଆଧାର କାର୍ଡ',
      bank: 'ବ୍ୟାଙ୍କ ପାସବୁକ୍',
      card: 'ରାସନ / ଜବ୍ କାର୍ଡ',
      scheme: 'ଯୋଜନା ରେକର୍ଡ',
      hint: 'କେବଳ ଅକ୍ଷର ଲେଖନ୍ତୁ। ନମ୍ବର ଦିଅନ୍ତୁ ନାହିଁ।',
      resultTitle: 'ଫଳାଫଳ',
      lowestMatch: 'ସର୍ବନିମ୍ନ ମିଳାନ',
      threshold: 'ସୀମା',
      reviewRecommended: 'ସଂଶୋଧନ ଦରକାର',
      looksConsistent: 'ନାମ ସମାନ ଅଛି',
      notesLabel: 'ଟିପ୍ପଣୀ',
      useInCheckBtn: 'ପେମେଣ୍ଟ ଯାଞ୍ଚରେ ବ୍ୟବହାର କରନ୍ତୁ',
      digitsError: 'ନାମରେ ଅଙ୍କ ଦିଅନ୍ତୁ ନାହିଁ।',
    },
    guide: {
      title: 'ହେଲ୍ପ ଡେସ୍କ ଗାଇଡ୍',
      subtitle: '11ଟି ପଦକ୍ଷେପ କ୍ରମରେ ଅନୁସରଣ କରନ୍ତୁ।',
      chooseScheme: 'ଯୋଜନା ବାଛନ୍ତୁ',
      progress: 'ପ୍ରଗତି',
      whereLabel: 'କେଉଁଠି',
      cpgramsTitle: 'CPGRAMS (pgportal.gov.in)',
      rtiTitle: 'ସୂଚନା ଅଧିକାର (RTI)',
      openCpgrams: 'CPGRAMS ଖୋଲନ୍ତୁ',
      openRti: 'RTI ଖୋଲନ୍ତୁ',
    },
    ask: {
      subtitle: '15ଟି ଯୋଜନା ଉପରେ ଅଫ୍‌ଲାଇନ୍ ଉତ୍ତର ଓ ସ୍ୱର ସୁବିଧା।',
      welcome: 'ନମସ୍କାର! ଯୋଜନା, ପେମେଣ୍ଟ ବିଳମ୍ବ ବା ଠକେଇ ସୁରକ୍ଷା ବିଷୟରେ ପଚାରନ୍ତୁ।',
      placeholder: 'ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ…',
    },
    scam: {
      title: 'ଠକେଇ ସୁରକ୍ଷା',
      subtitle: 'ସନ୍ଦିଗ୍ଧ SMS, WhatsApp କିମ୍ବା ଲିଙ୍କ୍ ଯାଞ୍ଚ କରନ୍ତୁ।',
      label: 'ମେସେଜ୍ ବା ଲିଙ୍କ୍',
      placeholder: 'ଏଠାରେ ପେଷ୍ଟ କରନ୍ତୁ…',
      checkBtn: 'ଯାଞ୍ଚ କରନ୍ତୁ',
      fakeSample: 'ନକଲି ଉଦାହରଣ',
      officialSample: 'ସରକାରୀ ଉଦାହରଣ',
      whyFlagged: 'ସନ୍ଦେହର କାରଣ',
      linksFound: 'ମିଳିଥିବା ଲିଙ୍କ୍',
      officialGov: 'ସରକାରୀ .gov/.nic',
      suspicious: 'ସନ୍ଦିଗ୍ଧ',
      unverified: 'ଅସତ୍ୟାପିତ',
      helplineNote: 'ଠକେଇ ହେଲେ ତୁରନ୍ତ 1930 ରେ କଲ୍ କରନ୍ତୁ।',
    },
    account: {
      subtitle: 'ପ୍ରୋଫାଇଲ୍, ଭାଷା, ଅଫ୍‌ଲାଇନ୍ ପିନ୍ ଓ ଥିମ୍ ପରିଚାଳନା କରନ୍ତୁ।',
      langTitle: 'ଭାଷା ଓ ଚିହ୍ନଟ',
      langSubtitle: 'ଯେକୌଣସି ସମୟରେ ଭାଷା ବଦଳାନ୍ତୁ।',
      detectBtn: 'ମୋ ଅଞ୍ଚଳ ଖୋଜନ୍ତୁ',
      securityTitle: 'ସୁରକ୍ଷା · ପିନ୍ ଓ ପ୍ରଶ୍ନ',
      securitySubtitle: 'ଅଫ୍‌ଲାଇନ୍ ଅନ୍‌ଲକ୍ ପାଇଁ 4/6 ଅଙ୍କ ପିନ୍ ସେଟ୍ କରନ୍ତୁ।',
      lockNow: 'ଲକ୍ କରନ୍ତୁ',
      removePin: 'ପିନ୍ ହଟାନ୍ତୁ',
      setPin: 'ପିନ୍ ସେଟ୍ କରନ୍ତୁ',
      confirmPin: 'ପିନ୍ ପୁଣି ଲେଖନ୍ତୁ',
      securityQ: 'ସୁରକ୍ଷା ପ୍ରଶ୍ନ',
      securityA: 'ଆପଣଙ୍କ ଉତ୍ତର',
      saveSecurity: 'ସେଭ୍ କରନ୍ତୁ',
      phoneTitle: 'ଫୋନ୍ ସାଇନ୍ ଇନ୍',
      phoneSubtitle: '+91 ମୋବାଇଲ୍ ନମ୍ବର ଯୋଡ଼ନ୍ତୁ।',
      signInPhone: 'ଫୋନ୍‌ରେ ସାଇନ୍ ଇନ୍',
      managePhone: 'ଫୋନ୍ ପରିଚାଳନା',
      signOut: 'ସାଇନ୍ ଆଉଟ୍',
      appearanceTitle: 'ଥିମ୍',
      switchToLight: 'ଲାଇଟ୍ ଥିମ୍',
      switchToDark: 'ଡାର୍କ ଥିମ୍',
      activityTitle: 'ସମ୍ପ୍ରତି କାର୍ଯ୍ୟକଳାପ',
      noActivity: 'କୌଣସି କାର୍ଯ୍ୟକଳାପ ନାହିଁ।',
      dataTitle: 'ଆପଣଙ୍କ ତଥ୍ୟ',
      dataSubtitle: 'ଡାଉନଲୋଡ୍ ବା ଡିଲିଟ୍ କରନ୍ତୁ।',
      downloadData: 'ଡାଉନଲୋଡ୍',
      downloaded: 'ହୋଇଗଲା',
      signOutAll: 'ସାଇନ୍ ଆଉଟ୍',
      deleteAccount: 'ଖାତା ହଟାନ୍ତୁ',
      deletePrompt: 'ସବୁ ତଥ୍ୟ ହଟାଇବାକୁ DELETE ଲେଖନ୍ତୁ।',
      confirmDelete: 'ନିଶ୍ଚିତ ହଟାନ୍ତୁ',
    },
    homeExtra: {
      emptyChecks: 'କୌଣସି ପେମେଣ୍ଟ ଯାଞ୍ଚ ନାହିଁ।',
      mismatchNote: 'ନାମ ମିଳାନ 85% ରୁ କମ୍ ଅଛି।',
      viewBtn: 'ଦେଖନ୍ତୁ',
      reviewTracker: 'ଟ୍ରାକର ଦେଖନ୍ତୁ',
    },
    lock: {
      unlockPin: 'ପିନ୍',
      unlockQuestion: 'ସୁରକ୍ଷା ପ୍ରଶ୍ନ',
      unlockPhone: 'ଫୋନ୍ OTP',
      enterPin: '4 ବା 6 ଅଙ୍କ ପିନ୍ ଲେଖନ୍ତୁ',
      unlockOffline: 'ଅନ୍‌ଲକ୍',
      forgotPin: 'ପିନ୍ ଭୁଲିଗଲେ? ପ୍ରଶ୍ନ ବ୍ୟବହାର କରନ୍ତୁ',
      typeAnswer: 'ଉତ୍ତର ଲେଖନ୍ତୁ',
      verifyUnlock: 'ଖୋಲନ୍ତୁ',
      pinError: 'ଭୁଲ ପିନ୍।',
      answerError: 'ଉତ୍ତର ମିଳୁନାହିଁ।',
    },
  },
  kn: {
    schemes: {
      subtitle: (n) => `ಎಲ್ಲಾ ${n} ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ. ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ವಿವರಗಳಿಂದ ಅರ್ಹತೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ತೋರಿಸುತ್ತದೆ.`,
      profileTitle: 'ನಿಮ್ಮ ಬಗ್ಗೆ (ಪ್ರೊಫೈಲ್ ಬಿಲ್ಡರ್)',
      profileSubtitle: 'ಯಾವುದೇ ವಿವರ ಬದಲಾಯಿಸಿ — ಎಲ್ಲಾ 15 ಯೋಜನೆಗಳು ತಕ್ಷಣ ನವೀಕರಣಗೊಳ್ಳುತ್ತವೆ. ಈ ಸಾಧನದಲ್ಲೇ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ.',
      searchPlaceholder: '15 ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ (PM-JAY, SSY, ಪಿಂಚಣಿ…)',
      filterAll: (n) => `ಎಲ್ಲಾ (${n})`,
      filterQualify: (n) => `ಅರ್ಹ (${n})`,
      filterNeedInfo: (n) => `ಮಾಹಿತಿ ಬೇಕು (${n})`,
      filterNotQualify: (n) => `ಇಲ್ಲದಿರಬಹುದು (${n})`,
      viewDetailsBtn: 'ವಿವರ ನೋಡಿ',
      stillNeededPrefix: 'ಇನ್ನೂ ಬೇಕಾದ ವಿವರ:',
      documentsTitle: 'ಸಿದ್ಧವಿರಿಸಿಕೊಳ್ಳಬೇಕಾದ ದಾಖಲೆಗಳು',
      exclusionsTitle: 'ಯಾರು ಅರ್ಹರಲ್ಲ',
      risksTitle: 'ಸಾಮಾನ್ಯ ವಿಳಂಬ ಮತ್ತು ಸುರಕ್ಷತಾ ಸೂಚನೆಗಳು',
      applyTitle: 'ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನ',
      sourcesTitle: 'ಅಧಿಕೃತ ಮೂಲಗಳು',
      checkDelayBtn: 'ಪಾವತಿ ವಿಳಂಬ ಪರಿಶೀಲಿಸಿ',
      closeLabel: 'ಮುಚ್ಚಿ',
      officialNote: 'ಅಧಿಕೃತ ಸರ್ಕಾರಿ ತಾಣ ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ. OTP ಅಥವಾ ಪಿನ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
    },
    profile: {
      step1: '1 · ವೈಯಕ್ತಿಕ ಮತ್ತು ಕುಟುಂಬ ವಿವರ',
      step2: '2 · ಕಾರ್ಡ್‌ಗಳು ಮತ್ತು ಅರ್ಹತೆ ಪರಿಶೀಲನೆ',
      step3: '3 · ಬ್ಯಾಂಕ್ DBT ಸಿದ್ಧತೆ',
      fullName: 'ಪೂರ್ಣ ಹೆಸರು (ಅಂಕೆಗಳಿಲ್ಲದೆ)',
      namePlaceholder: 'ಐಚ್ಛಿಕ ಹೆಸರು',
      dob: 'ಜನ್ಮ ದಿನಾಂಕ (ಐಚ್ಛಿಕ)',
      age: 'ಅಥವಾ ನೇರವಾಗಿ ವಯಸ್ಸು ನಮೂದಿಸಿ',
      gender: 'ಲಿಂಗ',
      maritalStatus: 'ವೈವಾಹಿಕ ಸ್ಥಿತಿ',
      area: 'ಪ್ರದೇಶ',
      state: 'ರಾಜ್ಯ / ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ',
      category: 'ಪ್ರಾಥಮಿಕ ವರ್ಗ',
      income: 'ವಾರ್ಷಿಕ ಕುಟುಂಬ ಆದಾಯ',
      rationCard: 'ಪಡಿತರ ಚೀಟಿ ಪ್ರಕಾರ',
      bpl: 'BPL / ಆದ್ಯತಾ ಕುಟುಂಬವೇ?',
      widow: 'ನೀವು ವಿಧವೆಯೇ?',
      disability: '80%+ ಅಂಗವಿಕಲ ಪ್ರಮಾಣಪತ್ರ ಇದೆಯೇ?',
      farm: 'ಕುಟುಂಬಕ್ಕೆ ಕೃಷಿ ಭೂಮಿ ಇದೆಯೇ?',
      tax: 'ಯಾರಾದರೂ ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿಸುತ್ತಾರೆಯೇ?',
      govt: 'ಸರ್ಕಾರಿ ಹುದ್ದೆ ಅಥವಾ ₹10,000+ ಪಿಂಚಣಿ?',
      work: 'ಗ್ರಾಮೀಣ ಕೂಲಿ ಕೆಲಸ ಬೇಕೇ?',
      girlChild: '10 ವರ್ಷದೊಳಗಿನ ಹೆಣ್ಣು ಮಗುವಿದೆಯೇ?',
      pregnant: 'ಗರ್ಭಿಣಿ ಅಥವಾ ಬಾಣಂತಿಯೇ?',
      student: 'ಪ್ರಸ್ತುತ ವಿದ್ಯಾರ್ಥಿಯೇ?',
      unorganized: 'ಅಸಂಘಟಿತ ಕಾರ್ಮಿಕ / ಕುಶಲಕರ್ಮಿಯೇ?',
      eshram: 'ಇ-ಶ್ರಮ್ ಕಾರ್ಡ್ ಇದೆಯೇ?',
      jobCard: 'ಗ್ರಾಮೀಣ ಜಾಬ್ ಕಾರ್ಡ್ ಇದೆಯೇ?',
      npci: 'ಬ್ಯಾಂಕ್ ಖಾತೆ NPCI ಆಧಾರ್-ಸೀಡೆಡ್ ಆಗಿದೆಯೇ?',
      bankAge: 'ಬ್ಯಾಂಕ್ ಖಾತೆಯ ವಯಸ್ಸು',
      choose: 'ಆಯ್ಕೆಮಾಡಿ',
      yes: 'ಹೌದು',
      no: 'ಇಲ್ಲ',
      unsure: 'ಖಚಿತವಿಲ್ಲ',
      rural: 'ಗ್ರಾಮೀಣ (ಗ್ರಾಮ ಪಂಚಾಯಿತಿ)',
      urban: 'ನಗರ (ಪಟ್ಟಣ / ನಗರ)',
    },
    check: {
      title: 'ಪಾವತಿ ಪರಿಶೀಲನೆ',
      subtitle: 'ಪಾವತಿ ಎಷ್ಟು ದಿನಗಳಿಂದ ಬಾಕಿ ಇದೆ, ಸಂಭವನೀಯ ಕಾರಣಗಳು ಮತ್ತು ಲಿಖಿತ ದೂರು ಪತ್ರವನ್ನು ಇಲ್ಲಿ ಪಡೆಯಿರಿ.',
      schemeLabel: 'ಯೋಜನೆ',
      appliedDate: 'ಅರ್ಜಿ / ಅನುಮೋದನೆ ದಿನಾಂಕ',
      lastPaidDate: 'ಕೊನೆಯ ಪಾವತಿ ದಿನಾಂಕ',
      portalStatus: 'ಪೋರ್ಟಲ್ ಸ್ಥಿತಿ',
      ekycDone: 'e-KYC / ಜೀವಿತ ಪ್ರಮಾಣ ಪೂರ್ಣವೇ?',
      npciSeeded: 'ಆಧಾರ್ DBT ಸೀಡೆಡ್ (NPCI)?',
      biometricFailed: 'ಬೆರಳಚ್ಚು / ಬಯೋಮೆಟ್ರಿಕ್ ವಿಫಲವಾಗಿದೆ',
      bankInactive: 'ಬ್ಯಾಂಕ್ ಖಾತೆ ನಿಷ್ಕ್ರಿಯ, ಮುಚ್ಚಿದೆ ಅಥವಾ ವಿಲೀನವಾಗಿದೆ',
      delaySummary: 'ವಿಳಂಬ ಸಾರಾಂಶ',
      expectedWindow: 'ಮೊದಲ ಪಾವತಿ ನಿರೀಕ್ಷಿತ ಅವಧಿ',
      saveCheck: 'ಪರಿಶೀಲನೆ ಉಳಿಸಿ',
      saved: 'ಮುಖಪುಟದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ',
      daysElapsed: 'ಕಳೆದ ದಿನಗಳು',
      missedCycles: 'ಅಂದಾಜು ಬಾಕಿ ಕಂತುಗಳು',
      shortfall: 'ಅಂದಾಜು ಕೊರತೆ',
      inKind: 'ಧಾನ್ಯ / ಸೇವೆ',
      likelyCauses: 'ಸಂಭವನೀಯ ಕಾರಣಗಳು',
      nextStep: 'ಮುಂದಿನ ಕ್ರಮ',
      npciCheckBtn: 'NPCI ಬ್ಯಾಂಕ್ ಸೀಡಿಂಗ್ ಪರಿಶೀಲಿಸಿ',
      letterTitle: 'ಲಿಖಿತ ದೂರು ಪತ್ರ',
      letterSubtitle: 'ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ ಮತ್ತು ಒಡಿಯಾ ಭಾಷೆಗಳಲ್ಲಿ ಲಭ್ಯ. ಖಾಸಗಿ ಸಂಖ್ಯೆಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ತಡೆಯುತ್ತದೆ.',
      yourName: 'ನಿಮ್ಮ ಹೆಸರು',
      refId: 'ಅರ್ಜಿ / ಕಾರ್ಡ್ ಸಂಖ್ಯೆ',
      place: 'ಗ್ರಾಮ / ವಾರ್ಡ್ / ಬ್ಲಾಕ್',
      district: 'ಜಿಲ್ಲೆ',
      extraNotes: 'ಹೆಚ್ಚುವರಿ ಟಿಪ್ಪಣಿ (ಆಧಾರ್, ಫೋನ್, ಖಾತೆ, IFSC, PAN ಬೇಡ)',
      copyLetter: 'ಪತ್ರ ಕಾಪಿ ಮಾಡಿ',
      copied: 'ಕಾಪಿ ಆಯಿತು',
      printBtn: 'ಪ್ರಿಂಟ್',
      trackerTitle: 'ನಾನು ಕಳುಹಿಸಿದ ದೂರುಗಳು',
      trackerSubtitle: 'ಸಲ್ಲಿಸಿದ ದೂರುಗಳು ಮತ್ತು ಉತ್ತರದ ದಿನಾಂಕಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.',
      officeLabel: 'ಸಲ್ಲಿಸಿದ ಕಚೇರಿ / ಪೋರ್ಟಲ್',
      diaryLabel: 'ಡೈರಿ / ರಸೀದಿ ಸಂಖ್ಯೆ',
      sentDate: 'ಕಳುಹಿಸಿದ ದಿನಾಂಕ',
      promisedDate: 'ಉತ್ತರ ನೀಡಬೇಕಾದ ದಿನಾಂಕ',
      addFollowUp: 'ಅನುಸರಣೆ ಸೇರಿಸಿ',
      noComplaints: 'ಇನ್ನೂ ಯಾವುದೇ ದೂರು ದಾಖಲಾಗಿಲ್ಲ.',
      overdueTag: 'ಅವಧಿ ಮೀರಿದೆ — CPGRAMS ನಲ್ಲಿ ದೂರು ನೀಡಿ',
      resolvedTag: 'ಪರಿಹರಿಸಲಾಗಿದೆ',
      reopenBtn: 'ಮತ್ತೆ ತೆರೆಯಿರಿ',
      doneBtn: 'ಪೂರ್ಣ',
    },
    names: {
      title: 'ಹೆಸರು ಹೋಲಿಕೆ',
      subtitle: 'ನಾಲ್ಕು ದಾಖಲೆಗಳಲ್ಲಿ ನಿಮ್ಮ ಹೆಸರಿನ ಅಕ್ಷರ ವಿನ್ಯಾಸವನ್ನು ಹೋಲಿಸಿ. 85% ಕ್ಕಿಂತ ಕಡಿಮೆ ಇದ್ದರೆ ಪಾವತಿ ಪರಿಶೀಲನೆಗೆ ಕಳುಹಿಸುತ್ತದೆ.',
      aadhaar: 'ಆಧಾರ್ ಕಾರ್ಡ್',
      bank: 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್',
      card: 'ಪಡಿತರ / ಜಾಬ್ ಕಾರ್ಡ್',
      scheme: 'ಯೋಜನೆ ದಾಖಲೆ',
      hint: 'ಅಕ್ಷರಗಳು ಮತ್ತು ಸ್ಪೇಸ್ ಮಾತ್ರ ನಮೂದಿಸಿ. ಆಧಾರ್, ಫೋನ್ ಅಥವಾ ಖಾತೆ ಸಂಖ್ಯೆ ಬೇಡ.',
      resultTitle: 'ಹೋಲಿಕೆ ಫಲಿತಾಂಶ',
      lowestMatch: 'ಕನಿಷ್ಠ ಹೊಂದಾಣಿಕೆ',
      threshold: 'ಪರಿಶೀಲನಾ ಮಿತಿ',
      reviewRecommended: 'ತಿದ್ದುಪಡಿ ಸೂಚಿಸಲಾಗಿದೆ',
      looksConsistent: 'ಹೆಸರು ಹೊಂದಾಣಿಕೆಯಾಗಿದೆ',
      notesLabel: 'ಟಿಪ್ಪಣಿಗಳು',
      useInCheckBtn: 'ಪಾವತಿ ಪರಿಶೀಲನೆಯಲ್ಲಿ ಬಳಸಿ',
      digitsError: 'ಹೆಸರಿನ ಜಾಗದಲ್ಲಿ ಅಂಕೆಗಳನ್ನು ಬಳಸುವಂತಿಲ್ಲ.',
    },
    guide: {
      title: 'ಸಹಾಯ ಕೇಂದ್ರ ಮಾರ್ಗದರ್ಶಿ',
      subtitle: 'ಈ 11 ಹಂತಗಳನ್ನು ಕ್ರಮವಾಗಿ ಅನುಸರಿಸಿ. ನಿಮ್ಮ ಟಿಕ್‌ಗಳು ಈ ಸಾಧನದಲ್ಲೇ ಉಳಿಯುತ್ತವೆ.',
      chooseScheme: 'ಯೋಜನೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      progress: 'ಪ್ರಗತಿ',
      whereLabel: 'ಎಲ್ಲಿ',
      cpgramsTitle: 'CPGRAMS (pgportal.gov.in)',
      rtiTitle: 'ಮಾಹಿತಿ ಹಕ್ಕು (RTI)',
      openCpgrams: 'CPGRAMS ತೆರೆಯಿರಿ',
      openRti: 'RTI ಆನ್‌ಲೈನ್ ತೆರೆಯಿರಿ',
    },
    ask: {
      subtitle: 'ಎಲ್ಲಾ 15 ಯೋಜನೆಗಳ ಕುರಿತು ಆಫ್‌ಲೈನ್ ಉತ್ತರಗಳು ಮತ್ತು ಧ್ವನಿ ಪ್ಲೇಬ್ಯಾಕ್.',
      welcome: 'ನಮಸ್ಕಾರ! 15 ಯೋಜನೆಗಳು, ಪಾವತಿ ವಿಳಂಬ, ಹೆಸರು ಹೋಲಿಕೆ ಅಥವಾ ವಂಚನೆ ಸುರಕ್ಷತೆ ಬಗ್ಗೆ ಕೇಳಿ. ಆಧಾರ್, OTP ಅಥವಾ ಬ್ಯಾಂಕ್ ಸಂಖ್ಯೆ ನೀಡಬೇಡಿ.',
      placeholder: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಟೈಪ್ ಮಾಡಿ…',
    },
    scam: {
      title: 'ವಂಚನೆ ರಕ್ಷಣೆ',
      subtitle: 'OTP, ಶುಲ್ಕ, .apk ಫೈಲ್ ಮತ್ತು ನಕಲಿ ಲಿಂಕ್‌ಗಳನ್ನು ಪತ್ತೆಹಚ್ಚಲು ಸಂಶಯಾಸ್ಪದ SMS ಅಥವಾ WhatsApp ಸಂದೇಶವನ್ನು ಪೇಸ್ಟ್ ಮಾಡಿ.',
      label: 'ಸಂದೇಶ ಅಥವಾ ಲಿಂಕ್',
      placeholder: 'SMS, WhatsApp ಸಂದೇಶ ಅಥವಾ ಲಿಂಕ್ ಇಲ್ಲಿ ಪೇಸ್ಟ್ ಮಾಡಿ…',
      checkBtn: 'ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ',
      fakeSample: 'ನಕಲಿ ಲಿಂಕ್ ಉದಾಹರಣೆ',
      officialSample: 'ಅಧಿಕೃತ ಉದಾಹರಣೆ',
      whyFlagged: 'ಎಚ್ಚರಿಕೆಯ ಕಾರಣಗಳು',
      linksFound: 'ಸಿಕ್ಕಿರುವ ಲಿಂಕ್‌ಗಳು',
      officialGov: 'ಅಧಿಕೃತ .gov/.nic',
      suspicious: 'ಸಂಶಯಾಸ್ಪದ',
      unverified: 'ಪರಿಶೀಲಿಸಲಾಗಿಲ್ಲ',
      helplineNote: 'ವಂಚನೆ ನಡೆದಿದ್ದರೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ.',
    },
    account: {
      subtitle: 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್, ಭಾಷೆ, ಆಫ್‌ಲೈನ್ ಪಿನ್, ಥೀಮ್ ಮತ್ತು ಫೋನ್ ಸೈನ್-ಇನ್ ನಿರ್ವಹಿಸಿ.',
      langTitle: 'ಭಾಷೆ ಮತ್ತು ಸ್ವಯಂ ಪತ್ತೆ',
      langSubtitle: 'ಭಾಷೆಯನ್ನು ಯಾವಾಗ ಬೇಕಾದರೂ ಬದಲಾಯಿಸಿ ಅಥವಾ ರಾಜ್ಯದ ಆಧಾರದ ಮೇಲೆ ಸ್ಥಳೀಯ ಭಾಷೆ ಪತ್ತೆಹಚ್ಚಿ.',
      detectBtn: 'ನನ್ನ ಸ್ಥಳ ಪತ್ತೆಹಚ್ಚಿ',
      securityTitle: 'ಸುರಕ್ಷತೆ · ಆಫ್‌ಲೈನ್ ಪಿನ್ ಮತ್ತು ಪ್ರಶ್ನೆ',
      securitySubtitle: 'OTP ಇಲ್ಲದೆ ಲಾಕ್ ತೆರೆಯಲು 4 ಅಥವಾ 6 ಅಂಕಿಯ ಪಿನ್ ಮತ್ತು ಭದ್ರತಾ ಪ್ರಶ್ನೆ ಹೊಂದಿಸಿ.',
      lockNow: 'ಈಗ ಲಾಕ್ ಮಾಡಿ',
      removePin: 'ಪಿನ್ ತೆಗೆಯಿರಿ',
      setPin: 'ಪಿನ್ ಹೊಂದಿಸಿ (4 ಅಥವಾ 6 ಅಂಕಿ)',
      confirmPin: 'ಪಿನ್ ದೃಢೀಕರಿಸಿ',
      securityQ: 'ಭದ್ರತಾ ಪ್ರಶ್ನೆ',
      securityA: 'ನಿಮ್ಮ ಉತ್ತರ',
      saveSecurity: 'ಪಿನ್ ಮತ್ತು ಪ್ರಶ್ನೆ ಉಳಿಸಿ',
      phoneTitle: 'ಫೋನ್ ಸೈನ್-ಇನ್',
      phoneSubtitle: 'ನಿಮ್ಮ +91 ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯೊಂದಿಗೆ ಪ್ರೊಫೈಲ್ ಪರಿಶೀಲಿಸಿ.',
      signInPhone: 'ಫೋನ್ ಮೂಲಕ ಸೈನ್ ಇನ್',
      managePhone: 'ಫೋನ್ ನಿರ್ವಹಿಸಿ',
      signOut: 'ಸೈನ್ ಔಟ್',
      appearanceTitle: 'ಥೀಮ್',
      switchToLight: 'ಲೈಟ್ ಮೋಡ್',
      switchToDark: 'ಡಾರ್ಕ್ ಮೋಡ್',
      activityTitle: 'ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆ',
      noActivity: 'ನಿಮ್ಮ ಪರಿಶೀಲನೆಗಳು ಮತ್ತು ನವೀಕರಣಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.',
      dataTitle: 'ನಿಮ್ಮ ಡೇಟಾ',
      dataSubtitle: 'ನಿಮ್ಮ ಡೇಟಾವನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಈ ಸಾಧನದಿಂದ ಅಳಿಸಿ.',
      downloadData: 'ಡೇಟಾ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
      downloaded: 'ಡೌನ್‌ಲೋಡ್ ಆಯಿತು',
      signOutAll: 'ಎಲ್ಲೆಡೆ ಸೈನ್ ಔಟ್',
      deleteAccount: 'ನನ್ನ ಖಾತೆ ಅಳಿಸಿ',
      deletePrompt: 'ಎಲ್ಲಾ ಡೇಟಾ ಅಳಿಸಲು DELETE ಎಂದು ಟೈಪ್ ಮಾಡಿ.',
      confirmDelete: 'ಅಳಿಸಲು ದೃಢೀಕರಿಸಿ',
    },
    homeExtra: {
      emptyChecks: 'ಇನ್ನೂ ಯಾವುದೇ ಪಾವತಿ ಪರಿಶೀಲನೆ ಉಳಿಸಿಲ್ಲ. ಪಾವತಿ ಪರಿಶೀಲನೆ ತೆರೆದು ವಿಳಂಬ ಅಂದಾಜಿಸಿ.',
      mismatchNote: 'ಹೆಸರು ಹೋಲಿಕೆಯಲ್ಲಿ 85% ಕ್ಕಿಂತ ಕಡಿಮೆ ಹೊಂದಾಣಿಕೆ ಕಂಡುಬಂದಿದೆ.',
      viewBtn: 'ನೋಡಿ',
      reviewTracker: 'ಟ್ರ್ಯಾಕರ್ ನೋಡಿ',
    },
    lock: {
      unlockPin: 'ಪಿನ್ ಬಳಸಿ',
      unlockQuestion: 'ಭದ್ರತಾ ಪ್ರಶ್ನೆ',
      unlockPhone: 'ಫೋನ್ OTP',
      enterPin: 'ನಿಮ್ಮ 4 ಅಥವಾ 6 ಅಂಕಿಯ ಪಿನ್ ನಮೂದಿಸಿ',
      unlockOffline: 'ಆಫ್‌ಲೈನ್ ಅನ್‌ಲಾಕ್',
      forgotPin: 'ಪಿನ್ ಮರೆತಿದ್ದೀರಾ? ಭದ್ರತಾ ಪ್ರಶ್ನೆ ಬಳಸಿ',
      typeAnswer: 'ನಿಮ್ಮ ಉತ್ತರ ಬರೆಯಿರಿ',
      verifyUnlock: 'ಪರಿಶೀಲಿಸಿ ತೆರೆಯಿರಿ',
      pinError: 'ತಪ್ಪಾದ ಪಿನ್. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      answerError: 'ಉತ್ತರ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.',
    },
  },
  ta: {
    schemes: {
      subtitle: (n) => `அனைத்து ${n} அரசு நலத்திட்டங்களையும் பார்க்கவும். உங்கள் சுயவிவரத்தின் அடிப்படையில் தகுதி தானாகக் காட்டப்படும்.`,
      profileTitle: 'உங்களைப் பற்றி (சுயவிவர உருவாக்கி)',
      profileSubtitle: 'எந்த விவரத்தையும் மாற்றவும் — அனைத்து 15 திட்டங்களும் உடனே புதுப்பிக்கப்படும்.',
      searchPlaceholder: '15 திட்டங்களைத் தேடுங்கள்…',
      filterAll: (n) => `அனைத்தும் (${n})`,
      filterQualify: (n) => `தகுதி (${n})`,
      filterNeedInfo: (n) => `விவரம் தேவை (${n})`,
      filterNotQualify: (n) => `இல்லாமல் இருக்கலாம் (${n})`,
      viewDetailsBtn: 'விவரம் காண்க',
      stillNeededPrefix: 'மேலும் தேவை:',
      documentsTitle: 'தேவையான ஆவணங்கள்',
      exclusionsTitle: 'தகுதியற்றவர்கள்',
      risksTitle: 'தாமதம் & பாதுகாப்பு குறிப்புகள்',
      applyTitle: 'விண்ணப்பிக்கும் முறை',
      sourcesTitle: 'அதிகாரப்பூர்வ ஆதாரங்கள்',
      checkDelayBtn: 'கட்டண தாமதத்தை சரிபார்க்கவும்',
      closeLabel: 'மூடு',
      officialNote: 'அதிகாரப்பூர்வ அரசு தளம் புதிய தாவலில் திறக்கும். OTP அல்லது PIN பகிர வேண்டாம்.',
    },
    profile: { ...EN.profile, step1: '1 · தனிப்பட்ட & குடும்ப விவரம்', step2: '2 · அட்டைகள் & தகுதி', step3: '3 · வங்கி DBT தயார்நிலை', choose: 'தேர்வு', yes: 'ஆம்', no: 'இல்லை', unsure: 'உறுதியில்லை', rural: 'ஊரகம்', urban: 'நகரம்' },
    check: { ...EN.check, title: 'கட்டண சரிபார்ப்பு', subtitle: 'தாமத நாட்கள், காரணங்கள் மற்றும் புகார் கடிதத்தைத் தயாரிக்கவும்.', saveCheck: 'சேமி', saved: 'சேமிக்கப்பட்டது', daysElapsed: 'கடந்த நாட்கள்', missedCycles: 'விடுபட்ட தவணைகள்', shortfall: 'மதிப்பிடப்பட்ட நிலுவை', likelyCauses: 'சாத்தியமான காரணங்கள்', nextStep: 'அடுத்த படி', letterTitle: 'எழுத்துப்பூர்வ புகார் கடிதம்', copyLetter: 'நகலெடு', copied: 'நகலெடுக்கப்பட்டது', printBtn: 'அச்சிடு', trackerTitle: 'அனுப்பிய புகார்கள்', addFollowUp: 'சேர்', noComplaints: 'புகார்கள் இல்லை.', resolvedTag: 'தீர்க்கப்பட்டது', doneBtn: 'முடிந்தது' },
    names: { ...EN.names, title: 'பெயர் சரிபார்ப்பு', aadhaar: 'ஆதார் அட்டை', bank: 'வங்கி பாஸ்புக்', card: 'ரேஷன் / வேலை அட்டை', scheme: 'திட்டப் பதிவு', resultTitle: 'ஒப்பீட்டு முடிவு', useInCheckBtn: 'கட்டண சரிபார்ப்பில் பயன்படுத்து' },
    guide: { ...EN.guide, title: 'உதவி மைய வழிகாட்டி', chooseScheme: 'திட்டத்தைத் தேர்ந்தெடு', progress: 'முன்னேற்றம்', whereLabel: 'எங்கே', openCpgrams: 'CPGRAMS திற', openRti: 'RTI திற' },
    ask: { subtitle: '15 திட்டங்களுக்கான ஆஃப்லைன் பதில்கள் மற்றும் குரல் வாசிப்பு.', welcome: 'வணக்கம்! 15 திட்டங்கள், கட்டண தாமதம் அல்லது மோசடி பாதுகாப்பு குறித்து கேளுங்கள். ஆதார், OTP, வங்கி எண் வேண்டாம்.', placeholder: 'உங்கள் கேள்வியை எழுதுங்கள்…' },
    scam: { ...EN.scam, title: 'மோசடி பாதுகாப்பு', checkBtn: 'செய்தியைச் சரிபார்', fakeSample: 'போலி மாதிரி', officialSample: 'அதிகாரப்பூர்வ மாதிரி', whyFlagged: 'எச்சரிக்கை காரணங்கள்', linksFound: 'இணைப்புகள்', helplineNote: 'மோசடி நடந்தால் உடனே 1930 அழைக்கவும்.' },
    account: { ...EN.account, langTitle: 'மொழி & கண்டறிதல்', detectBtn: 'இருப்பிடம் கண்டறி', securityTitle: 'பாதுகாப்பு · பின் & கேள்வி', lockNow: 'பூட்டு', removePin: 'பின் நீக்கு', saveSecurity: 'சேமி', signInPhone: 'தொலைபேசியில் உள்நுழை', signOut: 'வெளியேறு', appearanceTitle: 'தோற்றம்', switchToLight: 'ஒளி தீம்', switchToDark: 'இருண்ட தீம்', activityTitle: 'சமீபத்திய செயல்பாடு', dataTitle: 'உங்கள் தரவு', downloadData: 'பதிவிறக்கு', deleteAccount: 'கணக்கை நீக்கு' },
    homeExtra: { emptyChecks: 'சேமிக்கப்பட்ட சரிபார்ப்புகள் இல்லை.', mismatchNote: 'பெயர் பொருத்தம் 85% க்கு கீழ் உள்ளது.', viewBtn: 'காண்க', reviewTracker: 'டிராக்கர்' },
    lock: { unlockPin: 'பின்', unlockQuestion: 'பாதுகாப்பு கேள்வி', unlockPhone: 'தொலைபேசி OTP', enterPin: '4 அல்லது 6 இலக்க பின்', unlockOffline: 'திற', forgotPin: 'பின் மறந்ததா?', typeAnswer: 'பதிலை எழுது', verifyUnlock: 'சரிபார்த்து திற', pinError: 'தவறான பின்.', answerError: 'பதில் பொருந்தவில்லை.' },
  },
  te: {
    schemes: {
      subtitle: (n) => `మొత్తం ${n} ప్రభుత్వ సంక్షేమ పథకాలను చూడండి. మీ ప్రొఫైల్ ఆధారంగా అర్హత స్వయంచాలకంగా కనిపిస్తుంది.`,
      profileTitle: 'మీ గురించి (ప్రొఫైల్ బిల్డర్)',
      profileSubtitle: 'ఏ వివరమైనా మార్చండి — అన్ని 15 పథకాలు వెంటనే అప్‌డేట్ అవుతాయి.',
      searchPlaceholder: '15 పథకాలను వెతకండి…',
      filterAll: (n) => `అన్నీ (${n})`,
      filterQualify: (n) => `అర్హులు (${n})`,
      filterNeedInfo: (n) => `వివరాలు కావాలి (${n})`,
      filterNotQualify: (n) => `కాకపోవచ్చు (${n})`,
      viewDetailsBtn: 'వివరాలు చూడండి',
      stillNeededPrefix: 'ఇంకా కావాలి:',
      documentsTitle: 'అవసరమైన పత్రాలు',
      exclusionsTitle: 'అర్హత లేనివారు',
      risksTitle: 'ఆలస్యం & భద్రతా గమనికలు',
      applyTitle: 'దరఖాస్తు విధానం',
      sourcesTitle: 'అధికారిక వనరులు',
      checkDelayBtn: 'చెల్లింపు ఆలస్యం తనిఖీ',
      closeLabel: 'మూసివేయి',
      officialNote: 'అధికారిక ప్రభుత్వ సైట్ కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది. OTP లేదా PIN పంచవద్దు.',
    },
    profile: { ...EN.profile, step1: '1 · వ్యక్తిగత & కుటుంబ వివరాలు', step2: '2 · కార్డులు & అర్హత', step3: '3 · బ్యాంక్ DBT సిద్ధత', choose: 'ఎంచుకోండి', yes: 'అవును', no: 'కాదు', unsure: 'ఖచ్చితంగా తెలియదు', rural: 'గ్రామీణ', urban: 'పట్టణ' },
    check: { ...EN.check, title: 'చెల్లింపు తనిఖీ', subtitle: 'ఆలస్య రోజులు, కారణాలు మరియు ఫిర్యాదు లేఖను సిద్ధం చేయండి.', saveCheck: 'సేవ్ చేయి', saved: 'సేవ్ అయింది', daysElapsed: 'గడిచిన రోజులు', missedCycles: 'మిస్ అయిన విడతలు', shortfall: 'అంచనా బకాయి', likelyCauses: 'కారణాలు', nextStep: 'తదుపరి దశ', letterTitle: 'రాతపూర్వక ఫిర్యాదు లేఖ', copyLetter: 'కాపీ', copied: 'కాపీ అయింది', printBtn: 'ప్రింట్', trackerTitle: 'నేను పంపిన ఫిర్యాదులు', addFollowUp: 'జోడించు', noComplaints: 'ఫిర్యాదులు లేవు.', resolvedTag: 'పరిష్కారమైంది', doneBtn: 'పూర్తి' },
    names: { ...EN.names, title: 'పేరు తనిఖీ', aadhaar: 'ఆధార్ కార్డు', bank: 'బ్యాంక్ పాస్‌బుక్', card: 'రేషన్ / జాబ్ కార్డు', scheme: 'పథకం రికార్డు', resultTitle: 'పోలిక ఫలితం', useInCheckBtn: 'చెల్లింపు తనిఖీలో వాడండి' },
    guide: { ...EN.guide, title: 'హెల్ప్ డెస్క్ గైడ్', chooseScheme: 'పథకాన్ని ఎంచుకోండి', progress: 'పురోగతి', whereLabel: 'ఎక్కడ', openCpgrams: 'CPGRAMS తెరవండి', openRti: 'RTI తెరవండి' },
    ask: { subtitle: '15 పథకాలపై ఆఫ్‌లైన్ సమాధానాలు మరియు వాయిస్ ప్లేబ్యాక్.', welcome: 'నమస్కారం! 15 పథకాలు, చెల్లింపు ఆలస్యం లేదా మోసాల గురించి అడగండి. ఆధార్, OTP, బ్యాంక్ సంఖ్య ఇవ్వవద్దు.', placeholder: 'మీ ప్రశ్న టైప్ చేయండి…' },
    scam: { ...EN.scam, title: 'మోసం రక్షణ', checkBtn: 'సందేశం తనిఖీ', fakeSample: 'నకిలీ ఉదాహరణ', officialSample: 'అధికారిక ఉదాహరణ', whyFlagged: 'హెచ్చరిక కారణాలు', linksFound: 'లింకులు', helplineNote: 'మోసం జరిగితే వెంటనే 1930 కు కాల్ చేయండి.' },
    account: { ...EN.account, langTitle: 'భాష & గుర్తింపు', detectBtn: 'స్థానం గుర్తించు', securityTitle: 'భద్రత · పిన్ & ప్రశ్న', lockNow: 'లాక్ చేయి', removePin: 'పిన్ తొలగించు', saveSecurity: 'సేవ్ చేయి', signInPhone: 'ఫోన్‌తో సైన్ ఇన్', signOut: 'సైన్ అవుట్', appearanceTitle: 'థీమ్', switchToLight: 'లైట్ థీమ్', switchToDark: 'డార్క్ థీమ్', activityTitle: 'ఇటీవలి కార్యకలాపం', dataTitle: 'మీ డేటా', downloadData: 'డౌన్‌లోడ్', deleteAccount: 'ఖాతా తొలగించు' },
    homeExtra: { emptyChecks: 'సేవ్ చేసిన తనిఖీలు లేవు.', mismatchNote: 'పేరు సరిపోలిక 85% కంటే తక్కువ ఉంది.', viewBtn: 'చూడండి', reviewTracker: 'ట్రాకర్' },
    lock: { unlockPin: 'పిన్', unlockQuestion: 'భద్రతా ప్రశ్న', unlockPhone: 'ఫోన్ OTP', enterPin: '4 లేదా 6 అంకెల పిన్', unlockOffline: 'అన్‌లాక్', forgotPin: 'పిన్ మర్చిపోయారా?', typeAnswer: 'సమాధానం రాయండి', verifyUnlock: 'ధృవీకరించి తెరవండి', pinError: 'తప్పు పిన్.', answerError: 'సమాధానం సరిపోలలేదు.' },
  },
  mr: {
    schemes: {
      subtitle: (n) => `सर्व ${n} सरकारी योजना पहा. तुमच्या प्रोफाइलनुसार पात्रता आपोआप दिसते.`,
      profileTitle: 'तुमच्याबद्दल (प्रोफाइल बिल्डर)',
      profileSubtitle: 'कोणतीही माहिती बदला — सर्व 15 योजना लगेच अद्ययावत होतात.',
      searchPlaceholder: '15 योजना शोधा…',
      filterAll: (n) => `सर्व (${n})`,
      filterQualify: (n) => `पात्र (${n})`,
      filterNeedInfo: (n) => `माहिती हवी (${n})`,
      filterNotQualify: (n) => `कदाचित नाही (${n})`,
      viewDetailsBtn: 'तपशील पहा',
      stillNeededPrefix: 'अजून हवे:',
      documentsTitle: 'आवश्यक कागदपत्रे',
      exclusionsTitle: 'कोण अपात्र आहे',
      risksTitle: 'विलंब व सुरक्षा टिपा',
      applyTitle: 'अर्ज कसा करावा',
      sourcesTitle: 'अधिकृत स्रोत',
      checkDelayBtn: 'पेमेंट विलंब तपासा',
      closeLabel: 'बंद करा',
      officialNote: 'अधिकृत सरकारी वेबसाइट नवीन टॅबमध्ये उघडेल. OTP किंवा PIN शेअर करू नका.',
    },
    profile: { ...EN.profile, step1: '1 · वैयक्तिक व कौटुंबिक माहिती', step2: '2 · कार्ड व पात्रता', step3: '3 · बँक DBT तयारी', choose: 'निवडा', yes: 'होय', no: 'नाही', unsure: 'खात्री नाही', rural: 'ग्रामीण', urban: 'शहरी' },
    check: { ...EN.check, title: 'पेमेंट तपासणी', subtitle: 'विलंबाचे दिवस, कारणे आणि तक्रार पत्र तयार करा.', saveCheck: 'जतन करा', saved: 'जतन झाले', daysElapsed: 'गेलेले दिवस', missedCycles: 'थकीत हप्ते', shortfall: 'अंदाजे थकबाकी', likelyCauses: 'संभाव्य कारणे', nextStep: 'पुढचे पाऊल', letterTitle: 'लेखी तक्रार पत्र', copyLetter: 'कॉपी करा', copied: 'कॉपी झाले', printBtn: 'प्रिंट', trackerTitle: 'मी पाठवलेल्या तक्रारी', addFollowUp: 'जोडा', noComplaints: 'कोणतीही तक्रार नाही.', resolvedTag: 'सुटले', doneBtn: 'पूर्ण' },
    names: { ...EN.names, title: 'नाव तपासणी', aadhaar: 'आधार कार्ड', bank: 'बँक पासबुक', card: 'रेशन / जॉब कार्ड', scheme: 'योजना नोंद', resultTitle: 'तुलना निकाल', useInCheckBtn: 'पेमेंट तपासणीत वापरा' },
    guide: { ...EN.guide, title: 'हेल्प डेस्क मार्गदर्शक', chooseScheme: 'योजना निवडा', progress: 'प्रगती', whereLabel: 'कुठे', openCpgrams: 'CPGRAMS उघडा', openRti: 'RTI उघडा' },
    ask: { subtitle: 'सर्व 15 योजनांवर ऑफलाइन उत्तरे आणि आवाज वाचन.', welcome: 'नमस्कार! योजना, पेमेंट विलंब किंवा फसवणूक सुरक्षेबद्दल विचारा. आधार, OTP, बँक क्रमांक देऊ नका.', placeholder: 'तुमचा प्रश्न टाइप करा…' },
    scam: { ...EN.scam, title: 'फसवणूक सुरक्षा', checkBtn: 'संदेश तपासा', fakeSample: 'बनावट नमुना', officialSample: 'अधिकृत नमुना', whyFlagged: 'धोक्याची कारणे', linksFound: 'लिंक', helplineNote: 'फसवणूक झाल्यास लगेच 1930 वर कॉल करा.' },
    account: { ...EN.account, langTitle: 'भाषा व ओळख', detectBtn: 'स्थान ओळखा', securityTitle: 'सुरक्षा · पिन व प्रश्न', lockNow: 'लॉक करा', removePin: 'पिन काढा', saveSecurity: 'जतन करा', signInPhone: 'फोनद्वारे साइन इन', signOut: 'साइन आउट', appearanceTitle: 'थीम', switchToLight: 'लाइट थीम', switchToDark: 'डार्क थीम', activityTitle: 'अलीकडील घडामोडी', dataTitle: 'तुमचा डेटा', downloadData: 'डाउनलोड', deleteAccount: 'खाते हटवा' },
    homeExtra: { emptyChecks: 'कोणतीही तपासणी जतन नाही.', mismatchNote: 'नाव जुळणी 85% पेक्षा कमी आहे.', viewBtn: 'पहा', reviewTracker: 'ट्रॅकर' },
    lock: { unlockPin: 'पिन', unlockQuestion: 'सुरक्षा प्रश्न', unlockPhone: 'फोन OTP', enterPin: '4 किंवा 6 अंकी पिन', unlockOffline: 'उघडा', forgotPin: 'पिन विसरलात?', typeAnswer: 'उत्तर लिहा', verifyUnlock: 'तपासून उघडा', pinError: 'चुकीचा पिन.', answerError: 'उत्तर जुळले नाही.' },
  },
  bn: {
    schemes: {
      subtitle: (n) => `সকল ${n}টি সরকারি প্রকল্প দেখুন। আপনার প্রোফাইল অনুযায়ী যোগ্যতা স্বয়ংক্রিয়ভাবে দেখানো হবে।`,
      profileTitle: 'আপনার সম্পর্কে (প্রোফাইল বিল্ডার)',
      profileSubtitle: 'যেকোনো তথ্য পরিবর্তন করুন — সব ১৫টি প্রকল্প সাথে সাথে আপডেট হবে।',
      searchPlaceholder: '১৫টি প্রকল্প খুঁজুন…',
      filterAll: (n) => `সব (${n})`,
      filterQualify: (n) => `যোগ্য (${n})`,
      filterNeedInfo: (n) => `তথ্য প্রয়োজন (${n})`,
      filterNotQualify: (n) => `যোগ্য নয় (${n})`,
      viewDetailsBtn: 'বিস্তারিত দেখুন',
      stillNeededPrefix: 'আরও প্রয়োজন:',
      documentsTitle: 'প্রয়োজনীয় নথিপত্র',
      exclusionsTitle: 'যারা অযোগ্য',
      risksTitle: 'বিলম্ব ও নিরাপত্তা তথ্য',
      applyTitle: 'আবেদনের নিয়ম',
      sourcesTitle: 'সরকারি উৎস',
      checkDelayBtn: 'পেমেন্ট বিলম্ব যাচাই',
      closeLabel: 'বন্ধ করুন',
      officialNote: 'সরকারি ওয়েবসাইট নতুন ট্যাবে খুলবে। OTP বা PIN কখনো শেয়ার করবেন না।',
    },
    profile: { ...EN.profile, step1: '1 · ব্যক্তিগত ও পারিবারিক তথ্য', step2: '2 · কার্ড ও যোগ্যতা', step3: '3 · ব্যাংক DBT প্রস্তুতি', choose: 'বাছাই করুন', yes: 'হ্যাঁ', no: 'না', unsure: 'নিশ্চিত নই', rural: 'গ্রামীণ', urban: 'শহুরে' },
    check: { ...EN.check, title: 'পেমেন্ট যাচাই', subtitle: 'বিলম্বের দিন, কারণ ও অভিযোগপত্র তৈরি করুন।', saveCheck: 'সেভ করুন', saved: 'সেভ হয়েছে', daysElapsed: 'অতিবাহিত দিন', missedCycles: 'বকেয়া কিস্তি', shortfall: 'আনুমানিক বকেয়া', likelyCauses: 'সম্ভাব্য কারণ', nextStep: 'পরবর্তী পদক্ষেপ', letterTitle: 'লিখিত অভিযোগপত্র', copyLetter: 'কপি করুন', copied: 'কপি হয়েছে', printBtn: 'প্রিন্ট', trackerTitle: 'পাঠানো অভিযোগ', addFollowUp: 'যোগ করুন', noComplaints: 'কোনো অভিযোগ নেই।', resolvedTag: 'সমাধান হয়েছে', doneBtn: 'সম্পন্ন' },
    names: { ...EN.names, title: 'নাম যাচাই', aadhaar: 'আধার কার্ড', bank: 'ব্যাংক পাসবুক', card: 'রেশন / জব কার্ড', scheme: 'প্রকল্প রেকর্ড', resultTitle: 'তুলনার ফলাফল', useInCheckBtn: 'পেমেন্ট যাচাইয়ে ব্যবহার করুন' },
    guide: { ...EN.guide, title: 'হেল্প ডেস্ক গাইড', chooseScheme: 'প্রকল্প বাছাই করুন', progress: 'অগ্রগতি', whereLabel: 'কোথায়', openCpgrams: 'CPGRAMS খুলুন', openRti: 'RTI খুলুন' },
    ask: { subtitle: 'সব ১৫টি প্রকল্পে অফলাইন উত্তর ও কণ্ঠস্বর সুবিধা।', welcome: 'নমস্কার! প্রকল্প, পেমেন্ট বিলম্ব বা প্রতারণা নিরাপত্তা সম্পর্কে জিজ্ঞাসা করুন। আধার, OTP বা ব্যাংক নম্বর দেবেন না।', placeholder: 'আপনার প্রশ্ন লিখুন…' },
    scam: { ...EN.scam, title: 'প্রতারণা সুরক্ষা', checkBtn: 'বার্তা যাচাই করুন', fakeSample: 'ভুয়া নমুনা', officialSample: 'সরকারি নমুনা', whyFlagged: 'সতর্কতার কারণ', linksFound: 'লিংক', helplineNote: 'প্রতারণার শিকার হলে অবিলম্বে 1930 নম্বরে কল করুন।' },
    account: { ...EN.account, langTitle: 'ভাষা ও শনাক্তকরণ', detectBtn: 'অবস্থান শনাক্ত করুন', securityTitle: 'নিরাপত্তা · পিন ও প্রশ্ন', lockNow: 'লক করুন', removePin: 'পিন সরান', saveSecurity: 'সেভ করুন', signInPhone: 'ফোনে সাইন ইন', signOut: 'সাইন আউট', appearanceTitle: 'থিম', switchToLight: 'লাইট থিম', switchToDark: 'ডার্ক থিম', activityTitle: 'সাম্প্রতিক কার্যক্রম', dataTitle: 'আপনার ডেটা', downloadData: 'ডাউনলোড', deleteAccount: 'অ্যাকাউন্ট মুছুন' },
    homeExtra: { emptyChecks: 'কোনো যাচাই সেভ করা নেই।', mismatchNote: 'নামের মিল ৮৫%-এর নিচে।', viewBtn: 'দেখুন', reviewTracker: 'ট্র্যাকার' },
    lock: { unlockPin: 'পিন', unlockQuestion: 'নিরাপত্তা প্রশ্ন', unlockPhone: 'ফোন OTP', enterPin: '৪ বা ৬ সংখ্যার পিন', unlockOffline: 'আনলক', forgotPin: 'পিন ভুলে গেছেন?', typeAnswer: 'উত্তর লিখুন', verifyUnlock: 'যাচাই করে খুলুন', pinError: 'ভুল পিন।', answerError: 'উত্তর মেলেনি।' },
  },
};

export function getCivicTabCopy(lang: CivicLang): CivicTabCopy {
  return CIVIC_TAB_COPY[lang] ?? EN;
}
