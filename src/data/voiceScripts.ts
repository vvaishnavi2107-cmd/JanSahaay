import type { CivicLang } from './civicSchemes';

export interface VoiceScriptPack {
  /** Spoken replacement for URLs and government domain names */
  portalPhrase: string;
  /** Warm, everyday spoken intro for the Home tab */
  homeOverview: string;
  /** Warm spoken summary for a scheme detail modal */
  schemeSummary: (name: string, statusLabel: string, payoutLabel: string) => string;
  /** Warm spoken summary for Payment Check results */
  paymentCheckSummary: (
    schemeName: string,
    days: number,
    missed: number,
    topTitle: string,
    topAction: string
  ) => string;
  /** Warm, short spoken guide overview for the Help Desk Guide tab */
  guideSummary: (schemeName: string, done: number, total: number) => string;
  /** Warm spoken summary for Scam Guard results */
  scamSummary: (
    level: 'low' | 'medium' | 'high',
    score: number,
    advice: string,
    topReason?: string
  ) => string;
}

export const VOICE_SCRIPTS: Record<CivicLang, VoiceScriptPack> = {
  en: {
    portalPhrase: 'the official portal',
    homeOverview:
      'Welcome to JanSahaay. You can check your benefits, find out why a payment is delayed, and verify suspicious messages right here. Start with Schemes to see what fits your household, or tap Check if your money has not arrived yet. Everything stays private on your phone.',
    schemeSummary: (name, statusLabel, payoutLabel) =>
      `Here is a quick update on ${name}. Right now, ${statusLabel}. You could receive ${payoutLabel}. You can check the documents and steps below whenever you are ready.`,
    paymentCheckSummary: (schemeName, days, missed, topTitle, topAction) =>
      `Here is your payment update for ${schemeName}. It has been ${days} days since you applied, and ${missed > 0 ? `about ${missed} payments look overdue` : 'no payments look overdue yet'}. ${topTitle ? `The most likely reason is ${topTitle}.` : ''} ${topAction ? `A good next step is: ${topAction}` : ''}`,
    guideSummary: (schemeName, done, total) =>
      `This is your help desk checklist for ${schemeName}. You have finished ${done} out of ${total} steps so far. Work through each step at your own pace, and tick it off once it is done.`,
    scamSummary: (level, score, advice, topReason) => {
      const riskLine =
        level === 'high'
          ? 'Please be very careful. This message looks high risk.'
          : level === 'medium'
          ? 'Please pause and double check. This message has some warning signs.'
          : 'Good news. This message looks low risk, though you should still stay careful.';
      return `${riskLine} Safety check score is ${score} out of 100. ${advice} ${topReason ? `One reason we flagged it: ${topReason}.` : ''}`;
    },
  },
  hi: {
    portalPhrase: 'आधिकारिक पोर्टल',
    homeOverview:
      'जनसहाय में आपका स्वागत है। यहाँ आप अपनी सरकारी योजनाओं की जानकारी देख सकते हैं, पैसा न आने का कारण समझ सकते हैं, और संदिग्ध संदेशों की जांच कर सकते हैं। शुरुआत करने के लिए योजनाएं टैब खोलें। अगर आपका पैसा अटका है, तो जांच टैब पर टैप करें। आपकी सारी जानकारी आपके फोन में सुरक्षित रहती है।',
    schemeSummary: (name, statusLabel, payoutLabel) =>
      `${name} की छोटी जानकारी सुनिए। अभी आपकी स्थिति है: ${statusLabel}। इसमें आपको ${payoutLabel} मिल सकता है। नीचे जरूरी कागजात और आवेदन के आसान चरण दिए गए हैं।`,
    paymentCheckSummary: (schemeName, days, missed, topTitle, topAction) =>
      `${schemeName} के भुगतान की जानकारी सुनिए। आवेदन किए हुए ${days} दिन हो चुके हैं। ${missed > 0 ? `लगभग ${missed} किस्तें बाकी दिख रही हैं।` : 'अभी कोई किस्त बाकी नहीं दिख रही है।'} ${topTitle ? `सबसे बड़ी वजह हो सकती है: ${topTitle}।` : ''} ${topAction ? `आप अगला काम यह कर सकते हैं: ${topAction}` : ''}`,
    guideSummary: (schemeName, done, total) =>
      `यह ${schemeName} के लिए आपकी सहायता केंद्र जांच सूची है। आपने अब तक ${total} में से ${done} काम पूरे कर लिए हैं। एक एक करके बाकी काम पूरे करें और निशान लगाते जाएं।`,
    scamSummary: (level, score, advice, topReason) => {
      const riskLine =
        level === 'high'
          ? 'कृपया सावधान रहिए। इस संदेश में बहुत खतरा दिख रहा है।'
          : level === 'medium'
          ? 'कृपया रुककर जांच कर लीजिए। इस संदेश में कुछ शक वाली बातें हैं।'
          : 'अच्छी बात है। इस संदेश में खतरा कम दिख रहा है, फिर भी सतर्क रहें।';
      return `${riskLine} जांच स्कोर 100 में से ${score} है। ${advice} ${topReason ? `इसका एक कारण यह है: ${topReason}।` : ''}`;
    },
  },
  or: {
    portalPhrase: 'ଅଧିକାରିକ ପୋର୍ଟାଲ',
    homeOverview:
      'ଜନସହାୟରେ ଆପଣଙ୍କୁ ସ୍ୱାଗତ। ଏଠାରେ ଆପଣ ସରକାରୀ ଯୋଜନା ବିଷୟରେ ଜାଣିପାରିବେ, ଟଙ୍କା ଆସିବାରେ ବିଳମ୍ବ କାହିଁକି ହେଉଛି ଦେଖିପାରିବେ, ଏବଂ ସନ୍ଦେହଜନକ ମେସେଜ୍ ଯାଞ୍ଚ କରିପାରିବେ। ପ୍ରଥମେ ଯୋଜନା ଟ୍ୟାବ୍ ଖୋଲନ୍ତୁ। ଆପଣଙ୍କ ସବୁ ତଥ୍ୟ ଆପଣଙ୍କ ଫୋନରେ ସୁରକ୍ଷିତ ରହିବ।',
    schemeSummary: (name, statusLabel, payoutLabel) =>
      `${name} ବିଷୟରେ ସହଜ ସୂଚନା ଶୁଣନ୍ତୁ। ବର୍ତ୍ତମାନ ଆପଣଙ୍କ ସ୍ଥିତି ହେଉଛି: ${statusLabel}। ଏଥିରେ ${payoutLabel} ମିଳିପାରେ। ତଳେ ଆବଶ୍ୟକ କାଗଜପତ୍ର ଏବଂ ସହଜ ପଦକ୍ଷେପ ଦିଆଯାଇଛି।`,
    paymentCheckSummary: (schemeName, days, missed, topTitle, topAction) =>
      `${schemeName} ଟଙ୍କାର ସ୍ଥିତି ଶୁଣନ୍ତୁ। ଆବେଦନ କରିବାର ${days} ଦିନ ହୋଇଗଲାଣି। ${missed > 0 ? `ପ୍ରାୟ ${missed} କିସ୍ତି ବାକି ଥିବା ପରି ଲାଗୁଛି।` : 'ବର୍ତ୍ତମାନ କୌଣସି କିସ୍ତି ବାକି ନାହିଁ।'} ${topTitle ? `ସମ୍ଭାବ୍ୟ ମୁଖ୍ୟ କାରଣ ହେଉଛି: ${topTitle}।` : ''} ${topAction ? `ପରବର୍ତ୍ତୀ ସହଜ ପଦକ୍ଷେପ: ${topAction}` : ''}`,
    guideSummary: (schemeName, done, total) =>
      `ଏହା ${schemeName} ପାଇଁ ଆପଣଙ୍କ ସହାୟତା କେନ୍ଦ୍ର ତାଲିକା। ଆପଣ ଏପର୍ଯ୍ୟନ୍ତ ${total} ରୁ ${done} ଟି କାମ ସାରିଛନ୍ତି। ଧୀରେ ଧୀରେ ଗୋଟିଏ ପରେ ଗୋଟିଏ କାମ ସାରି ଟିକ୍ କରନ୍ତୁ।`,
    scamSummary: (level, score, advice, topReason) => {
      const riskLine =
        level === 'high'
          ? 'ଦୟାକରି ବହୁତ ସତର୍କ ରୁହନ୍ତୁ। ଏହି ମେସେଜ୍ ବିପଜ୍ଜନକ ଲାଗୁଛି।'
          : level === 'medium'
          ? 'ଟିକେ ଅଟକି ଯାଞ୍ଚ କରନ୍ତୁ। ଏହି ମେସେଜରେ କିଛି ସନ୍ଦେହଜନକ କଥା ଅଛି।'
          : 'ଭଲ ଖବର। ଏହି ମେସେଜରେ ବିପଦ କମ୍ ଲାଗୁଛି, ତଥାପି ସତର୍କ ରୁହନ୍ତୁ।';
      return `${riskLine} ଯାଞ୍ଚ ସ୍କୋର ୧୦୦ ରୁ ${score}। ${advice} ${topReason ? `ଏକ କାରଣ ହେଉଛି: ${topReason}।` : ''}`;
    },
  },
  kn: {
    portalPhrase: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್',
    homeOverview:
      'ಜನಸಹಾಯಕ್ಕೆ ನಿಮಗೆ ಸ್ವಾಗತ. ಇಲ್ಲಿ ನೀವು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ತಿಳಿದುಕೊಳ್ಳಬಹುದು, ಹಣ ಬರುವುದು ಯಾಕೆ ತಡವಾಗಿದೆ ಎಂದು ನೋಡಬಹುದು, ಮತ್ತು ಅನುಮಾನಾಸ್ಪದ ಸಂದೇಶಗಳನ್ನು ಪರಿಶೀಲಿಸಬಹುದು. ಮೊದಲು ಯೋಜನೆಗಳು ವಿಭಾಗವನ್ನು ತೆರೆಯಿರಿ. ಹಣ ಇನ್ನೂ ಬಂದಿಲ್ಲದಿದ್ದರೆ ಪರಿಶೀಲನೆ ವಿಭಾಗವನ್ನು ನೋಡಿ. ನಿಮ್ಮ ಎಲ್ಲಾ ಮಾಹಿತಿ ನಿಮ್ಮ ಫೋನಿನಲ್ಲೇ ಸುರಕ್ಷಿತವಾಗಿರುತ್ತದೆ.',
    schemeSummary: (name, statusLabel, payoutLabel) =>
      `${name} ಬಗ್ಗೆ ಸರಳ ಮಾಹಿತಿ ಕೇಳಿ. ಈಗಿನ ನಿಮ್ಮ ಸ್ಥಿತಿ ಹೀಗಿದೆ: ${statusLabel}. ಇದರಲ್ಲಿ ನಿಮಗೆ ${payoutLabel} ಸಿಗಬಹುದು. ಬೇಕಾದ ದಾಖಲೆಗಳು ಮತ್ತು ಮುಂದಿನ ಹಂತಗಳನ್ನು ಕೆಳಗೆ ನೋಡಬಹುದು.`,
    paymentCheckSummary: (schemeName, days, missed, topTitle, topAction) =>
      `${schemeName} ಪಾವತಿಯ ಮಾಹಿತಿ ಕೇಳಿ. ಅರ್ಜಿ ಹಾಕಿ ಈಗಾಗಲೇ ${days} ದಿನಗಳಾಗಿವೆ. ${missed > 0 ? `ಸುಮಾರು ${missed} ಕಂತುಗಳು ಬಾಕಿ ಇರುವಂತೆ ಕಾಣುತ್ತಿದೆ.` : 'ಸದ್ಯಕ್ಕೆ ಯಾವುದೇ ಕಂತು ಬಾಕಿ ಇಲ್ಲ.'} ${topTitle ? `ಮುಖ್ಯ ಕಾರಣ ಇದಾಗಿರಬಹುದು: ${topTitle}.` : ''} ${topAction ? `ನೀವು ಮುಂದೆ ಹೀಗೆ ಮಾಡಬಹುದು: ${topAction}` : ''}`,
    guideSummary: (schemeName, done, total) =>
      `ಇದು ${schemeName} ಗಾಗಿ ನಿಮ್ಮ ಸಹಾಯ ಕೇಂದ್ರದ ಪಟ್ಟಿ. ನೀವು ಈಗಾಗಲೇ ${total} ರಲ್ಲಿ ${done} ಹಂತಗಳನ್ನು ಮುಗಿಸಿದ್ದೀರಿ. ಒಂದೊಂದಾಗಿ ಉಳಿದ ಹಂತಗಳನ್ನು ಮಾಡಿ ಟಿಕ್ ಹಾಕಿ.`,
    scamSummary: (level, score, advice, topReason) => {
      const riskLine =
        level === 'high'
          ? 'ದಯವಿಟ್ಟು ತುಂಬಾ ಎಚ್ಚರವಾಗಿರಿ. ಈ ಸಂದೇಶ ಅಪಾಯಕಾರಿಯಾಗಿ ಕಾಣುತ್ತಿದೆ.'
          : level === 'medium'
          ? 'ದಯವಿಟ್ಟು ಒಮ್ಮೆ ನಿಂತು ಪರಿಶೀಲಿಸಿ. ಈ ಸಂದೇಶದಲ್ಲಿ ಕೆಲವು ಅನುಮಾನಾಸ್ಪದ ಅಂಶಗಳಿವೆ.'
          : 'ಒಳ್ಳೆಯ ಸುದ್ದಿ. ಈ ಸಂದೇಶದಲ್ಲಿ ಅಪಾಯ ಕಡಿಮೆ ಇದೆ, ಆದರೂ ಎಚ್ಚರವಾಗಿರಿ.';
      return `${riskLine} ಸುರಕ್ಷತಾ ಅಂಕ ನೂರಕ್ಕೆ ${score}. ${advice} ${topReason ? `ಒಂದು ಕಾರಣ ಏನೆಂದರೆ: ${topReason}.` : ''}`;
    },
  },
  ta: {
    portalPhrase: 'அதிகாரப்பூர்வ இணையதளம்',
    homeOverview:
      'ஜனசகாயத்திற்கு உங்களை அன்புடன் வரவேற்கிறோம். இங்கே அரசு திட்டங்களைப் பற்றி எளிதாக அறியலாம், பணம் தாமதமானால் காரணத்தை கண்டுபிடிக்கலாம், மற்றும் சந்தேகமான செய்திகளைச் சரிபார்க்கலாம். முதலில் திட்டங்கள் பகுதியைத் திறந்து பாருங்கள். உங்கள் தகவல்கள் அனைத்தும் உங்கள் போனிலேயே பாதுகாப்பாக இருக்கும்.',
    schemeSummary: (name, statusLabel, payoutLabel) =>
      `${name} பற்றிய சுருக்கமான தகவலைக் கேளுங்கள். தற்போது உங்கள் நிலை: ${statusLabel}. இதன் மூலம் ${payoutLabel} கிடைக்கலாம். தேவையான ஆவணங்களும் எளிய வழிமுறைகளும் கீழே உள்ளன.`,
    paymentCheckSummary: (schemeName, days, missed, topTitle, topAction) =>
      `${schemeName} பணம் பற்றிய தகவல் இதோ. விண்ணப்பித்து ${days} நாட்கள் ஆகிவிட்டன. ${missed > 0 ? `சுமார் ${missed} தவணைகள் நிலுவையில் இருக்கலாம்.` : 'தற்போது எந்தத் தவணையும் நிலுவையில் இல்லை.'} ${topTitle ? `முக்கிய காரணமாக இருக்கக்கூடியது: ${topTitle}.` : ''} ${topAction ? `அடுத்த எளிய செயல்: ${topAction}` : ''}`,
    guideSummary: (schemeName, done, total) =>
      `இது ${schemeName} திட்டத்திற்கான உதவி மைய சரிபார்ப்புப் பட்டியல். நீங்கள் ${total} இல் ${done} படிகளை முடித்துவிட்டீர்கள். ஒவ்வொன்றாக முடித்து டிக் செய்யுங்கள்.`,
    scamSummary: (level, score, advice, topReason) => {
      const riskLine =
        level === 'high'
          ? 'தயவுசெய்து மிகவும் கவனமாக இருங்கள். இந்தச் செய்தி ஆபத்தானதாகத் தெரிகிறது.'
          : level === 'medium'
          ? 'சற்று நிறுத்திச் சரிபாருங்கள். இந்தச் செய்தியில் சில சந்தேக அறிகுறிகள் உள்ளன.'
          : 'நல்ல செய்தி. இந்தச் செய்தியில் ஆபத்து குறைவாகத் தெரிகிறது, ஆனாலும் கவனமாக இருங்கள்.';
      return `${riskLine} பாதுகாப்பு மதிப்பெண் நூறுக்கு ${score}. ${advice} ${topReason ? `இதற்கான ஒரு காரணம்: ${topReason}.` : ''}`;
    },
  },
  te: {
    portalPhrase: 'అధికారిక పోర్టల్',
    homeOverview:
      'జనసహాయానికి మీకు స్వాగతం. ఇక్కడ మీరు ప్రభుత్వ పథకాల గురించి తెలుసుకోవచ్చు, డబ్బులు ఎందుకు ఆలస్యమయ్యాయో చూడవచ్చు, మరియు అనుమానాస్పద మెసేజ్‌లను తనిఖీ చేయవచ్చు. ముందుగా పథకాలు విభాగాన్ని తెరవండి. మీ వివరాలన్నీ మీ ఫోన్‌లోనే సురక్షితంగా ఉంటాయి.',
    schemeSummary: (name, statusLabel, payoutLabel) =>
      `${name} గురించి చిన్న సమాచారం వినండి. ప్రస్తుతం మీ స్థితి: ${statusLabel}. ఇందులో ${payoutLabel} అందవచ్చు. కావాల్సిన పత్రాలు మరియు దశలను కింద చూడవచ్చు.`,
    paymentCheckSummary: (schemeName, days, missed, topTitle, topAction) =>
      `${schemeName} చెల్లింపు వివరాలు వినండి. దరఖాస్తు చేసి ${days} రోజులైంది. ${missed > 0 ? `సుమారు ${missed} వాయిదాలు రావాల్సి ఉన్నట్లు కనిపిస్తోంది.` : 'ప్రస్తుతం ఏ వాయిదా బాకీ లేదు.'} ${topTitle ? `ముఖ్య కారణం ఇది కావచ్చు: ${topTitle}.` : ''} ${topAction ? `తదుపరి సులభమైన పని: ${topAction}` : ''}`,
    guideSummary: (schemeName, done, total) =>
      `ఇది ${schemeName} కోసం మీ సహాయ కేంద్రం జాబితా. మీరు ఇప్పటివరకు ${total} లో ${done} దశలను పూర్తి చేశారు. ఒక్కొక్కటి పూర్తి చేసి టిక్ పెట్టండి.`,
    scamSummary: (level, score, advice, topReason) => {
      const riskLine =
        level === 'high'
          ? 'దయచేసి చాలా జాగ్రత్తగా ఉండండి. ఈ మెసేజ్ ప్రమాదకరంగా కనిపిస్తోంది.'
          : level === 'medium'
          ? 'కొంచెం ఆగి సరిచూసుకోండి. ఈ మెసేజ్‌లో కొన్ని అనుమానాస్పద అంశాలు ఉన్నాయి.'
          : 'మంచి వార్త. ఈ మెసేజ్‌లో ప్రమాదం తక్కువగా కనిపిస్తోంది, అయినా జాగ్రత్తగా ఉండండి.';
      return `${riskLine} భద్రతా స్కోరు వందకు ${score}. ${advice} ${topReason ? `ఒక కారణం ఏమిటంటే: ${topReason}.` : ''}`;
    },
  },
  mr: {
    portalPhrase: 'अधिकृत पोर्टल',
    homeOverview:
      'जनसहायमध्ये आपले स्वागत आहे. इथे तुम्ही सरकारी योजना पाहू शकता, पैसे का अडकले ते समजू शकता, आणि संशयास्पद मेसेज तपासू शकता. सुरुवातीसाठी योजना विभाग उघडा. तुमची सर्व माहिती तुमच्या फोनवरच सुरक्षित राहते.',
    schemeSummary: (name, statusLabel, payoutLabel) =>
      `${name} बद्दल सोपी माहिती ऐका. सध्याची तुमची स्थिती अशी आहे: ${statusLabel}. यात तुम्हाला ${payoutLabel} मिळू शकते. खाली लागणारी कागदपत्रे आणि सोप्या पायऱ्या दिल्या आहेत.`,
    paymentCheckSummary: (schemeName, days, missed, topTitle, topAction) =>
      `${schemeName} च्या पेमेंटची माहिती ऐका. अर्ज करून ${days} दिवस झाले आहेत. ${missed > 0 ? `साधारण ${missed} हप्ते बाकी असल्याचे दिसते.` : 'सध्या कोणताही हप्ता बाकी दिसत नाही.'} ${topTitle ? `मुख्य कारण हे असू शकते: ${topTitle}.` : ''} ${topAction ? `पुढील सोपे पाऊल: ${topAction}` : ''}`,
    guideSummary: (schemeName, done, total) =>
      `ही ${schemeName} साठी तुमची मदत केंद्र यादी आहे. तुम्ही आतापर्यंत ${total} पैकी ${done} पायऱ्या पूर्ण केल्या आहेत. एक एक करून उरलेले काम पूर्ण करा आणि खूण करत जा.`,
    scamSummary: (level, score, advice, topReason) => {
      const riskLine =
        level === 'high'
          ? 'कृपया खूप काळजी घ्या. हा मेसेज धोकादायक वाटत आहे.'
          : level === 'medium'
          ? 'थोडे थांबून तपासून पहा. या मेसेजमध्ये काही संशयास्पद गोष्टी आहेत.'
          : 'छान बातमी. या मेसेजमध्ये धोका कमी वाटतो, तरीही सावध राहा.';
      return `${riskLine} तपासणी गुण शंभरपैकी ${score} आहेत. ${advice} ${topReason ? `याचे एक कारण असे: ${topReason}.` : ''}`;
    },
  },
  bn: {
    portalPhrase: 'সরকারি পোর্টাল',
    homeOverview:
      'জনসহায়ে আপনাকে স্বাগত। এখানে আপনি সরকারি প্রকল্পের খোঁজ নিতে পারবেন, টাকা আসতে কেন দেরি হচ্ছে বুঝতে পারবেন, এবং সন্দেহজনক মেসেজ যাচাই করতে পারবেন। শুরু করতে প্রকল্প ট্যাবটি খুলুন। আপনার সব তথ্য আপনার ফোনেই সুরক্ষিত থাকে।',
    schemeSummary: (name, statusLabel, payoutLabel) =>
      `${name} সম্পর্কে সহজ তথ্য শুনুন। এখন আপনার অবস্থা: ${statusLabel}। এতে আপনি ${payoutLabel} পেতে পারেন। নিচে দরকারি কাগজপত্র এবং সহজ ধাপগুলো দেওয়া আছে।`,
    paymentCheckSummary: (schemeName, days, missed, topTitle, topAction) =>
      `${schemeName} পেমেন্টের খবর শুনুন। আবেদন করার ${days} দিন হয়ে গেছে। ${missed > 0 ? `প্রায় ${missed}টি কিস্তি বাকি আছে বলে মনে হচ্ছে।` : 'এখন কোনো কিস্তি বাকি নেই।'} ${topTitle ? `মূল কারণ হতে পারে: ${topTitle}।` : ''} ${topAction ? `এরপর সহজ কাজ হলো: ${topAction}` : ''}`,
    guideSummary: (schemeName, done, total) =>
      `এটি ${schemeName} এর জন্য আপনার সাহায্য কেন্দ্রের তালিকা। আপনি এখন পর্যন্ত ${total}টির মধ্যে ${done}টি ধাপ শেষ করেছেন। ধীরে ধীরে বাকি ধাপগুলো সেরে টিক দিয়ে রাখুন।`,
    scamSummary: (level, score, advice, topReason) => {
      const riskLine =
        level === 'high'
          ? 'অনুগ্রহ করে খুব সাবধানে থাকুন। এই মেসেজটি ঝুঁকিপূর্ণ মনে হচ্ছে।'
          : level === 'medium'
          ? 'একটু থেমে যাচাই করে নিন। এই মেসেজে কিছু সন্দেহজনক চিহ্ন আছে।'
          : 'ভালো খবর। এই মেসেজে ঝুঁকি কম মনে হচ্ছে, তবুও সতর্ক থাকুন।';
      return `${riskLine} নিরাপত্তা স্কোর একশোর মধ্যে ${score}। ${advice} ${topReason ? `একটি কারণ হলো: ${topReason}।` : ''}`;
    },
  },
};

export function getVoiceScripts(lang: CivicLang | string): VoiceScriptPack {
  return VOICE_SCRIPTS[(lang as CivicLang) in VOICE_SCRIPTS ? (lang as CivicLang) : 'en'];
}

export function getVoicePortalPhrase(lang: CivicLang | string): string {
  return getVoiceScripts(lang).portalPhrase;
}
