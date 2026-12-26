import type { CivicLang } from './civicSchemes';
import type { CivicTabId } from '../components/CivicNav';

export interface CivicLangOption {
  code: CivicLang;
  nativeLabel: string;
  englishName: string;
  speechLocale: string;
}

export const CIVIC_LANG_OPTIONS: CivicLangOption[] = [
  { code: 'en', nativeLabel: 'English', englishName: 'English', speechLocale: 'en-IN' },
  { code: 'hi', nativeLabel: 'हिन्दी', englishName: 'Hindi', speechLocale: 'hi-IN' },
  { code: 'or', nativeLabel: 'ଓଡ଼ିଆ', englishName: 'Odia', speechLocale: 'or-IN' },
  { code: 'kn', nativeLabel: 'ಕನ್ನಡ', englishName: 'Kannada', speechLocale: 'kn-IN' },
  { code: 'ta', nativeLabel: 'தமிழ்', englishName: 'Tamil', speechLocale: 'ta-IN' },
  { code: 'te', nativeLabel: 'తెలుగు', englishName: 'Telugu', speechLocale: 'te-IN' },
  { code: 'mr', nativeLabel: 'मराठी', englishName: 'Marathi', speechLocale: 'mr-IN' },
  { code: 'bn', nativeLabel: 'বাংলা', englishName: 'Bengali', speechLocale: 'bn-IN' },
];

export const CIVIC_LANG_CODES: CivicLang[] = CIVIC_LANG_OPTIONS.map((o) => o.code);

export function getCivicLangOption(code: CivicLang): CivicLangOption {
  return CIVIC_LANG_OPTIONS.find((o) => o.code === code) ?? CIVIC_LANG_OPTIONS[0];
}

export function isCivicLang(val: unknown): val is CivicLang {
  return typeof val === 'string' && (CIVIC_LANG_CODES as string[]).includes(val);
}

export interface HowToStep {
  step: number;
  tab: CivicTabId;
  title: string;
  desc: string;
}

export interface CivicUiStrings {
  nav: Record<CivicTabId, string>;
  signIn: string;
  tagline: string;
  homeTitle: string;
  homeSubtitle: string;
  howToUseHeading: string;
  howToUseSub: string;
  howToSteps: HowToStep[];
  overdueHeading: string;
  recentChecksHeading: string;
  newCheckBtn: string;
  openBtn: string;
  statusLabels: {
    qualify: string;
    need_info: string;
    not_qualify: string;
  };
  audio: {
    listen: string;
    loading: string;
    pause: string;
    resume: string;
    stop: string;
    unavailable: string;
  };
  detectPrompt: {
    switchQuestion: (langName: string, stateName?: string) => string;
    switchBtn: string;
    dismissBtn: string;
  };
  autoReadLabel: string;
}

const EN_HOW_TO: HowToStep[] = [
  {
    step: 1,
    tab: 'account',
    title: 'Build your profile once',
    desc: 'Add basic household details (age, area, ration card, work status) in Account or Schemes. No Aadhaar or bank numbers needed.',
  },
  {
    step: 2,
    tab: 'schemes',
    title: 'Check scheme eligibility',
    desc: 'See which of the 15 official welfare schemes you seem to qualify for, what answers are missing, payouts, and documents.',
  },
  {
    step: 3,
    tab: 'check',
    title: 'Run a Payment Check',
    desc: 'Find days elapsed, missed cycles, ranked delay causes across verification/bank layers, and draft a clean complaint letter.',
  },
  {
    step: 4,
    tab: 'names',
    title: 'Match names across records',
    desc: 'Compare exact spelling, initials, and word order across Aadhaar, passbook, ration/job card, and scheme records.',
  },
  {
    step: 5,
    tab: 'guide',
    title: 'Follow the Help Desk Guide',
    desc: 'Work through an 11-step office checklist for your scheme, plus CPGRAMS and RTI filing steps.',
  },
  {
    step: 6,
    tab: 'ask',
    title: 'Ask the offline Assistant',
    desc: 'Get quick verified answers by typing or speaking, and turn on Read answers aloud anytime.',
  },
  {
    step: 7,
    tab: 'scam',
    title: 'Check suspicious messages',
    desc: 'Paste SMS or WhatsApp forwards into Scam Guard to detect OTP traps, fees, .apk links, and look-alike domains.',
  },
];

