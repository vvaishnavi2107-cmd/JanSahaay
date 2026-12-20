import type { LangCode } from './langMeta';
import kbData from './knowledgeBase.json';
import type { KnowledgeEntry } from '../engine/faqMatcher';

export interface LocalizedFaq {
  id: string;
  question: string;
  answer: string;
}

const FAQ_KN: Record<string, { question: string; answer: string }> = {
  npci_mapper: {
    question: 'ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಆಧಾರ್ ಲಿಂಕ್ (CBS) ಮತ್ತು NPCI DBT ಮ್ಯಾಪಿಂಗ್ ನಡುವಿನ ವ್ಯತ್ಯಾಸವೇನು?',
    answer: 'ಬ್ಯಾಂಕ್‌ನ CBS ಸಿಸ್ಟಮ್‌ನಲ್ಲಿ ಲಿಂಕ್ ಮಾಡುವುದು ಕೇವಲ KYC ಅಪ್‌ಡೇಟ್. ಸರ್ಕಾರಿ DBT ಹಣ ಬರಲು ನಿಮ್ಮ ಖಾತೆ NPCI ಮ್ಯಾಪರ್‌ನಲ್ಲಿ ಸಕ್ರಿಯ DBT ಖಾತೆಯಾಗಿ ನೋಂದಣಿಯಾಗಿರಬೇಕು. ಶಾಖೆಯಲ್ಲಿ ಉಚಿತ "Annexure-I" ಫಾರ್ಮ್ ಕೇಳಿ.',
  },
  last_seeded_overwrite: {
    question: 'ನನ್ನ ಯೋಜನೆಯ ಹಣ ಬೇರೆ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಏಕೆ ಹೋಯಿತು?',
    answer: 'NPCI ನಿಯಮದಂತೆ DBT ಹಣ ಯಾವಾಗಲೂ ಕೊನೆಯದಾಗಿ ಸೀಡ್ ಮಾಡಿದ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಹೋಗುತ್ತದೆ. ನೀವು ಇತ್ತೀಚೆಗೆ ಹೊಸ ಖಾತೆ ತೆರೆದರೆ ಹಳೆಯ DBT ಖಾತೆ ತಾನಾಗಿಯೇ ಬದಲಾಗಬಹುದು.',
  },
  payment_stuck: {
    question: 'ನನ್ನ DBT ಪಾವತಿ ನಿಂತಿದೆ ಅಥವಾ ತಿರಸ್ಕೃತವಾಗಿದೆ. ನಾನು ಏನು ಮಾಡಬೇಕು?',
    answer: '3 ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ: (1) ಪಾಸ್‌ಬುಕ್‌ನೊಂದಿಗೆ ಬ್ಯಾಂಕ್‌ಗೆ ಹೋಗಿ ಉಚಿತ Annexure-I ಫಾರ್ಮ್ ಸಲ್ಲಿಸಿ. (2) 7 ದಿನಗಳಲ್ಲಿ ಸರಿಹೋಗದಿದ್ದರೆ ಬ್ಯಾಂಕ್ ನೋಡಲ್ ಅಧಿಕಾರಿ ಅಥವಾ CPGRAMS ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೂರು ನೀಡಿ. (3) ಯಾರಾದರೂ ಹಣ ಬಿಡುಗಡೆಗೆ OTP ಕೇಳಿದರೆ 1930 ಗೆ ಕರೆ ಮಾಡಿ.',
  },
  annexure_1: {
    question: 'Annexure-I ಎಂದರೇನು ಮತ್ತು ಇದಕ್ಕೆ ಹಣ ಕಟ್ಟಬೇಕೇ?',
    answer: 'Annexure-I ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯಲ್ಲಿ DBT ಸೀಡಿಂಗ್ ಸಕ್ರಿಯಗೊಳಿಸಲು ಇರುವ ಅಧಿಕೃತ ಫಾರ್ಮ್. ಇದು ಪ್ರತಿ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲೂ ಸಂಪೂರ್ಣ ಉಚಿತ. ಸಲ್ಲಿಸಿದ ನಂತರ ಸ್ಟ್ಯಾಂಪ್ ಹಾಕಿದ ರಸೀದಿ ತೆಗೆದುಕೊಳ್ಳಿ.',
  },
  kyc_scam: {
    question: 'KYC ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡದಿದ್ದರೆ ಖಾತೆ ಬಂದ್ ಆಗುತ್ತದೆ ಎಂದು SMS ಬಂದಿದೆ. ಇದು ನಿಜವೇ?',
    answer: 'ಇಲ್ಲ. ಬ್ಯಾಂಕ್‌ಗಳು ಅಥವಾ ಸರ್ಕಾರಿ ಇಲಾಖೆಗಳು SMS/ವಾಟ್ಸಾಪ್ ಲಿಂಕ್ ಅಥವಾ .apk ಮೂಲಕ KYC ಕೇಳುವುದಿಲ್ಲ. ಮೊದಲು ಸ್ಕ್ಯಾಮ್ ಶೀಲ್ಡ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ, ನಂತರ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ಖಚಿತಪಡಿಸಿ.',
  },
  upi_collect: {
    question: 'ಸರ್ಕಾರಿ ಸಬ್ಸಿಡಿ ಅಥವಾ ರಿಫಂಡ್ ಪಡೆಯಲು UPI ಪಿನ್ ಹಾಕಬೇಕೇ?',
    answer: 'ಎಂದಿಗೂ ಬೇಡ. UPI ಪಿನ್ ಕೇವಲ ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ. ಹಣ ಪಡೆಯುವ ಹೆಸರಿನಲ್ಲಿ ಪಿನ್ ಹಾಕಿದರೆ ಅಥವಾ QR ಸ್ಕ್ಯಾನ್ ಮಾಡಿದರೆ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತವಾಗುತ್ತದೆ.',
  },
  pension_scam: {
    question: 'ಪಿಂಚಣಿದಾರರು ವಾರ್ಷಿಕ ಜೀವನ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಹೇಗೆ ಸಲ್ಲಿಸಬೇಕು?',
    answer: 'ಬ್ಯಾಂಕ್ ಶಾಖೆ, ಅಂಚೆ ಕಚೇರಿ, CSC ಅಥವಾ ಅಧಿಕೃತ Jeevan Pramaan ಆ್ಯಪ್ ಮೂಲಕ ಮಾತ್ರ ಸಲ್ಲಿಸಿ. OTP ಅಥವಾ ಶುಲ್ಕ ಕೇಳುವ ಯಾವುದೇ ಕರೆಗಳನ್ನು ತಿರಸ್ಕರಿಸಿ.',
  },
  helpline_1930: {
    question: 'ನಾನು ತಪ್ಪಾಗಿ OTP ಹೇಳಿದ್ದರೆ ಅಥವಾ ನಕಲಿ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿದ್ದರೆ ಏನು ಮಾಡಬೇಕು?',
    answer: 'ತಕ್ಷಣ ಕಾರ್ಯಪ್ರವೃತ್ತರಾಗಿ: (1) 1930 ಸೈಬರ್ ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ನೀಡಿ. (2) ಬ್ಯಾಂಕ್‌ನಿಂದ UPI/ಡೆಬಿಟ್ ಫ್ರೀಜ್ ಮಾಡಿಸಿ. (3) ಅಜ್ಞಾತ .apk ಆ್ಯಪ್ ತಕ್ಷಣ ಅಳಿಸಿ.',
  },
  privacy_lock: {
    question: 'my_benefits ನನ್ನ ಮಾಹಿತಿಯನ್ನು ಯಾವುದೇ ಸರ್ವರ್‌ಗೆ ಕಳುಹಿಸುತ್ತದೆಯೇ?',
    answer: 'ಇಲ್ಲ. ಇದು 100% ಆಫ್‌ಲೈನ್ ಆಗಿ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಆಧಾರ್, ಪ್ಯಾನ್, ಬ್ಯಾಂಕ್ ಖಾತೆ, IFSC, OTP, ಪಿನ್ ಅಥವಾ CVV ಎಂದಿಗೂ ಕೇಳುವುದಿಲ್ಲ.',
  },
};

export function getLocalizedFaqs(lang: LangCode): LocalizedFaq[] {
  const entries = kbData as KnowledgeEntry[];
  return entries.map((entry) => {
    if (lang === 'kn' && FAQ_KN[entry.id]) {
      return { id: entry.id, ...FAQ_KN[entry.id] };
    }
    if (lang === 'hi') {
      return { id: entry.id, question: entry.questionHi, answer: entry.answerHi };
    }
    return { id: entry.id, question: entry.questionEn, answer: entry.answerEn };
  });
}
