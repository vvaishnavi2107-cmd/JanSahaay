import type { CivicLang, CivicScheme } from './civicSchemes';
import { getLocalizedScheme } from './civicSchemeTranslations';

export interface PaymentCheckStrings {
  layers: {
    payment: string;
    biometric: string;
    admin: string;
  };
  matchText: (pct: number) => string;
  daysUnit: string;
  statusOptions: {
    approved_unpaid: string;
    pending: string;
    ekyc_pending: string;
    stopped: string;
    rejected: string;
  };
  tri: {
    unsure: string;
    yes: string;
    no: string;
  };
  includedNameMismatch: string;
  sensitiveBlocked: (kinds: string) => string;
  missedSummaryOverdue: (days: number, missed: number, shortfall: number) => string;
  missedSummaryElapsed: (days: number, hasLastPaid: boolean) => string;
  readAloudSummary: (schemeName: string, days: number, missed: number, topTitle: string, topAction: string) => string;
  causes: {
    npci_seeding: {
      title: string;
      action: string;
      evNo: string;
      evUnsure: string;
      evYes: string;
      evApprovedUnpaid: string;
    };
    biometric_ekyc: {
      title: string;
      action: string;
      evBioFailed: string;
      evEkycNo: string;
      evEkycUnsure: string;
      evEkycYes: string;
    };
    name_mismatch: {
      title: string;
      action: string;
      evFlaggedDefault: string;
      evNotFlagged: string;
    };
    bank_inactive: {
      title: string;
      action: string;
      evYes: string;
      evNo: string;
    };
    admin_hold: {
      titleDefault: string;
      titleRejected: string;
      action: (office: string) => string;
      evPending: (days: number, minD: number, maxD: number) => string;
      evRejected: string;
      evStopped: string;
      evElapsed: (days: number) => string;
    };
  };
}

