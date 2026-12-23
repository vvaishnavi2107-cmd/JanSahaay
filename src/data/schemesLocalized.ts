import type { LangCode } from './langMeta';
import type { SchemeEntry } from '../engine/schemeMatcher';

export interface LocalizedSchemeContent {
  name: string;
  authority: string;
  benefitBadge: string;
  whoFor: string;
  risks: string[];
  plan: { when: string; how: string; where: string };
  officialUrl?: string;
  officialPortalLabel?: string;
  applySteps?: string[];
}

type SchemeDict = Record<string, LocalizedSchemeContent>;

export const SCHEME_META_EN: SchemeDict = {
  pmmvy: {
    name: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)',
    authority: 'Ministry of Women & Child Development',
    benefitBadge: '₹5,000 – ₹6,000',
    whoFor: 'Pregnant or lactating mothers (1st child or 2nd girl child)',
    risks: [
      'NPCI Aadhaar mapper mismatch can delay instalments after approval.',
      'Name mismatch between bank passbook and MCP card causes rejection.',
      'New bank account e-KYC can overwrite your last-seeded DBT bank.',
    ],
    plan: {
      when: 'Within 150 days of pregnancy being recorded.',
      how: 'Submit Form 1-A with MCP card and keep DBT seeding active.',
      where: 'Anganwadi Centre, health clinic, or pmmvy.wcd.gov.in.',
    },
  },
  ssy: {
    name: 'Sukanya Samriddhi Yojana (SSY)',
    authority: 'Department of Posts / Ministry of Finance',
    benefitBadge: 'Tax-Free Savings',
    whoFor: 'Parents of a girl child aged under 10 years',
    risks: [
      'Missing ₹250 minimum yearly deposit pauses the account until penalty is paid.',
      'Maximum two accounts per family (except twins/triplets).',
    ],
    plan: {
      when: 'Anytime from birth until the girl turns 10.',
      how: 'Bring birth certificate, guardian ID proof, and ₹250+ deposit.',
      where: 'Any Post Office or authorized bank branch.',
    },
  },
  nsp_post_matric: {
    name: 'NSP Post-Matric Scholarship',
    authority: 'National Scholarship Portal',
    benefitBadge: 'Tuition + Allowance',
    whoFor: 'Enrolled students (age 14–35) in eligible income bands',
    risks: [
      'Missing OTR or institute verification deadline stops sanction.',
      'Minor accounts or unseeded accounts trigger PFMS failure.',
      'Never pay agents promising guaranteed scholarship approval.',
    ],
    plan: {
      when: 'Annual window (usually July to November).',
      how: 'Complete OTR, upload certificates, and get school verification.',
      where: 'Official portal only: scholarships.gov.in.',
    },
  },
  ignoaps: {
    name: 'Indira Gandhi Old Age Pension (IGNOAPS)',
    authority: 'NSAP / Ministry of Rural Development',
    benefitBadge: 'Monthly Pension',
    whoFor: 'Senior citizens aged 60+ in low-income / BPL households',
    risks: [
      'Late annual Life Certificate (Jeevan Pramaan) pauses pension.',
      'Dormant bank accounts may freeze incoming DBT credits.',
      'Ignore callers demanding OTP to renew PPO.',
    ],
    plan: {
      when: 'At age 60+; renew Life Certificate every year.',
      how: 'Submit age proof, income/BPL card, and passbook copy.',
      where: 'Gram Panchayat, Block/Municipal office, CSC, or UMANG.',
    },
  },
  pmsym: {
    name: 'PM Shram Yogi Maan-Dhan (PM-SYM)',
    authority: 'Ministry of Labour & Employment',
    benefitBadge: '₹3,000 / month',
    whoFor: 'Unorganized workers (age 18–40) earning under ₹15,000/month',
    risks: [
      'Low account balance can bounce monthly auto-debit contributions.',
      'EPFO, ESIC, or NPS members are not eligible.',
    ],
    plan: {
      when: 'Join between ages 18 and 40.',
      how: 'Enroll with e-Shram/passbook and set ₹55–₹200/month contribution.',
      where: 'CSC centre or maandhan.in.',
    },
  },
  mgnrega: {
    name: 'MGNREGA Guaranteed Wage DBT',
    authority: 'Ministry of Rural Development',
    benefitBadge: '100 Days Wages',
    whoFor: 'Rural households seeking guaranteed manual wage work',
    risks: [
      'ABPS rejection if your bank account is not mapped on NPCI.',
      'Spelling mismatch between Job Card and bank record stalls payment.',
    ],
    plan: {
      when: 'Request Job Card anytime; apply for work 14 days ahead.',
      how: 'Apply at Gram Panchayat and check muster roll & NPCI status.',
      where: 'Local Gram Panchayat (track at nrega.nic.in).',
    },
  },
  pmuy: {
    name: 'PM Ujjwala Yojana (LPG Subsidy)',
    authority: 'Ministry of Petroleum & Natural Gas',
    benefitBadge: 'LPG + Subsidy',
    whoFor: 'Adult BPL/AAY women without an existing LPG connection',
    risks: [
      'Pending distributor e-KYC pauses refill subsidy transfers.',
      'Subsidy goes to your most recently NPCI-seeded bank account.',
    ],
    plan: {
      when: 'Anytime if household has no LPG connection.',
      how: 'Complete gas agency e-KYC and confirm active DBT bank account.',
      where: 'Indane / HP / Bharatgas distributor or pmuy.gov.in.',
    },
  },
  pmjay: {
    name: 'Ayushman Bharat PM-JAY Health Cover',
    authority: 'National Health Authority',
    benefitBadge: 'Up to ₹5 Lakh / yr',
    whoFor: 'Eligible low-income families needing cashless hospital care',
    risks: [
      'Avoid WhatsApp links charging ₹500 for cards — verification is free.',
      'Name mismatch on ration card slows hospital approval.',
    ],
    plan: {
      when: 'Verify eligibility anytime before hospitalization.',
      how: 'Check via ration/family ID and visit Ayushman Mitra desk.',
      where: 'Empanelled hospital, CSC, or beneficiary.nha.gov.in.',
    },
  },
  nfbs: {
    name: 'National Family Benefit Scheme (NFBS)',
    authority: 'NSAP / Ministry of Rural Development',
    benefitBadge: '₹20,000 Grant',
    whoFor: 'BPL families after loss of primary breadwinner (age 18–59)',
    risks: [
      'Delayed filing past state limits needs extra approval.',
      'Ensure applicant bank account is active and NPCI-mapped.',
    ],
    plan: {
      when: 'Apply soon after obtaining the death certificate.',
      how: 'Submit BPL proof, death certificate, and passbook copy.',
      where: 'Block/Tehsil Social Welfare office or e-district portal.',
    },
  },
  pm_vishwakarma: {
    name: 'PM Vishwakarma Artisan Support',
    authority: 'Ministry of MSME',
    benefitBadge: 'Up to ₹15,000 Toolkit',
    whoFor: 'Traditional artisans & craftspeople in 18 listed trades',
    risks: [
      'SMS links demanding registration fees are scams.',
      'Requires 3-stage local to district verification.',
    ],
    plan: {
      when: 'Anytime if working in one of 18 listed trades.',
      how: 'Register free via biometric verification with ration card.',
      where: 'Nearest CSC or pmvishwakarma.gov.in.',
    },
  },
};