export const CIVIC_I18N: Record<CivicLang, CivicUiStrings> = {
  en: {
    nav: {
      home: 'Home',
      schemes: 'Schemes',
      check: 'Check',
      names: 'Names',
      guide: 'Guide',
      ask: 'Ask',
      scam: 'Scam',
      account: 'Account',
    },
    signIn: 'Sign in',
    tagline: 'Bridging the gap in Direct Benefit Transfer',
    homeTitle: 'Bridging the gap in Direct Benefit Transfer',
    homeSubtitle:
      'Check what you qualify for, find out why a payment is delayed, and take clear next steps directly on your device.',
    howToUseHeading: 'How to use JanSahaay',
    howToUseSub: 'Follow these 7 simple steps to check your benefits and resolve delays.',
    howToSteps: EN_HOW_TO,
    overdueHeading: 'complaint follow-up overdue',
    recentChecksHeading: 'Recent payment checks',
    newCheckBtn: 'New check',
    openBtn: 'Open',
    statusLabels: {
      qualify: 'You seem to qualify',
      need_info: 'Need more answers',
      not_qualify: 'You may not qualify',
    },
    audio: {
      listen: 'Listen',
      loading: 'Loading…',
      pause: 'Pause',
      resume: 'Resume',
      stop: 'Stop',
      unavailable: 'Voice playback unavailable on this device.',
    },
    detectPrompt: {
      switchQuestion: (langName, stateName) =>
        stateName ? `Detected ${stateName}. Switch to ${langName}?` : `Switch to ${langName}?`,
      switchBtn: 'Switch',
      dismissBtn: 'Keep current',
    },
    autoReadLabel: 'Read answers aloud',
  },
  hi: {
    nav: {
      home: 'होम',
      schemes: 'योजनाएं',
      check: 'जांच',
      names: 'नाम',
      guide: 'गाइड',
      ask: 'पूछें',
      scam: 'स्कैम',
      account: 'खाता',
    },
    signIn: 'साइन इन',
    tagline: 'प्रत्यक्ष लाभ अंतरण (DBT) की खाई को पाटना',
    homeTitle: 'प्रत्यक्ष लाभ अंतरण (DBT) में सहायता',
    homeSubtitle:
      'अपनी पात्रता जांचें, भुगतान देरी का कारण समझें और अपने डिवाइस पर ही स्पष्ट अगले कदम जानें।',
    howToUseHeading: 'JanSahaay का उपयोग कैसे करें',
    howToUseSub: 'योजनाओं की जांच और भुगतान देरी सुलझाने के 7 आसान चरण।',
    howToSteps: [
      { step: 1, tab: 'account', title: 'अपनी प्रोफाइल बनाएं', desc: 'आयु, क्षेत्र, राशन कार्ड और काम की सामान्य जानकारी भरें। आधार या बैंक नंबर की जरूरत नहीं है।' },
      { step: 2, tab: 'schemes', title: 'योजना पात्रता जांचें', desc: 'सभी 15 सरकारी योजनाओं की पात्रता, राशि और आवश्यक दस्तावेज़ देखें।' },
      { step: 3, tab: 'check', title: 'भुगतान जांच करें', desc: 'देरी के दिन, अनुमानित राशि, संभावित कारण जानें और शिकायत पत्र तैयार करें।' },
      { step: 4, tab: 'names', title: 'दस्तावेज़ों में नाम मिलाएं', desc: 'आधार, पासबुक, कार्ड और योजना रिकॉर्ड में नाम की वर्तनी जांचें।' },
      { step: 5, tab: 'guide', title: 'हेल्प डेस्क गाइड अपनाएं', desc: 'अपनी योजना के लिए 11-चरणीय चेकलिस्ट, CPGRAMS और RTI मार्गदर्शन देखें।' },
      { step: 6, tab: 'ask', title: 'ऑफ़लाइन सहायक से पूछें', desc: 'लिखकर या बोलकर सत्यापित उत्तर पाएं और आवाज़ में सुनें।' },
      { step: 7, tab: 'scam', title: 'संदिग्ध संदेश जांचें', desc: 'OTP, फीस, .apk लिंक और नकली वेबसाइट की पहचान Scam Guard से करें।' },
    ],
    overdueHeading: 'शिकायत फ़ॉलो-अप समय सीमा से पार',
    recentChecksHeading: 'हाल की भुगतान जांच',
    newCheckBtn: 'नई जांच',
    openBtn: 'खोलें',
    statusLabels: {
      qualify: 'आप पात्र लगते हैं',
      need_info: 'और जानकारी चाहिए',
      not_qualify: 'शायद पात्र नहीं',
    },
    audio: {
      listen: 'सुनें',
      loading: 'लोड हो रहा है…',
      pause: 'रोकें',
      resume: 'जारी रखें',
      stop: 'बंद करें',
      unavailable: 'इस डिवाइस पर आवाज़ उपलब्ध नहीं है।',
    },
    detectPrompt: {
      switchQuestion: (langName, stateName) =>
        stateName ? `${stateName} के लिए ${langName} में बदलें?` : `${langName} में बदलें?`,
      switchBtn: 'बदलें',
      dismissBtn: 'नहीं',
    },
    autoReadLabel: 'उत्तर पढ़कर सुनाएं',
  },
  or: {
    nav: {
      home: 'ହୋମ୍',
      schemes: 'ଯୋଜନା',
      check: 'ଯାଞ୍ଚ',
      names: 'ନାମ',
      guide: 'ଗାଇଡ୍',
      ask: 'ପଚାରନ୍ତୁ',
      scam: 'ଠକେଇ',
      account: 'ଖାତା',
    },
    signIn: 'ସାଇନ୍ ଇନ୍',
    tagline: 'ପ୍ରତ୍ୟକ୍ଷ ଲାଭ ହସ୍ତାନ୍ତର (DBT) ସହାୟତା',
    homeTitle: 'ପ୍ରତ୍ୟକ୍ଷ ଲାଭ ହସ୍ତାନ୍ତର (DBT) ସହାୟତା',
    homeSubtitle: 'ଆପଣଙ୍କ ଯୋଗ୍ୟତା ଯାଞ୍ଚ କରନ୍ତୁ, ପେମେଣ୍ଟ ବିଳମ୍ବ କାରଣ ଜାଣନ୍ତୁ ଏବଂ ପରବର୍ତ୍ତୀ ପଦକ୍ଷେପ ନିଅନ୍ତୁ।',
    howToUseHeading: 'JanSahaay କେମିତି ବ୍ୟବହାର କରିବେ',
    howToUseSub: 'ସରକାରୀ ଯୋଜନା ଯାଞ୍ଚ ଓ ବିଳମ୍ବ ସମାଧାନ ପାଇଁ 7ଟି ସହଜ ପଦକ୍ଷେପ।',
    howToSteps: [
      { step: 1, tab: 'account', title: 'ଆପଣଙ୍କ ପ୍ରୋଫାଇଲ୍ ଗଢ଼ନ୍ତୁ', desc: 'ବୟସ, ଅଞ୍ଚଳ, ରାସନ କାର୍ଡ ଓ କାମ ତଥ୍ୟ ଯୋଡ଼ନ୍ତୁ। ଆଧାର ବା ବ୍ୟାଙ୍କ ନମ୍ବର ଆବଶ୍ୟକ ନାହିଁ।' },
      { step: 2, tab: 'schemes', title: 'ଯୋଜନା ଯୋଗ୍ୟତା ଯାଞ୍ଚ', desc: '15ଟି ସରକାରୀ ଯୋଜନାର ଯୋଗ୍ୟତା, ରାଶି ଓ ଆବଶ୍ୟକ କାଗଜପତ୍ର ଦେଖନ୍ତୁ।' },
      { step: 3, tab: 'check', title: 'ପେମେଣ୍ଟ ଯାଞ୍ଚ କରନ୍ତୁ', desc: 'ବିଳମ୍ବ ଦିନ, ବକେୟା ରାଶି ଓ କାରଣ ଦେଖନ୍ତୁ ଏବଂ ଅଭିଯୋଗ ପତ୍ର ଲେଖନ୍ତୁ।' },
      { step: 4, tab: 'names', title: 'ନାମ ମିଳାନ କରନ୍ତୁ', desc: 'ଆଧାର, ପାସବୁକ, କାର୍ଡ ଓ ଯୋଜନା ରେକର୍ଡରେ ନାମ ବନାନ ଯାଞ୍ଚ କରନ୍ତୁ।' },
      { step: 5, tab: 'guide', title: 'ହେଲ୍ପ ଡେସ୍କ ଗାଇଡ୍', desc: '11-ପଦକ୍ଷେପ ଚେକଲିଷ୍ଟ, CPGRAMS ଓ RTI ତଥ୍ୟ ଅନୁସରଣ କରନ୍ତୁ।' },
      { step: 6, tab: 'ask', title: 'ସହାୟକଙ୍କୁ ପଚାରନ୍ତୁ', desc: 'ଲେଖି କିମ୍ବା କହି ଉତ୍ତର ପାଆନ୍ତୁ ଏବଂ ଶୁଣନ୍ତୁ।' },
      { step: 7, tab: 'scam', title: 'ସନ୍ଦିଗ୍ଧ ମେସେଜ୍ ଯାଞ୍ଚ', desc: 'OTP, ଫି, .apk ଲିଙ୍କ ଓ ନକଲି ସାଇଟ୍ ଚିହ୍ନଟ କରନ୍ତୁ।' },
    ],
    overdueHeading: 'ଅଭିଯୋଗ ଅନୁସରଣ ତାରିଖ ଅତିକ୍ରମ',
    recentChecksHeading: 'ସମ୍ପ୍ରତି ପେମେଣ୍ଟ ଯାଞ୍ଚ',
    newCheckBtn: 'ନୂଆ ଯାଞ୍ଚ',
    openBtn: 'ଖୋଲନ୍ତୁ',
    statusLabels: {
      qualify: 'ଆପଣ ଯୋଗ୍ୟ ମନେହୁଅନ୍ତି',
      need_info: 'ଅଧିକ ଉତ୍ତର ଦରକାର',
      not_qualify: 'ଯୋଗ୍ୟ ନ ହୋଇପାରନ୍ତି',
    },
    audio: {
      listen: 'ଶୁଣନ୍ତୁ',
      loading: 'ଲୋଡ୍ ହେଉଛି…',
      pause: 'ଅଟକାନ୍ତୁ',
      resume: 'ଚାଲୁ ରଖନ୍ତୁ',
      stop: 'ବନ୍ଦ କରନ୍ତୁ',
      unavailable: 'ଏହି ଡିଭାଇସ୍‌ରେ ସ୍ୱର ଉପଲବ୍ଧ ନାହିଁ।',
    },
    detectPrompt: {
      switchQuestion: (langName, stateName) =>
        stateName ? `${stateName} ଚିହ୍ନଟ ହୋଇଛି। ${langName} କୁ ବଦଳାଇବେ?` : `${langName} କୁ ବଦଳାଇବେ?`,
      switchBtn: 'ବଦଳାନ୍ତୁ',
      dismissBtn: 'ନାହିଁ',
    },
    autoReadLabel: 'ଉତ୍ତର ପଢ଼ି ଶୁଣାନ୍ତୁ',
  },
  kn: {
    nav: {
      home: 'ಮುಖಪುಟ',
      schemes: 'ಯೋಜನೆಗಳು',
      check: 'ಪರಿಶೀಲನೆ',
      names: 'ಹೆಸರು',
      guide: 'ಮಾರ್ಗದರ್ಶಿ',
      ask: 'ಕೇಳಿ',
      scam: 'ವಂಚನೆ',
      account: 'ಖಾತೆ',
    },
    signIn: 'ಸೈನ್ ಇನ್',
    tagline: 'ನೇರ ಲಾಭ ವರ್ಗಾವಣೆ (DBT) ನೆರವು',
    homeTitle: 'ನೇರ ಲಾಭ ವರ್ಗಾವಣೆ (DBT) ಮಾರ್ಗದರ್ಶಿ',
    homeSubtitle: 'ನಿಮ್ಮ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ, ಪಾವತಿ ವಿಳಂಬದ ಕಾರಣ ತಿಳಿಯಿರಿ ಮತ್ತು ಮುಂದಿನ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ.',
    howToUseHeading: 'JanSahaay ಬಳಸುವುದು ಹೇಗೆ',
    howToUseSub: 'ನಿಮ್ಮ ಸೌಲಭ್ಯಗಳನ್ನು ಪರಿಶೀಲಿಸಲು 7 ಸರಳ ಹಂತಗಳು.',
    howToSteps: [
      { step: 1, tab: 'account', title: 'ಪ್ರೊಫೈಲ್ ರಚಿಸಿ', desc: 'ವಯಸ್ಸು, ಪ್ರದೇಶ, ರೇಷನ್ ಕಾರ್ಡ್ ವಿವರಗಳನ್ನು ಸೇರಿಸಿ. ಆಧಾರ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಸಂಖ್ಯೆ ಬೇಡ.' },
      { step: 2, tab: 'schemes', title: 'ಯೋಜನೆ ಅರ್ಹತೆ ನೋಡಿ', desc: '15 ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಅರ್ಹತೆ, ಮೊತ್ತ ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ನೋಡಿ.' },
      { step: 3, tab: 'check', title: 'ಪಾವತಿ ಪರಿಶೀಲನೆ', desc: 'ವಿಳಂಬದ ದಿನಗಳು, ಕಾರಣಗಳು ಮತ್ತು ದೂರು ಪತ್ರವನ್ನು ಸಿದ್ಧಪಡಿಸಿ.' },
      { step: 4, tab: 'names', title: 'ಹೆಸರು ಹೋಲಿಕೆ', desc: 'ಆಧಾರ್, ಪಾಸ್‌ಬುಕ್ ಮತ್ತು ಕಾರ್ಡ್‌ಗಳಲ್ಲಿ ಹೆಸರು ಹೊಂದಿಕೆಯಾಗುತ್ತದೆಯೇ ನೋಡಿ.' },
      { step: 5, tab: 'guide', title: 'ಸಹಾಯ ಕೇಂದ್ರ ಮಾರ್ಗದರ್ಶಿ', desc: '11-ಹಂತದ ಪಟ್ಟಿ, CPGRAMS ಮತ್ತು RTI ಮಾಹಿತಿ.' },
      { step: 6, tab: 'ask', title: 'ಸಹಾಯಕರಿಗೆ ಕೇಳಿ', desc: 'ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮಾತನಾಡಿ ಉತ್ತರ ಪಡೆಯಿರಿ.' },
      { step: 7, tab: 'scam', title: 'ಸಂಶಯಾಸ್ಪದ ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ', desc: 'OTP, ಶುಲ್ಕ, .apk ಲಿಂಕ್ ವಂಚನೆ ಪತ್ತೆಹಚ್ಚಿ.' },
    ],
    overdueHeading: 'ದೂರು ಅನುಸರಣೆ ಅವಧಿ ಮೀರಿದೆ',
    recentChecksHeading: 'ಇತ್ತೀಚಿನ ಪಾವತಿ ಪರಿಶೀಲನೆಗಳು',
    newCheckBtn: 'ಹೊಸ ಪರಿಶೀಲನೆ',
    openBtn: 'ತೆರೆಯಿರಿ',
    statusLabels: {
      qualify: 'ನೀವು ಅರ್ಹರಾಗಬಹುದು',
      need_info: 'ಇನ್ನಷ್ಟು ಮಾಹಿತಿ ಬೇಕು',
      not_qualify: 'ಅರ್ಹತೆ ಇಲ್ಲದಿರಬಹುದು',
    },
    audio: {
      listen: 'ಆಲಿಸಿ',
      loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ…',
      pause: 'ವಿರಾಮ',
      resume: 'ಮುಂದುವರಿಸಿ',
      stop: 'ನಿಲ್ಲಿಸಿ',
      unavailable: 'ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ.',
    },
    detectPrompt: {
      switchQuestion: (langName, stateName) =>
        stateName ? `${stateName} ಪತ್ತೆಯಾಗಿದೆ. ${langName} ಗೆ ಬದಲಾಯಿಸುವುದೇ?` : `${langName} ಗೆ ಬದಲಾಯಿಸುವುದೇ?`,
      switchBtn: 'ಬದಲಾಯಿಸಿ',
      dismissBtn: 'ಬೇಡ',
    },
    autoReadLabel: 'ಉತ್ತರಗಳನ್ನು ಓದಿ ಹೇಳಿ',
  },
  ta: {
    nav: {
      home: 'முகப்பு',
      schemes: 'திட்டங்கள்',
      check: 'சரிபார்ப்பு',
      names: 'பெயர்',
      guide: 'வழிகாட்டி',
      ask: 'கேள்',
      scam: 'மோசடி',
      account: 'கணக்கு',
    },
    signIn: 'உள்நுழைக',
    tagline: 'நேரடி பணப் பரிமாற்றம் (DBT) உதவி',
    homeTitle: 'நேரடி பணப் பரிமாற்றம் (DBT) வழிகாட்டி',
    homeSubtitle: 'தகுதியைச் சரிபார்த்து, கட்டண தாமதக் காரணத்தை அறிந்து அடுத்த நடவடிக்கை எடுங்கள்.',
    howToUseHeading: 'JanSahaay பயன்படுத்துவது எப்படி',
    howToUseSub: 'உங்கள் நலத்திட்டங்களைச் சரிபார்க்க 7 எளிய படிகள்.',
    howToSteps: [
      { step: 1, tab: 'account', title: 'உங்கள் சுயவிவரத்தை உருவாக்கவும்', desc: 'வயது, பகுதி, ரேஷன் கார்டு மற்றும் பணி விவரங்களைச் சேர்க்கவும். ஆதார் அல்லது வங்கி எண் தேவையில்லை.' },
      { step: 2, tab: 'schemes', title: 'திட்டத் தகுதியைச் சரிபார்க்கவும்', desc: '15 அரசு நலத்திட்டங்களின் தகுதி, தொகை மற்றும் தேவையான ஆவணங்களைப் பார்க்கவும்.' },
      { step: 3, tab: 'check', title: 'கட்டண சரிபார்ப்பு செய்யவும்', desc: 'தாமத நாட்கள், நிலுவை தொகை, காரணங்கள் மற்றும் புகார் கடிதத்தைத் தயாரிக்கவும்.' },
      { step: 4, tab: 'names', title: 'ஆவணப் பெயர்களை ஒப்பிடவும்', desc: 'ஆதார், பாஸ்புக், கார்டு மற்றும் திட்டப் பதிவுகளில் பெயர் எழுத்துப்பிழையைச் சரிபார்க்கவும்.' },
      { step: 5, tab: 'guide', title: 'உதவி மைய வழிகாட்டியைப் பின்பற்றவும்', desc: '11-படி சரிபார்ப்புப் பட்டியல், CPGRAMS மற்றும் RTI வழிமுறைகளைப் பார்க்கவும்.' },
      { step: 6, tab: 'ask', title: 'உதவியாளரிடம் கேளுங்கள்', desc: 'டைப் செய்து அல்லது பேசி பதில்களைப் பெற்று ஒலியாகக் கேட்கவும்.' },
      { step: 7, tab: 'scam', title: 'சந்தேக செய்திகளைச் சரிபார்க்கவும்', desc: 'OTP, கட்டணம், .apk இணைப்பு மற்றும் போலி தளங்களை Scam Guard மூலம் கண்டறியவும்.' },
    ],
    overdueHeading: 'புகார் பின்தொடர்வு காலம் கடந்தது',
    recentChecksHeading: 'சமீபத்திய கட்டண சரிபார்ப்புகள்',
    newCheckBtn: 'புதிய சரிபார்ப்பு',
    openBtn: 'திற',
    statusLabels: {
      qualify: 'தகுதி இருக்கலாம்',
      need_info: 'கூடுதல் விவரம் தேவை',
      not_qualify: 'தகுதி இல்லாமல் இருக்கலாம்',
    },
    audio: {
      listen: 'கேட்க',
      loading: 'ஏற்றுகிறது…',
      pause: 'இடைநிறுத்து',
      resume: 'தொடரவும்',
      stop: 'நிறுத்து',
      unavailable: 'குரல் வசதி கிடைக்கவில்லை.',
    },
    detectPrompt: {
      switchQuestion: (langName, stateName) =>
        stateName ? `${stateName} கண்டறியப்பட்டது. ${langName} க்கு மாறலாமா?` : `${langName} க்கு மாறலாமா?`,
      switchBtn: 'மாற்றுக',
      dismissBtn: 'வேண்டாம்',
    },
    autoReadLabel: 'பதில்களை வாசித்துக் காட்டு',
  },
  te: {
    nav: {
      home: 'హోమ్',
      schemes: 'పథకాలు',
      check: 'తనిఖీ',
      names: 'పేరు',
      guide: 'గైడ్',
      ask: 'అడగండి',
      scam: 'మోసం',
      account: 'ఖాతా',
    },
    signIn: 'సైన్ ఇన్',
    tagline: 'ప్రత్యక్ష నగదు బదిలీ (DBT) సహాయం',
    homeTitle: 'ప్రత్యక్ష నగదు బదిలీ (DBT) మార్గదర్శి',
    homeSubtitle: 'మీ అర్హతను తనిఖీ చేయండి, చెల్లింపు ఆలస్య కారణాన్ని తెలుసుకోండి.',
    howToUseHeading: 'JanSahaay ఎలా ఉపయోగించాలి',
    howToUseSub: 'మీ ప్రయోజనాలను తనిఖీ చేయడానికి 7 సులభ దశలు.',
    howToSteps: [
      { step: 1, tab: 'account', title: 'మీ ప్రొఫైల్‌ను రూపొందించండి', desc: 'వయసు, ప్రాంతం, రేషన్ కార్డు, పని వివరాలు నమోదు చేయండి. ఆధార్ లేదా బ్యాంక్ సంఖ్య అవసరం లేదు.' },
      { step: 2, tab: 'schemes', title: 'పథకాల అర్హత తనిఖీ చేయండి', desc: '15 ప్రభుత్వ సంక్షేమ పథకాల అర్హత, మొత్తం మరియు కావాల్సిన పత్రాలను చూడండి.' },
      { step: 3, tab: 'check', title: 'చెల్లింపు తనిఖీ చేయండి', desc: 'ఆలస్య రోజులు, మిగిలిన మొత్తం, కారణాలు తెలుసుకొని ఫిర్యాదు లేఖను సిద్ధం చేయండి.' },
      { step: 4, tab: 'names', title: 'పత్రాలలో పేర్లను సరిపోల్చండి', desc: 'ఆధార్, పాస్‌బుక్, కార్డు మరియు పథక రికార్డులలో పేరు అక్షరక్రమం తనిఖీ చేయండి.' },
      { step: 5, tab: 'guide', title: 'హెల్ప్ డెస్క్ గైడ్ అనుసరించండి', desc: '11-దశల చెక్‌లిస్ట్, CPGRAMS మరియు RTI సూచనలను చూడండి.' },
      { step: 6, tab: 'ask', title: 'ఆఫ్‌లైన్ అసిస్టెంట్‌ను అడగండి', desc: 'టైప్ చేసి లేదా మాట్లాడి సమాధానాలు పొంది వినిపించమని ఆన్ చేయండి.' },
      { step: 7, tab: 'scam', title: 'అనుమానాస్పద సందేశాలను తనిఖీ చేయండి', desc: 'OTP, రుసుము, .apk లింకులు మరియు నకిలీ వెబ్‌సైట్లను Scam Guard ద్వారా గుర్తించండి.' },
    ],
    overdueHeading: 'ఫిర్యాదు ఫాలో-అప్ గడువు ముగిసింది',
    recentChecksHeading: 'ఇటీవలి చెల్లింపు తనిఖీలు',
    newCheckBtn: 'కొత్త తనిఖీ',
    openBtn: 'తెరవండి',
    statusLabels: {
      qualify: 'మీరు అర్హులు కావచ్చు',
      need_info: 'మరిన్ని వివరాలు కావాలి',
      not_qualify: 'అర్హత లేకపోవచ్చు',
    },
    audio: {
      listen: 'వినండి',
      loading: 'లోడ్ అవుతోంది…',
      pause: 'ఆపండి',
      resume: 'కొనసాగించండి',
      stop: 'నిలిపివేయి',
      unavailable: 'వాయిస్ అందుబాటులో లేదు.',
    },
    detectPrompt: {
      switchQuestion: (langName, stateName) =>
        stateName ? `${stateName} గుర్తించబడింది. ${langName} కు మారాలా?` : `${langName} కు మారాలా?`,
      switchBtn: 'మారండి',
      dismissBtn: 'వద్దు',
    },
    autoReadLabel: 'సమాధానాలను చదివి వినిపించు',
  },
  mr: {
    nav: {
      home: 'होम',
      schemes: 'योजना',
      check: 'तपासणी',
      names: 'नाव',
      guide: 'मार्गदर्शक',
      ask: 'विचारा',
      scam: 'फसवणूक',
      account: 'खाते',
    },
    signIn: 'साइन इन',
    tagline: 'थेट लाभ हस्तांतरण (DBT) सहाय्य',
    homeTitle: 'थेट लाभ हस्तांतरण (DBT) मार्गदर्शक',
    homeSubtitle: 'तुमची पात्रता तपासा, पैसे येण्यास विलंब का होत आहे ते जाणून घ्या.',
    howToUseHeading: 'JanSahaay कसे वापरावे',
    howToUseSub: 'योजना तपासणी व विलंब सोडवण्यासाठी 7 सोप्या पायऱ्या.',
    howToSteps: [
      { step: 1, tab: 'account', title: 'तुमची प्रोफाइल तयार करा', desc: 'वय, परिसर, रेशन कार्ड आणि कामाची माहिती भरा. आधार किंवा बँक क्रमांकाची गरज नाही.' },
      { step: 2, tab: 'schemes', title: 'योजना पात्रता तपासा', desc: 'सर्व 15 सरकारी योजनांची पात्रता, रक्कम आणि आवश्यक कागदपत्रे पहा.' },
      { step: 3, tab: 'check', title: 'पेमेंट तपासणी करा', desc: 'विलंबाचे दिवस, थकीत रक्कम, कारणे जाणून घ्या आणि तक्रार पत्र तयार करा.' },
      { step: 4, tab: 'names', title: 'कागदपत्रांवरील नावे जुळवा', desc: 'आधार, पासबुक, कार्ड आणि योजना नोंदींमधील नावांचे स्पेलिंग तपासा.' },
      { step: 5, tab: 'guide', title: 'हेल्प डेस्क मार्गदर्शक वापरा', desc: '11-पायऱ्यांची यादी, CPGRAMS आणि RTI मार्गदर्शन पहा.' },
      { step: 6, tab: 'ask', title: 'ऑफलाइन सहाय्यकाला विचारा', desc: 'टाइप करून किंवा बोलून उत्तरे मिळवा आणि मोठ्याने ऐका.' },
      { step: 7, tab: 'scam', title: 'संशयास्पद संदेश तपासा', desc: 'OTP, फी, .apk लिंक आणि बनावट वेबसाइट Scam Guard मध्ये ओळखा.' },
    ],
    overdueHeading: 'तक्रार पाठपुरावा मुदत उलटली',
    recentChecksHeading: 'अलीकडील पेमेंट तपासण्या',
    newCheckBtn: 'नवीन तपासणी',
    openBtn: 'उघडा',
    statusLabels: {
      qualify: 'तुम्ही पात्र असू शकता',
      need_info: 'अधिक माहिती हवी',
      not_qualify: 'कदाचित अपात्र',
    },
    audio: {
      listen: 'ऐका',
      loading: 'लोड होत आहे…',
      pause: 'थांबा',
      resume: 'सुरू करा',
      stop: 'बंद करा',
      unavailable: 'आवाज उपलब्ध नाही.',
    },
    detectPrompt: {
      switchQuestion: (langName, stateName) =>
        stateName ? `${stateName} आढळले. ${langName} मध्ये बदलायचे का?` : `${langName} मध्ये बदलायचे का?`,
      switchBtn: 'बदला',
      dismissBtn: 'नाही',
    },
    autoReadLabel: 'उत्तरे मोठ्याने वाचा',
  },
  bn: {
    nav: {
      home: 'হোম',
      schemes: 'প্রকল্প',
      check: 'যাচাই',
      names: 'নাম',
      guide: 'গাইড',
      ask: 'জিজ্ঞাসা',
      scam: 'প্রতারণা',
      account: 'অ্যাকাউন্ট',
    },
    signIn: 'সাইন ইন',
    tagline: 'সরাসরি সুবিধা স্থানান্তর (DBT) সহায়তা',
    homeTitle: 'সরাসরি সুবিধা স্থানান্তর (DBT) গাইড',
    homeSubtitle: 'যোগ্যতা যাচাই করুন, পেমেন্ট দেরির কারণ জানুন এবং পরবর্তী পদক্ষেপ নিন।',
    howToUseHeading: 'JanSahaay কীভাবে ব্যবহার করবেন',
    howToUseSub: 'সহজে প্রকল্প যাচাই ও সমস্যা সমাধানের 7টি ধাপ।',
    howToSteps: [
      { step: 1, tab: 'account', title: 'আপনার প্রোফাইল তৈরি করুন', desc: 'বয়স, এলাকা, রেশন কার্ড ও কাজের তথ্য যোগ করুন। আধার বা ব্যাংক নম্বরের প্রয়োজন নেই।' },
      { step: 2, tab: 'schemes', title: 'প্রকল্পের যোগ্যতা যাচাই করুন', desc: '১৫টি সরকারি প্রকল্পের যোগ্যতা, অর্থরাশি ও প্রয়োজনীয় নথিপত্র দেখুন।' },
      { step: 3, tab: 'check', title: 'পেমেন্ট যাচাই করুন', desc: 'বিলম্বের দিন, বকেয়া হিসাব, কারণ জানুন এবং অভিযোগপত্র তৈরি করুন।' },
      { step: 4, tab: 'names', title: 'নথিপত্রে নাম মিলিয়ে দেখুন', desc: 'আধার, পাসবুক, কার্ড ও প্রকল্প রেকর্ডে নামের বানান যাচাই করুন।' },
      { step: 5, tab: 'guide', title: 'হেল্প ডেস্ক গাইড অনুসরণ করুন', desc: '১১-ধাপের চেকলিস্ট, CPGRAMS ও RTI নির্দেশিকা দেখুন।' },
      { step: 6, tab: 'ask', title: 'অফলাইন সহায়ককে জিজ্ঞাসা করুন', desc: 'লিখে বা বলে উত্তর পান এবং পড়ে শোনানোর সুবিধা চালু করুন।' },
      { step: 7, tab: 'scam', title: 'সন্দেহজনক বার্তা যাচাই করুন', desc: 'OTP, ফি, .apk লিংক ও ভুয়া ওয়েবসাইট Scam Guard দিয়ে শনাক্ত করুন।' },
    ],
    overdueHeading: 'অভিযোগ ফলো-আপের সময় পেরিয়ে গেছে',
    recentChecksHeading: 'সাম্প্রতিক পেমেন্ট যাচাই',
    newCheckBtn: 'নতুন যাচাই',
    openBtn: 'খুলুন',
    statusLabels: {
      qualify: 'আপনি যোগ্য হতে পারেন',
      need_info: 'আরও তথ্য প্রয়োজন',
      not_qualify: 'যোগ্য নাও হতে পারেন',
    },
    audio: {
      listen: 'শুনুন',
      loading: 'লোড হচ্ছে…',
      pause: 'বিরতি',
      resume: 'চালু করুন',
      stop: 'বন্ধ করুন',
      unavailable: 'ভয়েস পাওয়া যাচ্ছে না।',
    },
    detectPrompt: {
      switchQuestion: (langName, stateName) =>
        stateName ? `${stateName} শনাক্ত হয়েছে। ${langName}-এ পরিবর্তন করবেন?` : `${langName}-এ পরিবর্তন করবেন?`,
      switchBtn: 'পরিবর্তন',
      dismissBtn: 'না',
    },
    autoReadLabel: 'উত্তর পড়ে শোনান',
  },
};

export function getCivicStrings(lang: CivicLang): CivicUiStrings {
  return CIVIC_I18N[lang] ?? CIVIC_I18N.en;
}
