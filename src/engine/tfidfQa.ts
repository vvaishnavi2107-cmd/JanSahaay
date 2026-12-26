import type { CivicLang, SourceLink } from '../data/civicSchemes';
import { detectSensitiveData, type SensitiveKind } from './sensitiveGuard';

interface Localized3 {
  en: string;
  hi: string;
  or: string;
}

interface QaEntry {
  id: string;
  keywords: string;
  answer: Localized3;
  sources: SourceLink[];
}

function pickL3(obj: Localized3, lang: CivicLang): string {
  if (lang === 'hi') return obj.hi;
  if (lang === 'or') return obj.or;
  return obj.en;
}

const QA_CORPUS: QaEntry[] = [
  {
    id: 'ignoaps_amount',
    keywords: 'ignoaps old age pension senior 60 80 amount rupees monthly bpl jeevan pramaan life certificate',
    answer: {
      en: 'Under IGNOAPS, BPL citizens aged 60–79 receive ₹200/month central share and those aged 80+ receive ₹500/month, plus any state top-up. Submit your annual Life Certificate (Jeevan Pramaan) on time to prevent pauses.',
      hi: 'IGNOAPS के तहत बीपीएल वरिष्ठ नागरिकों (60–79 वर्ष) को ₹200/माह और 80+ वर्ष के लिए ₹500/माह केंद्रीय अंश मिलता है। पेंशन चालू रखने के लिए वार्षिक जीवन प्रमाण पत्र (Jeevan Pramaan) समय पर जमा करें।',
      or: 'IGNOAPS ଅଧୀନରେ 60–79 ବର୍ଷର BPL ନାଗରିକଙ୍କୁ ମାସିକ ₹200 ଏବଂ 80+ ବର୍ଷଙ୍କୁ ₹500 କେନ୍ଦ୍ରୀୟ ସହାୟତା ମିଳେ। ପେନସନ ଚାଲୁ ରଖିବାକୁ ବାର୍ଷିକ ଜୀବନ ପ୍ରମାଣପତ୍ର ଦିଅନ୍ତୁ।',
    },
    sources: [
      { label: 'NSAP Portal', url: 'https://nsap.nic.in/' },
      { label: 'myScheme Portal', url: 'https://www.myscheme.gov.in' },
    ],
  },
  {
    id: 'ignwps_amount',
    keywords: 'ignwps widow pension 40 79 death certificate bpl amount monthly',
    answer: {
      en: 'IGNWPS gives BPL widows aged 40–79 a central pension of ₹300/month (₹500/month at 80+), plus any state top-up. You need age proof, BPL record, and husband’s death certificate.',
      hi: 'IGNWPS में 40–79 वर्ष की बीपीएल विधवा महिलाओं को ₹300/माह (80+ पर ₹500/माह) केंद्रीय पेंशन मिलती है। आवेदन के लिए पति का मृत्यु प्रमाणपत्र, आयु प्रमाण और बीपीएल कार्ड जरूरी है।',
      or: 'IGNWPS ରେ 40–79 ବର୍ଷର BPL ବିଧବାଙ୍କୁ ମାସିକ ₹300 (80+ ରେ ₹500) କେନ୍ଦ୍ରୀୟ ପେନସନ ମିଳେ। ସ୍ୱାମୀଙ୍କ ମୃତ୍ୟୁ ପ୍ରମାଣପତ୍ର, ବୟସ ପ୍ରମାଣ ଓ BPL କାର୍ଡ ଆବଶ୍ୟକ।',
    },
    sources: [{ label: 'NSAP Portal', url: 'https://nsap.nic.in/' }],
  },
  {
    id: 'igndps_amount',
    keywords: 'igndps disability pension udid 80 percent severe bpl amount monthly',
    answer: {
      en: 'IGNDPS supports BPL adults aged 18–79 with certified severe or multiple disability (80%+) at ₹300/month central share (₹500/month at 80+). States may also offer pensions starting at 40% disability.',
      hi: 'IGNDPS 80% या अधिक प्रमाणित दिव्यांगता वाले 18–79 वर्ष के बीपीएल नागरिकों को ₹300/माह केंद्रीय पेंशन देता है (80+ पर ₹500/माह)। कई राज्यों में 40% दिव्यांगता से भी राज्य पेंशन मिलती है।',
      or: 'IGNDPS 80%+ ଭିନ୍ନକ୍ଷମ 18–79 ବର୍ଷର BPL ନାଗରିକଙ୍କୁ ମାସିକ ₹300 (80+ ରେ ₹500) ଦିଏ। ଅନେକ ରାଜ୍ୟ 40% ଭିନ୍ନକ୍ଷମତା ପାଇଁ ମଧ୍ୟ ପେନସନ ଦିଅନ୍ତି।',
    },
    sources: [
      { label: 'NSAP Portal', url: 'https://nsap.nic.in/' },
      { label: 'UDID Portal', url: 'https://www.swavlambancard.gov.in/' },
    ],
  },
  {
    id: 'pmkisan_basics',
    keywords: 'pm kisan pmkisan 6000 2000 installment farmer land ekyc status yes',
    answer: {
      en: 'PM-KISAN pays eligible landholding farmer families ₹6,000/year in 3 installments of ₹2,000. On pmkisan.gov.in → Know Your Status, check that Land Seeding, e-KYC, and Aadhaar Bank Seeding all show "Yes".',
      hi: 'PM-KISAN में पात्र किसान परिवारों को साल में ₹6,000 तीन किस्तों (₹2,000 प्रति किस्त) में मिलते हैं। pmkisan.gov.in पर "Know Your Status" में देखें कि Land Seeding, e-KYC और Aadhaar Bank Seeding तीनों "Yes" हों।',
      or: 'PM-KISAN ରେ ଯୋଗ୍ୟ କୃଷକ ପରିବାରକୁ ବର୍ଷକୁ ₹6,000 (₹2,000 × 3 କିସ୍ତି) ମିଳେ। pmkisan.gov.in ରେ Land Seeding, e-KYC ଓ Aadhaar Bank Seeding ତିନୋଟି "Yes" ଅଛି କି ଯାଞ୍ଚ କରନ୍ତୁ।',
    },
    sources: [{ label: 'PM-KISAN Portal', url: 'https://pmkisan.gov.in/' }],
  },
  {
    id: 'vbgramg_wages',
    keywords: 'vbgramg vb-g ram g nrega mgnrega rural job card wage 15 days 100 days work demand muster roll fto abps',
    answer: {
      en: 'Under MGNREGA / VB-G RAM G rural wage employment, request work in writing at your Gram Panchayat and keep the dated receipt. If wages are delayed past 15 days, check your muster roll, ABPS/NPCI mapping, and FTO status.',
      hi: 'मनरेगा / VB-G RAM G ग्रामीण रोजगार में ग्राम पंचायत से लिखित काम की मांग करें और दिनांकित रसीद रखें। 15 दिन से अधिक मजदूरी लंबित होने पर मस्टर रोल, ABPS/NPCI मैपिंग और FTO स्थिति जांचें।',
      or: 'MGNREGA / VB-G RAM G ଗ୍ରାମୀଣ ରୋଜଗାରରେ ଗ୍ରାମ ପଞ୍ଚାୟତରେ ଲିଖିତ କାମ ଦାବି କରି ତାରିଖଥିବା ରସିଦ ରଖନ୍ତୁ। 15 ଦିନରୁ ଅଧିକ ମଜୁରୀ ବକେୟା ଥିଲେ ମଷ୍ଟର ରୋଲ ଓ FTO ଯାଞ୍ଚ କରନ୍ତୁ।',
    },
    sources: [
      { label: 'MGNREGA Portal', url: 'https://nrega.dord.gov.in' },
      { label: 'Rural Wage Portal', url: 'https://nrega.nic.in/' },
    ],
  },
  {
    id: 'nfsa_ration',
    keywords: 'nfsa ration card rice wheat grain 5 kg 35 kg aay phh fair price shop fps biometric onorc',
    answer: {
      en: 'NFSA provides 35 kg foodgrain/family/month for AAY households and 5 kg/person/month for Priority Households. If fingerprint authentication fails at the Fair Price Shop, ask for alternate verification allowed by your state.',
      hi: 'NFSA में AAY परिवारों को 35 किलो और प्राथमिकता परिवारों को 5 किलो प्रति व्यक्ति अनाज मिलता है। राशन दुकान पर फिंगरप्रिंट न चलने पर वैकल्पिक सत्यापन की मांग करें।',
      or: 'NFSA ରେ AAY ପରିବାରକୁ 35 କିଲୋ ଏବଂ ଅଗ୍ରାଧିକାର ପରିବାରକୁ ମୁଣ୍ଡପିଛା 5 କିଲୋ ଚାଉଳ/ଗହମ ମିଳେ। ବାୟୋମେଟ୍ରିକ କାମ ନକଲେ ବିକଳ୍ପ ଯାଞ୍ଚ ମାଗନ୍ତୁ।',
    },
    sources: [{ label: 'NFSA Portal', url: 'https://nfsa.gov.in/' }],
  },
  {
    id: 'pmmvy_maternity',
    keywords: 'pmmvy maternity pregnant mother woman child 5000 6000 mcp anganwadi awc',
    answer: {
      en: 'PMMVY pays ₹5,000 for the first living child (in instalments) and ₹6,000 for a second girl child via DBT. Register at your Anganwadi Centre or pmmvy.wcd.gov.in within 150 days of pregnancy being recorded.',
      hi: 'PMMVY में पहले जीवित बच्चे के लिए ₹5,000 और दूसरी बेटी के जन्म पर ₹6,000 सीधे बैंक खाते में (DBT) मिलते हैं। आंगनवाड़ी केंद्र या pmmvy.wcd.gov.in पर 150 दिनों के भीतर पंजीकरण करें।',
      or: 'PMMVY ରେ ପ୍ରଥମ ଜୀବିତ ଶିଶୁ ପାଇଁ ₹5,000 ଏବଂ ଦ୍ୱିତୀୟ କନ୍ୟା ସନ୍ତାନ ପାଇଁ ₹6,000 DBT ମାଧ୍ୟମରେ ମିଳେ। ଅଙ୍ଗନୱାଡ଼ି କେନ୍ଦ୍ର କିମ୍ବା pmmvy.wcd.gov.in ରେ ପଞ୍ଜିକରଣ କରନ୍ତୁ।',
    },
    sources: [{ label: 'PMMVY 2.0 Portal', url: 'https://pmmvy.wcd.gov.in' }],
  },
  {
    id: 'ssy_girl',
    keywords: 'ssy sukanya samriddhi girl child daughter savings post office 250 10 years',
    answer: {
      en: 'Sukanya Samriddhi Yojana (SSY) lets parents open a tax-free, high-interest savings account for a girl child under 10 at any Post Office or authorized bank (min ₹250/year deposit, up to 2 accounts per family).',
      hi: 'सुकन्या समृद्धि योजना (SSY) में 10 वर्ष से कम आयु की बेटी के लिए डाकघर या बैंक में उच्च ब्याज दर वाला कर-मुक्त खाता खोल सकते हैं (न्यूनतम ₹250/वर्ष जमा)।',
      or: 'ସୁକନ୍ୟା ସମୃଦ୍ଧି ଯୋଜନା (SSY) ରେ 10 ବର୍ଷରୁ କମ କନ୍ୟା ସନ୍ତାନ ପାଇଁ ଡାକଘର କିମ୍ବା ବ୍ୟାଙ୍କରେ କର-ମୁକ୍ତ ସଞ୍ଚୟ ଖାତା ଖୋଲିପାରିବେ (ବାର୍ଷିକ ସର୍ବନିମ୍ନ ₹250)।',
    },
    sources: [{ label: 'NSI Official Portal', url: 'https://www.nsiindia.gov.in' }],
  },
  {
    id: 'nsp_scholarship',
    keywords: 'nsp scholarship student post matric otr college tuition pfms maintenance',
    answer: {
      en: 'NSP Post-Matric Scholarship sends tuition reimbursement and maintenance allowance directly via DBT. Complete One Time Registration (OTR) on scholarships.gov.in and ensure your institute verifies your application before the deadline.',
      hi: 'NSP पोस्ट-मैट्रिक छात्रवृत्ति में ट्यूशन शुल्क प्रतिपूर्ति और मासिक भत्ता सीधे खाते में आता है। scholarships.gov.in पर OTR पूरा करें और समय पर संस्थान से सत्यापन कराएं।',
      or: 'NSP ପୋଷ୍ଟ-ମାଟ୍ରିକ ଛାତ୍ରବୃତ୍ତିରେ ଟ୍ୟୁସନ ଫି ଓ ମାସିକ ଭତ୍ତା DBT ରେ ମିଳେ। scholarships.gov.in ରେ OTR ପୂରଣ କରି କଲେଜ ଯାଞ୍ଚ କରାନ୍ତୁ।',
    },
    sources: [{ label: 'NSP Portal', url: 'https://scholarships.gov.in/' }],
  },
  {
    id: 'pmsym_worker',
    keywords: 'pmsym pm-sym shram yogi maandhan eshram unorganized worker 3000 pension 18 40',
    answer: {
      en: 'PM-SYM offers unorganized workers aged 18–40 (income under ₹15,000/month) an assured ₹3,000/month pension after age 60, with 50:50 matching contributions from the government.',
      hi: 'PM-SYM में 18–40 वर्ष के असंगठित क्षेत्र के कामगार (मासिक आय ₹15,000 से कम) 60 वर्ष के बाद ₹3,000/माह सुनिश्चित पेंशन पा सकते हैं, जिसमें सरकार बराबर अंशदान देती है।',
      or: 'PM-SYM ରେ 18–40 ବର୍ଷର ଅସଙ୍ଗଠିତ କ୍ଷେତ୍ରର ଶ୍ରମିକମାନେ 60 ବର୍ଷ ପରେ ମାସିକ ₹3,000 ନିଶ୍ଚିତ ପେନସନ ପାଇପାରିବେ।',
    },
    sources: [{ label: 'Labour Ministry Portal', url: 'https://www.labour.gov.in' }],
  },
  {
    id: 'pmuy_lpg',
    keywords: 'pmuy ujjwala lpg gas cylinder subsidy ekyc distributor indane hp bharatgas',
    answer: {
      en: 'PM Ujjwala Yojana gives eligible adult women a deposit-free LPG connection and refill subsidy via DBT. If subsidy pauses, complete biometric e-KYC at your gas distributor and verify NPCI seeding.',
      hi: 'पीएम उज्ज्वला योजना (PMUY) में पात्र महिला को निःशुल्क गैस कनेक्शन और रिफिल सब्सिडी DBT से मिलती है। सब्सिडी रुकने पर गैस एजेंसी में ई-केवाईसी पूरा करें।',
      or: 'PM ଉଜ୍ଜ୍ୱଳା ଯୋଜନାରେ ଯୋଗ୍ୟ ମହିଳାଙ୍କୁ ଗ୍ୟାସ କନେକ୍ସନ ଓ ସବସିଡି DBT ରେ ମିଳେ। ସବସିଡି ଅଟକିଲେ ଗ୍ୟାସ ଏଜେନ୍ସିରେ e-KYC କରାନ୍ତୁ।',
    },
    sources: [{ label: 'PMUY Portal', url: 'https://www.pmuy.gov.in' }],
  },
  {
    id: 'pmjay_health',
    keywords: 'pmjay ayushman bharat health card hospital 5 lakh cashless treatment nha',
    answer: {
      en: 'Ayushman Bharat PM-JAY gives eligible families up to ₹5 lakh/year cashless hospital treatment. Check eligibility for free on beneficiary.nha.gov.in or at an Ayushman Mitra desk—never pay agents for cards.',
      hi: 'आयुष्मान भारत PM-JAY के तहत पात्र परिवारों को ₹5 लाख/वर्ष तक कैशलेस इलाज मिलता है। beneficiary.nha.gov.in पर या आयुष्मान मित्र डेस्क पर निःशुल्क पात्रता जांचें।',
      or: 'ଆୟୁଷ୍ମାନ ଭାରତ PM-JAY ରେ ପରିବାରକୁ ବର୍ଷକୁ ₹5 ଲକ୍ଷ ପର୍ଯ୍ୟନ୍ତ କ୍ୟାଶଲେସ ଚିକିତ୍ସା ମିଳେ। beneficiary.nha.gov.in ରେ ମାଗଣାରେ ଯାଞ୍ଚ କରନ୍ତୁ।',
    },
    sources: [{ label: 'PM-JAY Beneficiary Portal', url: 'https://beneficiary.nha.gov.in' }],
  },
  {
    id: 'nfbs_family',
    keywords: 'nfbs national family benefit scheme 20000 death breadwinner lump sum bpl',
    answer: {
      en: 'NFBS provides a one-time ₹20,000 DBT grant to a BPL household on the death of the primary breadwinner (aged 18–59). Apply free at your Block / Tehsil Social Welfare Office with the death certificate and BPL proof.',
      hi: 'NFBS के तहत परिवार के मुख्य कमाने वाले (18–59 वर्ष) के निधन पर बीपीएल परिवार को ₹20,000 की एकमुश्त सहायता मिलती है। ब्लॉक/तहसील समाज कल्याण कार्यालय में निःशुल्क आवेदन करें।',
      or: 'NFBS ରେ ପରିବାରର ମୁଖ୍ୟ ରୋଜଗାରିଆ ବ୍ୟକ୍ତିଙ୍କ (18–59 ବର୍ଷ) ଦେହାନ୍ତ ହେଲେ BPL ପରିବାରକୁ ₹20,000 ଏକକାଳୀନ ସହାୟତା ମିଳେ।',
    },
    sources: [{ label: 'myScheme Portal', url: 'https://www.myscheme.gov.in' }],
  },
  {
    id: 'pm_vishwakarma_artisan',
    keywords: 'vishwakarma artisan craft toolkit 15000 training stipend 500 csc loan credit',
    answer: {
      en: 'PM Vishwakarma supports 18 traditional artisan trades with a ₹500/day training stipend, ₹15,000 toolkit e-voucher, and collateral-free credit. Register for free at a CSC via pmvishwakarma.gov.in.',
      hi: 'पीएम विश्वकर्मा में 18 पारंपरिक कारीगर व्यवसायों को ₹500/दिन प्रशिक्षण भत्ता, ₹15,000 टूलकिट सहायता और ऋण सुविधा मिलती है। सीएससी केंद्र पर निःशुल्क पंजीकरण करें।',
      or: 'PM ବିଶ୍ୱକର୍ମା ଯୋଜନାରେ 18ଟି ପାରମ୍ପରିକ କାରିଗରଙ୍କୁ ₹500/ଦିନ ତାଲିମ ଭତ୍ତା ଓ ₹15,000 ଟୁଲକିଟ ସହାୟତା ମିଳେ। CSC ରେ ମାଗଣାରେ ପଞ୍ଜିକରଣ କରନ୍ତୁ।',
    },
    sources: [{ label: 'PM Vishwakarma Portal', url: 'https://www.pmvishwakarma.gov.in' }],
  },
  {
    id: 'npci_dbt_seeding',
    keywords: 'npci dbt seeding aadhaar linked bank account money not coming delay credit payment stuck',
    answer: {
      en: 'Linking Aadhaar for bank KYC is NOT the same as DBT seeding. Ask your bank branch to seed your active account on the NPCI mapper so government schemes can credit money directly.',
      hi: 'बैंक में केवल KYC के लिए आधार जोड़ना DBT सीडिंग नहीं है। अपनी बैंक शाखा में जाकर सक्रिय खाते को NPCI मैपर पर DBT के लिए सीड कराएं।',
      or: 'ବ୍ୟାଙ୍କରେ କେବଳ KYC ପାଇଁ ଆଧାର ଲିଙ୍କ କରିବା DBT ସିଡିଂ ନୁହେଁ। ଆପଣଙ୍କ ବ୍ୟାଙ୍କ ଶାଖାରେ NPCI ମ୍ୟାପରରେ DBT ସିଡିଂ କରାଇବାକୁ କୁହନ୍ତୁ।',
    },
    sources: [{ label: 'DBT Bharat', url: 'https://dbtbharat.gov.in/' }],
  },
  {
    id: 'name_mismatch',
    keywords: 'name mismatch spelling initial middle word order aadhaar passbook ration card rejected',
    answer: {
      en: 'Even small spelling differences, missing middle names, or swapped word order can pause payments. Use the Names tab to compare Aadhaar, passbook, ration/job card, and scheme records (aim for 85%+ match).',
      hi: 'नाम की वर्तनी, इनिशियल या शब्दों के क्रम में छोटे अंतर से भी भुगतान रुक सकता है। Names टैब में चारों दस्तावेज़ मिलाएं (कम से कम 85% मिलान होना चाहिए)।',
      or: 'ନାମର ବନାନ, ଇନିସିଆଲ କିମ୍ବା ଶବ୍ଦ କ୍ରମରେ ଅଳ୍ପ ପାର୍ଥକ୍ୟ ଥିଲେ ମଧ୍ୟ ପେମେଣ୍ଟ ଅଟକି ପାରେ। Names ଟ୍ୟାବରେ ଚାରୋଟି ଡକୁମେଣ୍ଟ ମିଳାନ୍ତୁ।',
    },
    sources: [{ label: 'NSAP Portal', url: 'https://nsap.nic.in/' }],
  },
  {
    id: 'cpgrams_rti',
    keywords: 'complaint cpgrams pgportal rti grievance escalate no reply delayed written letter diary number',
    answer: {
      en: 'First submit a dated written letter locally and get a diary number. If unresolved after 15–30 days, file a grievance on CPGRAMS (pgportal.gov.in). After 30 days without clear action, you can file a short RTI.',
      hi: 'पहले स्थानीय कार्यालय में लिखित आवेदन देकर डायरी संख्या लें। 15–30 दिन में समाधान न हो तो CPGRAMS (pgportal.gov.in) पर शिकायत दर्ज करें। 30 दिन बाद भी स्पष्ट जवाब न मिले तो RTI लगाएं।',
      or: 'ପ୍ରଥମେ ସ୍ଥାନୀୟ କାର୍ଯ୍ୟାଳୟରେ ଲିଖିତ ଆବେଦନ ଦେଇ ଡାଏରୀ ନମ୍ବର ନିଅନ୍ତୁ। 15–30 ଦିନ ମଧ୍ୟରେ ସମାଧାନ ନହେଲେ CPGRAMS (pgportal.gov.in) ରେ ଅଭିଯୋଗ କରନ୍ତୁ। 30 ଦିନ ପରେ RTI କରିପାରିବେ।',
    },
    sources: [
      { label: 'CPGRAMS', url: 'https://pgportal.gov.in/' },
      { label: 'RTI Online', url: 'https://rtionline.gov.in/' },
    ],
  },
  {
    id: 'scam_safety',
    keywords: 'scam fraud otp pin fee money call sms apk link cybercrime 1930 fake',
    answer: {
      en: 'Government agencies never ask for OTP, UPI PIN, ATM PIN, or advance fees to release pension or DBT money. If someone asks or sends an .apk link, stop and report to 1930 or cybercrime.gov.in.',
      hi: 'सरकारी विभाग पेंशन या DBT राशि जारी करने के लिए कभी OTP, PIN या अग्रिम शुल्क नहीं मांगते। कोई मांगे या .apk लिंक भेजे तो तुरंत 1930 पर कॉल करें या cybercrime.gov.in पर शिकायत करें।',
      or: 'ସରକାରୀ ବିଭାଗ ପେନସନ କିମ୍ବା DBT ଟଙ୍କା ପାଇଁ କେବେ OTP, PIN କିମ୍ବା ଅଗ୍ରିମ ଫି ମାଗନ୍ତି ନାହିଁ। କେହି ମାଗିଲେ କିମ୍ବା .apk ଲିଙ୍କ ପଠାଇଲେ 1930 କିମ୍ବା cybercrime.gov.in ରେ ଜଣାନ୍ତୁ।',
    },
    sources: [{ label: 'Cyber Crime Portal', url: 'https://cybercrime.gov.in/' }],
  },
];