export const SCHEME_META_HI: SchemeDict = {
  pmmvy: {
    name: 'प्रधानमंत्री मातृ वंदना योजना',
    authority: 'महिला एवं बाल विकास मंत्रालय',
    benefitBadge: '₹5,000 – ₹6,000',
    whoFor: 'गर्भवती व स्तनपान कराने वाली माताएं (पहली संतान या दूसरी बेटी)',
    risks: [
      'मंजूरी के बाद भी एनपीसीआई मैपर गड़बड़ी से किश्त रुक सकती है।',
      'पासबुक और एमसीपी कार्ड में नाम अंतर से आवेदन अस्वीकार हो सकता है।',
      'नए खाते की ई-केवाईसी से पुराना डीबीटी बैंक बदल सकता है।',
    ],
    plan: {
      when: 'गर्भावस्था दर्ज होते ही 150 दिनों के भीतर।',
      how: 'एमसीपी कार्ड के साथ फॉर्म भरें और डीबीटी सीडिंग सक्रिय रखें।',
      where: 'आंगनवाड़ी केंद्र, स्वास्थ्य केंद्र या pmmvy.wcd.gov.in।',
    },
  },
  ssy: {
    name: 'सुकन्या समृद्धि योजना',
    authority: 'डाक विभाग / वित्त मंत्रालय',
    benefitBadge: 'कर-मुक्त बचत',
    whoFor: '10 वर्ष से कम उम्र की बेटी के माता-पिता',
    risks: [
      'हर वर्ष न्यूनतम ₹250 जमा न करने पर खाता रुक सकता है।',
      'एक परिवार में अधिकतम दो खाते (जुड़वां को छोड़कर)।',
    ],
    plan: {
      when: 'जन्म से 10 वर्ष की आयु तक कभी भी।',
      how: 'जन्म प्रमाण पत्र, अभिभावक पहचान व ₹250+ जमा के साथ खोलें।',
      where: 'किसी भी डाकघर या अधिकृत बैंक शाखा में।',
    },
  },
  nsp_post_matric: {
    name: 'एनएसपी पोस्ट-मैट्रिक छात्रवृत्ति',
    authority: 'राष्ट्रीय छात्रवृत्ति पोर्टल',
    benefitBadge: 'शुल्क + भत्ता',
    whoFor: 'पात्र आय वर्ग के नामांकित छात्र (आयु 14–35)',
    risks: [
      'ओटीआर या संस्थान सत्यापन छूटने पर राशि रुक जाती है।',
      'माइनर या बिना एनपीसीआई वाले खाते से भुगतान फेल हो सकता है।',
      'एजेंट को कभी शुल्क न दें।',
    ],
    plan: {
      when: 'वार्षिक आवेदन अवधि (आमतौर पर जुलाई–नवंबर)।',
      how: 'ओटीआर पूरा करें, प्रमाण पत्र अपलोड करें और कॉलेज सत्यापन कराएं।',
      where: 'केवल scholarships.gov.in पोर्टल।',
    },
  },
  ignoaps: {
    name: 'इंदिरा गांधी वृद्धावस्था पेंशन',
    authority: 'ग्रामीण विकास मंत्रालय',
    benefitBadge: 'मासिक पेंशन',
    whoFor: '60+ वर्ष के बीपीएल / कम आय वाले वरिष्ठ नागरिक',
    risks: [
      'समय पर जीवन प्रमाण पत्र जमा न होने से पेंशन रुक जाती है।',
      'निष्क्रिय खाते में डीबीटी अटक सकता है।',
      'पीपीओ नवीनीकरण के नाम पर ओटीपी न दें।',
    ],
    plan: {
      when: '60 वर्ष पूरे होने पर; हर साल जीवन प्रमाण नवीनीकरण।',
      how: 'आयु प्रमाण, बीपीएल कार्ड और पासबुक प्रति जमा करें।',
      where: 'ग्राम पंचायत, ब्लॉक कार्यालय, सीएससी या उमंग ऐप।',
    },
  },
  pmsym: {
    name: 'पीएम श्रम योगी मानधन योजना',
    authority: 'श्रम एवं रोजगार मंत्रालय',
    benefitBadge: '₹3,000 / माह',
    whoFor: '₹15,000/माह से कम आय वाले असंगठित श्रमिक (आयु 18–40)',
    risks: [
      'खाते में कम बैलेंस से ऑटो-डेबिट फेल हो सकता है।',
      'ईपीएफओ/ईएसआईसी/एनपीएस सदस्य पात्र नहीं हैं।',
    ],
    plan: {
      when: '18 से 40 वर्ष की आयु के बीच।',
      how: 'ई-श्रम/पासबुक से ₹55–₹200 मासिक अंशदान चुनें।',
      where: 'सीएससी केंद्र या maandhan.in।',
    },
  },
  mgnrega: {
    name: 'मनरेगा मजदूरी डीबीटी योजना',
    authority: 'ग्रामीण विकास मंत्रालय',
    benefitBadge: '100 दिन काम',
    whoFor: 'ग्रामीण परिवार जो गारंटीड मजदूरी रोजगार चाहते हैं',
    risks: [
      'एनपीसीआई लिंक न होने पर एबीपीएस मजदूरी अटकती है।',
      'जॉब कार्ड और बैंक नाम अंतर से भुगतान रुकता है।',
    ],
    plan: {
      when: 'कभी भी जॉब कार्ड; काम के लिए 14 दिन पहले मांग करें।',
      how: 'ग्राम पंचायत में आवेदन दें और मस्टर रोल जांचें।',
      where: 'ग्राम पंचायत कार्यालय (nrega.nic.in)।',
    },
  },
  pmuy: {
    name: 'पीएम उज्ज्वला योजना (एलपीजी)',
    authority: 'पेट्रोलियम मंत्रालय',
    benefitBadge: 'एलपीजी + सब्सिडी',
    whoFor: 'बीपीएल/एएवाई वयस्क महिलाएं जिनके घर गैस कनेक्शन नहीं है',
    risks: [
      'गैस एजेंसी ई-केवाईसी लंबित होने से सब्सिडी रुक सकती है।',
      'सब्सिडी सबसे नए एनपीसीआई-सीडेड खाते में जाती है।',
    ],
    plan: {
      when: 'घर में गैस कनेक्शन न हो तो कभी भी।',
      how: 'गैस वितरक पर ई-केवाईसी पूरा करें।',
      where: 'गैस वितरक या pmuy.gov.in।',
    },
  },
  pmjay: {
    name: 'आयुष्मान भारत स्वास्थ्य सुरक्षा',
    authority: 'राष्ट्रीय स्वास्थ्य प्राधिकरण',
    benefitBadge: '₹5 लाख / वर्ष तक',
    whoFor: 'कैशलेस अस्पताल इलाज के पात्र कम आय वाले परिवार',
    risks: [
      'व्हाट्सएप पर ₹500 मांगने वाले लिंक फर्जी हैं — जांच निःशुल्क है।',
      'राशन कार्ड में नाम अंतर से स्वीकृति में देरी होती है।',
    ],
    plan: {
      when: 'अस्पताल में भर्ती से पहले कभी भी पात्रता जांचें।',
      how: 'राशन/परिवार आईडी से आयुष्मान मित्र डेस्क पर सत्यापन कराएं।',
      where: 'सूचीबद्ध अस्पताल, सीएससी या beneficiary.nha.gov.in।',
    },
  },
  nfbs: {
    name: 'राष्ट्रीय पारिवारिक लाभ योजना',
    authority: 'ग्रामीण विकास मंत्रालय',
    benefitBadge: '₹20,000 एकमुश्त',
    whoFor: 'मुख्य कमाने वाले (18–59 वर्ष) के निधन पर बीपीएल परिवार',
    risks: [
      'देर से आवेदन करने पर अतिरिक्त मंजूरी लेनी पड़ती है।',
      'आवेदक का बैंक खाता सक्रिय व एनपीसीआई-सीडेड रखें।',
    ],
    plan: {
      when: 'मृत्यु प्रमाण पत्र मिलने के तुरंत बाद।',
      how: 'बीपीएल प्रमाण, मृत्यु प्रमाण व पासबुक प्रति जमा करें।',
      where: 'ब्लॉक/तहसील समाज कल्याण कार्यालय।',
    },
  },
  pm_vishwakarma: {
    name: 'पीएम विश्वकर्मा कारीगर योजना',
    authority: 'एमएसएमई मंत्रालय',
    benefitBadge: '₹15,000 टूलकिट',
    whoFor: '18 पारंपरिक कारीगर व्यवसायों से जुड़े शिल्पकार',
    risks: [
      'पंजीकरण शुल्क मांगने वाले एसएमएस लिंक धोखाधड़ी हैं।',
      'तीन चरणों में स्थानीय से जिला स्तर सत्यापन होता है।',
    ],
    plan: {
      when: 'कभी भी, यदि सूचीबद्ध पारंपरिक कारीगर हैं।',
      how: 'सीएससी में राशन कार्ड सहित निःशुल्क बायोमेट्रिक पंजीकरण करें।',
      where: 'नजदीकी सीएससी या pmvishwakarma.gov.in।',
    },
  },
};

