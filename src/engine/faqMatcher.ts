import type { LangCode } from '../data/langMeta';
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

export function answerOfflineFaq(
  rawQuery: string,
  entries: KnowledgeEntry[],
  lang: LangCode
): FaqReply {
  const guard = detectSensitiveData(rawQuery);
  if (guard.triggered) {
    return {
      mode: 'sensitive',
      text:
        lang === 'hi'
          ? 'आपकी सुरक्षा के लिए संवेदनशील जानकारी (आधार, पैन, आईएफएससी, बैंक खाता, ओटीपी, पिन या सीवीवी) तुरंत साफ कर दी गई है और कहीं सेव नहीं हुई। कृपया इस तरह की गोपनीय संख्याएं किसी भी चैट या कॉल पर साझा न करें।'
          : 'For your safety, sensitive details (Aadhaar, PAN, IFSC, bank account, OTP, PIN, or CVV) were immediately cleared and never stored. Never share private IDs or codes in chat, SMS, or phone calls.',
    };
  }

  const lower = rawQuery.toLowerCase();
  let best: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of entries) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (lower.includes(kw.toLowerCase())) {
        score += kw.length >= 5 ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (best && bestScore >= 2) {
    return {
      mode: 'faq',
      entryId: best.id,
      text: lang === 'hi' ? best.answerHi : best.answerEn,
    };
  }

  return {
    mode: 'abstain',
    text:
      lang === 'hi'
        ? 'मैं केवल डीबीटी, एनपीसीआई मैपिंग, Annexure-I बैंक फॉर्म, पेंशन जीवन प्रमाण पत्र, रुके हुए भुगतान और धोखाधड़ी सुरक्षा (1930) से जुड़े ऑफलाइन प्रश्नों का उत्तर दे सकता हूं। कृपया ऊपर दिए गए सुझाव चुनें।'
        : 'I can answer offline questions about NPCI DBT mapping, missed payments, Annexure-I bank forms, last-seeded bank accounts, pension life certificates, KYC/UPI scams, and the 1930 helpline. Try tapping one of the quick questions below.',
  };
}
