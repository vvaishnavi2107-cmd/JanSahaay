import type { LangCode } from '../data/langMeta';
import { getLocalizedFaqs } from '../data/faqLocalized';
import { UI_COPY } from '../i18n';
import { detectSensitiveData } from './sensitiveGuard';

export interface KnowledgeEntry {
  id: string;
  keywords: string[];
  questionEn: string;
  answerEn: string;
  questionHi: string;
  answerHi: string;
}

export interface FaqReply {
  mode: 'sensitive' | 'faq' | 'abstain';
  text: string;
  entryId?: string;
}

const EXTRA_REGIONAL_KEYWORDS: Record<string, string[]> = {
  npci_mapper: ['ಎನ್‌ಪಿಸಿಐ', 'ಆಧಾರ್ ಲಿಂಕ್', 'ಮ್ಯಾಪಿಂಗ್', 'ಸೀಡಿಂಗ್', 'ಡಿಬಿಟಿ', 'ఎన్‌పీసీఐ', 'என்பிசிஐ', 'এনপিসিআই', 'એનપીસીઆઈ', 'എൻപിസിഐ', 'ਐੱਨਪੀਸੀਆਈ'],
  last_seeded_overwrite: ['ಬೇರೆ ಬ್ಯಾಂಕ್', 'ಹೊಸ ಖಾತೆ', 'ಬದಲಾಗ', 'వేరే బ్యాంక్', 'வேறு வங்கி', 'নতুন ব্যাংক'],
  payment_stuck: ['ಪಾವತಿ', 'ನಿಂತಿದೆ', 'ತಿರಸ್ಕೃತ', 'ಕಂತು', 'తಡ', 'చెల్లింపు', 'தாமதம்', 'পেমেন্ট', 'ચુકવણી', 'പേയ്‌മെന്റ്', 'ਭੁਗਤਾਨ'],
  annexure_1: ['annexure', 'ಫಾರ್ಮ್', 'ರಸೀದಿ', 'ఫారమ్', 'படிவம்', 'ফর্ম', 'ફોર્મ', 'ഫോം', 'ਫਾਰਮ'],
  kyc_scam: ['kyc', 'ಕೆವೈಸಿ', 'ಬಂದ್', 'ಲಿಂಕ್', 'కేవైసీ', 'போலி kyc', 'ভুয়া kyc', 'નકલી kyc', 'വ്യാജ kyc', 'ਨਕਲੀ kyc'],
  upi_collect: ['upi', 'ಪಿನ್', 'ಕ್ಯೂಆರ್', 'ಯುಪಿಐ', 'యుపిఐ', 'யுபிஐ', 'ইউপিআই', 'યુપીઆઈ', 'യുപിഐ', 'ਯੂਪੀਆਈ'],
  pension_scam: ['ಪಿಂಚಣಿ', 'ಜೀವನ ಪ್ರಮಾಣಪತ್ರ', 'పెన్షన్', 'ஓய்வூதியம்', 'পেনশন', 'પેન્શન', 'പെൻഷൻ', 'ਪੈਨਸ਼ਨ'],
  helpline_1930: ['1930', 'ಓಟಿಪಿ', 'ಸೈಬರ್', 'ದೂರು', 'సైబర్', 'சைபர்', 'সাইবার', 'સાયબર', 'സൈബർ', 'ਸਾਈਬਰ'],
  privacy_lock: ['ಸರ್ವರ್', 'ಆಫ್‌ಲೈನ್', 'ವಾಲ್ಟ್', 'ಸುರಕ್ಷಿತ', 'ఆఫ్‌లైన్', 'ஆஃப்லைன்', 'অফলাইন', 'ઓફલાઇન', 'ഓഫ്‌ലൈൻ', 'ਆਫ਼ਲਾਈਨ'],
};

export function answerOfflineFaq(
  rawQuery: string,
  entries: KnowledgeEntry[],
  lang: LangCode,
  directId?: string
): FaqReply {
  const copy = UI_COPY[lang] ?? UI_COPY.en;
  const localizedList = getLocalizedFaqs(lang);

  const guard = detectSensitiveData(rawQuery);
  if (guard.triggered) {
    return {
      mode: 'sensitive',
      text: copy.chat.sensitiveCleared,
    };
  }

  if (directId) {
    const direct = localizedList.find((item) => item.id === directId);
    if (direct) {
      return { mode: 'faq', entryId: direct.id, text: direct.answer };
    }
  }

  const lower = rawQuery.toLowerCase();
  // Exact question match against localized chip text
  const exact = localizedList.find((item) => item.question.toLowerCase() === lower.trim());
  if (exact) {
    return { mode: 'faq', entryId: exact.id, text: exact.answer };
  }

  let bestId: string | null = null;
  let bestScore = 0;

  for (const entry of entries) {
    let score = 0;
    const allKw = [...entry.keywords, ...(EXTRA_REGIONAL_KEYWORDS[entry.id] ?? [])];
    for (const kw of allKw) {
      if (lower.includes(kw.toLowerCase())) {
        score += kw.length >= 5 ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestId = entry.id;
    }
  }

  if (bestId && bestScore >= 2) {
    const matched = localizedList.find((item) => item.id === bestId);
    if (matched) {
      return {
        mode: 'faq',
        entryId: matched.id,
        text: matched.answer,
      };
    }
  }

  return {
    mode: 'abstain',
    text: copy.chat.abstainReply,
  };
}
