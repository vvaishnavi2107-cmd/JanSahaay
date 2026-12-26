import type { CivicLang } from './civicSchemes';
import type { RecoveryQuestionId } from '../engine/vaultAuth';

export interface AccountExtraCopy {
  questions: Record<RecoveryQuestionId, string>;
  answerPlaceholder: string;
  invalidPin: string;
  pinMismatch: string;
  pinSaved: string;
  pinSaveFailed: string;
  pinRemoved: string;
  checkingPin: string;
  unlocking: string;
  checkingAnswer: string;
  verifying: string;
  signInModalLabel: string;
  closeSignInLabel: string;
}

const ACCOUNT_EXTRA: Record<CivicLang, AccountExtraCopy> = {
  en: {
    questions: {
      first_school: 'What was the name of your first school?',
      favorite_place: 'What is your favorite place or village?',
      childhood_nickname: 'What was your childhood nickname?',
      mothers_maiden_place: 'Where is your mother’s hometown?',
    },
    answerPlaceholder: 'Stored privately (hashed) on this device',
    invalidPin: 'Enter a 4-digit or 6-digit numeric PIN.',
    pinMismatch: 'PINs do not match. Please re-enter.',
    pinSaved: 'Offline PIN saved on this device. You can unlock without SMS/OTP anytime.',
    pinSaveFailed: 'Could not save PIN on this browser.',
    pinRemoved: 'Offline PIN lock removed.',
    checkingPin: 'Checking PIN',
    unlocking: 'Unlocking...',
    checkingAnswer: 'Checking answer',
    verifying: 'Verifying...',
    signInModalLabel: 'Sign in',
    closeSignInLabel: 'Close sign in',
  },
  hi: {
    questions: {
      first_school: 'आपके पहले स्कूल का नाम क्या था?',
      favorite_place: 'आपकी पसंदीदा जगह या गाँव कौन सा है?',
      childhood_nickname: 'बचपन में आपका उपनाम क्या था?',
      mothers_maiden_place: 'आपकी माँ का मायका कहाँ है?',
    },
    answerPlaceholder: 'इस डिवाइस पर सुरक्षित रूप से सेव होता है',
    invalidPin: '4 अंकों या 6 अंकों का संख्यात्मक PIN दर्ज करें।',
    pinMismatch: 'दोनों PIN मेल नहीं खा रहे हैं। कृपया फिर से दर्ज करें।',
    pinSaved: 'ऑफ़लाइन PIN इस डिवाइस पर सेव हो गया। आप बिना SMS/OTP के कभी भी अनलॉक कर सकते हैं।',
    pinSaveFailed: 'इस ब्राउज़र पर PIN सेव नहीं हो सका।',
    pinRemoved: 'ऑफ़लाइन PIN लॉक हटा दिया गया।',
    checkingPin: 'PIN जांच रहे हैं',
    unlocking: 'अनलॉक हो रहा है...',
    checkingAnswer: 'उत्तर जांच रहे हैं',
    verifying: 'सत्यापन हो रहा है...',
    signInModalLabel: 'साइन इन',
    closeSignInLabel: 'साइन इन बंद करें',
  },
  or: {
    questions: {
      first_school: 'ଆପଣଙ୍କ ପ୍ରଥମ ବିଦ୍ୟାଳୟର ନାମ କ’ଣ ଥିଲା?',
      favorite_place: 'ଆପଣଙ୍କ ପ୍ରିୟ ସ୍ଥାନ କିମ୍ବା ଗାଁ କ’ଣ?',
      childhood_nickname: 'ପିଲାଦିନର ଡାକନାମ କ’ଣ ଥିଲା?',
      mothers_maiden_place: 'ଆପଣଙ୍କ ମା’ଙ୍କ ବାପଘର କେଉଁଠି?',
    },
    answerPlaceholder: 'ଏହି ଡିଭାଇସରେ ସୁରକ୍ଷିତ ଭାବେ ସଂରକ୍ଷିତ ହୁଏ',
    invalidPin: '4 କିମ୍ବା 6 ଅଙ୍କର ସଂଖ୍ୟାତ୍ମକ PIN ଦିଅନ୍ତୁ।',
    pinMismatch: 'PIN ମେଳ ଖାଉନାହିଁ। ଦୟାକରି ପୁଣି ଦିଅନ୍ତୁ।',
    pinSaved: 'ଅଫଲାଇନ PIN ଏହି ଡିଭାଇସରେ ସେଭ ହୋଇଛି। SMS/OTP ବିନା ଅନଲକ କରିପାରିବେ।',
    pinSaveFailed: 'ଏହି ବ୍ରାଉଜରରେ PIN ସେଭ ହୋଇପାରିଲା ନାହିଁ।',
    pinRemoved: 'ଅଫଲାଇନ PIN ଲକ୍ ହଟାଇ ଦିଆଗଲା।',
    checkingPin: 'PIN ଯାଞ୍ଚ ହେଉଛି',
    unlocking: 'ଅନଲକ ହେଉଛି...',
    checkingAnswer: 'ଉତ୍ତର ଯାଞ୍ଚ ହେଉଛି',
    verifying: 'ଯାଞ୍ଚ ହେଉଛି...',
    signInModalLabel: 'ସାଇନ ଇନ',
    closeSignInLabel: 'ସାଇନ ଇନ ବନ୍ଦ କରନ୍ତୁ',
  },
  kn: {
    questions: {
      first_school: 'ನಿಮ್ಮ ಮೊದಲ ಶಾಲೆಯ ಹೆಸರೇನು?',
      favorite_place: 'ನಿಮ್ಮ ನೆಚ್ಚಿನ ಸ್ಥಳ ಅಥವಾ ಗ್ರಾಮ ಯಾವುದು?',
      childhood_nickname: 'ನಿಮ್ಮ ಬಾಲ್ಯದ ಅಡ್ಡಹೆಸರೇನು?',
      mothers_maiden_place: 'ನಿಮ್ಮ ತಾಯಿಯ ತವರು ಊರು ಯಾವುದು?',
    },
    answerPlaceholder: 'ಈ ಸಾಧನದಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಉಳಿಸಲಾಗುತ್ತದೆ',
    invalidPin: '4 ಅಥವಾ 6 ಅಂಕಿಯ ಸಂಖ್ಯಾತ್ಮಕ PIN ನಮೂದಿಸಿ.',
    pinMismatch: 'PIN ಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ನಮೂದಿಸಿ.',
    pinSaved: 'ಆಫ್‌ಲೈನ್ PIN ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ. ನೀವು SMS/OTP ಇಲ್ಲದೆ ಅನ್‌ಲಾಕ್ ಮಾಡಬಹುದು.',
    pinSaveFailed: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ PIN ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    pinRemoved: 'ಆಫ್‌ಲೈನ್ PIN ಲಾಕ್ ತೆಗೆದುಹಾಕಲಾಗಿದೆ.',
    checkingPin: 'PIN ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ',
    unlocking: 'ಅನ್‌ಲಾಕ್ ಆಗುತ್ತಿದೆ...',
    checkingAnswer: 'ಉತ್ತರ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ',
    verifying: 'ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...',
    signInModalLabel: 'ಸೈನ್ ಇನ್',
    closeSignInLabel: 'ಸೈನ್ ಇನ್ ಮುಚ್ಚಿ',
  },
  ta: {
    questions: {
      first_school: 'உங்கள் முதல் பள்ளியின் பெயர் என்ன?',
      favorite_place: 'உங்களுக்குப் பிடித்த இடம் அல்லது கிராமம் எது?',
      childhood_nickname: 'உங்கள் குழந்தைப் பருவ செல்லப்பெயர் என்ன?',
      mothers_maiden_place: 'உங்கள் தாயாரின் சொந்த ஊர் எது?',
    },
    answerPlaceholder: 'இந்தச் சாதனத்தில் பாதுகாப்பாகச் சேமிக்கப்படும்',
    invalidPin: '4 அல்லது 6 இலக்க எண் PIN-ஐ உள்ளிடவும்.',
    pinMismatch: 'PIN-கள் பொருந்தவில்லை. மீண்டும் உள்ளிடவும்.',
    pinSaved: 'ஆஃப்லைன் PIN சேமிக்கப்பட்டது. SMS/OTP இன்றி திறக்கலாம்.',
    pinSaveFailed: 'இந்த உலாவியில் PIN சேமிக்க முடியவில்லை.',
    pinRemoved: 'ஆஃப்லைன் PIN பூட்டு அகற்றப்பட்டது.',
    checkingPin: 'PIN சரிபார்க்கப்படுகிறது',
    unlocking: 'திறக்கிறது...',
    checkingAnswer: 'பதில் சரிபார்க்கப்படுகிறது',
    verifying: 'சரிபார்க்கப்படுகிறது...',
    signInModalLabel: 'உள்நுழை',
    closeSignInLabel: 'உள்நுழைவை மூடு',
  },
  te: {
    questions: {
      first_school: 'మీ మొదటి పాఠశాల పేరు ఏమిటి?',
      favorite_place: 'మీకు ఇష్టమైన ప్రదేశం లేదా గ్రామం ఏది?',
      childhood_nickname: 'మీ చిన్ననాటి ముద్దుపేరు ఏమిటి?',
      mothers_maiden_place: 'మీ అమ్మగారి స్వస్థలం ఏది?',
    },
    answerPlaceholder: 'ఈ పరికరంలో సురక్షితంగా నిల్వ చేయబడుతుంది',
    invalidPin: '4 లేదా 6 అంకెల PIN నమోదు చేయండి.',
    pinMismatch: 'PINలు సరిపోలడం లేదు. మళ్లీ నమోదు చేయండి.',
    pinSaved: 'ఆఫ్‌లైన్ PIN సేవ్ చేయబడింది. SMS/OTP లేకుండా అన్‌లాక్ చేయవచ్చు.',
    pinSaveFailed: 'ఈ బ్రౌజర్‌లో PIN సేవ్ చేయలేకపోయాము.',
    pinRemoved: 'ఆఫ్‌లైన్ PIN లాక్ తీసివేయబడింది.',
    checkingPin: 'PIN తనిఖీ అవుతోంది',
    unlocking: 'అన్‌లాక్ అవుతోంది...',
    checkingAnswer: 'సమాధానం తనిఖీ అవుతోంది',
    verifying: 'ధృవీకరిస్తోంది...',
    signInModalLabel: 'సైన్ ఇన్',
    closeSignInLabel: 'సైన్ ఇన్ మూసివేయి',
  },
  mr: {
    questions: {
      first_school: 'तुमच्या पहिल्या शाळेचे नाव काय होते?',
      favorite_place: 'तुमचे आवडते ठिकाण किंवा गाव कोणते आहे?',
      childhood_nickname: 'तुमचे लहानपणीचे टोपणनाव काय होते?',
      mothers_maiden_place: 'तुमच्या आईचे मूळ गाव कोणते?',
    },
    answerPlaceholder: 'या डिव्हाइसवर सुरक्षितपणे जतन केले जाते',
    invalidPin: '4 किंवा 6 अंकी PIN टाका.',
    pinMismatch: 'PIN जुळत नाहीत. कृपया पुन्हा टाका.',
    pinSaved: 'ऑफलाइन PIN या डिव्हाइसवर जतन झाला. SMS/OTP शिवाय अनलॉक करू शकता.',
    pinSaveFailed: 'या ब्राउझरवर PIN जतन करता आला नाही.',
    pinRemoved: 'ऑफलाइन PIN लॉक काढला.',
    checkingPin: 'PIN तपासत आहे',
    unlocking: 'अनलॉक होत आहे...',
    checkingAnswer: 'उत्तर तपासत आहे',
    verifying: 'पडताळणी होत आहे...',
    signInModalLabel: 'साइन इन',
    closeSignInLabel: 'साइन इन बंद करा',
  },
  bn: {
    questions: {
      first_school: 'আপনার প্রথম স্কুলের নাম কী ছিল?',
      favorite_place: 'আপনার প্রিয় স্থান বা গ্রাম কোনটি?',
      childhood_nickname: 'আপনার ছোটবেলার ডাকনাম কী ছিল?',
      mothers_maiden_place: 'আপনার মায়ের পৈতৃক বাড়ি কোথায়?',
    },
    answerPlaceholder: 'এই ডিভাইসে সুরক্ষিতভাবে সংরক্ষিত হয়',
    invalidPin: '4 বা 6 সংখ্যার PIN দিন।',
    pinMismatch: 'PIN মিলছে না। অনুগ্রহ করে আবার দিন।',
    pinSaved: 'অফলাইন PIN সংরক্ষিত হয়েছে। SMS/OTP ছাড়াই আনলক করতে পারবেন।',
    pinSaveFailed: 'এই ব্রাউজারে PIN সংরক্ষণ করা যায়নি।',
    pinRemoved: 'অফলাইন PIN লক সরানো হয়েছে।',
    checkingPin: 'PIN যাচাই হচ্ছে',
    unlocking: 'আনলক হচ্ছে...',
    checkingAnswer: 'উত্তর যাচাই হচ্ছে',
    verifying: 'যাচাই হচ্ছে...',
    signInModalLabel: 'সাইন ইন',
    closeSignInLabel: 'সাইন ইন বন্ধ করুন',
  },
};

export function getAccountExtraCopy(lang: CivicLang): AccountExtraCopy {
  return ACCOUNT_EXTRA[lang] ?? ACCOUNT_EXTRA.en;
}