export const PAYMENT_CHECK_I18N: Record<CivicLang, PaymentCheckStrings> = {
  en: {
    layers: { payment: 'Bank / Payment', biometric: 'Biometric / e-KYC', admin: 'Records / Office' },
    matchText: (pct) => `${pct}% match`,
    daysUnit: 'days',
    statusOptions: {
      approved_unpaid: 'Approved, money not received',
      pending: 'Still pending',
      ekyc_pending: 'e-KYC / verification pending',
      stopped: 'Stopped after earlier payments',
      rejected: 'Rejected',
    },
    tri: { unsure: 'Not sure', yes: 'Yes', no: 'No' },
    includedNameMismatch: 'Included from Name Check:',
    sensitiveBlocked: (kinds) =>
      `Sensitive details blocked (${kinds}). Remove Aadhaar, phone, bank account, IFSC, PAN, OTP, or PIN numbers before copying or printing.`,
    missedSummaryOverdue: (days, missed, shortfall) =>
      `${days} days elapsed, about ${missed} payment cycle(s) overdue${shortfall > 0 ? ` (est. ₹${shortfall.toLocaleString('en-IN')})` : ''}.`,
    missedSummaryElapsed: (days, hasLastPaid) =>
      `${days} days elapsed since ${hasLastPaid ? 'last credit' : 'application'}.`,
    readAloudSummary: (schemeName, days, missed, topTitle, topAction) =>
      `${schemeName}. ${days} days elapsed. ${missed} missed cycles. ${topTitle ? `${topTitle}. ${topAction}` : ''}`,
    causes: {
      npci_seeding: {
        title: 'Aadhaar not seeded to bank account for DBT (NPCI mapper)',
        action: 'Ask your bank branch for Aadhaar DBT seeding (NPCI) or check on npci.org.in.',
        evNo: 'Aadhaar is not confirmed as DBT-seeded on the NPCI mapper.',
        evUnsure: 'DBT seeding status is unconfirmed—many banks link KYC without NPCI mapping.',
        evYes: 'You indicated Aadhaar–bank seeding is active.',
        evApprovedUnpaid: 'Application is approved yet money has not reached the account.',
      },
      biometric_ekyc: {
        title: 'Pending e-KYC, life verification, or biometric match failure',
        action: 'Complete OTP/iris/alternate verification at your CSC, Fair Price Shop, or Block desk.',
        evBioFailed: 'Recent fingerprint / biometric check failed.',
        evEkycNo: 'e-KYC or annual life verification is marked pending.',
        evEkycUnsure: 'Verification status has not been confirmed yet.',
        evEkycYes: 'e-KYC / verification is marked completed.',
      },
      name_mismatch: {
        title: 'Name spelling mismatch across Aadhaar, bank, and scheme records',
        action: 'Match exact spelling on Aadhaar, passbook, and scheme database at the local office.',
        evFlaggedDefault: 'Name check found a spelling, initial, or word-order difference below 85%.',
        evNotFlagged: 'No major name mismatch flagged yet—run Names tab to verify all four documents.',
      },
      bank_inactive: {
        title: 'Inactive, closed, or merged bank account / old IFSC',
        action: 'Confirm account is active and ask the branch to update the current IFSC for DBT.',
        evYes: 'You reported a dormant, closed, or merged bank account / old IFSC.',
        evNo: 'No bank-account freeze or merger reported.',
      },
      admin_hold: {
        titleDefault: 'File pending approval or payment batch release at office level',
        titleRejected: 'Application rejected pending correction or appeal',
        action: (office) => `Request the written status note from the ${office}.`,
        evPending: (days, minD, maxD) => `Status is still Pending after ${days} days (typical window ${minD}–${maxD} days).`,
        evRejected: 'Application shows Rejected—written objection reason is needed to reapply or appeal.',
        evStopped: 'Previously paid benefit has stopped—often triggered by re-verification or audit hold.',
        evElapsed: (days) => `Elapsed time since last milestone: ${days} days.`,
      },
    },
  },
  kn: {
    layers: { payment: 'ಬ್ಯಾಂಕ್ / ಪಾವತಿ', biometric: 'ಬಯೋಮೆಟ್ರಿಕ್ / ಇ-ಕೆವೈಸಿ', admin: 'ದಾಖಲೆಗಳು / ಕಚೇರಿ' },
    matchText: (pct) => `${pct}% ಹೊಂದಾಣಿಕೆ`,
    daysUnit: 'ದಿನಗಳು',
    statusOptions: {
      approved_unpaid: 'ಅನುಮೋದಿತವಾಗಿದೆ, ಹಣ ಬಂದಿಲ್ಲ',
      pending: 'ಇನ್ನೂ ಬಾಕಿ ಇದೆ',
      ekyc_pending: 'ಇ-ಕೆವೈಸಿ / ಪರಿಶೀಲನೆ ಬಾಕಿ',
      stopped: 'ಮೊದಲ ಪಾವತಿಗಳ ನಂತರ ನಿಂತಿದೆ',
      rejected: 'ತಿರಸ್ಕರಿಸಲಾಗಿದೆ',
    },
    tri: { unsure: 'ಖಚಿತವಿಲ್ಲ', yes: 'ಹೌದು', no: 'ಇಲ್ಲ' },
    includedNameMismatch: 'ಹೆಸರು ಹೋಲಿಕೆಯಿಂದ ಸೇರಿಸಲಾಗಿದೆ:',
    sensitiveBlocked: (kinds) =>
      `ಸೂಕ್ಷ್ಮ ವಿವರಗಳನ್ನು ತಡೆಯಲಾಗಿದೆ (${kinds}). ನಕಲಿಸುವ ಅಥವಾ ಮುದ್ರಿಸುವ ಮೊದಲು ಆಧಾರ್, ಫೋನ್, ಬ್ಯಾಂಕ್ ಖಾತೆ, IFSC, PAN, OTP ಅಥವಾ PIN ತೆಗೆದುಹಾಕಿ.`,
    missedSummaryOverdue: (days, missed, shortfall) =>
      `${days} ದಿನಗಳು ಕಳೆದಿವೆ, ಸುಮಾರು ${missed} ಪಾವತಿ ಕಂತುಗಳು ಬಾಕಿ ಇವೆ${shortfall > 0 ? ` (ಅಂದಾಜು ₹${shortfall.toLocaleString('en-IN')})` : ''}.`,
    missedSummaryElapsed: (days, hasLastPaid) =>
      `${hasLastPaid ? 'ಕೊನೆಯ ಪಾವತಿಯಿಂದ' : 'ಅರ್ಜಿಯಿಂದ'} ${days} ದಿನಗಳು ಕಳೆದಿವೆ.`,
    readAloudSummary: (schemeName, days, missed, topTitle, topAction) =>
      `${schemeName}. ${days} ದಿನಗಳು ಕಳೆದಿವೆ. ${missed} ಕಂತುಗಳು ಬಾಕಿ ಇವೆ. ${topTitle ? `${topTitle}. ${topAction}` : ''}`,
    causes: {
      npci_seeding: {
        title: 'ಡಿಬಿಟಿಗಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಆಧಾರ್ ಸೀಡಿಂಗ್ ಆಗಿಲ್ಲ (NPCI ಮ್ಯಾಪರ್)',
        action: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ಆಧಾರ್ ಡಿಬಿಟಿ ಸೀಡಿಂಗ್ (NPCI) ಮಾಡಿಸಿ ಅಥವಾ npci.org.in ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
        evNo: 'NPCI ಮ್ಯಾಪರ್‌ನಲ್ಲಿ ಆಧಾರ್ ಡಿಬಿಟಿ ಸೀಡಿಂಗ್ ಖಚಿತವಾಗಿಲ್ಲ.',
        evUnsure: 'ಡಿಬಿಟಿ ಸೀಡಿಂಗ್ ಸ್ಥಿತಿ ಖಚಿತವಾಗಿಲ್ಲ — ಅನೇಕ ಬ್ಯಾಂಕ್‌ಗಳು NPCI ಮ್ಯಾಪಿಂಗ್ ಇಲ್ಲದೆ KYC ಮಾತ್ರ ಲಿಂಕ್ ಮಾಡುತ್ತವೆ.',
        evYes: 'ಆಧಾರ್–ಬ್ಯಾಂಕ್ ಸೀಡಿಂಗ್ ಸಕ್ರಿಯವಾಗಿದೆ ಎಂದು ನೀವು ತಿಳಿಸಿದ್ದೀರಿ.',
        evApprovedUnpaid: 'ಅರ್ಜಿ ಅನುಮೋದಿತವಾಗಿದ್ದರೂ ಹಣ ಇನ್ನೂ ಖಾತೆಗೆ ಬಂದಿಲ್ಲ.',
      },
      biometric_ekyc: {
        title: 'ಬಾಕಿ ಇರುವ ಇ-ಕೆವೈಸಿ, ಜೀವಿತ ಪರಿಶೀಲನೆ ಅಥವಾ ಬಯೋಮೆಟ್ರಿಕ್ ದೋಷ',
        action: 'ಹತ್ತಿರದ CSC, ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿ ಅಥವಾ ಬ್ಲಾಕ್ ಕೇಂದ್ರದಲ್ಲಿ OTP / ಐರಿಸ್ / ಪರ್ಯಾಯ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ.',
        evBioFailed: 'ಇತ್ತೀಚಿನ ಬೆರಳಚ್ಚು / ಬಯೋಮೆಟ್ರಿಕ್ ಪರಿಶೀಲನೆ ವಿಫಲವಾಗಿದೆ.',
        evEkycNo: 'ಇ-ಕೆವೈಸಿ ಅಥವಾ ವಾರ್ಷಿಕ ಜೀವಿತ ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ.',
        evEkycUnsure: 'ಪರಿಶೀಲನೆ ಸ್ಥಿತಿಯನ್ನು ಇನ್ನೂ ಖಚಿತಪಡಿಸಲಾಗಿಲ್ಲ.',
        evEkycYes: 'ಇ-ಕೆವೈಸಿ / ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ.',
      },
      name_mismatch: {
        title: 'ಆಧಾರ್, ಬ್ಯಾಂಕ್ ಮತ್ತು ಯೋಜನೆ ದಾಖಲೆಗಳಲ್ಲಿ ಹೆಸರಿನ ಅಕ್ಷರ ವ್ಯತ್ಯಾಸ',
        action: 'ಸ್ಥಳೀಯ ಕಚೇರಿಯಲ್ಲಿ ಆಧಾರ್, ಪಾಸ್‌ಬುಕ್ ಮತ್ತು ಯೋಜನೆ ದಾಖಲೆಯಲ್ಲಿ ಒಂದೇ ಹೆಸರು ಇರುವಂತೆ ಸರಿಪಡಿಸಿ.',
        evFlaggedDefault: 'ಹೆಸರು ಹೋಲಿಕೆಯಲ್ಲಿ 85% ಕ್ಕಿಂತ ಕಡಿಮೆ ಹೊಂದಾಣಿಕೆಯ ವ್ಯತ್ಯಾಸ ಕಂಡುಬಂದಿದೆ.',
        evNotFlagged: 'ಪ್ರಮುಖ ಹೆಸರು ವ್ಯತ್ಯಾಸ ಗುರುತಿಸಲಾಗಿಲ್ಲ — ನಾಲ್ಕು ದಾಖಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಹೆಸರು ಟ್ಯಾಬ್ ಬಳಸಿ.',
      },
      bank_inactive: {
        title: 'ನಿಷ್ಕ್ರಿಯ, ಮುಚ್ಚಿದ ಅಥವಾ ವಿಲೀನಗೊಂಡ ಬ್ಯಾಂಕ್ ಖಾತೆ / ಹಳೆಯ IFSC',
        action: 'ಖಾತೆ ಸಕ್ರಿಯವಾಗಿದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿ ಮತ್ತು ಡಿಬಿಟಿಗಾಗಿ ಹೊಸ IFSC ನವೀಕರಿಸಿ.',
        evYes: 'ನಿಷ್ಕ್ರಿಯ, ಮುಚ್ಚಿದ ಅಥವಾ ವಿಲೀನಗೊಂಡ ಬ್ಯಾಂಕ್ ಖಾತೆ / ಹಳೆಯ IFSC ವರದಿ ಮಾಡಲಾಗಿದೆ.',
        evNo: 'ಯಾವುದೇ ಖಾತೆ ನಿಷ್ಕ್ರಿಯತೆ ಅಥವಾ ವಿಲೀನ ವರದಿಯಾಗಿಲ್ಲ.',
      },
      admin_hold: {
        titleDefault: 'ಕಚೇರಿ ಮಟ್ಟದಲ್ಲಿ ಅನುಮೋದನೆ ಅಥವಾ ಪಾವತಿ ಬ್ಯಾಚ್ ಬಿಡುಗಡೆ ಬಾಕಿ',
        titleRejected: 'ಅರ್ಜಿ ತಿರಸ್ಕರಿಸಲಾಗಿದೆ — ತಿದ್ದುಪಡಿ ಅಥವಾ ಮೇಲ್ಮನವಿ ಅಗತ್ಯ',
        action: (office) => `${office} ಇಂದ ಲಿಖಿತ ಸ್ಥಿತಿ ಟಿಪ್ಪಣಿ ಪಡೆಯಿರಿ.`,
        evPending: (days, minD, maxD) => `${days} ದಿನಗಳ ನಂತರವೂ ಸ್ಥಿತಿ ಬಾಕಿ ಇದೆ (ಸಾಮಾನ್ಯ ಅವಧಿ ${minD}–${maxD} ದಿನಗಳು).`,
        evRejected: 'ಅರ್ಜಿ ತಿರಸ್ಕರಿಸಲಾಗಿದೆ — ಮರುಅರ್ಜಿ ಅಥವಾ ಮೇಲ್ಮನವಿಗಾಗಿ ಲಿಖಿತ ಕಾರಣ ಪಡೆಯಿರಿ.',
        evStopped: 'ಹಿಂದೆ ಬರುತ್ತಿದ್ದ ಪಾವತಿ ನಿಂತಿದೆ — ಸಾಮಾನ್ಯವಾಗಿ ಮರುಪರಿಶೀಲನೆ ಅಥವಾ ಆಡಿಟ್ ಕಾರಣದಿಂದ.',
        evElapsed: (days) => `ಕೊನೆಯ ಹಂತದಿಂದ ಕಳೆದ ಸಮಯ: ${days} ದಿನಗಳು.`,
      },
    },
  },
  hi: {
    layers: { payment: 'बैंक / भुगतान', biometric: 'बायोमेट्रिक / ई-केवाईसी', admin: 'रिकॉर्ड / कार्यालय' },
    matchText: (pct) => `${pct}% मिलान`,
    daysUnit: 'दिन',
    statusOptions: {
      approved_unpaid: 'स्वीकृत, पैसा नहीं मिला',
      pending: 'अभी भी लंबित',
      ekyc_pending: 'ई-केवाईसी / सत्यापन लंबित',
      stopped: 'पहले भुगतान के बाद रुक गया',
      rejected: 'अस्वीकृत',
    },
    tri: { unsure: 'पता नहीं', yes: 'हाँ', no: 'नहीं' },
    includedNameMismatch: 'नाम जांच से जोड़ा गया:',
    sensitiveBlocked: (kinds) =>
      `संवेदनशील जानकारी रोकी गई (${kinds}). कॉपी या प्रिंट करने से पहले आधार, फोन, बैंक खाता, IFSC, PAN, OTP या PIN हटाएँ।`,
    missedSummaryOverdue: (days, missed, shortfall) =>
      `${days} दिन बीत गए, लगभग ${missed} किस्त(किस्तें) लंबित${shortfall > 0 ? ` (अनुमानित ₹${shortfall.toLocaleString('en-IN')})` : ''}।`,
    missedSummaryElapsed: (days, hasLastPaid) =>
      `${hasLastPaid ? 'अंतिम भुगतान से' : 'आवेदन से'} ${days} दिन बीत चुके हैं।`,
    readAloudSummary: (schemeName, days, missed, topTitle, topAction) =>
      `${schemeName}. ${days} दिन बीत चुके हैं। ${missed} किस्तें बाकी हैं। ${topTitle ? `${topTitle}. ${topAction}` : ''}`,
    causes: {
      npci_seeding: {
        title: 'DBT के लिए बैंक खाते में आधार सीडिंग नहीं (NPCI मैपर)',
        action: 'अपनी बैंक शाखा में आधार DBT सीडिंग (NPCI) कराएँ या npci.org.in पर जांचें।',
        evNo: 'NPCI मैपर पर आधार DBT सीडिंग की पुष्टि नहीं है।',
        evUnsure: 'DBT सीडिंग की स्थिति अनिश्चित है — कई बैंक बिना NPCI मैपिंग के केवल KYC लिंक करते हैं।',
        evYes: 'आपने बताया कि आधार–बैंक सीडिंग सक्रिय है।',
        evApprovedUnpaid: 'आवेदन स्वीकृत है फिर भी पैसा खाते में नहीं आया।',
      },
      biometric_ekyc: {
        title: 'लंबित ई-केवाईसी, जीवन सत्यापन या बायोमेट्रिक विफलता',
        action: 'CSC, राशन दुकान या ब्लॉक कार्यालय में OTP/आइरिस/वैकल्पिक सत्यापन पूरा करें।',
        evBioFailed: 'हाल की फिंगरप्रिंट / बायोमेट्रिक जांच विफल रही।',
        evEkycNo: 'ई-केवाईसी या वार्षिक जीवन सत्यापन लंबित है।',
        evEkycUnsure: 'सत्यापन स्थिति की अभी पुष्टि नहीं हुई है।',
        evEkycYes: 'ई-केवाईसी / सत्यापन पूर्ण दर्ज है।',
      },
      name_mismatch: {
        title: 'आधार, बैंक और योजना रिकॉर्ड में नाम की वर्तनी अलग',
        action: 'स्थानीय कार्यालय में आधार, पासबुक और योजना डेटाबेस में एक जैसा नाम करवाएँ।',
        evFlaggedDefault: 'नाम जांच में 85% से कम मिलान का अंतर मिला।',
        evNotFlagged: 'कोई बड़ा नाम अंतर नहीं मिला — चारों दस्तावेज़ जांचने के लिए नाम टैब देखें।',
      },
      bank_inactive: {
        title: 'निष्क्रिय, बंद या मर्ज हुआ बैंक खाता / पुराना IFSC',
        action: 'पुष्टि करें कि खाता सक्रिय है और DBT के लिए नया IFSC अपडेट करवाएँ।',
        evYes: 'निष्क्रिय, बंद या मर्ज बैंक खाता / पुराना IFSC बताया गया।',
        evNo: 'खाता बंद या मर्ज होने की सूचना नहीं है।',
      },
      admin_hold: {
        titleDefault: 'कार्यालय स्तर पर मंजूरी या भुगतान बैच जारी होना लंबित',
        titleRejected: 'आवेदन अस्वीकृत — सुधार या अपील आवश्यक',
        action: (office) => `${office} से लिखित स्थिति नोट माँगें।`,
        evPending: (days, minD, maxD) => `${days} दिनों बाद भी स्थिति लंबित है (सामान्य समय ${minD}–${maxD} दिन)।`,
        evRejected: 'आवेदन अस्वीकृत है — दोबारा आवेदन या अपील के लिए लिखित कारण लें।',
        evStopped: 'पहले मिला लाभ रुक गया — अक्सर पुनः सत्यापन या ऑडिट रोक के कारण।',
        evElapsed: (days) => `पिछले चरण से बीता समय: ${days} दिन।`,
      },
    },
  },
  or: {
    layers: { payment: 'ବ୍ୟାଙ୍କ / ପେମେଣ୍ଟ', biometric: 'ବାୟୋମେଟ୍ରିକ / ଇ-କେୱାଇସି', admin: 'ରେକର୍ଡ / କାର୍ଯ୍ୟାଳୟ' },
    matchText: (pct) => `${pct}% ମେଳ`,
    daysUnit: 'ଦିନ',
    statusOptions: {
      approved_unpaid: 'ମଞ୍ଜୁର ହୋଇଛି, ଟଙ୍କା ଆସିନାହିଁ',
      pending: 'ଏବେବି ବାକି ଅଛି',
      ekyc_pending: 'ଇ-କେୱାଇସି / ଯାଞ୍ଚ ବାକି',
      stopped: 'ପୂର୍ବ ପେମେଣ୍ଟ ପରେ ବନ୍ଦ',
      rejected: 'ନାକଚ ହୋଇଛି',
    },
    tri: { unsure: 'ଜଣା ନାହିଁ', yes: 'ହଁ', no: 'ନା' },
    includedNameMismatch: 'ନାମ ଯାଞ୍ଚରୁ ଯୋଡ଼ାଗଲା:',
    sensitiveBlocked: (kinds) =>
      `ସମ୍ବେଦନଶୀଳ ତଥ୍ୟ ଅବରୋଧ କରାଗଲା (${kinds})। କପି ବା ପ୍ରିଣ୍ଟ ପୂର୍ବରୁ ଆଧାର, ଫୋନ, ବ୍ୟାଙ୍କ ଖାତା, IFSC, PAN, OTP କିମ୍ବା PIN ହଟାନ୍ତୁ।`,
    missedSummaryOverdue: (days, missed, shortfall) =>
      `${days} ଦିନ ବିତିଗଲାଣି, ପ୍ରାୟ ${missed}ଟି କିସ୍ତି ବକେୟା${shortfall > 0 ? ` (ଆନୁମାନିକ ₹${shortfall.toLocaleString('en-IN')})` : ''}।`,
    missedSummaryElapsed: (days, hasLastPaid) =>
      `${hasLastPaid ? 'ଶେଷ ପେମେଣ୍ଟଠାରୁ' : 'ଆବେଦନଠାରୁ'} ${days} ଦିନ ବିତିଗଲାଣି।`,
    readAloudSummary: (schemeName, days, missed, topTitle, topAction) =>
      `${schemeName}। ${days} ଦିନ ବିତିଗଲାଣି। ${missed}ଟି କିସ୍ତି ବାକି ଅଛି। ${topTitle ? `${topTitle}। ${topAction}` : ''}`,
    causes: {
      npci_seeding: {
        title: 'DBT ପାଇଁ ବ୍ୟାଙ୍କ ଖାତାରେ ଆଧାର ସିଡିଂ ହୋଇନାହିଁ (NPCI ମ୍ୟାପର)',
        action: 'ବ୍ୟାଙ୍କ ଶାଖାରେ ଆଧାର DBT ସିଡିଂ (NPCI) କରାନ୍ତୁ କିମ୍ବା npci.org.in ରେ ଯାଞ୍ଚ କରନ୍ତୁ।',
        evNo: 'NPCI ମ୍ୟାପରରେ ଆଧାର DBT ସିଡିଂ ନିଶ୍ଚିତ ହୋଇନାହିଁ।',
        evUnsure: 'DBT ସିଡିଂ ସ୍ଥିତି ଅନିଶ୍ଚିତ — ଅନେକ ବ୍ୟାଙ୍କ NPCI ମ୍ୟାପିଂ ବିନା KYC ଲିଙ୍କ କରନ୍ତି।',
        evYes: 'ଆଧାର–ବ୍ୟାଙ୍କ ସିଡିଂ ସକ୍ରିୟ ଥିବା ଦର୍ଶାଯାଇଛି।',
        evApprovedUnpaid: 'ଆବେଦନ ମଞ୍ଜୁର ହୋଇଥିଲେ ମଧ୍ୟ ଖାତାକୁ ଟଙ୍କା ଆସିନାହିଁ।',
      },
      biometric_ekyc: {
        title: 'ବାକି ଥିବା ଇ-କେୱାଇସି, ଜୀବନ ଯାଞ୍ଚ କିମ୍ବା ବାୟୋମେଟ୍ରିକ ବିଫଳତା',
        action: 'CSC, ରାସନ ଦୋକାନ କିମ୍ବା ବ୍ଲକ କାର୍ଯ୍ୟାଳୟରେ OTP/ଆଇରିସ୍ ଯାଞ୍ଚ ସମ୍ପୂର୍ଣ୍ଣ କରନ୍ତୁ।',
        evBioFailed: 'ନିକଟରେ ଆଙ୍ଗୁଠି ଛାପ / ବାୟୋମେଟ୍ରିକ ଯାଞ୍ଚ ବିଫଳ ହୋଇଛି।',
        evEkycNo: 'ଇ-କେୱାଇସି କିମ୍ବା ବାର୍ଷିକ ଜୀବନ ଯାଞ୍ଚ ବାକି ଅଛି।',
        evEkycUnsure: 'ଯାଞ୍ଚ ସ୍ଥିତି ଏପର୍ଯ୍ୟନ୍ତ ନିଶ୍ଚିତ ହୋଇନାହିଁ।',
        evEkycYes: 'ଇ-କେୱାଇସି / ଯାଞ୍ଚ ସମ୍ପୂର୍ଣ୍ଣ ହୋଇଛି।',
      },
      name_mismatch: {
        title: 'ଆଧାର, ବ୍ୟାଙ୍କ ଏବଂ ଯୋଜନା ରେକର୍ଡରେ ନାମ ବନାନ ପାର୍ଥକ୍ୟ',
        action: 'ସ୍ଥାନୀୟ କାର୍ଯ୍ୟାଳୟରେ ଆଧାର, ପାସବୁକ ଏବଂ ଯୋଜନା ରେକର୍ଡରେ ସମାନ ନାମ କରାନ୍ତୁ।',
        evFlaggedDefault: 'ନାମ ଯାଞ୍ଚରେ 85% ରୁ କମ୍ ମେଳ ଥିବା ପାର୍ଥକ୍ୟ ମିଳିଛି।',
        evNotFlagged: 'କୌଣସି ବଡ଼ ନାମ ପାର୍ଥକ୍ୟ ନାହିଁ — ସବୁ କାଗଜପତ୍ର ଯାଞ୍ଚ ପାଇଁ ନାମ ଟ୍ୟାବ ଖୋଲନ୍ତୁ।',
      },
      bank_inactive: {
        title: 'ନିଷ୍କ୍ରିୟ, ବନ୍ଦ କିମ୍ବା ମିଶ୍ରିତ ବ୍ୟାଙ୍କ ଖାତା / ପୁରୁଣା IFSC',
        action: 'ଖାତା ସକ୍ରିୟ ଥିବା ନିଶ୍ଚିତ କରନ୍ତୁ ଏବଂ ନୂଆ IFSC ଅପଡେଟ କରାନ୍ତୁ।',
        evYes: 'ନିଷ୍କ୍ରିୟ/ବନ୍ଦ/ମିଶ୍ରିତ ଖାତା କିମ୍ବା ପୁରୁଣା IFSC ଉଲ୍ଲେଖ ଅଛି।',
        evNo: 'ଖାତା ବନ୍ଦ କିମ୍ବା ମିଶ୍ରଣ ସୂଚନା ନାହିଁ।',
      },
      admin_hold: {
        titleDefault: 'କାର୍ଯ୍ୟାଳୟ ସ୍ତରରେ ମଞ୍ଜୁରୀ କିମ୍ବା ପେମେଣ୍ଟ ବ୍ୟାଚ୍ ବାକି',
        titleRejected: 'ଆବେଦନ ନାକଚ ହୋଇଛି — ସଂଶୋଧନ ବା ଅପିଲ ଆବଶ୍ୟକ',
        action: (office) => `${office} ଠାରୁ ଲିଖିତ ସ୍ଥିତି ନୋଟ୍ ମାଗନ୍ତୁ।`,
        evPending: (days, minD, maxD) => `${days} ଦିନ ପରେ ମଧ୍ୟ ସ୍ଥିତି ବାକି ଅଛି (ସାଧାରଣ ସମୟ ${minD}–${maxD} ଦିନ)।`,
        evRejected: 'ଆବେଦନ ନାକଚ ହୋଇଛି — ପୁନଃ ଆବେଦନ ପାଇଁ ଲିଖିତ କାରଣ ନିଅନ୍ତୁ।',
        evStopped: 'ପୂର୍ବରୁ ଆସୁଥିବା ଟଙ୍କା ବନ୍ଦ — ପୁନଃ ଯାଞ୍ଚ କିମ୍ବା ଅଡିଟ୍ କାରଣରୁ ହୋଇପାରେ।',
        evElapsed: (days) => `ଶେଷ ପଦକ୍ଷେପଠାରୁ ବିତିଥିବା ସମୟ: ${days} ଦିନ।`,
      },
    },
  },
  ta: {
    layers: { payment: 'வங்கி / கட்டணம்', biometric: 'பயோமெட்ரிக் / e-KYC', admin: 'பதிவுகள் / அலுவலகம்' },
    matchText: (pct) => `${pct}% பொருத்தம்`,
    daysUnit: 'நாட்கள்',
    statusOptions: {
      approved_unpaid: 'அங்கீகரிக்கப்பட்டது, பணம் வரவில்லை',
      pending: 'இன்னும் நிலுவையில்',
      ekyc_pending: 'e-KYC / சரிபார்ப்பு நிலுவை',
      stopped: 'முந்தைய கட்டணங்களுக்குப் பிறகு நின்றது',
      rejected: 'நிராகரிக்கப்பட்டது',
    },
    tri: { unsure: 'உறுதியில்லை', yes: 'ஆம்', no: 'இல்லை' },
    includedNameMismatch: 'பெயர் சரிபார்ப்பிலிருந்து சேர்க்கப்பட்டது:',
    sensitiveBlocked: (kinds) =>
      `முக்கிய விவரங்கள் தடுக்கப்பட்டன (${kinds}). ஆதார், தொலைபேசி, வங்கிக் கணக்கு, IFSC, PAN, OTP அல்லது PIN ஆகியவற்றை அகற்றவும்.`,
    missedSummaryOverdue: (days, missed, shortfall) =>
      `${days} நாட்கள் கடந்தன, சுமார் ${missed} தவணை நிலுவை${shortfall > 0 ? ` (மதிப்பீடு ₹${shortfall.toLocaleString('en-IN')})` : ''}.`,
    missedSummaryElapsed: (days, hasLastPaid) =>
      `${hasLastPaid ? 'கடைசி கட்டணத்திலிருந்து' : 'விண்ணப்பத்திலிருந்து'} ${days} நாட்கள் கடந்தன.`,
    readAloudSummary: (schemeName, days, missed, topTitle, topAction) =>
      `${schemeName}. ${days} நாட்கள் கடந்தன. ${missed} தவணைகள் நிலுவையில் உள்ளன. ${topTitle ? `${topTitle}. ${topAction}` : ''}`,
    causes: {
      npci_seeding: {
        title: 'DBT-க்கு வங்கிக் கணக்கில் ஆதார் இணைக்கப்படவில்லை (NPCI)',
        action: 'வங்கிக் கிளையில் ஆதார் DBT இணைப்பைச் செய்யுங்கள் அல்லது npci.org.in-இல் பார்க்கவும்.',
        evNo: 'NPCI மேப்பரில் ஆதார் DBT இணைப்பு உறுதி செய்யப்படவில்லை.',
        evUnsure: 'DBT இணைப்பு நிலை உறுதியாகவில்லை — சில வங்கிகள் NPCI இன்றி KYC மட்டுமே இணைக்கும்.',
        evYes: 'ஆதார்–வங்கி இணைப்பு செயலில் உள்ளதாகத் தெரிவித்துள்ளீர்கள்.',
        evApprovedUnpaid: 'விண்ணப்பம் அங்கீகரிக்கப்பட்டும் பணம் இன்னும் வரவில்லை.',
      },
      biometric_ekyc: {
        title: 'நிலுவையில் உள்ள e-KYC, ஆயுள் சரிபார்ப்பு அல்லது பயோமெட்ரிக் பிழை',
        action: 'CSC, ரேஷன் கடை அல்லது வட்டார அலுவலகத்தில் OTP/கண் கருவிழி சரிபார்ப்பை முடிக்கவும்.',
        evBioFailed: 'சமீபத்திய கைரேகை / பயோமெட்ரிக் சரிபார்ப்பு தோல்வியடைந்தது.',
        evEkycNo: 'e-KYC அல்லது ஆண்டு ஆயுள் சரிபார்ப்பு நிலுவையில் உள்ளது.',
        evEkycUnsure: 'சரிபார்ப்பு நிலை இன்னும் உறுதி செய்யப்படவில்லை.',
        evEkycYes: 'e-KYC / சரிபார்ப்பு முடிந்ததாகக் குறிக்கப்பட்டுள்ளது.',
      },
      name_mismatch: {
        title: 'ஆதார், வங்கி மற்றும் திட்டப் பதிவுகளில் பெயர் எழுத்துப் பிழை',
        action: 'உள்ளூர் அலுவலகத்தில் ஆதார், பாஸ்புக் மற்றும் திட்டப் பதிவுகளில் ஒரே பெயராகச் சரிசெய்யவும்.',
        evFlaggedDefault: 'பெயர் சரிபார்ப்பில் 85%-க்குக் குறைவான பொருத்தம் கண்டறியப்பட்டது.',
        evNotFlagged: 'பெரிய பெயர் வேறுபாடு இல்லை — நான்கு ஆவணங்களையும் பெயர் தாவலில் சரிபார்க்கவும்.',
      },
      bank_inactive: {
        title: 'செயலற்ற, மூடப்பட்ட அல்லது இணைக்கப்பட்ட வங்கிக் கணக்கு / பழைய IFSC',
        action: 'கணக்கு செயலில் உள்ளதா என உறுதிப்படுத்தி புதிய IFSC-ஐ புதுப்பிக்கவும்.',
        evYes: 'செயலற்ற / மூடப்பட்ட / இணைக்கப்பட்ட கணக்கு அல்லது பழைய IFSC தெரிவிக்கப்பட்டது.',
        evNo: 'வங்கிக் கணக்கு முடக்கம் அல்லது இணைப்பு தெரிவிக்கப்படவில்லை.',
      },
      admin_hold: {
        titleDefault: 'அலுவலக அளவில் ஒப்புதல் அல்லது கட்டணத் தொகுப்பு நிலுவை',
        titleRejected: 'விண்ணப்பம் நிராகரிக்கப்பட்டது — திருத்தம் அல்லது மேல்முறையீடு தேவை',
        action: (office) => `${office} இடமிருந்து எழுத்துப்பூர்வ நிலைக் குறிப்பைப் பெறுங்கள்.`,
        evPending: (days, minD, maxD) => `${days} நாட்களுக்குப் பிறகும் நிலுவையில் உள்ளது (சாதாரண காலம் ${minD}–${maxD} நாட்கள்).`,
        evRejected: 'விண்ணப்பம் நிராகரிக்கப்பட்டது — மீண்டும் விண்ணப்பிக்க எழுத்துப்பூர்வ காரணம் கேளுங்கள்.',
        evStopped: 'முன்பு கிடைத்த உதவி நிறுத்தப்பட்டது — மறுசரிபார்ப்பு காரணமாக இருக்கலாம்.',
        evElapsed: (days) => `கடைசி கட்டத்திலிருந்து கடந்த நாட்கள்: ${days}.`,
      },
    },
  },
  te: {
    layers: { payment: 'బ్యాంక్ / చెల్లింపు', biometric: 'బయోమెట్రిక్ / e-KYC', admin: 'రికార్డులు / కార్యాలయం' },
    matchText: (pct) => `${pct}% సరిపోలిక`,
    daysUnit: 'రోజులు',
    statusOptions: {
      approved_unpaid: 'ఆమోదించబడింది, డబ్బు రాలేదు',
      pending: 'ఇంకా పెండింగ్‌లో ఉంది',
      ekyc_pending: 'e-KYC / ధృవీకరణ పెండింగ్',
      stopped: 'గత చెల్లింపుల తర్వాత ఆగిపోయింది',
      rejected: 'తిరస్కరించబడింది',
    },
    tri: { unsure: 'తెలియదు', yes: 'అవును', no: 'కాదు' },
    includedNameMismatch: 'పేరు తనిఖీ నుండి చేర్చబడింది:',
    sensitiveBlocked: (kinds) =>
      `సున్నితమైన వివరాలు నిరోధించబడ్డాయి (${kinds}). ఆధార్, ఫోన్, బ్యాంక్ ఖాతా, IFSC, PAN, OTP లేదా PIN తొలగించండి.`,
    missedSummaryOverdue: (days, missed, shortfall) =>
      `${days} రోజులు గడిచాయి, సుమారు ${missed} వాయిదాలు పెండింగ్${shortfall > 0 ? ` (అంచనా ₹${shortfall.toLocaleString('en-IN')})` : ''}.`,
    missedSummaryElapsed: (days, hasLastPaid) =>
      `${hasLastPaid ? 'చివరి చెల్లింపు నుండి' : 'దరఖాస్తు నుండి'} ${days} రోజులు గడిచాయి.`,
    readAloudSummary: (schemeName, days, missed, topTitle, topAction) =>
      `${schemeName}. ${days} రోజులు గడిచాయి. ${missed} వాయిదాలు పెండింగ్‌లో ఉన్నాయి. ${topTitle ? `${topTitle}. ${topAction}` : ''}`,
    causes: {
      npci_seeding: {
        title: 'DBT కోసం బ్యాంక్ ఖాతాకు ఆధార్ సీడింగ్ కాలేదు (NPCI)',
        action: 'మీ బ్యాంక్ శాఖలో ఆధార్ DBT సీడింగ్ చేయించండి లేదా npci.org.in లో తనిఖీ చేయండి.',
        evNo: 'NPCI మ్యాపర్‌లో ఆధార్ DBT సీడింగ్ నిర్ధారించబడలేదు.',
        evUnsure: 'DBT సీడింగ్ స్థితి ఖచ్చితంగా లేదు — కొన్ని బ్యాంకులు NPCI లేకుండా KYC మాత్రమే లింక్ చేస్తాయి.',
        evYes: 'ఆధార్–బ్యాంక్ సీడింగ్ సక్రియంగా ఉందని తెలిపారు.',
        evApprovedUnpaid: 'దరఖాస్తు ఆమోదించబడినా ఖాతాకు డబ్బు చేరలేదు.',
      },
      biometric_ekyc: {
        title: 'పెండింగ్‌లో ఉన్న e-KYC, జీవిత ధృవీకరణ లేదా బయోమెట్రిక్ లోపం',
        action: 'CSC, రేషన్ దుకాణం లేదా బ్లాక్ కార్యాలయంలో OTP/ఐరిస్ ధృవీకరణ పూర్తి చేయండి.',
        evBioFailed: 'ఇటీవలి వేలిముద్ర / బయోమెట్రిక్ తనిఖీ విఫలమైంది.',
        evEkycNo: 'e-KYC లేదా వార్షిక జీవిత ధృవీకరణ పెండింగ్‌లో ఉంది.',
        evEkycUnsure: 'ధృవీకరణ స్థితి ఇంకా నిర్ధారించబడలేదు.',
        evEkycYes: 'e-KYC / ధృవీకరణ పూర్తయినట్లు నమోదైంది.',
      },
      name_mismatch: {
        title: 'ఆధార్, బ్యాంక్ మరియు పథక రికార్డులలో పేరు అక్షర తేడా',
        action: 'స్థానిక కార్యాలయంలో ఆధార్, పాస్‌బుక్ మరియు పథక రికార్డులలో ఒకే పేరు ఉండేలా సరిచేయండి.',
        evFlaggedDefault: 'పేరు తనిఖీలో 85% కంటే తక్కువ సరిపోలిక తేడా కనిపించింది.',
        evNotFlagged: 'పెద్ద పేరు తేడా లేదు — నాలుగు పత్రాల కోసం పేరు ట్యాబ్ చూడండి.',
      },
      bank_inactive: {
        title: 'నిష్క్రియ, మూసివేసిన లేదా విలీనమైన బ్యాంక్ ఖాతా / పాత IFSC',
        action: 'ఖాతా సక్రియంగా ఉందో లేదో నిర్ధారించి కొత్త IFSC అప్‌డేట్ చేయించండి.',
        evYes: 'నిష్క్రియ / మూసివేసిన / విలీనమైన ఖాతా లేదా పాత IFSC నివేదించబడింది.',
        evNo: 'బ్యాంక్ ఖాతా ఫ్రీజ్ లేదా విలీనం నివేదించబడలేదు.',
      },
      admin_hold: {
        titleDefault: 'కార్యాలయ స్థాయిలో ఆమోదం లేదా చెల్లింపు విడుదల పెండింగ్',
        titleRejected: 'దరఖాస్తు తిరస్కరించబడింది — సవరణ లేదా అప్పీల్ అవసరం',
        action: (office) => `${office} నుండి రాతపూర్వక స్థితి గమనిక పొందండి.`,
        evPending: (days, minD, maxD) => `${days} రోజుల తర్వాత కూడా పెండింగ్‌లో ఉంది (సాధారణ సమయం ${minD}–${maxD} రోజులు).`,
        evRejected: 'దరఖాస్తు తిరస్కరించబడింది — మళ్లీ దరఖాస్తు చేయడానికి రాతపూర్వక కారణం పొందండి.',
        evStopped: 'గతంలో వస్తున్న సహాయం ఆగిపోయింది — పునఃపరిశీలన కారణం కావచ్చు.',
        evElapsed: (days) => `చివరి దశ నుండి గడిచిన సమయం: ${days} రోజులు.`,
      },
    },
  },
  mr: {
    layers: { payment: 'बँक / पेमेंट', biometric: 'बायोमेट्रिक / ई-केवायसी', admin: 'नोंदी / कार्यालय' },
    matchText: (pct) => `${pct}% जुळणी`,
    daysUnit: 'दिवस',
    statusOptions: {
      approved_unpaid: 'मंजूर, पैसे आले नाहीत',
      pending: 'अजूनही प्रलंबित',
      ekyc_pending: 'ई-केवायसी / पडताळणी प्रलंबित',
      stopped: 'आधीच्या हप्त्यांनंतर थांबले',
      rejected: 'नाकारले',
    },
    tri: { unsure: 'माहित नाही', yes: 'होय', no: 'नाही' },
    includedNameMismatch: 'नाव तपासणीतून समाविष्ट:',
    sensitiveBlocked: (kinds) =>
      `संवेदनशील माहिती अवरोधित केली (${kinds}). आधार, फोन, बँक खाते, IFSC, PAN, OTP किंवा PIN काढा.`,
    missedSummaryOverdue: (days, missed, shortfall) =>
      `${days} दिवस उलटले, सुमारे ${missed} हप्ते प्रलंबित${shortfall > 0 ? ` (अंदाजे ₹${shortfall.toLocaleString('en-IN')})` : ''}.`,
    missedSummaryElapsed: (days, hasLastPaid) =>
      `${hasLastPaid ? 'शेवटच्या पेमेंटपासून' : 'अर्जापासून'} ${days} दिवस झाले.`,
    readAloudSummary: (schemeName, days, missed, topTitle, topAction) =>
      `${schemeName}. ${days} दिवस उलटले. ${missed} हप्ते बाकी आहेत. ${topTitle ? `${topTitle}. ${topAction}` : ''}`,
    causes: {
      npci_seeding: {
        title: 'DBT साठी बँक खात्याला आधार सीडिंग नाही (NPCI मॅपर)',
        action: 'बँक शाखेत आधार DBT सीडिंग (NPCI) करून घ्या किंवा npci.org.in वर तपासा.',
        evNo: 'NPCI मॅपरवर आधार DBT सीडिंगची खात्री नाही.',
        evUnsure: 'DBT सीडिंग स्थिती अनिश्चित — अनेक बँका NPCI शिवाय फक्त KYC जोडतात.',
        evYes: 'आधार–बँक सीडिंग सक्रिय असल्याचे तुम्ही नमूद केले आहे.',
        evApprovedUnpaid: 'अर्ज मंजूर असूनही पैसे खात्यात आलेले नाहीत.',
      },
      biometric_ekyc: {
        title: 'प्रलंबित ई-केवायसी, जीवन पडताळणी किंवा बायोमेट्रिक त्रुटी',
        action: 'CSC, रेशन दुकान किंवा तालुका कार्यालयात OTP/आयरिस पडताळणी पूर्ण करा.',
        evBioFailed: 'अलीकडील बोटांचे ठसे / बायोमेट्रिक तपासणी अयशस्वी झाली.',
        evEkycNo: 'ई-केवायसी किंवा वार्षिक जीवन पडताळणी प्रलंबित आहे.',
        evEkycUnsure: 'पडताळणी स्थितीची अद्याप खात्री झालेली नाही.',
        evEkycYes: 'ई-केवायसी / पडताळणी पूर्ण नोंदवली आहे.',
      },
      name_mismatch: {
        title: 'आधार, बँक आणि योजना नोंदीत नावाच्या स्पेलिंगमधील तफावत',
        action: 'स्थानिक कार्यालयात आधार, पासबुक आणि योजना नोंदीवर एकसारखे नाव करा.',
        evFlaggedDefault: 'नाव तपासणीत 85% पेक्षा कमी जुळणी आढळली.',
        evNotFlagged: 'मोठी नाव तफावत आढळली नाही — चारही कागदपत्रांसाठी नाव टॅब पहा.',
      },
      bank_inactive: {
        title: 'निष्क्रिय, बंद किंवा विलीन झालेले बँक खाते / जुने IFSC',
        action: 'खाते सुरू असल्याची खात्री करा आणि DBT साठी नवीन IFSC अपडेट करा.',
        evYes: 'निष्क्रिय, बंद किंवा विलीन बँक खाते / जुने IFSC नोंदवले आहे.',
        evNo: 'खाते बंद किंवा विलीनीकरणाची नोंद नाही.',
      },
      admin_hold: {
        titleDefault: 'कार्यालय स्तरावर मंजुरी किंवा पेमेंट बॅच प्रलंबित',
        titleRejected: 'अर्ज नाकारला — दुरुस्ती किंवा अपिलाची गरज',
        action: (office) => `${office} कडून लेखी स्थिती नोंद मागा.`,
        evPending: (days, minD, maxD) => `${days} दिवसांनंतरही स्थिती प्रलंबित आहे (सामान्य कालावधी ${minD}–${maxD} दिवस).`,
        evRejected: 'अर्ज नाकारला आहे — पुन्हा अर्जासाठी किंवा अपिलासाठी लेखी कारण घ्या.',
        evStopped: 'पूर्वी मिळणारा लाभ थांबला — फेरपडताळणीमुळे असू शकते.',
        evElapsed: (days) => `मागील टप्प्यापासून उलटलेला कालावधी: ${days} दिवस.`,
      },
    },
  },
  bn: {
    layers: { payment: 'ব্যাঙ্ক / পেমেন্ট', biometric: 'বায়োমেট্রিক / ই-কেওয়াইসি', admin: 'রেকর্ড / অফিস' },
    matchText: (pct) => `${pct}% মিল`,
    daysUnit: 'দিন',
    statusOptions: {
      approved_unpaid: 'অনুমোদিত, টাকা আসেনি',
      pending: 'এখনো বাকি আছে',
      ekyc_pending: 'ই-কেওয়াইসি / যাচাইকরণ বাকি',
      stopped: 'আগের কিস্তির পর বন্ধ হয়ে গেছে',
      rejected: 'প্রত্যাখ্যাত',
    },
    tri: { unsure: 'নিশ্চিত নই', yes: 'হ্যাঁ', no: 'না' },
    includedNameMismatch: 'নাম যাচাই থেকে যুক্ত:',
    sensitiveBlocked: (kinds) =>
      `সংবেদনশীল তথ্য আটকানো হয়েছে (${kinds})। আধার, ফোন, ব্যাঙ্ক অ্যাকাউন্ট, IFSC, PAN, OTP বা PIN মুছে ফেলুন।`,
    missedSummaryOverdue: (days, missed, shortfall) =>
      `${days} দিন পার হয়েছে, প্রায় ${missed}টি কিস্তি বকেয়া${shortfall > 0 ? ` (আনুমানিক ₹${shortfall.toLocaleString('en-IN')})` : ''}।`,
    missedSummaryElapsed: (days, hasLastPaid) =>
      `${hasLastPaid ? 'শেষ পেমেন্ট থেকে' : 'আবেদন থেকে'} ${days} দিন পার হয়েছে।`,
    readAloudSummary: (schemeName, days, missed, topTitle, topAction) =>
      `${schemeName}। ${days} দিন পার হয়েছে। ${missed}টি কিস্তি বাকি আছে। ${topTitle ? `${topTitle}। ${topAction}` : ''}`,
    causes: {
      npci_seeding: {
        title: 'DBT-এর জন্য ব্যাঙ্ক অ্যাকাউন্টে আধার সিডিং নেই (NPCI ম্যাপার)',
        action: 'ব্যাঙ্ক শাখায় আধার DBT সিডিং (NPCI) করান বা npci.org.in-এ দেখুন।',
        evNo: 'NPCI ম্যাপারে আধার DBT সিডিং নিশ্চিত হয়নি।',
        evUnsure: 'DBT সিডিং অবস্থা অনিশ্চিত — অনেক ব্যাঙ্ক NPCI ছাড়া শুধু KYC লিঙ্ক করে।',
        evYes: 'আপনি আধার–ব্যাঙ্ক সিডিং সক্রিয় বলে উল্লেখ করেছেন।',
        evApprovedUnpaid: 'আবেদন অনুমোদিত হলেও অ্যাকাউন্টে টাকা আসেনি।',
      },
      biometric_ekyc: {
        title: 'বকেয়া ই-কেওয়াইসি, জীবন যাচাই বা বায়োমেট্রিক ত্রুটি',
        action: 'CSC, রেশন দোকান বা ব্লক অফিসে OTP/আইরিস যাচাই সম্পূর্ণ করুন।',
        evBioFailed: 'সাম্প্রতিক আঙুলের ছাপ / বায়োমেট্রিক যাচাই ব্যর্থ হয়েছে।',
        evEkycNo: 'ই-কেওয়াইসি বা বার্ষিক জীবন যাচাই বাকি আছে।',
        evEkycUnsure: 'যাচাইকরণের অবস্থা এখনো নিশ্চিত হয়নি।',
        evEkycYes: 'ই-কেওয়াইসি / যাচাই সম্পূর্ণ হিসেবে চিহ্নিত।',
      },
      name_mismatch: {
        title: 'আধার, ব্যাঙ্ক ও প্রকল্প রেকর্ডে নামের বানানে অমিল',
        action: 'স্থানীয় অফিসে আধার, পাসবুক ও প্রকল্প রেকর্ডে একই বানান ঠিক করুন।',
        evFlaggedDefault: 'নাম যাচাইয়ে 85%-এর কম মিল পাওয়া গেছে।',
        evNotFlagged: 'বড় নামের অমিল পাওয়া যায়নি — চারটি নথি যাচাই করতে নাম ট্যাব দেখুন।',
      },
      bank_inactive: {
        title: 'নিষ্ক্রিয়, বন্ধ বা একীভূত ব্যাঙ্ক অ্যাকাউন্ট / পুরোনো IFSC',
        action: 'অ্যাকাউন্ট সক্রিয় আছে কি না দেখুন এবং নতুন IFSC আপডেট করান।',
        evYes: 'নিষ্ক্রিয়, বন্ধ বা একীভূত অ্যাকাউন্ট / পুরোনো IFSC জানানো হয়েছে।',
        evNo: 'অ্যাকাউন্ট বন্ধ বা একীভূত হওয়ার তথ্য নেই।',
      },
      admin_hold: {
        titleDefault: 'অফিস পর্যায়ে অনুমোদন বা পেমেন্ট ব্যাচ ছাড়া বাকি',
        titleRejected: 'আবেদন প্রত্যাখ্যাত — সংশোধন বা আপিল প্রয়োজন',
        action: (office) => `${office} থেকে লিখিত স্ট্যাটাস নোট চান।`,
        evPending: (days, minD, maxD) => `${days} দিন পরও অবস্থা পেন্ডিং আছে (সাধারণ সময় ${minD}–${maxD} দিন)।`,
        evRejected: 'আবেদন প্রত্যাখ্যাত হয়েছে — পুনরায় আবেদনের জন্য লিখিত কারণ নিন।',
        evStopped: 'আগে পাওয়া সুবিধা বন্ধ হয়েছে — পুনঃযাচাই বা অডিটের কারণে হতে পারে।',
        evElapsed: (days) => `শেষ ধাপ থেকে অতিবাহিত সময়: ${days} দিন।`,
      },
    },
  },
};