export const SCHEME_META_KN: SchemeDict = {
  pmmvy: {
    name: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಮಾತೃ ವಂದನಾ ಯೋಜನೆ',
    authority: 'ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಅಭಿವೃದ್ಧಿ ಇಲಾಖೆ',
    benefitBadge: '₹5,000 – ₹6,000',
    whoFor: 'ಗರ್ಭಿಣಿ ಮತ್ತು ಬಾಣಂತಿ ತಾಯಂದಿರು (ಮೊದಲ ಮಗು ಅಥವಾ 2ನೇ ಹೆಣ್ಣು ಮಗು)',
    risks: [
      'ಅನುಮೋದನೆ ನಂತರವೂ ಎನ್‌ಪಿಸಿಐ ಮ್ಯಾಪರ್ ದೋಷದಿಂದ ಕಂತು ತಡವಾಗಬಹುದು.',
      'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಮತ್ತು ಎಂಸಿಪಿ ಕಾರ್ಡ್ ಹೆಸರಿನಲ್ಲಿ ವ್ಯತ್ಯಾಸವಿದ್ದರೆ ತಿರಸ್ಕೃತವಾಗಬಹುದು.',
      'ಹೊಸ ಬ್ಯಾಂಕ್ ಖಾತೆ ತೆರೆಯುವುದರಿಂದ ಹಳೆಯ ಡಿಬಿಟಿ ಖಾತೆ ಬದಲಾಗಬಹುದು.',
    ],
    plan: {
      when: 'ಗರ್ಭಧಾರಣೆ ದಾಖಲಾದ 150 ದಿನಗಳ ಒಳಗೆ.',
      how: 'ಎಂಸಿಪಿ ಕಾರ್ಡ್‌ನೊಂದಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಮತ್ತು ಡಿಬಿಟಿ ಸೀಡಿಂಗ್ ಸಕ್ರಿಯವಾಗಿರಿಸಿ.',
      where: 'ಅಂಗನವಾಡಿ ಕೇಂದ್ರ, ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆ ಅಥವಾ pmmvy.wcd.gov.in.',
    },
  },
  ssy: {
    name: 'ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಯೋಜನೆ',
    authority: 'ಅಂಚೆ ಇಲಾಖೆ / ಹಣಕಾಸು ಸಚಿವಾಲಯ',
    benefitBadge: 'ತೆರಿಗೆ-ಮುಕ್ತ ಉಳಿತಾಯ',
    whoFor: '10 ವರ್ಷದೊಳಗಿನ ಹೆಣ್ಣು ಮಗುವಿನ ಪೋಷಕರು',
    risks: [
      'ವರ್ಷಕ್ಕೆ ಕನಿಷ್ಠ ₹250 ಜಮಾ ಮಾಡದಿದ್ದರೆ ಖಾತೆ ಸ್ಥಗಿತಗೊಳ್ಳಬಹುದು.',
      'ಒಂದು ಕುಟುಂಬದಲ್ಲಿ ಗರಿಷ್ಠ ಎರಡು ಖಾತೆಗಳಿಗೆ ಮಾತ್ರ ಅವಕಾಶ.',
    ],
    plan: {
      when: 'ಮಗುವಿನ ಜನನದಿಂದ 10 ವರ್ಷ ತುಂಬುವವರೆಗೆ ಯಾವಾಗಲಾದರೂ.',
      how: 'ಜನನ ಪ್ರಮಾಣಪತ್ರ, ಪೋಷಕರ ಗುರುತಿನ ಚೀಟಿ ಮತ್ತು ₹250+ ಜಮಾ ನೀಡಿ.',
      where: 'ಯಾವುದೇ ಅಂಚೆ ಕಚೇರಿ ಅಥವಾ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಶಾಖೆ.',
    },
  },
  nsp_post_matric: {
    name: 'ಎನ್‌ಎಸ್‌ಪಿ ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿವೇತನ',
    authority: 'ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್',
    benefitBadge: 'ಶುಲ್ಕ + ಭತ್ಯೆ',
    whoFor: 'ಕಡಿಮೆ ಆದಾಯದ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರುವ ವಿದ್ಯಾರ್ಥಿಗಳು (ವಯಸ್ಸು 14–35)',
    risks: [
      'ಒಟಿಆರ್ ಅಥವಾ ಕಾಲೇಜು ಪರಿಶೀಲನೆ ತಪ್ಪಿದರೆ ಹಣ ಸಿಗುವುದಿಲ್ಲ.',
      'ಮೈನರ್ ಅಥವಾ ಎನ್‌ಪಿಸಿಐ ಸೀಡಿಂಗ್ ಇಲ್ಲದ ಖಾತೆಯಲ್ಲಿ ಪಾವತಿ ವಿಫಲವಾಗುತ್ತದೆ.',
      'ಯಾವುದೇ ಮಧ್ಯವರ್ತಿಗಳಿಗೆ ಹಣ ನೀಡಬೇಡಿ.',
    ],
    plan: {
      when: 'ವಾರ್ಷಿಕ ಅರ್ಜಿ ಅವಧಿ (ಜುಲೈ – ನವೆಂಬರ್).',
      how: 'ಒಟಿಆರ್ ಪೂರ್ಣಗೊಳಿಸಿ, ಪ್ರಮಾಣಪತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ಸಂಸ್ಥೆಯಿಂದ ದೃಢೀಕರಿಸಿ.',
      where: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಮಾತ್ರ: scholarships.gov.in.',
    },
  },
  ignoaps: {
    name: 'ಇಂದಿರಾ ಗಾಂಧಿ ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ ಯೋಜನೆ',
    authority: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಇಲಾಖೆ',
    benefitBadge: 'ಮಾಸಿಕ ಪಿಂಚಣಿ',
    whoFor: '60+ ವರ್ಷದ ಬಿಪಿಎಲ್ / ಕಡಿಮೆ ಆದಾಯದ ಹಿರಿಯ ನಾಗರಿಕರು',
    risks: [
      'ವಾರ್ಷಿಕ ಜೀವನ್ ಪ್ರಮಾಣ್ ಸಲ್ಲಿಸದಿದ್ದರೆ ಪಿಂಚಣಿ ನಿಲ್ಲುತ್ತದೆ.',
      'ನಿಷ್ಕ್ರಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆಯಲ್ಲಿ ಡಿಬಿಟಿ ಹಣ ತಡೆಹಿಡಿಯಲಾಗುತ್ತದೆ.',
      'ಪಿಪಿಒ ನವೀಕರಣದ ಹೆಸರಿನಲ್ಲಿ ಓಟಿಪಿ ಕೇಳುವ ಕರೆಗಳನ್ನು ನಂಬಬೇಡಿ.',
    ],
    plan: {
      when: '60 ವರ್ಷ ಪೂರ್ಣಗೊಂಡ ನಂತರ; ಪ್ರತಿ ವರ್ಷ ಜೀವನ ಪ್ರಮಾಣಪತ್ರ ಸಲ್ಲಿಸಿ.',
      how: 'ವಯಸ್ಸಿನ ದಾಖಲೆ, ಬಿಪಿಎಲ್ ಕಾರ್ಡ್ ಮತ್ತು ಪಾಸ್‌ಬುಕ್ ಪ್ರತಿ ನೀಡಿ.',
      where: 'ಗ್ರಾಮ ಪಂಚಾಯತ್, ತಾಲ್ಲೂಕು ಕಚೇರಿ, ಸಿಎಸ್‌ಸಿ ಅಥವಾ ಉಮಂಗ್ ಆ್ಯಪ್.',
    },
  },
  pmsym: {
    name: 'ಪಿಎಂ ಶ್ರಮ್ ಯೋಗಿ ಮಾನ್-ಧನ್ ಯೋಜನೆ',
    authority: 'ಕಾರ್ಮಿಕ ಮತ್ತು ಉದ್ಯೋಗ ಸಚಿವಾಲಯ',
    benefitBadge: '₹3,000 / ತಿಂಗಳು',
    whoFor: '₹15,000 ಒಳಗೆ ಆದಾಯವಿರುವ ಅಸಂಘಟಿತ ಕಾರ್ಮಿಕರು (ವಯಸ್ಸು 18–40)',
    risks: [
      'ಖಾತೆಯಲ್ಲಿ ಕಡಿಮೆ ಹಣವಿದ್ದರೆ ಆಟೋ-ಡೆಬಿಟ್ ವಿಫಲವಾಗಬಹುದು.',
      'ಇಪಿಎಫ್‌ಒ / ಇಎಸ್‌ಐಸಿ / ಎನ್‌ಪಿಎಸ್ ಸದಸ್ಯರು ಅರ್ಹರಲ್ಲ.',
    ],
    plan: {
      when: '18 ರಿಂದ 40 ವರ್ಷ ವಯಸ್ಸಿನ ನಡುವೆ ನೋಂದಾಯಿಸಿ.',
      how: 'ಇ-ಶ್ರಮ್ ಕಾರ್ಡ್ ಮತ್ತು ಪಾಸ್‌ಬುಕ್‌ನೊಂದಿಗೆ ₹55–₹200 ಮಾಸಿಕ ಕಂತು ಆಯ್ಕೆಮಾಡಿ.',
      where: 'ಸಿಎಸ್‌ಸಿ ಕೇಂದ್ರ ಅಥವಾ maandhan.in.',
    },
  },
  mgnrega: {
    name: 'ನರೇಗಾ ಖಾತರಿ ಕೂಲಿ ಡಿಬಿಟಿ ಯೋಜನೆ',
    authority: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಸಚಿವಾಲಯ',
    benefitBadge: '100 ದಿನಗಳ ಕೂಲಿ',
    whoFor: 'ಖಾತರಿ ಕೂಲಿ ಕೆಲಸ ಬಯಸುವ ಗ್ರಾಮೀಣ ಕುಟುಂಬಗಳು',
    risks: [
      'ಎನ್‌ಪಿಸಿಐ ಮ್ಯಾಪಿಂಗ್ ಇಲ್ಲದಿದ್ದರೆ ಎಬಿಪಿಎಸ್ ಕೂಲಿ ಹಣ ತಡೆಯಾಗುತ್ತದೆ.',
      'ಜಾಬ್ ಕಾರ್ಡ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಹೆಸರಿನ ವ್ಯತ್ಯಾಸದಿಂದ ಪಾವತಿ ನಿಲ್ಲುತ್ತದೆ.',
    ],
    plan: {
      when: 'ಯಾವಾಗ ಬೇಕಾದರೂ ಜಾಬ್ ಕಾರ್ಡ್ ಪಡೆಯಿರಿ; ಕೆಲಸಕ್ಕೆ 14 ದಿನ ಮುನ್ನ ಅರ್ಜಿ ನೀಡಿ.',
      how: 'ಗ್ರಾಮ ಪಂಚಾಯತ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಮತ್ತು ಎನ್‌ಪಿಸಿಐ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ.',
      where: 'ಸ್ಥಳೀಯ ಗ್ರಾಮ ಪಂಚಾಯತ್ (nrega.nic.in).',
    },
  },
  pmuy: {
    name: 'ಪಿಎಂ ಉಜ್ವಲಾ ಯೋಜನೆ (ಎಲ್‌ಪಿಜಿ)',
    authority: 'ಪೆಟ್ರೋಲಿಯಂ ಸಚಿವಾಲಯ',
    benefitBadge: 'ಗ್ಯಾಸ್ + ಸಬ್ಸಿಡಿ',
    whoFor: 'ಮನೆಯಲ್ಲಿ ಎಲ್‌ಪಿಜಿ ಸಂಪರ್ಕ ಇಲ್ಲದ ಬಿಪಿಎಲ್/ಎಎವೈ ಮಹಿಳೆಯರು',
    risks: [
      'ಗ್ಯಾಸ್ ಏಜೆನ್ಸಿಯಲ್ಲಿ ಇ-ಕೆವೈಸಿ ಬಾಕಿಯಿದ್ದರೆ ಸಬ್ಸಿಡಿ ನಿಲ್ಲುತ್ತದೆ.',
      'ಸಬ್ಸಿಡಿ ಕೊನೆಯದಾಗಿ ಎನ್‌ಪಿಸಿಐ ಸೀಡ್ ಮಾಡಿದ ಖಾತೆಗೆ ಜಮಾ ಆಗುತ್ತದೆ.',
    ],
    plan: {
      when: 'ಮನೆಯಲ್ಲಿ ಗ್ಯಾಸ್ ಸಂಪರ್ಕ ಇಲ್ಲದಿದ್ದರೆ ಯಾವಾಗಲಾದರೂ.',
      how: 'ಗ್ಯಾಸ್ ವಿತರಕರಲ್ಲಿ ಇ-ಕೆವೈಸಿ ಪೂರ್ಣಗೊಳಿಸಿ.',
      where: 'ಹತ್ತಿರದ ಗ್ಯಾಸ್ ಏಜೆನ್ಸಿ ಅಥವಾ pmuy.gov.in.',
    },
  },
  pmjay: {
    name: 'ಆಯುಷ್ಮಾನ್ ಭಾರತ್ ಆರೋಗ್ಯ ವಿಮೆ',
    authority: 'ರಾಷ್ಟ್ರೀಯ ಆರೋಗ್ಯ ಪ್ರಾಧಿಕಾರ',
    benefitBadge: '₹5 ಲಕ್ಷ / ವರ್ಷದವರೆಗೆ',
    whoFor: 'ನಗದು ರಹಿತ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆಗೆ ಅರ್ಹ ಬಡ ಕುಟುಂಬಗಳು',
    risks: [
      'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ₹500 ಕೇಳುವ ಲಿಂಕ್‌ಗಳು ನಕಲಿ — ಸರ್ಕಾರಿ ಕೇಂದ್ರದಲ್ಲಿ ಉಚಿತ.',
      'ರೇಷನ್ ಕಾರ್ಡ್ ಹೆಸರಿನ ವ್ಯತ್ಯಾಸದಿಂದ ಅನುಮೋದನೆ ತಡವಾಗುತ್ತದೆ.',
    ],
    plan: {
      when: 'ಆಸ್ಪತ್ರೆ ದಾಖಲಾತಿಗೂ ಮುನ್ನ ಯಾವಾಗಲಾದರೂ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ.',
      how: 'ರೇಷನ್ ಕಾರ್ಡ್‌ನೊಂದಿಗೆ ಆಯುಷ್ಮಾನ್ ಮಿತ್ರ ಡೆಸ್ಕ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.',
      where: 'ನೋಂದಾಯಿತ ಆಸ್ಪತ್ರೆ, ಸಿಎಸ್‌ಸಿ ಅಥವಾ beneficiary.nha.gov.in.',
    },
  },
  nfbs: {
    name: 'ರಾಷ್ಟ್ರೀಯ ಕುಟುಂಬ ಲಾಭ ಯೋಜನೆ',
    authority: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಸಚಿವಾಲಯ',
    benefitBadge: '₹20,000 ಸಹಾಯಧನ',
    whoFor: 'ಮುಖ್ಯ ದುಡಿಮೆಗಾರ (18–59 ವಯಸ್ಸು) ನಿಧನರಾದ ಬಿಪಿಎಲ್ ಕುಟುಂಬಗಳು',
    risks: [
      'ತಡವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿದರೆ ಹೆಚ್ಚುವರಿ ಅನುಮೋದನೆ ಬೇಕಾಗುತ್ತದೆ.',
      'ಅರ್ಜಿದಾರರ ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಕ್ರಿಯ ಮತ್ತು ಎನ್‌ಪಿಸಿಐ ಸೀಡ್ ಆಗಿರಬೇಕು.',
    ],
    plan: {
      when: 'ಮರಣ ಪ್ರಮಾಣಪತ್ರ ದೊರೆತ ತಕ್ಷಣ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      how: 'ಬಿಪಿಎಲ್ ದಾಖಲೆ, ಮರಣ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಪಾಸ್‌ಬುಕ್ ಪ್ರತಿ ನೀಡಿ.',
      where: 'ತಾಲ್ಲೂಕು ಸಮಾಜ ಕಲ್ಯಾಣ ಕಚೇರಿ ಅಥವಾ ಇ-ಜಿಲ್ಲೆ ಪೋರ್ಟಲ್.',
    },
  },
  pm_vishwakarma: {
    name: 'ಪಿಎಂ ವಿಶ್ವಕರ್ಮ ಕರಕುಶಲ ಯೋಜನೆ',
    authority: 'ಎಂಎಸ್‌ಎಂಇ ಸಚಿವಾಲಯ',
    benefitBadge: '₹15,000 ಟೂಲ್‌ಕಿಟ್',
    whoFor: '18 ಸಾಂಪ್ರದಾಯಿಕ ಕುಶಲಕರ್ಮಿ ವೃತ್ತಿಗಳಲ್ಲಿ ತೊಡಗಿರುವವರು',
    risks: [
      'ನೋಂದಣಿ ಶುಲ್ಕ ಕೇಳುವ SMS ಲಿಂಕ್‌ಗಳು ವಂಚನೆಯಾಗಿವೆ.',
      'ಮೂರು ಹಂತದ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ.',
    ],
    plan: {
      when: 'ಪಟ್ಟಿಯಲ್ಲಿರುವ ಸಾಂಪ್ರದಾಯಿಕ ಕಲಾವಿದರಿಗೆ ಯಾವಾಗಲಾದರೂ.',
      how: 'ಸಿಎಸ್‌ಸಿ ಕೇಂದ್ರದಲ್ಲಿ ಉಚಿತ ಬಯೋಮೆಟ್ರಿಕ್ ನೋಂದಣಿ ಮಾಡಿಸಿ.',
      where: 'ಹತ್ತಿರದ ಸಿಎಸ್‌ಸಿ ಅಥವಾ pmvishwakarma.gov.in.',
    },
  },
};

export function getLocalizedScheme(scheme: SchemeEntry, lang: LangCode): LocalizedSchemeContent {
  const base =
    lang === 'hi' && SCHEME_META_HI[scheme.id]
      ? SCHEME_META_HI[scheme.id]
      : lang === 'kn' && SCHEME_META_KN[scheme.id]
        ? SCHEME_META_KN[scheme.id]
        : (SCHEME_META_EN[scheme.id] ?? {
            name: scheme.name,
            authority: scheme.authority,
            benefitBadge: 'DBT Benefit',
            whoFor: scheme.benefit,
            risks: scheme.risks,
            plan: scheme.plan,
          });
  return {
    ...base,
    officialUrl: scheme.officialUrl,
    officialPortalLabel: scheme.officialPortalLabel,
    applySteps: scheme.applySteps,
  };
}