export const QUICK_REPLY_CHIPS: Record<'en' | 'hi' | 'or', string[]> = {
  en: [
    'Why is my payment delayed?',
    'What is the PM-KISAN amount?',
    'Tell me about PM-JAY health cover',
    'How do I apply for PMMVY?',
    'How do I file on CPGRAMS?',
    'Someone asked for OTP for pension',
  ],
  hi: [
    'मेरा भुगतान क्यों रुका है?',
    'PM-KISAN में कितना पैसा मिलता है?',
    'आयुष्मान भारत PM-JAY क्या है?',
    'CPGRAMS पर शिकायत कैसे करें?',
    'पेंशन के लिए OTP मांगा गया',
  ],
  or: [
    'ମୋର ପେମେଣ୍ଟ କାହିଁକି ଅଟକିଛି?',
    'PM-KISAN ରେ କେତେ ଟଙ୍କା ମିଳେ?',
    'CPGRAMS ରେ ଅଭିଯୋଗ କେମିତି କରିବି?',
    'ନାମ ନମିଳିଲେ କଣ କରିବି?',
    'ପେନସନ ପାଇଁ OTP ମାଗୁଛନ୍ତି',
  ],
};

export function getQuickReplyChips(lang: CivicLang): string[] {
  if (lang === 'hi') return QUICK_REPLY_CHIPS.hi;
  if (lang === 'or') return QUICK_REPLY_CHIPS.or;
  return QUICK_REPLY_CHIPS.en;
}

