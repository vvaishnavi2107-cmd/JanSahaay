import type { LangCode } from './data/langMeta';
import {
  LOCATION_AND_VAULT_COPY,
  type LocationGateCopy,
  type PortalUiCopy,
  type VaultRecoveryCopy,
} from './data/locationAndVaultCopy';
import { EXTRA_LANG_COPY } from './i18nExtra';

export interface BaseAppCopy {
  brand: string;
  tagline: string;
  privacyLine: string;
  splash: {
    skip: string;
    kicker1: string;
    kicker2: string;
    kicker3: string;
    body: string;
    enterBtn: string;
    opening: string;
    chooseLang: string;
    loadingLangs: string;
    foot1: string;
    foot2: string;
  };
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
  voice: {
    listen: string;
    stop: string;
    noVoice: string;
  };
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
    saving: string;
    savedToast: string;
    copyReportBtn: string;
    copied: string;
    savedAt: string;
    schemeDetailsToggle: string;
    nameLabel: string;
    namePlaceholder: string;
    dobLabel: string;
    ageLabel: string;
    yearsUnit: string;
    stateLabel: string;
    categoryLabel: string;
    incomeLabel: string;
    rationLabel: string;
    genderLabel: string;
    maritalLabel: string;
    npciLabel: string;
    bankAgeLabel: string;
    categories: {
      women_children: string;
      student: string;
      pensioner: string;
      labourer: string;
      general: string;
    };
    incomes: {
      below_1l: string;
      '1l_to_2_5l': string;
      '2_5l_to_5l': string;
      '5l_to_8l': string;
      above_8l: string;
    };
    rations: {
      aay: string;
      phh_bpl: string;
      apl: string;
      none: string;
    };
    genders: {
      female: string;
      male: string;
      other: string;
      prefer_not: string;
    };
    maritals: {
      single: string;
      married: string;
      widowed: string;
      separated: string;
      na: string;
    };
    npciOptions: {
      confirmed: string;
      unsure: string;
      not_seeded: string;
    };
    bankAgeOptions: {
      under_6m: string;
      '6m_to_2y': string;
      over_2y: string;
      unsure: string;
    };
    checks: {
      girlChild: string;
      pregnant: string;
      student: string;
      worker: string;
      eshram: string;
      jobCard: string;
    };
  };
  schemes: {
    title: string;
    subtitle: string;
    refreshBtn: string;
    filterMatched: string;
    filterAll: string;
    matchedBadge: string;
    whoLabel: string;
    risksToggle: string;
    planToggle: string;
    when: string;
    how: string;
    where: string;
    emptyNote: string;
    loading: string;
  };
  payment: {
    title: string;
    subtitle: string;
    schemeLabel: string;
    schemePlaceholder: string;
    appDateLabel: string;
    amountLabel: string;
    receivedLabel: string;
    missedLabel: string;
    creditDateLabel: string;
    creditDatePlaceholder: string;
    smsLabel: string;
    smsPlaceholder: string;
    newAcctCheck: string;
    dormantCheck: string;
    runBtn: string;
    checking: string;
    riskPrefix: string;
    riskLabels: {
      high: string;
      medium: string;
      low: string;
    };
    downloadCardBtn: string;
    ladderTitle: string;
    historyTitle: string;
    noHistory: string;
    historyMeta: string;
  };
  scam: {
    title: string;
    subtitle: string;
    inputLabel: string;
    placeholder: string;
    scanBtn: string;
    scanning: string;
    clearBtn: string;
    linkReportLabel: string;
    previewLabel: string;
    historyTitle: string;
    noHistory: string;
    redactedNotice: string;
    verdictSafe: string;
    verdictWarn: string;
    verdictBad: string;
    presetLabels: {
      kyc: string;
      upi: string;
      dbt: string;
      pension: string;
      apk: string;
    };
  };
  chat: {
    title: string;
    subtitle: string;
    welcome: string;
    placeholder: string;
    sendBtn: string;
    clearBtn: string;
    sensitiveCleared: string;
    abstainReply: string;
    you: string;
    assistant: string;
  };
}

export interface AppCopy extends BaseAppCopy {
  locationGate?: LocationGateCopy;
  vaultRecovery?: VaultRecoveryCopy;
  portalUi?: PortalUiCopy;
}

export interface ResolvedAppCopy extends BaseAppCopy {
  locationGate: LocationGateCopy;
  vaultRecovery: VaultRecoveryCopy;
  portalUi: PortalUiCopy;
}