export function getPaymentCheckStrings(lang: CivicLang): PaymentCheckStrings {
  return PAYMENT_CHECK_I18N[lang] ?? PAYMENT_CHECK_I18N.en;
}

export function buildRegionalLetter(params: {
  lang: Exclude<CivicLang, 'en' | 'hi' | 'or'>;
  todayStr: string;
  scheme: CivicScheme;
  name: string;
  place: string;
  dist: string;
  ref: string;
  applied: string;
  missedSummary: string;
  topCauseTitle: string;
  extra: string;
}): string {
  const { lang, todayStr, scheme, name, place, dist, ref, applied, missedSummary, topCauseTitle, extra } = params;
  const schemeName = getLocalizedScheme(scheme, lang).name;

  const templates: Record<Exclude<CivicLang, 'en' | 'hi' | 'or'>, string[]> = {
    kn: [
      `ದಿನಾಂಕ: ${todayStr}`,
      `ಗೆ,`,
      `${scheme.officeContact}`,
      `ಜಿಲ್ಲೆ: ${dist}`,
      ``,
      `ವಿಷಯ: ${schemeName} (${scheme.shortName}) ಬಾಕಿ ಪಾವತಿ / ಸೌಲಭ್ಯ ಪರಿಶೀಲನೆ ಕುರಿತು ಮನವಿ`,
      ``,
      `ಮಾನ್ಯರೇ,`,
      ``,
      `ನಾನು ${name}, ವಾಸ ${place}, ಜಿಲ್ಲೆ ${dist}, ನನ್ನ ಬಾಕಿ ಇರುವ ${scheme.shortName} ಸೌಲಭ್ಯದ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಲು ಕೋರುತ್ತೇನೆ.`,
      `ಅರ್ಜಿ / ಕಾರ್ಡ್ ಸಂಖ್ಯೆ: ${ref}`,
      `ಅರ್ಜಿ / ಕೊನೆಯ ಪಾವತಿ ದಿನಾಂಕ: ${applied}`,
      missedSummary ? `ವಿಳಂಬ ವಿವರ: ${missedSummary}` : '',
      ``,
      `ಸಂಭವನೀಯ ಮುಖ್ಯ ಕಾರಣ: ${topCauseTitle}`,
      extra ? `ಹೆಚ್ಚುವರಿ ಟಿಪ್ಪಣಿ: ${extra}` : '',
      ``,
      `ದಯವಿಟ್ಟು ನನ್ನ ದಾಖಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಯಾವುದೇ ಇ-ಕೆವೈಸಿ, ಹೆಸರು ತಿದ್ದುಪಡಿ ಅಥವಾ ಬ್ಯಾಂಕ್ ಸೀಡಿಂಗ್ ಬಾಕಿ ಇದ್ದರೆ ಲಿಖಿತವಾಗಿ ತಿಳಿಸಿ. ಈ ಮನವಿಗೆ ಸ್ವೀಕೃತಿ / ಡೈರಿ ಸಂಖ್ಯೆ ನೀಡಬೇಕಾಗಿ ವಿನಂತಿ.`,
      ``,
      `ತಮ್ಮ ವಿಶ್ವಾಸಿ,`,
      `${name}`,
      `${place}, ${dist}`,
      ``,
      `ಸೂಚನೆ: ಸುರಕ್ಷತೆಗಾಗಿ ಈ ಪತ್ರದಲ್ಲಿ ಆಧಾರ್, ಫೋನ್ ಸಂಖ್ಯೆ, ಬ್ಯಾಂಕ್ ಖಾತೆ, IFSC, PAN ಅಥವಾ OTP ವಿವರಗಳನ್ನು ಸೇರಿಸಲಾಗಿಲ್ಲ.`,
    ],
    ta: [
      `தேதி: ${todayStr}`,
      `பெறுநர்,`,
      `${scheme.officeContact}`,
      `மாவட்டம்: ${dist}`,
      ``,
      `பொருள்: ${schemeName} (${scheme.shortName}) நிலுவைத் தொகை பரிசீலனை கோரிக்கை`,
      ``,
      `ஐயா / அம்மா,`,
      ``,
      `${place}, ${dist} மாவட்டத்தைச் சேர்ந்த ${name} ஆகிய நான், நிலுவையில் உள்ள ${scheme.shortName} உதவித்தொகையின் நிலையைச் சரிபார்க்க வேண்டுகிறேன்.`,
      `விண்ணப்ப / அட்டை எண்: ${ref}`,
      `விண்ணப்ப / கடைசி கட்டணத் தேதி: ${applied}`,
      missedSummary ? `தாமத விவரம்: ${missedSummary}` : '',
      ``,
      `முக்கிய சாத்தியமான காரணம்: ${topCauseTitle}`,
      extra ? `கூடுதல் குறிப்பு: ${extra}` : '',
      ``,
      `தயவுசெய்து என் பதிவைச் சரிபார்த்து, e-KYC, பெயர் திருத்தம் அல்லது வங்கி இணைப்பு நிலுவை இருந்தால் எழுத்துப்பூர்வமாகத் தெரிவிக்கவும். ஒப்புகை / டயரி எண்ணை வழங்கவும்.`,
      ``,
      `தங்கள் உண்மையுள்ள,`,
      `${name}`,
      `${place}, ${dist}`,
      ``,
      `குறிப்பு: பாதுகாப்பிற்காக ஆதார், தொலைபேசி, வங்கிக் கணக்கு, IFSC, PAN அல்லது OTP இதில் சேர்க்கப்படவில்லை.`,
    ],
    te: [
      `తేదీ: ${todayStr}`,
      `కు,`,
      `${scheme.officeContact}`,
      `జిల్లా: ${dist}`,
      ``,
      `విషయం: ${schemeName} (${scheme.shortName}) పెండింగ్ చెల్లింపు పరిశీలన కోసం విజ్ఞప్తి`,
      ``,
      `గౌరవనీయులైన సార్ / మేడమ్,`,
      ``,
      `${place}, ${dist} జిల్లాకు చెందిన ${name} అయిన నేను, నా పెండింగ్ ${scheme.shortName} ప్రయోజనం స్థితిని తనిఖీ చేయాలని కోరుతున్నాను.`,
      `దరఖాస్తు / కార్డ్ సంఖ్య: ${ref}`,
      `దరఖాస్తు / చివరి చెల్లింపు తేదీ: ${applied}`,
      missedSummary ? `ఆలస్య వివరం: ${missedSummary}` : '',
      ``,
      `సంభావ్య ప్రధాన కారణం: ${topCauseTitle}`,
      extra ? `అదనపు వివరం: ${extra}` : '',
      ``,
      `దయచేసి నా రికార్డును పరిశీలించి, ఏదైనా e-KYC, పేరు సవరణ లేదా బ్యాంక్ సీడింగ్ పెండింగ్ ఉంటే రాతపూర్వకంగా తెలియజేయండి. రసీదు / డైరీ సంఖ్య అందించగలరు.`,
      ``,
      `ఇట్లు,`,
      `${name}`,
      `${place}, ${dist}`,
      ``,
      `గమనిక: భద్రత కోసం ఈ లేఖలో ఆధార్, ఫోన్, బ్యాంక్ ఖాతా, IFSC, PAN లేదా OTP చేర్చబడలేదు.`,
    ],
    mr: [
      `दिनांक: ${todayStr}`,
      `प्रति,`,
      `${scheme.officeContact}`,
      `जिल्हा: ${dist}`,
      ``,
      `विषय: ${schemeName} (${scheme.shortName}) प्रलंबित लाभाच्या तपासणीसाठी विनंती`,
      ``,
      `महोदय / महोदया,`,
      ``,
      `मी, ${name}, राहणार ${place}, जिल्हा ${dist}, माझ्या प्रलंबित ${scheme.shortName} लाभाची स्थिती तपासण्याची विनंती करतो/करते.`,
      `अर्ज / कार्ड क्रमांक: ${ref}`,
      `अर्ज / शेवटची पेमेंट तारीख: ${applied}`,
      missedSummary ? `विलंबाचा तपशील: ${missedSummary}` : '',
      ``,
      `संभाव्य मुख्य कारण: ${topCauseTitle}`,
      extra ? `अतिरिक्त माहिती: ${extra}` : '',
      ``,
      `कृपया माझ्या नोंदी तपासून काही ई-केवायसी, नाव दुरुस्ती किंवा बँक सीडिंग प्रलंबित असल्यास लेखी कळवावे. तसेच या अर्जाची पोचपावती / डायरी क्रमांक द्यावा.`,
      ``,
      `आपला / आपली विश्वासू,`,
      `${name}`,
      `${place}, ${dist}`,
      ``,
      `टीप: सुरक्षिततेसाठी या पत्रात आधार, फोन, बँक खाते, IFSC, PAN किंवा OTP दिलेला नाही.`,
    ],
    bn: [
      `তারিখ: ${todayStr}`,
      `প্রতি,`,
      `${scheme.officeContact}`,
      `জেলা: ${dist}`,
      ``,
      `বিষয়: ${schemeName} (${scheme.shortName})-এর বকেয়া অর্থ যাচাইয়ের আবেদন`,
      ``,
      `মহাশয় / মহাশয়া,`,
      ``,
      `আমি, ${name}, ঠিকানা ${place}, জেলা ${dist}, আমার বকেয়া ${scheme.shortName} সুবিধার অবস্থা যাচাই করার অনুরোধ করছি।`,
      `আবেদন / কার্ড নম্বর: ${ref}`,
      `আবেদন / শেষ পেমেন্টের তারিখ: ${applied}`,
      missedSummary ? `বিলম্বের বিবরণ: ${missedSummary}` : '',
      ``,
      `সম্ভাব্য মূল কারণ: ${topCauseTitle}`,
      extra ? `অতিরিক্ত তথ্য: ${extra}` : '',
      ``,
      `অনুগ্রহ করে আমার নথি যাচাই করুন এবং কোনো ই-কেওয়াইসি, নাম সংশোধন বা ব্যাঙ্ক সিডিং বাকি থাকলে লিখিতভাবে জানান। অনুগ্রহ করে প্রাপ্তিস্বীকার / ডায়েরি নম্বর দিন।`,
      ``,
      `বিনীত,`,
      `${name}`,
      `${place}, ${dist}`,
      ``,
      `বিঃদ্রঃ: নিরাপত্তার জন্য এই চিঠিতে আধার, ফোন, ব্যাঙ্ক অ্যাকাউন্ট, IFSC, PAN বা OTP উল্লেখ করা হয়নি।`,
    ],
  };

  return templates[lang]
    .filter((line) => line !== undefined)
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');
}