const CROSS_LINGUAL_HINTS: Array<[RegExp, string]> = [
  [/भुगतान|पैसा|देर|रुका|ଅଟକି|ପେମେଣ୍ଟ|ଟଙ୍କା|ବିଳମ୍ବ/i, 'delay payment npci dbt seeding'],
  [/किसान|କିଷାନ/i, 'pmkisan 6000 2000 ekyc'],
  [/विधवा|ବିଧବା/i, 'ignwps widow pension'],
  [/दिव्यांग|ଭିନ୍ନକ୍ଷମ/i, 'igndps disability pension'],
  [/वृद्ध|ବୁଢ଼ା|ବୃଦ୍ଧ|ପେନସନ|पेंशन/i, 'ignoaps old age pension amount'],
  [/राशन|ରାସନ|चावल|ଚାଉଳ/i, 'nfsa ration grain'],
  [/मजदूर|ମଜୁରୀ|जॉब कार्ड|ଜବ କାର୍ଡ|मनरेगा/i, 'vbgramg nrega mgnrega wage job card'],
  [/आयुष्मान|स्वास्थ्य|अस्पताल|ସ୍ୱାସ୍ଥ୍ୟ/i, 'pmjay ayushman health 5 lakh'],
  [/मातृ|गर्भवती|ମାତୃ/i, 'pmmvy maternity pregnant 5000'],
  [/सुकन्या|बेटी|ସୁକନ୍ୟା/i, 'ssy sukanya girl savings'],
  [/छात्रवृत्ति|ଛାତ୍ରବୃତ୍ତି/i, 'nsp scholarship student'],
  [/उज्ज्वला|गैस|ଗ୍ୟାସ/i, 'pmuy ujjwala lpg'],
  [/विश्वकर्मा|कारीगर|ବିଶ୍ୱକର୍ମା/i, 'pm_vishwakarma artisan toolkit'],
  [/नाम|ନାମ|बनାନ|वर्तनी/i, 'name mismatch spelling'],
  [/शिकायत|ଅଭିଯୋଗ|cpgrams|rti/i, 'cpgrams rti complaint diary'],
  [/otp|ओटीपी|pin|पिन|ठग|स्कैम|ଠକ|1930|apk/i, 'scam fraud otp pin 1930'],
];