export const CORE_LANG_COPY: Pick<Record<LangCode, AppCopy>, 'en' | 'hi' | 'kn' | 'te' | 'ta'> = {
  en: {
    brand: 'JanSahaay',
    tagline: 'Bridging the gap in Direct Benefit Transfer',
    privacyLine: 'Hybrid private vault · Never enter Aadhaar, PAN, bank account, IFSC, OTP, PIN, or CVV',
    splash: {
      skip: 'Skip',
      kicker1: 'Offline-Ready',
      kicker2: '10 languages',
      kicker3: 'Hybrid API · Private',
      body: 'Match government DBT schemes, diagnose missing payments, and inspect suspicious messages privately on your device.',
      enterBtn: 'Continue to Vault',
      opening: 'Opening vault...',
      chooseLang: 'Choose language',
      loadingLangs: 'Loading languages...',
      foot1: 'IndexedDB local vault',
      foot2: 'Service worker ready',
    },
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
    voice: {
      listen: 'Listen',
      stop: 'Stop',
      noVoice: 'Voice pack not installed on this device',
    },
    lock: {
      setupTitle: 'Create your local vault',
      setupSub: 'Save this random 6-digit code. Only its SHA-256 hash is kept on this device.',
      unlockTitle: 'Unlock local vault',
      unlockSub: 'Enter your 6-digit code to access your saved profile and check history.',
      notice: 'No SMS server used — this code locks your profile locally on this device only.',
      savedConfirm: 'I have noted this code',
      enterBtn: 'Save & Open JanSahaay',
      unlockBtn: 'Unlock Vault',
      unlocking: 'Unlocking vault...',
      resetBtn: 'Reset Local Vault',
      resetConfirmTitle: 'Clear all local data?',
      resetConfirmBody: 'This permanently deletes your profile, payment checks, scam scans, and lock code.',
      cancel: 'Cancel',
      confirmReset: 'Yes, reset vault',
      wrongCode: 'That 6-digit code does not match. Try again or reset the vault.',
      codeLabel: '6-digit access code',
    },
    profile: {
      title: 'My Profile',
      subtitle: 'Stored privately on this device to match Indian DBT schemes.',
      safetyWarn: 'Never enter Aadhaar, PAN, bank account number, IFSC, OTP, PIN, or CVV.',
      saveBtn: 'Save Profile Locally',
      saving: 'Saving...',
      savedToast: 'Profile saved to local device vault.',
      copyReportBtn: 'Copy Safe Profile Report',
      copied: 'Copied safe report',
      savedAt: 'Saved locally:',
      schemeDetailsToggle: 'Scheme-Specific Details',
      nameLabel: 'Display Name',
      namePlaceholder: 'e.g. Sunita Devi',
      dobLabel: 'Date of Birth',
      ageLabel: 'Age',
      yearsUnit: 'years',
      stateLabel: 'State / UT',
      categoryLabel: 'Category',
      incomeLabel: 'Annual Household Income',
      rationLabel: 'Ration Card Type',
      genderLabel: 'Gender',
      maritalLabel: 'Marital Status',
      npciLabel: 'NPCI DBT Seeding Status',
      bankAgeLabel: 'Primary Bank Account Age',
      categories: {
        women_children: 'Women & Children',
        student: 'Student',
        pensioner: 'Pensioner',
        labourer: 'Labourer',
        general: 'General',
      },
      incomes: {
        below_1l: 'Below ₹1,00,000',
        '1l_to_2_5l': '₹1 – ₹2.5 Lakh',
        '2_5l_to_5l': '₹2.5 – ₹5 Lakh',
        '5l_to_8l': '₹5 – ₹8 Lakh',
        above_8l: 'Above ₹8 Lakh',
      },
      rations: {
        aay: 'AAY (Antyodaya)',
        phh_bpl: 'PHH / BPL',
        apl: 'APL',
        none: 'No Ration Card',
      },
      genders: {
        female: 'Female',
        male: 'Male',
        other: 'Other',
        prefer_not: 'Prefer not to say',
      },
      maritals: {
        single: 'Single',
        married: 'Married',
        widowed: 'Widowed',
        separated: 'Separated',
        na: 'N/A',
      },
      npciOptions: {
        confirmed: 'Confirmed Active',
        unsure: 'Not Sure',
        not_seeded: 'Not Seeded',
      },
      bankAgeOptions: {
        under_6m: 'Under 6 months (New)',
        '6m_to_2y': '6 months – 2 years',
        over_2y: 'Over 2 years',
        unsure: 'Unsure',
      },
      checks: {
        girlChild: 'Girl child under age 10',
        pregnant: 'Pregnant or lactating mother',
        student: 'Currently enrolled student',
        worker: 'Unorganized sector worker',
        eshram: 'Has e-Shram card',
        jobCard: 'Has MGNREGA job card',
      },
    },
    schemes: {
      title: 'Eligible Schemes',
      subtitle: 'Offline matches from 10 major Indian DBT schemes.',
      refreshBtn: 'Re-check Matches',
      filterMatched: 'Matched',
      filterAll: 'All 10 Schemes',
      matchedBadge: 'Match',
      whoLabel: 'Who it is for:',
      risksToggle: 'Common Risks & Pitfalls',
      planToggle: 'Step-by-Step Plan (When / How / Where)',
      when: 'When',
      how: 'How',
      where: 'Where',
      emptyNote: 'Save your profile for tailored matches, or browse all 10 schemes.',
      loading: 'Matching schemes locally...',
    },
    payment: {
      title: 'Payment Status',
      subtitle: 'Find why a DBT credit is delayed and download a CSC / Bank Action Card.',
      schemeLabel: 'Scheme Name',
      schemePlaceholder: 'e.g. PMMVY / Pension / Scholarship',
      appDateLabel: 'Application Date',
      amountLabel: 'Expected Amount (₹)',
      receivedLabel: 'Installments Received',
      missedLabel: 'Installments Missed',
      creditDateLabel: 'Usual Credit Date',
      creditDatePlaceholder: 'e.g. 5th – 10th of month',
      smsLabel: 'Error or Status SMS (sensitive IDs stripped automatically)',
      smsPlaceholder: 'Paste DBT rejection or hold SMS text here...',
      newAcctCheck: 'Opened a new bank account or did e-KYC recently',
      dormantCheck: 'Account may be dormant or missing re-KYC',
      runBtn: 'Run Diagnostic Check',
      checking: 'Analyzing payment signals...',
      riskPrefix: 'Risk:',
      riskLabels: { high: 'HIGH', medium: 'MEDIUM', low: 'LOW' },
      downloadCardBtn: 'Download Action Card (PNG)',
      ladderTitle: 'Escalation Ladder',
      historyTitle: 'Past Checks',
      noHistory: 'No saved payment checks yet.',
      historyMeta: 'received / missed',
    },
    scam: {
      title: 'Scam Shield',
      subtitle: 'Check fake KYC, UPI collect traps, DBT refund links, and APK scams offline.',
      inputLabel: 'Suspicious SMS, WhatsApp text, or link',
      placeholder: 'Paste a suspicious message or link to inspect safely...',
      scanBtn: 'Scan Message',
      scanning: 'Scanning message locally...',
      clearBtn: 'Clear',
      linkReportLabel: 'Non-Clickable Link Report',
      previewLabel: 'Redacted Preview Saved Locally',
      historyTitle: 'Recent Redacted Scans',
      noHistory: 'No past scans saved on this device.',
      redactedNotice: 'Sensitive numbers stripped before saving.',
      verdictSafe: 'Likely Safe',
      verdictWarn: 'Suspicious',
      verdictBad: 'High Scam Risk',
      presetLabels: {
        kyc: 'Fake KYC SMS',
        upi: 'UPI Collect Trap',
        dbt: 'Fake DBT Refund',
        pension: 'Pension Call',
        apk: '.APK Loan',
      },
    },
    chat: {
      title: 'Help Chatbot',
      subtitle: 'Offline answers on NPCI mapping, stuck payments, and scam safety.',
      welcome: 'Ask about NPCI DBT mapping, missed payments, Annexure-I forms, or suspicious SMS links. Sensitive IDs are cleared immediately.',
      placeholder: 'Type your DBT or safety question...',
      sendBtn: 'Ask',
      clearBtn: 'Clear Chat',
      sensitiveCleared: 'Sensitive details (Aadhaar, PAN, IFSC, bank account, OTP, PIN, or CVV) were cleared immediately and never stored.',
      abstainReply: 'I can answer offline questions about NPCI DBT mapping, missed payments, Annexure-I forms, pension life certificates, KYC/UPI scams, and 1930.',
      you: 'You',
      assistant: 'JanSahaay Guide',
    },
  },
  hi: {
    brand: 'JanSahaay',
    tagline: 'डायरेक्ट बेनिफिट ट्रांसफर में भरोसेमंद सेतु',
    privacyLine: 'हाइब्रिड निजी वॉल्ट · आधार, पैन, बैंक खाता, आईएफएससी, ओटीपी, पिन या सीवीवी कभी न डालें',
    splash: {
      skip: 'छोड़ें',
      kicker1: 'ऑफलाइन तैयार',
      kicker2: '10 भाषाएं',
      kicker3: 'हाइब्रिड एपीआई · निजी',
      body: 'सरकारी डीबीटी योजनाओं का मिलान करें, रुके भुगतान की जांच करें और संदिग्ध संदेश अपने डिवाइस पर सुरक्षित परखें।',
      enterBtn: 'वॉल्ट में आगे बढ़ें',
      opening: 'वॉल्ट खुल रहा है...',
      chooseLang: 'भाषा चुनें',
      loadingLangs: 'भाषाएं लोड हो रही हैं...',
      foot1: 'लोकल IndexedDB वॉल्ट',
      foot2: 'ऑफलाइन तैयार',
    },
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
    voice: {
      listen: 'सुनें',
      stop: 'रोकें',
      noVoice: 'इस डिवाइस पर इस भाषा की आवाज़ उपलब्ध नहीं है',
    },
    lock: {
      setupTitle: 'अपना लोकल वॉल्ट बनाएं',
      setupSub: 'इस 6 अंकों के कोड को लिखकर रख लें। डिवाइस पर केवल इसका हैश सेव होगा।',
      unlockTitle: 'लोकल वॉल्ट खोलें',
      unlockSub: 'अपनी सेव प्रोफाइल और जांच इतिहास देखने के लिए 6 अंकों का कोड डालें।',
      notice: 'कोई एसएमएस सर्वर उपयोग नहीं होता — यह कोड केवल इसी डिवाइस पर आपकी प्रोफाइल लॉक करता है।',
      savedConfirm: 'मैंने यह कोड लिख लिया है',
      enterBtn: 'सेव करें और खोलें',
      unlockBtn: 'वॉल्ट खोलें',
      unlocking: 'वॉल्ट खुल रहा है...',
      resetBtn: 'लोकल वॉल्ट रीसेट करें',
      resetConfirmTitle: 'सभी लोकल डेटा मिटाएं?',
      resetConfirmBody: 'इससे प्रोफाइल, भुगतान जांच, स्कैम इतिहास और लॉक कोड स्थायी रूप से मिट जाएंगे।',
      cancel: 'रद्द करें',
      confirmReset: 'हां, रीसेट करें',
      wrongCode: 'यह 6 अंकों का कोड मेल नहीं खाता। दोबारा प्रयास करें या वॉल्ट रीसेट करें।',
      codeLabel: '6 अंकों का कोड',
    },
    profile: {
      title: 'मेरी प्रोफाइल',
      subtitle: 'डीबीटी योजनाओं से मिलान के लिए डेटा केवल आपके डिवाइस में रहता है।',
      safetyWarn: 'आधार, पैन, बैंक खाता, आईएफएससी, ओटीपी, पिन या सीवीवी कभी दर्ज न करें।',
      saveBtn: 'प्रोफाइल सेव करें',
      saving: 'सेव हो रहा है...',
      savedToast: 'प्रोफाइल लोकल डिवाइस वॉल्ट में सेव हो गई।',
      copyReportBtn: 'सुरक्षित रिपोर्ट कॉपी करें',
      copied: 'रिपोर्ट कॉपी हो गई',
      savedAt: 'सेव तिथि:',
      schemeDetailsToggle: 'योजना-विशिष्ट विवरण',
      nameLabel: 'नाम (प्रदर्शन नाम)',
      namePlaceholder: 'जैसे: सुनीता देवी',
      dobLabel: 'जन्म तिथि',
      ageLabel: 'आयु',
      yearsUnit: 'वर्ष',
      stateLabel: 'राज्य / केंद्र शासित प्रदेश',
      categoryLabel: 'श्रेणी',
      incomeLabel: 'वार्षिक पारिवारिक आय',
      rationLabel: 'राशन कार्ड प्रकार',
      genderLabel: 'लिंग',
      maritalLabel: 'वैवाहिक स्थिति',
      npciLabel: 'एनपीसीआई डीबीटी सीडिंग स्थिति',
      bankAgeLabel: 'मुख्य बैंक खाते की आयु',
      categories: {
        women_children: 'महिलाएं एवं बच्चे',
        student: 'छात्र',
        pensioner: 'पेंशनर',
        labourer: 'श्रमिक',
        general: 'सामान्य',
      },
      incomes: {
        below_1l: '₹1 लाख से कम',
        '1l_to_2_5l': '₹1 – ₹2.5 लाख',
        '2_5l_to_5l': '₹2.5 – ₹5 लाख',
        '5l_to_8l': '₹5 – ₹8 लाख',
        above_8l: '₹8 लाख से अधिक',
      },
      rations: {
        aay: 'एएवाई (अंत्योदय)',
        phh_bpl: 'पीएचएच / बीपीएल',
        apl: 'एपीएल',
        none: 'राशन कार्ड नहीं',
      },
      genders: {
        female: 'महिला',
        male: 'पुरुष',
        other: 'अन्य',
        prefer_not: 'बताना नहीं चाहते',
      },
      maritals: {
        single: 'अविवाहित',
        married: 'विवाहित',
        widowed: 'विधवा / विधुर',
        separated: 'अलग',
        na: 'लागू नहीं',
      },
      npciOptions: {
        confirmed: 'सक्रिय / सुनिश्चित',
        unsure: 'पक्का पता नहीं',
        not_seeded: 'सीड नहीं है',
      },
      bankAgeOptions: {
        under_6m: '6 महीने से कम (नया)',
        '6m_to_2y': '6 महीने – 2 वर्ष',
        over_2y: '2 वर्ष से अधिक',
        unsure: 'अनिश्चित',
      },
      checks: {
        girlChild: '10 वर्ष से कम आयु की बालिका',
        pregnant: 'गर्भवती या स्तनपान कराने वाली माता',
        student: 'वर्तमान में नामांकित छात्र',
        worker: 'असंगठित क्षेत्र के श्रमिक',
        eshram: 'ई-श्रम कार्ड उपलब्ध है',
        jobCard: 'मनरेगा जॉब कार्ड उपलब्ध है',
      },
    },
    schemes: {
      title: 'पात्र योजनाएं',
      subtitle: '10 प्रमुख भारतीय डीबीटी योजनाओं से ऑफलाइन मिलान।',
      refreshBtn: 'दोबारा मिलान करें',
      filterMatched: 'पात्र',
      filterAll: 'सभी 10 योजनाएं',
      matchedBadge: 'मिलान',
      whoLabel: 'किसके लिए:',
      risksToggle: 'सामान्य जोखिम व सावधानियां',
      planToggle: 'आवेदन की योजना (कब / कैसे / कहां)',
      when: 'कब',
      how: 'कैसे',
      where: 'कहां',
      emptyNote: 'व्यक्तिगत मिलान के लिए प्रोफाइल सेव करें या सभी 10 योजनाएं देखें।',
      loading: 'योजनाओं का मिलान हो रहा है...',
    },
    payment: {
      title: 'भुगतान स्थिति',
      subtitle: 'डीबीटी किश्त रुकने का कारण जांचें और बैंक एक्शन कार्ड डाउनलोड करें।',
      schemeLabel: 'योजना का नाम',
      schemePlaceholder: 'जैसे: मातृ वंदना / पेंशन / छात्रवृत्ति',
      appDateLabel: 'आवेदन तिथि',
      amountLabel: 'अपेक्षित राशि (₹)',
      receivedLabel: 'मिली हुई किश्तें',
      missedLabel: 'छूटी हुई किश्तें',
      creditDateLabel: 'सामान्य क्रेडिट तिथि',
      creditDatePlaceholder: 'जैसे: महीने की 5–10 तारीख',
      smsLabel: 'त्रुटि एसएमएस (संवेदनशील नंबर स्वतः हट जाएंगे)',
      smsPlaceholder: 'डीबीटी भुगतान अस्वीकृति संदेश यहां पेस्ट करें...',
      newAcctCheck: 'हाल में नया बैंक खाता खुलवाया या ई-केवाईसी कराई',
      dormantCheck: 'खाता निष्क्रिय या री-केवाईसी लंबित हो सकता है',
      runBtn: 'जांच शुरू करें',
      checking: 'भुगतान संकेतों की जांच हो रही है...',
      riskPrefix: 'जोखिम:',
      riskLabels: { high: 'उच्च', medium: 'मध्यम', low: 'कम' },
      downloadCardBtn: 'एक्शन कार्ड (PNG) डाउनलोड करें',
      ladderTitle: 'शिकायत के चरण',
      historyTitle: 'पिछली जांचें',
      noHistory: 'अभी तक कोई जांच सेव नहीं है।',
      historyMeta: 'प्राप्त / छूटी',
    },
    scam: {
      title: 'स्कैम शील्ड',
      subtitle: 'फर्जी केवाईसी, यूपीआई ट्रैप, डीबीटी रिफंड लिंक व एपीके धोखाधड़ी ऑफलाइन जांचें।',
      inputLabel: 'संदिग्ध संदेश या लिंक',
      placeholder: 'जांच के लिए संदिग्ध संदेश या लिंक यहां पेस्ट करें...',
      scanBtn: 'संदेश जांचें',
      scanning: 'संदेश की जांच हो रही है...',
      clearBtn: 'साफ करें',
      linkReportLabel: 'गैर-क्लिक लिंक रिपोर्ट',
      previewLabel: 'सुरक्षित सहेजा गया अंश',
      historyTitle: 'हाल की सुरक्षित जांचें',
      noHistory: 'अभी तक कोई जांच सेव नहीं है।',
      redactedNotice: 'सेव करने से पहले संवेदनशील संख्याएं हटा दी गईं।',
      verdictSafe: 'संभवतः सुरक्षित',
      verdictWarn: 'संदिग्ध',
      verdictBad: 'उच्च धोखाधड़ी जोखिम',
      presetLabels: {
        kyc: 'फर्जी केवाईसी',
        upi: 'यूपीआई पिन ट्रैप',
        dbt: 'फर्जी डीबीटी रिफंड',
        pension: 'पेंशन कॉल',
        apk: 'एपीके लोन',
      },
    },
    chat: {
      title: 'सहायता चैट',
      subtitle: 'एनपीसीआई मैपिंग, रुके भुगतान और धोखाधड़ी सुरक्षा पर ऑफलाइन सहायता।',
      welcome: 'एनपीसीआई डीबीटी मैपिंग, रुके भुगतान, Annexure-I फॉर्म या संदिग्ध लिंक के बारे में पूछें। संवेदनशील नंबर तुरंत हटा दिए जाते हैं।',
      placeholder: 'अपना डीबीटी या सुरक्षा प्रश्न लिखें...',
      sendBtn: 'पूछें',
      clearBtn: 'चैट साफ करें',
      sensitiveCleared: 'संवेदनशील जानकारी (आधार, पैन, आईएफएससी, बैंक खाता, ओटीपी, पिन या सीवीवी) तुरंत हटा दी गई।',
      abstainReply: 'मैं एनपीसीआई मैपिंग, रुके भुगतान, Annexure-I, जीवन प्रमाण पत्र, केवाईसी/यूपीआई ठगी और 1930 हेल्पलाइन से जुड़े प्रश्नों का उत्तर दे सकता हूं।',
      you: 'आप',
      assistant: 'JanSahaay गाइड',
    },
  },
  kn: {
    brand: 'JanSahaay',
    tagline: 'ನೇರ ಲಾಭ ವರ್ಗಾವಣೆಯ ಅಂತರವನ್ನು ಕಡಿಮೆ ಮಾಡುವ ಸೇತುವೆ',
    privacyLine: 'ಹೈಬ್ರಿಡ್ ಖಾಸಗಿ ವಾಲ್ಟ್ · ಆಧಾರ್, ಪ್ಯಾನ್, ಬ್ಯಾಂಕ್ ಖಾತೆ, ಐಎಫ್‌ಎಸ್‌ಸಿ, ಓಟಿಪಿ, ಪಿನ್ ಅಥವಾ ಸಿವಿವಿ ನಮೂದಿಸಬೇಡಿ',
    splash: {
      skip: 'ಬಿಟ್ಟುಬಿಡಿ',
      kicker1: 'ಆಫ್‌ಲೈನ್ ಸಿದ್ಧ',
      kicker2: '10 ಭಾಷೆಗಳು',
      kicker3: 'ಹೈಬ್ರಿಡ್ API · ಖಾಸಗಿ',
      body: 'ಸರ್ಕಾರಿ ಡಿಬಿಟಿ ಯೋಜನೆಗಳನ್ನು ಹೋಲಿಸಿ, ತಡವಾದ ಪಾವತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಸಂಶಯಾಸ್ಪದ ಸಂದೇಶಗಳನ್ನು ನಿಮ್ಮ ಫೋನಿನಲ್ಲೇ ಸುರಕ್ಷಿತವಾಗಿ ಪರೀಕ್ಷಿಸಿ.',
      enterBtn: 'ವಾಲ್ಟ್ ತೆರೆಯಿರಿ',
      opening: 'ವಾಲ್ಟ್ ತೆರೆಯುತ್ತಿದೆ...',
      chooseLang: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ',
      loadingLangs: 'ಭಾಷೆಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ...',
      foot1: 'ಸ್ಥಳೀಯ IndexedDB ವಾಲ್ಟ್',
      foot2: 'ಆಫ್‌ಲೈನ್ ಸಿದ್ಧ',
    },
    tabs: {
      profile: 'ನನ್ನ ಪ್ರೊಫೈಲ್',
      schemes: 'ಅರ್ಹ ಯೋಜನೆಗಳು',
      payment: 'ಪಾವತಿ ಸ್ಥಿತಿ',
      scam: 'ಸ್ಕ್ಯಾಮ್ ಶೀಲ್ಡ್',
      chat: 'ಸಹಾಯ ಚಾಟ್',
    },
    header: {
      toLight: 'ಬೆಳಕು',
      toDark: 'ಕತ್ತಲೆ',
      lock: 'ಲಾಕ್',
      lang: 'ಭಾಷೆ',
    },
    voice: {
      listen: 'ಕೇಳಿ',
      stop: 'ನಿಲ್ಲಿಸಿ',
      noVoice: 'ಈ ಸಾಧನದಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಪ್ಯಾಕ್ ಸ್ಥಾಪಿಸಲಾಗಿಲ್ಲ',
    },
    lock: {
      setupTitle: 'ನಿಮ್ಮ ಸ್ಥಳೀಯ ವಾಲ್ಟ್ ರಚಿಸಿ',
      setupSub: 'ಈ 6 ಅಂಕಿಯ ಕೋಡ್ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಬರೆದಿಡಿ. ಇಲ್ಲಿ ಕೇವಲ ಇದರ SHA-256 ಹ್ಯಾಶ್ ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ.',
      unlockTitle: 'ಸ್ಥಳೀಯ ವಾಲ್ಟ್ ತೆರೆಯಿರಿ',
      unlockSub: 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಮತ್ತು ಹಳೆಯ ಪರಿಶೀಲನೆಗಳನ್ನು ನೋಡಲು 6 ಅಂಕಿಯ ಕೋಡ್ ನಮೂದಿಸಿ.',
      notice: 'ಯಾವುದೇ SMS ಸರ್ವರ್ ಬಳಸುವುದಿಲ್ಲ — ಈ ಕೋಡ್ ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಅನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಮಾತ್ರ ಲಾಕ್ ಮಾಡುತ್ತದೆ.',
      savedConfirm: 'ನಾನು ಈ ಕೋಡ್ ಬರೆದಿಟ್ಟಿದ್ದೇನೆ',
      enterBtn: 'ಉಳಿಸಿ ಮತ್ತು ತೆರೆಯಿರಿ',
      unlockBtn: 'ವಾಲ್ಟ್ ತೆರೆಯಿರಿ',
      unlocking: 'ವಾಲ್ಟ್ ತೆರೆಯುತ್ತಿದೆ...',
      resetBtn: 'ವಾಲ್ಟ್ ಮರುಹೊಂದಿಸಿ',
      resetConfirmTitle: 'ಎಲ್ಲಾ ಸ್ಥಳೀಯ ಡೇಟಾ ಅಳಿಸಬೇಕೇ?',
      resetConfirmBody: 'ಇದು ನಿಮ್ಮ ಪ್ರೊಫೈಲ್, ಪಾವತಿ ಪರಿಶೀಲನೆಗಳು, ಸ್ಕ್ಯಾಮ್ ಇತಿಹಾಸ ಮತ್ತು ಲಾಕ್ ಕೋಡ್ ಅನ್ನು ಶಾಶ್ವತವಾಗಿ ಅಳಿಸುತ್ತದೆ.',
      cancel: 'ರದ್ದುಮಾಡಿ',
      confirmReset: 'ಹೌದು, ಅಳಿಸಿ',
      wrongCode: 'ಈ 6 ಅಂಕಿಯ ಕೋಡ್ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ವಾಲ್ಟ್ ಮರುಹೊಂದಿಸಿ.',
      codeLabel: '6 ಅಂಕಿಯ ಪ್ರವೇಶ ಕೋಡ್',
    },
    profile: {
      title: 'ನನ್ನ ಪ್ರೊಫೈಲ್',
      subtitle: 'ಭಾರತೀಯ ಡಿಬಿಟಿ ಯೋಜನೆಗಳಿಗೆ ಹೊಂದಿಸಲು ವಿವರಗಳು ನಿಮ್ಮ ಸಾಧನದಲ್ಲೇ ಉಳಿಯುತ್ತವೆ.',
      safetyWarn: 'ಆಧಾರ್, ಪ್ಯಾನ್, ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆ, ಐಎಫ್‌ಎಸ್‌ಸಿ, ಓಟಿಪಿ, ಪಿನ್ ಅಥವಾ ಸಿವಿವಿ ಎಂದಿಗೂ ನಮೂದಿಸಬೇಡಿ.',
      saveBtn: 'ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ',
      saving: 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...',
      savedToast: 'ಪ್ರೊಫೈಲ್ ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಉಳಿಸಲಾಗಿದೆ.',
      copyReportBtn: 'ಸುರಕ್ಷಿತ ವರದಿ ನಕಲಿಸಿ',
      copied: 'ವರದಿ ನಕಲಿಸಲಾಗಿದೆ',
      savedAt: 'ಉಳಿಸಿದ ದಿನಾಂಕ:',
      schemeDetailsToggle: 'ಯೋಜನೆಗೆ ಸಂಬಂಧಿಸಿದ ಹೆಚ್ಚುವರಿ ವಿವರಗಳು',
      nameLabel: 'ಹೆಸರು',
      namePlaceholder: 'ಉದಾ: ಸುನೀತಾ ದೇವಿ',
      dobLabel: 'ಜನ್ಮ ದಿನಾಂಕ',
      ageLabel: 'ವಯಸ್ಸು',
      yearsUnit: 'ವರ್ಷಗಳು',
      stateLabel: 'ರಾಜ್ಯ / ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ',
      categoryLabel: 'ವರ್ಗ',
      incomeLabel: 'ವಾರ್ಷಿಕ ಕುಟುಂಬ ಆದಾಯ',
      rationLabel: 'ರೇಷನ್ ಕಾರ್ಡ್ ವಿಧ',
      genderLabel: 'ಲಿಂಗ',
      maritalLabel: 'ವೈವಾಹಿಕ ಸ್ಥಿತಿ',
      npciLabel: 'ಎನ್‌ಪಿಸಿಐ ಡಿಬಿಟಿ ಸೀಡಿಂಗ್ ಸ್ಥಿತಿ',
      bankAgeLabel: 'ಮುಖ್ಯ ಬ್ಯಾಂಕ್ ಖಾತೆಯ ವಯಸ್ಸು',
      categories: {
        women_children: 'ಮಹಿಳೆಯರು ಮತ್ತು ಮಕ್ಕಳು',
        student: 'ವಿದ್ಯಾರ್ಥಿ',
        pensioner: 'ಪಿಂಚಣಿದಾರರು',
        labourer: 'ಕಾರ್ಮಿಕರು',
        general: 'ಸಾಮಾನ್ಯ',
      },
      incomes: {
        below_1l: '₹1 ಲಕ್ಷದ ಒಳಗೆ',
        '1l_to_2_5l': '₹1 – ₹2.5 ಲಕ್ಷ',
        '2_5l_to_5l': '₹2.5 – ₹5 ಲಕ್ಷ',
        '5l_to_8l': '₹5 – ₹8 ಲಕ್ಷ',
        above_8l: '₹8 ಲಕ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚು',
      },
      rations: {
        aay: 'ಎಎವೈ (ಅಂತ್ಯೋದಯ)',
        phh_bpl: 'ಪಿಎಚ್‌ಎಚ್ / ಬಿಪಿಎಲ್',
        apl: 'ಎಪಿಎಲ್',
        none: 'ರೇಷನ್ ಕಾರ್ಡ್ ಇಲ್ಲ',
      },
      genders: {
        female: 'ಮಹಿಳೆ',
        male: 'ಪುರುಷ',
        other: 'ಇತರೆ',
        prefer_not: 'ತಿಳಿಸಲು ಇಷ್ಟವಿಲ್ಲ',
      },
      maritals: {
        single: 'ಅವಿವಾಹಿತ',
        married: 'ವಿವಾಹಿತ',
        widowed: 'ವಿಧವೆ / ವಿಧುರ',
        separated: 'ಬೇರ್ಪಟ್ಟಿರುವವರು',
        na: 'ಅನ್ವಯಿಸುವುದಿಲ್ಲ',
      },
      npciOptions: {
        confirmed: 'ಸಕ್ರಿಯವಾಗಿದೆ',
        unsure: 'ಖಚಿತವಾಗಿಲ್ಲ',
        not_seeded: 'ಸೀಡ್ ಆಗಿಲ್ಲ',
      },
      bankAgeOptions: {
        under_6m: '6 ತಿಂಗಳ ಒಳಗೆ (ಹೊಸದು)',
        '6m_to_2y': '6 ತಿಂಗಳು – 2 ವರ್ಷ',
        over_2y: '2 ವರ್ಷಕ್ಕಿಂತ ಹೆಚ್ಚು',
        unsure: 'ಖಚಿತವಾಗಿಲ್ಲ',
      },
      checks: {
        girlChild: '10 ವರ್ಷದೊಳಗಿನ ಹೆಣ್ಣು ಮಗು ಇದ್ದಾರೆ',
        pregnant: 'ಗರ್ಭಿಣಿ ಅಥವಾ ಬಾಣಂತಿ ತಾಯಿ',
        student: 'ಪ್ರಸ್ತುತ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರುವ ವಿದ್ಯಾರ್ಥಿ',
        worker: 'ಅಸಂಘಟಿತ ವಲಯದ ಕಾರ್ಮಿಕರು',
        eshram: 'ಇ-ಶ್ರಮ್ ಕಾರ್ಡ್ ಇದೆ',
        jobCard: 'ನರೇಗಾ ಜಾಬ್ ಕಾರ್ಡ್ ಇದೆ',
      },
    },
    schemes: {
      title: 'ಅರ್ಹ ಯೋಜನೆಗಳು',
      subtitle: '10 ಪ್ರಮುಖ ಭಾರತೀಯ ಡಿಬಿಟಿ ಯೋಜನೆಗಳ ಆಫ್‌ಲೈನ್ ಹೋಲಿಕೆ.',
      refreshBtn: 'ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ',
      filterMatched: 'ಹೊಂದಾಣಿಕೆ',
      filterAll: 'ಎಲ್ಲಾ 10 ಯೋಜನೆಗಳು',
      matchedBadge: 'ಹೊಂದಾಣಿಕೆ',
      whoLabel: 'ಯಾರಿಗೆ:',
      risksToggle: 'ಸಾಮಾನ್ಯ ಅಪಾಯಗಳು ಮತ್ತು ಎಚ್ಚರಿಕೆಗಳು',
      planToggle: 'ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಯೋಜನೆ (ಯಾವಾಗ / ಹೇಗೆ / ಎಲ್ಲಿ)',
      when: 'ಯಾವಾಗ',
      how: 'ಹೇಗೆ',
      where: 'ಎಲ್ಲಿ',
      emptyNote: 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ ವೈಯಕ್ತಿಕ ಯೋಜನೆಗಳನ್ನು ನೋಡಿ ಅಥವಾ ಎಲ್ಲಾ 10 ಯೋಜನೆಗಳನ್ನು ನೋಡಿ.',
      loading: 'ಯೋಜನೆಗಳನ್ನು ಹೋಲಿಸಲಾಗುತ್ತಿದೆ...',
    },
    payment: {
      title: 'ಪಾವತಿ ಸ್ಥಿತಿ',
      subtitle: 'ಡಿಬಿಟಿ ಹಣ ತಡವಾಗಿರುವ ಕಾರಣ ತಿಳಿಯಿರಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ಆಕ್ಷನ್ ಕಾರ್ಡ್ ಪಡೆಯಿರಿ.',
      schemeLabel: 'ಯೋಜನೆಯ ಹೆಸರು',
      schemePlaceholder: 'ಉದಾ: ಪಿಎಂಎಂವಿವೈ / ಪಿಂಚಣಿ / ವಿದ್ಯಾರ್ಥಿವೇತನ',
      appDateLabel: 'ಅರ್ಜಿ ದಿನಾಂಕ',
      amountLabel: 'ನಿರೀಕ್ಷಿತ ಮೊತ್ತ (₹)',
      receivedLabel: 'ಪಡೆದ ಕಂತುಗಳು',
      missedLabel: 'ಬರದ ಕಂತುಗಳು',
      creditDateLabel: 'ಸಾಮಾನ್ಯ ಜಮಾ ದಿನಾಂಕ',
      creditDatePlaceholder: 'ಉದಾ: ತಿಂಗಳ 5–10 ನೇ ತಾರೀಖು',
      smsLabel: 'ಬ್ಯಾಂಕ್ ದೋಷ SMS (ಖಾಸಗಿ ಸಂಖ್ಯೆಗಳು ಸ್ವಯಂ ಅಳಿಯುತ್ತವೆ)',
      smsPlaceholder: 'ಡಿಬಿಟಿ ತಿರಸ್ಕಾರ ಅಥವಾ ಬಾಕಿ SMS ಇಲ್ಲಿ ಅಂಟಿಸಿ...',
      newAcctCheck: 'ಇತ್ತೀಚೆಗೆ ಹೊಸ ಬ್ಯಾಂಕ್ ಖಾತೆ ತೆರೆದಿದ್ದೇನೆ ಅಥವಾ e-KYC ಮಾಡಿದ್ದೇನೆ',
      dormantCheck: 'ಖಾತೆ ನಿಷ್ಕ್ರಿಯವಾಗಿದೆ ಅಥವಾ ಮರು-KYC ಬಾಕಿಯಿದೆ',
      runBtn: 'ಪರಿಶೀಲನೆ ಆರಂಭಿಸಿ',
      checking: 'ಪಾವತಿ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
      riskPrefix: 'ಅಪಾಯ:',
      riskLabels: { high: 'ಹೆಚ್ಚು', medium: 'ಮಧ್ಯಮ', low: 'ಕಡಿಮೆ' },
      downloadCardBtn: 'ಆಕ್ಷನ್ ಕಾರ್ಡ್ (PNG) ಡೌನ್‌ಲೋಡ್',
      ladderTitle: 'ದೂರು ನೀಡುವ ಹಂತಗಳು',
      historyTitle: 'ಹಿಂದಿನ ಪರಿಶೀಲನೆಗಳು',
      noHistory: 'ಇನ್ನೂ ಯಾವುದೇ ಪಾವತಿ ಪರಿಶೀಲನೆ ಉಳಿಸಲಾಗಿಲ್ಲ.',
      historyMeta: 'ಪಡೆದದ್ದು / ಬಾಕಿ',
    },
    scam: {
      title: 'ಸ್ಕ್ಯಾಮ್ ಶೀಲ್ಡ್',
      subtitle: 'ನಕಲಿ KYC, UPI ಪಿನ್ ಮೋಸ, ಡಿಬಿಟಿ ರಿಫಂಡ್ ಲಿಂಕ್ ಮತ್ತು APK ವಂಚನೆಯನ್ನು ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
      inputLabel: 'ಸಂಶಯಾಸ್ಪದ SMS, ವಾಟ್ಸಾಪ್ ಸಂದೇಶ ಅಥವಾ ಲಿಂಕ್',
      placeholder: 'ಪರಿಶೀಲಿಸಲು ಸಂಶಯಾಸ್ಪದ ಸಂದೇಶ ಅಥವಾ ಲಿಂಕ್ ಇಲ್ಲಿ ಅಂಟಿಸಿ...',
      scanBtn: 'ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ',
      scanning: 'ಸಂದೇಶ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
      clearBtn: 'ತೆರವುಗೊಳಿಸಿ',
      linkReportLabel: 'ಕ್ಲಿಕ್ ಮಾಡಲಾಗದ ಲಿಂಕ್ ವರದಿ',
      previewLabel: 'ಸುರಕ್ಷಿತವಾಗಿ ಉಳಿಸಿದ ಭಾಗ',
      historyTitle: 'ಇತ್ತೀಚಿನ ಸುರಕ್ಷಿತ ಪರಿಶೀಲನೆಗಳು',
      noHistory: 'ಇನ್ನೂ ಯಾವುದೇ ಸ್ಕ್ಯಾಮ್ ಪರಿಶೀಲನೆ ಉಳಿಸಲಾಗಿಲ್ಲ.',
      redactedNotice: 'ಉಳಿಸುವ ಮೊದಲು ಖಾಸಗಿ ಸಂಖ್ಯೆಗಳನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ.',
      verdictSafe: 'ಸುರಕ್ಷಿತವಾಗಿರಬಹುದು',
      verdictWarn: 'ಸಂಶಯಾಸ್ಪದ',
      verdictBad: 'ಹೆಚ್ಚಿನ ವಂಚನೆ ಅಪಾಯ',
      presetLabels: {
        kyc: 'ನಕಲಿ KYC SMS',
        upi: 'UPI ಪಿನ್ ಮೋಸ',
        dbt: 'ನಕಲಿ DBT ರಿಫಂಡ್',
        pension: 'ಪಿಂಚಣಿ ಕರೆ',
        apk: '.APK ಲೋನ್',
      },
    },
    chat: {
      title: 'ಸಹಾಯ ಚಾಟ್',
      subtitle: 'ಎನ್‌ಪಿಸಿಐ ಮ್ಯಾಪಿಂಗ್, ತಡವಾದ ಪಾವತಿ ಮತ್ತು ವಂಚನೆ ಸುರಕ್ಷತೆಗೆ ಆಫ್‌ಲೈನ್ ಸಹಾಯ.',
      welcome: 'ಎನ್‌ಪಿಸಿಐ ಡಿಬಿಟಿ ಮ್ಯಾಪಿಂಗ್, ಬರದ ಕಂತುಗಳು, Annexure-I ಫಾರ್ಮ್ ಅಥವಾ ನಕಲಿ ಲಿಂಕ್‌ಗಳ ಬಗ್ಗೆ ಕೇಳಿ. ಖಾಸಗಿ ಸಂಖ್ಯೆಗಳನ್ನು ತಕ್ಷಣ ಅಳಿಸಲಾಗುತ್ತದೆ.',
      placeholder: 'ನಿಮ್ಮ ಡಿಬಿಟಿ ಅಥವಾ ಸುರಕ್ಷತಾ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ...',
      sendBtn: 'ಕೇಳಿ',
      clearBtn: 'ಚಾಟ್ ತೆರವುಗೊಳಿಸಿ',
      sensitiveCleared: 'ನಿಮ್ಮ ಸುರಕ್ಷತೆಗಾಗಿ ಖಾಸಗಿ ಮಾಹಿತಿ (ಆಧಾರ್, ಪ್ಯಾನ್, ಐಎಫ್‌ಎಸ್‌ಸಿ, ಬ್ಯಾಂಕ್ ಖಾತೆ, ಓಟಿಪಿ, ಪಿನ್ ಅಥವಾ ಸಿವಿವಿ) ತಕ್ಷಣ ಅಳಿಸಲಾಗಿದೆ.',
      abstainReply: 'ನಾನು ಎನ್‌ಪಿಸಿಐ ಮ್ಯಾಪಿಂಗ್, ತಡವಾದ ಪಾವತಿ, Annexure-I ಫಾರ್ಮ್, ಜೀವನ್ ಪ್ರಮಾಣ್, KYC/UPI ವಂಚನೆ ಮತ್ತು 1930 ಸಹಾಯವಾಣಿಯ ಬಗ್ಗೆ ಮಾತ್ರ ಉತ್ತರಿಸಬಲ್ಲೆ.',
      you: 'ನೀವು',
      assistant: 'ಮೈಬೆನಿಫಿಟ್ಸ್ ಗೈಡ್',
    },
  },
  te: {
    brand: 'JanSahaay',
    tagline: 'డైరెక్ట్ బెనిఫిట్ ట్రాన్స్‌ఫర్‌లో అంతరాన్ని పూడ్చే వారధి',
    privacyLine: 'హైబ్రిడ్ ప్రైవేట్ వాల్ట్ · ఆధార్, పాన్, బ్యాంక్ ఖాతా, ఐఎఫ్‌ఎస్‌సీ, ఓటీపీ, పిన్ లేదా సీవీవీ ఎప్పుడూ నమోదు చేయకండి',
    splash: {
      skip: 'దాటవేయి',
      kicker1: 'ఆఫ్‌లైన్ సిద్ధం',
      kicker2: '10 భాషలు',
      kicker3: 'హైబ్రిడ్ API · ప్రైవేట్',
      body: 'ప్రభుత్వ డీబీటీ పథకాలను సరిపోల్చండి, ఆలస్యమైన చెల్లింపులను తనిఖీ చేయండి మరియు అనుమానాస్పద సందేశాలను మీ ఫోన్‌లోనే పరిశీలించండి.',
      enterBtn: 'వాల్ట్ తెరవండి',
      opening: 'వాల్ట్ తెరుచుకుంటోంది...',
      chooseLang: 'భాషను ఎంచుకోండి',
      loadingLangs: 'భాషలు లోడ్ అవుతున్నాయి...',
      foot1: 'స్థానిక IndexedDB వాల్ట్',
      foot2: 'ఆఫ్‌లైన్ సిద్ధం',
    },
    tabs: {
      profile: 'నా ప్రొఫైల్',
      schemes: 'అర్హమైన పథకాలు',
      payment: 'చెల్లింపు స్థితి',
      scam: 'స్కామ్ షీల్డ్',
      chat: 'సహాయ చాట్',
    },
    header: { toLight: 'లైట్', toDark: 'డార్క్', lock: 'లాక్', lang: 'భాష' },
    voice: { listen: 'వినండి', stop: 'ఆపండి', noVoice: 'ఈ పరికరంలో ఈ భాష వాయిస్ ప్యాక్ లేదు' },
    lock: {
      setupTitle: 'మీ స్థానిక వాల్ట్ సృష్టించండి',
      setupSub: 'ఈ 6 అంకెల కోడ్‌ను రాసుకోండి. పరికరంలో దీని SHA-256 హ్యాష్ మాత్రమే ఉంటుంది.',
      unlockTitle: 'స్థానిక వాల్ట్ తెరవండి',
      unlockSub: 'మీ ప్రొఫైల్ మరియు చరిత్రను చూడటానికి 6 అంకెల కోడ్ నమోదు చేయండి.',
      notice: 'SMS సర్వర్ వాడబడదు — ఈ కోడ్ మీ ప్రొఫైల్‌ను ఈ పరికరంలో మాత్రమే లాక్ చేస్తుంది.',
      savedConfirm: 'నేను ఈ కోడ్ రాసుకున్నాను',
      enterBtn: 'సేవ్ చేసి తెరవండి',
      unlockBtn: 'వాల్ట్ తెరవండి',
      unlocking: 'వాల్ట్ తెరుచుకుంటోంది...',
      resetBtn: 'వాల్ట్ రీసెట్ చేయండి',
      resetConfirmTitle: 'అన్ని స్థానిక డేటాను తొలగించాలా?',
      resetConfirmBody: 'ఇది మీ ప్రొఫైల్, తనిఖీలు, స్కామ్ చరిత్ర మరియు లాక్ కోడ్‌ను పూర్తిగా తొలగిస్తుంది.',
      cancel: 'రద్దు చేయండి',
      confirmReset: 'అవును, రీసెట్ చేయండి',
      wrongCode: 'ఈ 6 అంకెల కోడ్ సరిపోలలేదు. మళ్లీ ప్రయత్నించండి.',
      codeLabel: '6 అంకెల కోడ్',
    },
    profile: {
      title: 'నా ప్రొఫైల్',
      subtitle: 'డీబీటీ పథకాలతో సరిపోల్చడానికి వివరాలు మీ పరికరంలోనే ఉంటాయి.',
      safetyWarn: 'ఆధార్, పాన్, బ్యాంక్ ఖాతా, ఐఎఫ్‌ఎస్‌సీ, ఓటీపీ, పిన్ లేదా సీవీవీ నమోదు చేయకండి.',
      saveBtn: 'ప్రొఫైల్ సేవ్ చేయండి',
      saving: 'సేవ్ అవుతోంది...',
      savedToast: 'ప్రొఫైల్ స్థానిక వాల్ట్‌లో సేవ్ చేయబడింది.',
      copyReportBtn: 'సురక్షిత నివేదిక కాపీ చేయండి',
      copied: 'కాపీ చేయబడింది',
      savedAt: 'సేవ్ తేదీ:',
      schemeDetailsToggle: 'పథకాలకు సంబంధించిన అదనపు వివరాలు',
      nameLabel: 'పేరు',
      namePlaceholder: 'ఉదా: సునీతా దేవి',
      dobLabel: 'పుట్టిన తేదీ',
      ageLabel: 'వయస్సు',
      yearsUnit: 'సంవత్సరాలు',
      stateLabel: 'రాష్ట్రం',
      categoryLabel: 'వర్గం',
      incomeLabel: 'వార్షిక కుటుంబ ఆదాయం',
      rationLabel: 'రేషన్ కార్డ్ రకం',
      genderLabel: 'లింగం',
      maritalLabel: 'వైవాహిక స్థితి',
      npciLabel: 'ఎన్‌పీసీఐ డీబీటీ సీడింగ్ స్థితి',
      bankAgeLabel: 'బ్యాంక్ ఖాతా వయస్సు',
      categories: { women_children: 'మహిళలు & పిల్లలు', student: 'విద్యార్థి', pensioner: 'పెన్షనర్', labourer: 'కార్మికుడు', general: 'సాధారణం' },
      incomes: { below_1l: '₹1 లక్ష లోపు', '1l_to_2_5l': '₹1 – ₹2.5 లక్షలు', '2_5l_to_5l': '₹2.5 – ₹5 లక్షలు', '5l_to_8l': '₹5 – ₹8 లక్షలు', above_8l: '₹8 లక్షలకు పైగా' },
      rations: { aay: 'ఏఏవై', phh_bpl: 'బీపీఎల్ / పీహెచ్‌హెచ్', apl: 'ఏపీఎల్', none: 'రేషన్ కార్డ్ లేదు' },
      genders: { female: 'మహిళ', male: 'పురుషుడు', other: 'ఇతరులు', prefer_not: 'చెప్పాలనుకోవడం లేదు' },
      maritals: { single: 'అవివాహిత', married: 'వివాహిత', widowed: 'విధవ / విధురుడు', separated: 'విడిపోయారు', na: 'వర్తించదు' },
      npciOptions: { confirmed: 'సక్రియంగా ఉంది', unsure: 'ఖచ్చితంగా తెలియదు', not_seeded: 'సీడ్ కాలేదు' },
      bankAgeOptions: { under_6m: '6 నెలల లోపు', '6m_to_2y': '6 నెలలు – 2 సంవత్సరాలు', over_2y: '2 సంవత్సరాలకు పైగా', unsure: 'తెలియదు' },
      checks: { girlChild: '10 ఏళ్ల లోపు ఆడపిల్ల ఉంది', pregnant: 'గర్భిణీ లేదా పాలిచ్చే తల్లి', student: 'ప్రస్తుతం చదువుతున్న విద్యార్థి', worker: 'అసంఘటిత రంగ కార్మికుడు', eshram: 'ఈ-శ్రమ్ కార్డ్ ఉంది', jobCard: 'నరేగా జాబ్ కార్డ్ ఉంది' },
    },
    schemes: {
      title: 'అర్హమైన పథకాలు',
      subtitle: '10 ముఖ్యమైన భారతీయ డీబీటీ పథకాల ఆఫ్‌లైన్ సరిపోలిక.',
      refreshBtn: 'మళ్లీ సరిపోల్చండి',
      filterMatched: 'అర్హమైనవి',
      filterAll: 'అన్ని 10 పథకాలు',
      matchedBadge: 'సరిపోయింది',
      whoLabel: 'ఎవరికోసం:',
      risksToggle: 'సాధారణ ప్రమాదాలు & జాగ్రత్తలు',
      planToggle: 'దరఖాస్తు ప్రణాళిక (ఎప్పుడు / ఎలా / ఎక్కడ)',
      when: 'ఎప్పుడు', how: 'ఎలా', where: 'ఎక్కడ',
      emptyNote: 'వ్యక్తిగత ఫలితాల కోసం ప్రొఫైల్ సేవ్ చేయండి లేదా అన్ని పథకాలను చూడండి.',
      loading: 'పథకాలు సరిపోల్చబడుతున్నాయి...',
    },
    payment: {
      title: 'చెల్లింపు స్థితి',
      subtitle: 'డీబీటీ ఆలస్యానికి కారణం తెలుసుకొని బ్యాంక్ యాక్షన్ కార్డ్ డౌన్‌లోడ్ చేయండి.',
      schemeLabel: 'పథకం పేరు', schemePlaceholder: 'ఉదా: పెన్షన్ / స్కాలర్‌షిప్',
      appDateLabel: 'దరఖాస్తు తేదీ', amountLabel: 'ఆశించిన మొత్తం (₹)',
      receivedLabel: 'అందిన వాయిదాలు', missedLabel: 'ఆగిపోయిన వాయిదాలు',
      creditDateLabel: 'సాధారణ జమ తేదీ', creditDatePlaceholder: 'ఉదా: నెల 5–10 తేదీ',
      smsLabel: 'లోపం SMS (సున్నిత సంఖ్యలు ఆటోమేటిక్‌గా తొలగించబడతాయి)', smsPlaceholder: 'డీబీటీ సందేశాన్ని ఇక్కడ అతికించండి...',
      newAcctCheck: 'ఇటీవల కొత్త బ్యాంక్ ఖాతా తెరిచాను', dormantCheck: 'ఖాతా నిష్క్రియంగా ఉండవచ్చు లేదా మళ్లీ KYC అవసరం',
      runBtn: 'తనిఖీ ప్రారంభించండి', checking: 'పరిశీలిస్తోంది...',
      riskPrefix: 'ప్రమాదం:', riskLabels: { high: 'అధికం', medium: 'మధ్యమం', low: 'తక్కువ' },
      downloadCardBtn: 'యాక్షన్ కార్డ్ (PNG) డౌన్‌లోడ్', ladderTitle: 'ఫిర్యాదు దశలు',
      historyTitle: 'మునుపటి తనిఖీలు', noHistory: 'ఇంకా తనిఖీలు సేవ్ కాలేదు.', historyMeta: 'అందినవి / బಾಕಿ',
    },
    scam: {
      title: 'స్కామ్ షీల్డ్',
      subtitle: 'నకిలీ KYC, UPI మోసాలు, డీబీటీ రీఫండ్ లింకులు మరియు APK స్కామ్‌లను ఆఫ్‌లైన్‌లో తనిఖీ చేయండి.',
      inputLabel: 'అనుమానాస్పద సందేశం లేదా లింక్', placeholder: 'సందేశాన్ని ఇక్కడ అతికించండి...',
      scanBtn: 'సందేశం తనిఖీ చేయండి', scanning: 'తనిఖీ చేస్తోంది...', clearBtn: 'క్లియర్',
      linkReportLabel: 'సురక్షిత లింక్ నివేదిక', previewLabel: 'సేవ్ చేయబడిన సురక్షిత భాగం',
      historyTitle: 'ఇటీవలి తనిఖీలు', noHistory: 'ఇంకా స్కాన్‌లు లేవు.',
      redactedNotice: 'సేవ్ చేసే ముందు సున్నిత సంఖ్యలు తొలగించబడ్డాయి.',
      verdictSafe: 'సురక్షితం కావచ్చు', verdictWarn: 'అనుమానాస్పదం', verdictBad: 'అధిక మోస ప్రమాదం',
      presetLabels: { kyc: 'నకిలీ KYC', upi: 'UPI పిన్ మోసం', dbt: 'నకిలీ రీఫండ్', pension: 'పెన్షన్ కాల్', apk: '.APK లోన్' },
    },
    chat: {
      title: 'సహాయ చాట్',
      subtitle: 'ఎన్‌పీసీఐ మ్యాపింగ్, ఆగిపోయిన చెల్లింపులు మరియు మోసాల భద్రతపై ఆఫ్‌లైన్ సమాధానాలు.',
      welcome: 'ఎన్‌పీసీఐ మ్యాపింగ్, చెల్లింపుల ఆలస్యం, Annexure-I ఫారమ్ లేదా అనుమానాస్పద లింకుల గురించి అడగండి.',
      placeholder: 'మీ ప్రశ్నను టైప్ చేయండి...', sendBtn: 'అడగండి', clearBtn: 'క్లియర్ చాట్',
      sensitiveCleared: 'మీ భద్రత కోసం సున్నిత వివరాలు వెంటనే తొలగించబడ్డాయి.',
      abstainReply: 'నేను ఎన్‌పీసీఐ మ్యాపింగ్, చెల్లింపులు, Annexure-I, పెన్షన్ మరియు 1930 హెల్ప్‌లైన్ గురించి సహాయం చేయగలను.',
      you: 'మీరు', assistant: 'మైబెనిఫిట్స్ గైడ్',
    },
  },
  ta: {
    brand: 'JanSahaay',
    tagline: 'நேரடி பணப் பரிமாற்றத்தில் இடைவெளியை இணைக்கும் பாலம்',
    privacyLine: 'ஹைப்ரிட் தனிப்பட்ட பெட்டகம் · ஆதார், பான், வங்கி கணக்கு, ஐஎஃப்எஸ்சி, ஓடிபி, பின் அல்லது சிவிவி உள்ளிட வேண்டாம்',
    splash: {
      skip: 'தவிர்',
      kicker1: 'ஆஃப்லைன் தயார்',
      kicker2: '10 மொழிகள்',
      kicker3: 'ஹைப்ரிட் API · தனிப்பட்டது',
      body: 'அரசு டிபிடி திட்டங்களைப் பொருத்தி, நிலுவை தொகையைச் சரிபார்த்து, சந்தேகமான செய்திகளை உங்கள் சாதனத்திலேயே பாதுகாப்பாக ஆராயுங்கள்.',
      enterBtn: 'பெட்டகத்திற்கு செல்லவும்',
      opening: 'திறக்கிறது...',
      chooseLang: 'மொழியைத் தேர்வு செய்க',
      loadingLangs: 'மொழிகள் ஏற்றப்படுகின்றன...',
      foot1: 'உள்ளூர் IndexedDB பெட்டகம்',
      foot2: 'ஆஃப்லைன் தயார்',
    },
    tabs: { profile: 'என் சுயவிவரம்', schemes: 'தகுதியான திட்டங்கள்', payment: 'கட்டண நிலை', scam: 'மோசடி கவசம்', chat: 'உதவி அரட்டை' },
    header: { toLight: 'ஒளி', toDark: 'இருள்', lock: 'பூட்டு', lang: 'மொழி' },
    voice: { listen: 'கேளுங்கள்', stop: 'நிறுத்து', noVoice: 'இந்த சாதனத்தில் இம்மொழி குரல் இல்லை' },
    lock: {
      setupTitle: 'உள்ளூர் பெட்டகத்தை உருவாக்கவும்',
      setupSub: 'இந்த 6 இலக்க குறியீட்டை குறித்துக் கொள்ளுங்கள். SHA-256 ஹாஷ் மட்டுமே சேமிக்கப்படும்.',
      unlockTitle: 'உள்ளூர் பெட்டகத்தைத் திறக்கவும்',
      unlockSub: 'உங்கள் சுயவிவரத்தைக் காண 6 இலக்க குறியீட்டை உள்ளிடவும்.',
      notice: 'எந்த SMS சர்வரும் பயன்படுத்தப்படாது — இந்தக் குறியீடு இந்தச் சாதனத்தில் மட்டுமே சுயவிவரத்தைப் பூட்டும்.',
      savedConfirm: 'குறியீட்டைக் குறித்துக்கொண்டேன்',
      enterBtn: 'சேமித்து திறக்கவும்', unlockBtn: 'திறக்கவும்', unlocking: 'திறக்கிறது...',
      resetBtn: 'பெட்டகத்தை மீட்டமை', resetConfirmTitle: 'எல்லா தரவையும் அழிக்கவா?',
      resetConfirmBody: 'சுயவிவரம், கட்டண சரிபார்ப்புகள், ஸ்கேன் வரலாறு மற்றும் குறியீடு நிரந்தரமாக அழியும்.',
      cancel: 'ரத்து', confirmReset: 'ஆம், அழி', wrongCode: 'குறியீடு பொருந்தவில்லை. மீண்டும் முயற்சிக்கவும்.',
      codeLabel: '6 இலக்க குறியீடு',
    },
    profile: {
      title: 'என் சுயவிவரம்', subtitle: 'டிபிடி திட்டங்களுடன் பொருத்த விவரங்கள் இந்த சாதனத்திலேயே சேமிக்கப்படுகின்றன.',
      safetyWarn: 'ஆதார், பான், வங்கி கணக்கு, ஐஎஃப்எஸ்சி, ஓடிபி, பின் அல்லது சிவிவி உள்ளிட வேண்டாம்.',
      saveBtn: 'சுயவிவரத்தை சேமி', saving: 'சேமிக்கிறது...', savedToast: 'சுயவிவரம் சாதனத்தில் சேமிக்கப்பட்டது.',
      copyReportBtn: 'பாதுகாப்பான அறிக்கையை நகலெடு', copied: 'நகலெடுக்கப்பட்டது', savedAt: 'சேமித்த தேதி:',
      schemeDetailsToggle: 'திட்டம் சார்ந்த கூடுதல் விவரங்கள்',
      nameLabel: 'பெயர்', namePlaceholder: 'எ.கா: சுனிதா தேவி', dobLabel: 'பிறந்த தேதி', ageLabel: 'வயது', yearsUnit: 'ஆண்டுகள்',
      stateLabel: 'மாநிலம்', categoryLabel: 'பிரிவு', incomeLabel: 'ஆண்டு குடும்ப வருமானம்', rationLabel: 'ரேஷன் அட்டை வகை',
      genderLabel: 'பாலினம்', maritalLabel: 'திருமண நிலை', npciLabel: 'என்பிசிஐ டிபிடி இணைப்பு நிலை', bankAgeLabel: 'வங்கி கணக்கு வயது',
      categories: { women_children: 'பெண்கள் & குழந்தைகள்', student: 'மாணவர்', pensioner: 'ஓய்வூதியர்', labourer: 'தொழிலாளர்', general: 'பொது' },
      incomes: { below_1l: '₹1 லட்சத்திற்குக் கீழ்', '1l_to_2_5l': '₹1 – ₹2.5 லட்சம்', '2_5l_to_5l': '₹2.5 – ₹5 லட்சம்', '5l_to_8l': '₹5 – ₹8 லட்சம்', above_8l: '₹8 லட்சத்திற்கு மேல்' },
      rations: { aay: 'ஏஏஒய்', phh_bpl: 'பிபிஎல் / பிஎச்எச்', apl: 'ஏபிஎல்', none: 'ரேஷன் அட்டை இல்லை' },
      genders: { female: 'பெண்', male: 'ஆண்', other: 'மற்றவை', prefer_not: 'தெரிவிக்க விரும்பவில்லை' },
      maritals: { single: 'திருமணமாகாதவர்', married: 'திருமணமானவர்', widowed: 'கைம்பெண் / தமயன்', separated: 'பிரிந்தவர்', na: 'பொருந்தாது' },
      npciOptions: { confirmed: 'செயல்பாட்டில் உள்ளது', unsure: 'உறுதியாகத் தெரியவில்லை', not_seeded: 'இணைக்கப்படவில்லை' },
      bankAgeOptions: { under_6m: '6 மாதங்களுக்குள்', '6m_to_2y': '6 மாதம் – 2 ஆண்டு', over_2y: '2 ஆண்டுகளுக்கு மேல்', unsure: 'தெரியவில்லை' },
      checks: { girlChild: '10 வயதுக்குட்பட்ட பெண் குழந்தை', pregnant: 'கர்ப்பிணி அல்லது பாலூட்டும் தாய்', student: 'தற்போது படிக்கும் மாணவர்', worker: 'அமைப்புசாரா தொழிலாளர்', eshram: 'இ-ஷ்ரம் அட்டை உள்ளது', jobCard: 'மகாத்மா காந்தி வேலை அட்டை உள்ளது' },
    },
    schemes: {
      title: 'தகுதியான திட்டங்கள்', subtitle: '10 முக்கிய இந்திய டிபிடி திட்டங்களின் ஆஃப்லைன் பொருத்தம்.',
      refreshBtn: 'மீண்டும் சரிபார்', filterMatched: 'பொருந்தியவை', filterAll: 'அனைத்து 10 திட்டங்கள்',
      matchedBadge: 'பொருத்தம்', whoLabel: 'யாருக்கு:', risksToggle: 'பொதுவான அபாயங்கள் & எச்சரிக்கைகள்',
      planToggle: 'விண்ணப்பத் திட்டம் (எப்போது / எப்படி / எங்கே)',
      when: 'எப்போது', how: 'எப்படி', where: 'எங்கே',
      emptyNote: 'உங்கள் சுயவிவரத்தை சேமிக்கவும் அல்லது அனைத்து திட்டங்களையும் காணவும்.',
      loading: 'திட்டங்கள் பொருத்தப்படுகின்றன...',
    },
    payment: {
      title: 'கட்டண நிலை', subtitle: 'டிபிடி தாமதக் காரணத்தை அறிந்து வங்கி ஆக்ஷன் கார்டு பதிவிறக்கவும்.',
      schemeLabel: 'திட்டத்தின் பெயர்', schemePlaceholder: 'எ.கா: ஓய்வூதியம் / உதவித்தொகை',
      appDateLabel: 'விண்ணப்பத் தேதி', amountLabel: 'எதிர்பார்க்கும் தொகை (₹)',
      receivedLabel: 'பெற்ற தவணைகள்', missedLabel: 'விடுபட்ட தவணைகள்',
      creditDateLabel: 'வழக்கமான வரவுத் தேதி', creditDatePlaceholder: 'எ.கா: மாதத்தின் 5–10 தேதி',
      smsLabel: 'பிழை SMS (ரகசிய எண்கள் தானாக நீக்கப்படும்)', smsPlaceholder: 'டிபிடி பிழை செய்தியை ஒட்டவும்...',
      newAcctCheck: 'சமீபத்தில் புதிய வங்கி கணக்கு திறந்தேன்', dormantCheck: 'கணக்கு செயலற்று இருக்கலாம்',
      runBtn: 'பரிசோதனை தொடங்கு', checking: 'ஆராய்கிறது...',
      riskPrefix: 'அபாயம்:', riskLabels: { high: 'அதிகம்', medium: 'நடுத்தரம்', low: 'குறைவு' },
      downloadCardBtn: 'ஆக்ஷன் கார்டு (PNG) பதிவிறக்கு', ladderTitle: 'புகார் படிகள்',
      historyTitle: 'கடந்த பரிசோதனைகள்', noHistory: 'இதுவரை பரிசோதனை எதுவும் இல்லை.', historyMeta: 'பெற்றவை / விடுபட்டவை',
    },
    scam: {
      title: 'மோசடி கவசம்', subtitle: 'போலி KYC, UPI மோசடி, டிபிடி இணைப்புகள் மற்றும் APK ஆபத்துகளை ஆஃப்லைனில் சரிபார்க்கவும்.',
      inputLabel: 'சந்தேகமான செய்தி அல்லது இணைப்பு', placeholder: 'செய்தியை இங்கே ஒட்டவும்...',
      scanBtn: 'செய்தியைச் சரிபார்', scanning: 'சரிபார்க்கிறது...', clearBtn: 'அழி',
      linkReportLabel: 'பாதுகாப்பான இணைப்பு அறிக்கை', previewLabel: 'சேமிக்கப்பட்ட சுருக்கம்',
      historyTitle: 'சமீபத்திய சோதனைகள்', noHistory: 'இதுவரை சோதனைகள் இல்லை.',
      redactedNotice: 'சேமிப்பதற்கு முன் ரகசிய எண்கள் நீக்கப்பட்டன.',
      verdictSafe: 'பாதுகாப்பானது', verdictWarn: 'சந்தேகமானது', verdictBad: 'அதிக மோசடி அபாயம்',
      presetLabels: { kyc: 'போலி KYC', upi: 'UPI பின் மோசடி', dbt: 'போலி ரீஃபண்ட்', pension: 'ஓய்வூதிய அழைப்பு', apk: '.APK கடன்' },
    },
    chat: {
      title: 'உதவி அரட்டை', subtitle: 'என்பிசிஐ இணைப்பு, நிலுவை தொகை மற்றும் மோசடி பாதுகாப்பிற்கான ஆஃப்லைன் உதவி.',
      welcome: 'என்பிசிஐ இணைப்பு, தாமதமான கட்டணம், Annexure-I படிவம் அல்லது போலி இணைப்புகள் பற்றி கேளுங்கள்.',
      placeholder: 'உங்கள் கேள்வியை தட்டச்சு செய்க...', sendBtn: 'கேள்', clearBtn: 'அரட்டை அழி',
      sensitiveCleared: 'உங்கள் பாதுகாப்பிற்காக ரகசிய எண்கள் உடனடியாக நீக்கப்பட்டன.',
      abstainReply: 'என்பிசிஐ இணைப்பு, நிலுவை கட்டணம், Annexure-I, ஓய்வூதியம் மற்றும் 1930 உதவி எண் குறித்து பதிலளிக்க முடியும்.',
      you: 'நீங்கள்', assistant: 'மைபெனிபிட்ஸ் வழிகாட்டி',
    },
  },
};

const BASE_UI_COPY: Record<LangCode, AppCopy> = {
  ...CORE_LANG_COPY,
  ...EXTRA_LANG_COPY,
};

function mergeCopy(code: LangCode): ResolvedAppCopy {
  const base = BASE_UI_COPY[code] ?? BASE_UI_COPY.en;
  const extra = LOCATION_AND_VAULT_COPY[code] ?? LOCATION_AND_VAULT_COPY.en;
  return {
    ...base,
    locationGate: extra.locationGate,
    vaultRecovery: extra.vaultRecovery,
    portalUi: extra.portalUi,
  };
}

export const UI_COPY: Record<LangCode, ResolvedAppCopy> = {
  en: mergeCopy('en'),
  hi: mergeCopy('hi'),
  kn: mergeCopy('kn'),
  te: mergeCopy('te'),
  ta: mergeCopy('ta'),
  pa: mergeCopy('pa'),
  mr: mergeCopy('mr'),
  ml: mergeCopy('ml'),
  bn: mergeCopy('bn'),
  gu: mergeCopy('gu'),
};

export function getCopy(lang: LangCode): ResolvedAppCopy {
  return UI_COPY[lang] ?? UI_COPY.en;
}