function tokenize(text: string): string[] {
  let enriched = text.toLowerCase();
  for (const [re, add] of CROSS_LINGUAL_HINTS) {
    if (re.test(text)) enriched += ` ${add}`;
  }
  return enriched
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);
}

export interface QaAnswer {
  blocked: boolean;
  kinds: SensitiveKind[];
  answer: string;
  sources: SourceLink[];
  matchedId: string | null;
}

export function askOfflineAssistant(question: string, lang: CivicLang): QaAnswer {
  const check = detectSensitiveData(question);
  if (check.triggered) {
    const msg: Localized3 = {
      en: 'Please do not enter Aadhaar, phone, bank account, IFSC, PAN, OTP, PIN, or CVV numbers here. Remove those details and ask your question again.',
      hi: 'कृपया यहाँ आधार, मोबाइल, बैंक खाता संख्या, आईएफएससी, पैन, ओटीपी, पिन या सीवीवी न लिखें। इन्हें हटाकर दोबारा प्रश्न पूछें।',
      or: 'ଦୟାକରି ଏଠାରେ ଆଧାର, ଫୋନ, ବ୍ୟାଙ୍କ ଖାତା, IFSC, PAN, OTP, PIN କିମ୍ବା CVV ଦିଅନ୍ତୁ ନାହିଁ। ସେଗୁଡ଼ିକୁ ହଟାଇ ପୁଣି ପଚାରନ୍ତୁ।',
    };
    return {
      blocked: true,
      kinds: check.kinds,
      answer: pickL3(msg, lang),
      sources: [],
      matchedId: null,
    };
  }

  const qTokens = tokenize(question);
  if (qTokens.length === 0) {
    return {
      blocked: false,
      kinds: [],
      answer: pickL3(
        {
          en: 'Ask a short question about any of the 15 schemes, payment delays, name checks, CPGRAMS, or scam safety.',
          hi: 'कृपया 15 योजनाओं, भुगतान देरी, नाम मिलान या शिकायत से जुड़ा छोटा प्रश्न लिखें।',
          or: 'ଦୟାକରି 15ଟି ଯୋଜନା, ପେମେଣ୍ଟ ବିଳମ୍ବ, ନାମ ମିଳାନ କିମ୍ବା ଅଭିଯୋଗ ବିଷୟରେ ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ।',
        },
        lang
      ),
      sources: [],
      matchedId: null,
    };
  }

  const N = QA_CORPUS.length;
  const docTokensList = QA_CORPUS.map((e) => tokenize(`${e.keywords} ${e.answer.en}`));
  const df = new Map<string, number>();
  for (const tokens of docTokensList) {
    const unique = new Set(tokens);
    for (const t of unique) df.set(t, (df.get(t) ?? 0) + 1);
  }

  const idf = (term: string) => Math.log((N + 1) / ((df.get(term) ?? 0) + 1)) + 1;

  function toVec(tokens: string[]): Map<string, number> {
    const tf = new Map<string, number>();
    for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
    const vec = new Map<string, number>();
    for (const [t, c] of tf.entries()) {
      vec.set(t, (1 + Math.log(c)) * idf(t));
    }
    return vec;
  }

  function cosine(a: Map<string, number>, b: Map<string, number>): number {
    let dot = 0;
    let normA = 0;
    let normB = 0;
    for (const [k, v] of a.entries()) {
      normA += v * v;
      const bv = b.get(k);
      if (bv) dot += v * bv;
    }
    for (const v of b.values()) normB += v * v;
    if (!normA || !normB) return 0;
    return dot / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  const qVec = toVec(qTokens);
  let bestScore = 0;
  let bestEntry: QaEntry | null = null;

  QA_CORPUS.forEach((entry, idx) => {
    const score = cosine(qVec, toVec(docTokensList[idx]));
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  });

  if (!bestEntry || bestScore < 0.08) {
    return {
      blocked: false,
      kinds: [],
      answer: pickL3(
        {
          en: 'I can answer verified questions on all 15 schemes (IGNOAPS, IGNWPS, IGNDPS, PM-KISAN, VB-G RAM G, MGNREGA, NFSA, PMMVY, SSY, NSP, PM-SYM, PMUY, PM-JAY, NFBS, PM Vishwakarma), NPCI DBT seeding, name mismatches, CPGRAMS/RTI, and scam safety.',
          hi: 'मैं सभी 15 योजनाओं, NPCI सीडिंग, नाम मिलान, CPGRAMS/RTI और ठगी से बचाव से जुड़े सत्यापित प्रश्नों के उत्तर दे सकता हूँ। नीचे दिए गए त्वरित प्रश्न चुनें।',
          or: 'ମୁଁ ସମସ୍ତ 15ଟି ଯୋଜନା, NPCI ସିଡିଂ, ନାମ ମିଳାନ, CPGRAMS/RTI ଓ ଠକେଇ ସୁରକ୍ଷା ବିଷୟରେ ଉତ୍ତର ଦେଇପାରେ।',
        },
        lang
      ),
      sources: [
        { label: 'NSAP', url: 'https://nsap.nic.in/' },
        { label: 'PM-KISAN', url: 'https://pmkisan.gov.in/' },
      ],
      matchedId: null,
    };
  }

  const matched = bestEntry as QaEntry;
  return {
    blocked: false,
    kinds: [],
    answer: pickL3(matched.answer, lang),
    sources: matched.sources,
    matchedId: matched.id,
  };
}
