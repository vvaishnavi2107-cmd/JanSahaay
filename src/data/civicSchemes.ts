export type CivicLang = 'en' | 'hi' | 'or' | 'kn' | 'ta' | 'te' | 'mr' | 'bn';

export type CivicSchemeId =
  | 'ignoaps'
  | 'ignwps'
  | 'igndps'
  | 'pmkisan'
  | 'vbgramg'
  | 'nfsa'
  | 'pmmvy'
  | 'ssy'
  | 'nsp_post_matric'
  | 'pmsym'
  | 'mgnrega'
  | 'pmuy'
  | 'pmjay'
  | 'nfbs'
  | 'pm_vishwakarma';

export type PaymentFrequency = 'monthly' | 'quarterly' | 'wage' | 'ration' | 'milestone' | 'annual';

export interface SourceLink {
  label: string;
  url: string;
}

export interface CivicScheme {
  id: CivicSchemeId;
  shortName: string;
  name: string;
  nameLocal: {
    hi: string;
    or: string;
  };
  ministry: string;
  summary: string;
  payoutLabel: string;
  /** Numeric estimate per cycle for shortfall calculation (₹). 0 for in-kind/savings/health cover. */
  payoutAmount: number;
  frequency: PaymentFrequency;
  /** Number of days between expected payouts */
  cycleDays: number;
  /** Expected days from approval/application to first credit */
  firstPayWindowMinDays: number;
  firstPayWindowMaxDays: number;
  exclusions: string[];
  documents: string[];
  applySteps: string[];
  statusUrl: string;
  statusLabel: string;
  officialUrl: string;
  officialLabel: string;
  sources: SourceLink[];
  /** Scheme-specific wording for key steps in the 11-step Help Desk Guide */
  officeContact: string;
  portalName: string;
  escalationDept: string;
  /** Key risks / delay cautions merged from JanSahaay schemes.json */
  risks?: string[];
}

export const CIVIC_SCHEMES: CivicScheme[] = [
  {
    id: 'ignoaps',
    shortName: 'IGNOAPS',
    name: 'Indira Gandhi National Old Age Pension Scheme',
    nameLocal: {
      hi: 'इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना',
      or: 'ଇନ୍ଦିରା ଗାନ୍ଧୀ ଜାତୀୟ ବୃଦ୍ଧାବସ୍ଥା ପେନସନ ଯୋଜନା',
    },
    ministry: 'Ministry of Rural Development (NSAP)',
    summary: 'Monthly non-contributory pension for senior citizens aged 60 and above from BPL / low-income households.',
    payoutLabel: '₹200/month (age 60–79) · ₹500/month (80+), plus state top-up (often ₹500–2,000+/month)',
    payoutAmount: 200,
    frequency: 'monthly',
    cycleDays: 30,
    firstPayWindowMinDays: 30,
    firstPayWindowMaxDays: 60,
    exclusions: [
      'Household not listed in BPL / SECC priority records',
      'Applicant already receives another NSAP pension',
      'Age below 60 years on official records',
    ],
    documents: [
      'Age proof (Aadhaar, voter ID, or birth record)',
      'BPL card or household eligibility certificate',
      'Bank or post office passbook (Aadhaar-seeded)',
      'Passport-size photograph',
    ],
    applySteps: [
      'Check state-specific application links on myscheme.gov.in or apply directly at your Gram Panchayat, Block/Municipal office, or nearby CSC.',
      'Complete e-KYC / Digital Life Certificate (Jeevan Pramaan) verification if asked by your state.',
      'Save the printed acknowledgment number and track sanction status on NSAP or your state social welfare portal.',
    ],
    risks: [
      'Annual Digital Life Certificate (Jeevan Pramaan) not submitted on time pauses monthly credits.',
      'Dormant savings account with no withdrawals for 12+ months may freeze incoming DBT.',
      'Scammers call pensioners asking for OTPs to "renew PPO" — never share OTPs.',
    ],
    statusUrl: 'https://nsap.nic.in/',
    statusLabel: 'Check on NSAP',
    officialUrl: 'https://www.myscheme.gov.in',
    officialLabel: 'myScheme Official Portal',
    sources: [
      { label: 'NSAP Portal', url: 'https://nsap.nic.in/' },
      { label: 'myScheme Portal', url: 'https://www.myscheme.gov.in' },
      { label: 'PIB NSAP Guidelines', url: 'https://pib.gov.in/' },
      { label: 'CPGRAMS', url: 'https://pgportal.gov.in/' },
    ],
    officeContact: 'Block Development Officer (BDO) or Municipal Social Welfare desk',
    portalName: 'NSAP (nsap.nic.in) / myScheme',
    escalationDept: 'District Social Welfare Officer / District Collector',
  },
  {
    id: 'ignwps',
    shortName: 'IGNWPS',
    name: 'Indira Gandhi National Widow Pension Scheme',
    nameLocal: {
      hi: 'इंदिरा गांधी राष्ट्रीय विधवा पेंशन योजना',
      or: 'ଇନ୍ଦିରା ଗାନ୍ଧୀ ଜାତୀୟ ବିଧବା ପେନସନ ଯୋଜନା',
    },
    ministry: 'Ministry of Rural Development (NSAP)',
    summary: 'Monthly pension for widows aged 40–79 belonging to BPL households.',
    payoutLabel: '₹300/month central share (moves to ₹500/month at 80+), plus state top-up',
    payoutAmount: 300,
    frequency: 'monthly',
    cycleDays: 30,
    firstPayWindowMinDays: 30,
    firstPayWindowMaxDays: 60,
    exclusions: [
      'Applicant has remarried',
      'Household is not in BPL / eligible state list',
      'Already receiving another NSAP pension',
    ],
    documents: [
      'Husband’s death certificate',
      'Age proof (40–79 years)',
      'BPL card or household eligibility proof',
      'Bank or post office passbook (Aadhaar-seeded)',
    ],
    applySteps: [
      'Apply at your Gram Panchayat, Block Office, or municipal ward office with the death certificate.',
      'Ensure bank account name matches Aadhaar and BPL record before verification.',
      'Keep the application receipt and check beneficiary status on NSAP.',
    ],
    statusUrl: 'https://nsap.nic.in/',
    statusLabel: 'Check on NSAP',
    officialUrl: 'https://nsap.nic.in/',
    officialLabel: 'NSAP Portal',
    sources: [
      { label: 'NSAP Portal', url: 'https://nsap.nic.in/' },
      { label: 'PIB Social Assistance', url: 'https://pib.gov.in/' },
      { label: 'CPGRAMS', url: 'https://pgportal.gov.in/' },
    ],
    officeContact: 'Block Social Security Officer or Gram Panchayat Secretary',
    portalName: 'NSAP (nsap.nic.in)',
    escalationDept: 'District Social Welfare Officer / Sub-Collector',
  },
  {
    id: 'igndps',
    shortName: 'IGNDPS',
    name: 'Indira Gandhi National Disability Pension Scheme',
    nameLocal: {
      hi: 'इंदिरा गांधी राष्ट्रीय दिव्यांगता पेंशन योजना',
      or: 'ଇନ୍ଦିରା ଗାନ୍ଧୀ ଜାତୀୟ ଭିନ୍ନକ୍ଷମ ପେନସନ ଯୋଜନା',
    },
    ministry: 'Ministry of Rural Development (NSAP)',
    summary: 'Monthly pension for persons aged 18–79 with severe or multiple disabilities (80%+).',
    payoutLabel: '₹300/month central share (moves to ₹500/month at 80+), plus state top-up',
    payoutAmount: 300,
    frequency: 'monthly',
    cycleDays: 30,
    firstPayWindowMinDays: 30,
    firstPayWindowMaxDays: 60,
    exclusions: [
      'Certified disability below 80% (central IGNDPS threshold; states may have lower-threshold schemes)',
      'Household not listed under BPL',
      'Duplicate active pension under NSAP',
    ],
    documents: [
      'Official disability certificate (UDID / medical board, 80%+)',
      'Age proof (18–79 years)',
      'BPL card or eligibility proof',
      'Bank or post office passbook (Aadhaar-seeded)',
    ],
    applySteps: [
      'Obtain a valid UDID or medical board disability certificate showing percentage.',
      'Submit the application at the Block, Panchayat, or District Disability office.',
      'Track verification and sanction status on NSAP using your application ID.',
    ],
    statusUrl: 'https://nsap.nic.in/',
    statusLabel: 'Check on NSAP',
    officialUrl: 'https://nsap.nic.in/',
    officialLabel: 'NSAP Portal',
    sources: [
      { label: 'NSAP Portal', url: 'https://nsap.nic.in/' },
      { label: 'UDID Portal', url: 'https://www.swavlambancard.gov.in/' },
      { label: 'CPGRAMS', url: 'https://pgportal.gov.in/' },
    ],
    officeContact: 'District Social Security / Disability Welfare desk or BDO',
    portalName: 'NSAP (nsap.nic.in)',
    escalationDept: 'District Welfare Officer / State Commissioner for PwDs',
  },
  {
    id: 'pmkisan',
    shortName: 'PM-KISAN',
    name: 'Pradhan Mantri Kisan Samman Nidhi',
    nameLocal: {
      hi: 'प्रधानमंत्री किसान सम्मान निधि',
      or: 'ପ୍ରଧାନମନ୍ତ୍ରୀ କିଷାନ ସମ୍ମାନ ନିଧି',
    },
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    summary: 'Direct income support of ₹6,000 per year for eligible landholding farmer families.',
    payoutLabel: '₹6,000/year in 3 equal installments of ₹2,000 every 4 months',
    payoutAmount: 2000,
    frequency: 'quarterly',
    cycleDays: 120,
    firstPayWindowMinDays: 45,
    firstPayWindowMaxDays: 120,
    exclusions: [
      'Institutional landholders',
      'Family member is an income-tax payer in the last assessment year',
      'Serving/retired government employee (except Group D / Multi-Tasking Staff)',
      'Former/present constitutional post holders, doctors, engineers, lawyers, CAs, or architects',
      'Monthly pension of ₹10,000 or more (excluding Group D / MTS)',
    ],
    documents: [
      'Land ownership record (RoR / Khata / Patta)',
      'Aadhaar linked to bank account (NPCI DBT seeding)',
      'Active mobile number for e-KYC OTP',
      'Bank passbook showing exact name spelling',
    ],
    applySteps: [
      'Register on pmkisan.gov.in ("New Farmer Registration") or at your nearest CSC.',
      'Complete e-KYC online (OTP) or via biometrics at a CSC and verify land seeding.',
      'Check "Know Your Status" on pmkisan.gov.in to confirm Land Seeding, e-KYC, and Aadhaar Bank Seeding are all "Yes".',
    ],
    statusUrl: 'https://pmkisan.gov.in/',
    statusLabel: 'Know Your Status',
    officialUrl: 'https://pmkisan.gov.in/',
    officialLabel: 'PM-KISAN Portal',
    sources: [
      { label: 'PM-KISAN Official', url: 'https://pmkisan.gov.in/' },
      { label: 'PIB PM-KISAN Releases', url: 'https://pib.gov.in/' },
      { label: 'CPGRAMS', url: 'https://pgportal.gov.in/' },
    ],
    officeContact: 'Agriculture Officer / Block Patwari / CSC operator',
    portalName: 'PM-KISAN (pmkisan.gov.in)',
    escalationDept: 'District Nodal Officer (PM-KISAN) / State Agriculture Dept',
  },
  {
    id: 'vbgramg',
    shortName: 'VB-G RAM G',
    name: 'Viksit Bharat Guarantee for Rozgar and Ajeevika Mission (Gramin)',
    nameLocal: {
      hi: 'विकसित भारत रोज़गार और आजीविका मिशन (ग्रामीण)',
      or: 'ବିକଶିତ ଭାରତ ରୋଜଗାର ଓ ଜୀବିକା ମିଶନ (ଗ୍ରାମୀଣ)',
    },
    ministry: 'Ministry of Rural Development',
    summary: 'Statutory rural wage employment guarantee providing work days and direct wage transfers.',
    payoutLabel: 'State-notified daily wage rate · Paid directly to Aadhaar-seeded bank account',
    payoutAmount: 280,
    frequency: 'wage',
    cycleDays: 15,
    firstPayWindowMinDays: 15,
    firstPayWindowMaxDays: 30,
    exclusions: [
      'Urban households outside notified rural Gram Panchayat areas',
      'Adults without a registered household Job Card',
      'Work not formally demanded / muster roll attendance not recorded',
    ],
    documents: [
      'Household Job Card',
      'Aadhaar-seeded bank or post office account',
      'Work demand receipt (dated acknowledgement)',
    ],
    applySteps: [
      'Request a household Job Card at your Gram Panchayat office if you do not have one.',
      'Submit a dated written work demand and keep the stamped receipt.',
      'Verify muster roll attendance and FTO (Fund Transfer Order) status at the Panchayat / rural employment portal.',
    ],
    statusUrl: 'https://nrega.nic.in/',
    statusLabel: 'Check Job Card / Wages',
    officialUrl: 'https://rural.gov.in/',
    officialLabel: 'Ministry of Rural Dev',
    sources: [
      { label: 'Ministry of Rural Development', url: 'https://rural.gov.in/' },
      { label: 'Rural Wage Portal', url: 'https://nrega.nic.in/' },
      { label: 'PIB Rural Updates', url: 'https://pib.gov.in/' },
    ],
    officeContact: 'Gram Rozgar Sevak / Gram Panchayat Secretary',
    portalName: 'Rural Employment Portal (nrega.nic.in)',
    escalationDept: 'Programme Officer (Block) / District Ombudsperson',
  },
  {
    id: 'mgnrega',
    shortName: 'MGNREGA',
    name: 'MGNREGA Guaranteed Wage DBT',
    nameLocal: {
      hi: 'मनरेगा मजदूरी डीबीटी योजना',
      or: 'ମନରେଗା ମଜୁରୀ DBT ଯୋଜନା',
    },
    ministry: 'Ministry of Rural Development',
    summary: 'Legal guarantee of 100 days of wage employment per rural household per financial year via Aadhaar-based DBT.',
    payoutLabel: 'State daily wage rate · 100 guaranteed workdays/year per rural household',
    payoutAmount: 280,
    frequency: 'wage',
    cycleDays: 15,
    firstPayWindowMinDays: 15,
    firstPayWindowMaxDays: 30,
    exclusions: [
      'Urban households outside Gram Panchayat limits',
      'Adults without a household Job Card or formal work demand',
      'ABPS / NPCI Aadhaar-bank seeding missing on account',
    ],
    documents: [
      'Household Job Card details',
      'Household adult details and passport-size photos',
      'Local residence proof and passbook front page matching Job Card name',
    ],
    applySteps: [
      'Apply for a household Job Card at your local Gram Panchayat office, then request work in writing at least 14 days ahead.',
      'Keep non-sensitive documents ready: household adult details, passport-size photos, local residence proof, and passbook name matching your Job Card.',
      'Track your Job Card, muster roll attendance, and wage Fund Transfer Order (FTO) status publicly on nrega.dord.gov.in.',
    ],
    risks: [
      'ABPS rejection if the worker’s bank account is not mapped in NPCI.',
      'Job card spelling difference from bank records stalls FTO (Fund Transfer Order) release.',
    ],
    statusUrl: 'https://nrega.dord.gov.in',
    statusLabel: 'MGNREGA Official Portal',
    officialUrl: 'https://nrega.dord.gov.in',
    officialLabel: 'MGNREGA Official Portal',
    sources: [
      { label: 'MGNREGA Portal', url: 'https://nrega.dord.gov.in' },
      { label: 'DBT Bharat', url: 'https://dbtbharat.gov.in/' },
      { label: 'CPGRAMS', url: 'https://pgportal.gov.in/' },
    ],
    officeContact: 'Local Gram Panchayat / Gram Rozgar Sevak',
    portalName: 'MGNREGA (nrega.dord.gov.in)',
    escalationDept: 'Programme Officer (Block) / District Ombudsperson',
  },
  {
    id: 'nfsa',
    shortName: 'NFSA',
    name: 'National Food Security Act (Subsidised Ration)',
    nameLocal: {
      hi: 'राष्ट्रीय खाद्य सुरक्षा अधिनियम (राशन)',
      or: 'ଜାତୀୟ ଖାଦ୍ୟ ସୁରକ୍ଷା ଆଇନ (ରାସନ)',
    },
    ministry: 'Department of Food & Public Distribution',
    summary: 'Free or subsidised foodgrains each month via Fair Price Shops under AAY and Priority Households.',
    payoutLabel: '35 kg/family (AAY) or 5 kg/person (Priority) every month at Fair Price Shop',
    payoutAmount: 0,
    frequency: 'ration',
    cycleDays: 30,
    firstPayWindowMinDays: 15,
    firstPayWindowMaxDays: 45,
    exclusions: [
      'Household falls under state exclusion rules (e.g. tax-paying / high-income criteria)',
      'Duplicate active ration card in another state without portability transfer',
    ],
    documents: [
      'Ration card (AAY / PHH) or family head ID',
      'Aadhaar numbers for family members (for e-KYC)',
      'Residence proof / current household details',
    ],
    applySteps: [
      'Apply for inclusion or member addition at the Block / Food Supply Office or state PDS portal.',
      'Complete e-KYC at your Fair Price Shop (FPS) using Aadhaar biometric or alternate verification.',
      'Use One Nation One Ration Card (ONORC) if collecting grain from another Fair Price Shop.',
    ],
    statusUrl: 'https://nfsa.gov.in/',
    statusLabel: 'Check on NFSA',
    officialUrl: 'https://nfsa.gov.in/',
    officialLabel: 'NFSA Portal',
    sources: [
      { label: 'NFSA Official Portal', url: 'https://nfsa.gov.in/' },
      { label: 'PIB Food Distribution', url: 'https://pib.gov.in/' },
      { label: 'CPGRAMS', url: 'https://pgportal.gov.in/' },
    ],
    officeContact: 'Fair Price Shop (FPS) dealer or Block Food Inspector',
    portalName: 'NFSA (nfsa.gov.in)',
    escalationDept: 'District Food & Civil Supplies Officer / State Food Commission',
  },
  {
    id: 'pmmvy',
    shortName: 'PMMVY',
    name: 'Pradhan Mantri Matru Vandana Yojana',
    nameLocal: {
      hi: 'प्रधानमंत्री मातृ वंदना योजना (पीएमएमवीवाई)',
      or: 'ପ୍ରଧାନମନ୍ତ୍ରୀ ମାତୃ ବନ୍ଦନା ଯୋଜନା (PMMVY)',
    },
    ministry: 'Ministry of Women & Child Development',
    summary: 'Cash maternity benefit for pregnant women and lactating mothers transferred directly via DBT.',
    payoutLabel: '₹5,000 (first living child, in instalments) · ₹6,000 (second girl child)',
    payoutAmount: 5000,
    frequency: 'milestone',
    cycleDays: 90,
    firstPayWindowMinDays: 30,
    firstPayWindowMaxDays: 90,
    exclusions: [
      'Women in regular government/PSU employment or receiving similar maternity benefit',
      'Registration delayed well past state deadline without valid condonation',
    ],
    documents: [
      'Maternal & Child Protection (MCP) card copy',
      'Delivery / ANC proof from government health facility',
      'Bank passbook front page matching applicant name',
    ],
    applySteps: [
      'Register at your nearest Anganwadi Centre (AWC), government health facility, or online on pmmvy.wcd.gov.in within 150 days of pregnancy being recorded.',
      'Keep non-sensitive documents ready: Maternal & Child Protection (MCP) card copy, delivery/ANC proof, and bank passbook front page matching your name.',
      'Save your application reference ID and track instalment status on the PMMVY 2.0 Portal or through your Anganwadi worker.',
    ],
    risks: [
      'NPCI Aadhaar mapper mismatch can delay instalments even after Anganwadi approval.',
      'Name spelling mismatch between bank passbook and maternal health (MCP) card causes rejection.',
      'Opening a new zero-balance account may overwrite the last-seeded DBT bank account.',
    ],
    statusUrl: 'https://pmmvy.wcd.gov.in',
    statusLabel: 'PMMVY 2.0 Portal',
    officialUrl: 'https://pmmvy.wcd.gov.in',
    officialLabel: 'PMMVY 2.0 Portal',
    sources: [
      { label: 'PMMVY 2.0 Portal', url: 'https://pmmvy.wcd.gov.in' },
      { label: 'Ministry of WCD', url: 'https://wcd.gov.in/' },
      { label: 'CPGRAMS', url: 'https://pgportal.gov.in/' },
    ],
    officeContact: 'Nearest Anganwadi Centre (AWC) / Child Development Project Officer (CDPO)',
    portalName: 'PMMVY 2.0 (pmmvy.wcd.gov.in)',
    escalationDept: 'District Programme Officer (WCD)',
  },
  {
    id: 'ssy',
    shortName: 'SSY',
    name: 'Sukanya Samriddhi Yojana',
    nameLocal: {
      hi: 'सुकन्या समृद्धि योजना (एसएसवाई)',
      or: 'ସୁକନ୍ୟା ସମୃଦ୍ଧି ଯୋଜନା (SSY)',
    },
    ministry: 'Department of Posts / Ministry of Finance',
    summary: 'Government-backed small savings account for a girl child under 10 with high tax-free interest.',
    payoutLabel: 'Tax-free savings account · Min ₹250/year deposit (max 2 accounts/family)',
    payoutAmount: 0,
    frequency: 'annual',
    cycleDays: 365,
    firstPayWindowMinDays: 15,
    firstPayWindowMaxDays: 30,
    exclusions: [
      'Girl child aged 10 years or older at account opening',
      'More than two accounts per family (except twins/triplets)',
    ],
    documents: [
      'Girl child’s birth certificate',
      'Guardian’s recent photographs and address proof copy',
      'Minimum ₹250 opening deposit',
    ],
    applySteps: [
      'Review scheme rules on nsiindia.gov.in, then visit any India Post branch or authorized commercial bank before the girl child turns 10.',
      'Keep non-sensitive documents ready: girl child’s birth certificate, guardian’s recent photographs, address proof copy, and minimum ₹250 opening deposit.',
      'Collect the stamped SSY passbook to track yearly deposits, interest credits, and maturity dates directly at your branch or post office.',
    ],
    risks: [
      'Missing the minimum ₹250 yearly deposit marks the account as defaulted until a small penalty is paid.',
      'More than two accounts per family (except twins/triplets) are not permitted under scheme rules.',
    ],
    statusUrl: 'https://www.nsiindia.gov.in',
    statusLabel: 'NSI Official Portal',
    officialUrl: 'https://www.nsiindia.gov.in',
    officialLabel: 'NSI Official Portal',
    sources: [
      { label: 'NSI Official Portal', url: 'https://www.nsiindia.gov.in' },
      { label: 'India Post', url: 'https://www.indiapost.gov.in/' },
    ],
    officeContact: 'Nearest Post Office or authorized bank branch',
    portalName: 'NSI India (nsiindia.gov.in)',
    escalationDept: 'Postmaster / Bank Nodal Grievance Officer',
  },
  {
    id: 'nsp_post_matric',
    shortName: 'NSP Scholarship',
    name: 'NSP Post-Matric Scholarship',
    nameLocal: {
      hi: 'एनएसपी पोस्ट-मैट्रिक छात्रवृत्ति',
      or: 'NSP ପୋଷ୍ଟ-ମାଟ୍ରିକ ଛାତ୍ରବୃତ୍ତି',
    },
    ministry: 'National Scholarship Portal (Central & State Ministries)',
    summary: 'Annual tuition reimbursement plus monthly maintenance allowance via DBT for enrolled students.',
    payoutLabel: 'Tuition reimbursement + monthly maintenance allowance (sent via DBT)',
    payoutAmount: 1000,
    frequency: 'annual',
    cycleDays: 365,
    firstPayWindowMinDays: 60,
    firstPayWindowMaxDays: 150,
    exclusions: [
      'Household annual income above scheme ceiling (varies by category/scheme)',
      'Failure to complete One Time Registration (OTR) or institute verification before deadline',
    ],
    documents: [
      'Bonafide student certificate & latest mark sheet',
      'Income certificate & caste/category certificate (if applicable)',
      'Current fee receipt and Aadhaar-seeded bank passbook',
    ],
    applySteps: [
      'Visit scholarships.gov.in during the annual application window (typically July–November) and complete One Time Registration (OTR).',
      'Keep non-sensitive documents ready: bonafide student certificate, latest mark sheet, income certificate, caste certificate (if applicable), and fee receipt.',
      'Track institute verification, district approval, and DBT payment status inside your NSP dashboard using your Application ID.',
    ],
    risks: [
      'Failure to complete OTR or institute verification before deadline blocks sanction.',
      'Minor accounts or accounts without NPCI DBT mapping cause PFMS payment failure ("Bank Rejected").',
      'Never pay agents promising guaranteed scholarship approval.',
    ],
    statusUrl: 'https://scholarships.gov.in/',
    statusLabel: 'NSP Official Portal',
    officialUrl: 'https://scholarships.gov.in/',
    officialLabel: 'NSP Official Portal',
    sources: [
      { label: 'NSP Portal', url: 'https://scholarships.gov.in/' },
      { label: 'PFMS Portal', url: 'https://pfms.nic.in/' },
      { label: 'CPGRAMS', url: 'https://pgportal.gov.in/' },
    ],
    officeContact: 'College/School Nodal Officer or District Welfare Office',
    portalName: 'NSP (scholarships.gov.in)',
    escalationDept: 'State Nodal Officer (Scholarships) / Ministry Helpdesk',
  },
  {
    id: 'pmsym',
    shortName: 'PM-SYM',
    name: 'PM Shram Yogi Maan-Dhan',
    nameLocal: {
      hi: 'प्रधानमंत्री श्रम योगी मानधन योजना (पीएम-एसवाईएम)',
      or: 'PM ଶ୍ରମ ଯୋଗୀ ମାନଧନ ଯୋଜନା (PM-SYM)',
    },
    ministry: 'Ministry of Labour & Employment',
    summary: 'Assured ₹3,000/month pension after age 60 for unorganized workers with 50:50 government matching.',
    payoutLabel: '₹3,000/month pension after 60 · ₹55–₹200/month contribution while aged 18–40',
    payoutAmount: 3000,
    frequency: 'monthly',
    cycleDays: 30,
    firstPayWindowMinDays: 30,
    firstPayWindowMaxDays: 60,
    exclusions: [
      'Age below 18 or above 40 years at enrollment',
      'Monthly income above ₹15,000 or income-tax payer',
      'Already covered under EPFO, ESIC, or NPS',
    ],
    documents: [
      'e-Shram card (if held)',
      'Self-declaration of unorganized work income under ₹15,000/month',
      'Savings bank passbook copy',
    ],
    applySteps: [
      'Verify eligibility details on labour.gov.in (or e-Shram/UMANG) and enroll at your nearest Common Service Centre (CSC) if aged 18–40.',
      'Keep non-sensitive documents ready: e-Shram card (if held), self-declaration of unorganized work income under ₹15,000/month, and savings passbook copy.',
      'Collect your Maan-Dhan Pension Card and verify monthly auto-debit contribution entries in your bank passbook or UMANG app.',
    ],
    risks: [
      'Auto-debit bounces from low balance interrupt contribution streaks.',
      'Already being enrolled in EPFO/ESIC/NPS makes a worker ineligible.',
    ],
    statusUrl: 'https://www.labour.gov.in',
    statusLabel: 'Labour Ministry Portal',
    officialUrl: 'https://www.labour.gov.in',
    officialLabel: 'Labour Ministry Portal',
    sources: [
      { label: 'Labour Ministry', url: 'https://www.labour.gov.in' },
      { label: 'Maan-Dhan Portal', url: 'https://maandhan.in/' },
      { label: 'CPGRAMS', url: 'https://pgportal.gov.in/' },
    ],
    officeContact: 'Nearest Common Service Centre (CSC) or Labour Welfare Officer',
    portalName: 'Labour / Maan-Dhan (labour.gov.in)',
    escalationDept: 'District Labour Commissioner / Ministry of Labour',
  },
  {
    id: 'pmuy',
    shortName: 'PMUY',
    name: 'PM Ujjwala Yojana (LPG Subsidy DBT)',
    nameLocal: {
      hi: 'प्रधानमंत्री उज्ज्वला योजना (एलपीजी सब्सिडी)',
      or: 'PM ଉଜ୍ଜ୍ୱଳା ଯୋଜନା (LPG ସବସିଡି DBT)',
    },
    ministry: 'Ministry of Petroleum & Natural Gas',
    summary: 'Deposit-free LPG connection support plus targeted refill subsidy transferred directly to the adult woman’s account.',
    payoutLabel: 'Deposit-free LPG connection + targeted refill subsidy via DBT',
    payoutAmount: 300,
    frequency: 'milestone',
    cycleDays: 30,
    firstPayWindowMinDays: 15,
    firstPayWindowMaxDays: 45,
    exclusions: [
      'Household already holds an active LPG connection',
      'Applicant is not an adult woman (18+) from an eligible household',
    ],
    documents: [
      'BPL / AAY ration card or family composition proof',
      'Residence proof and recent photo of adult woman applicant',
      'Aadhaar-seeded bank passbook',
    ],
    applySteps: [
      'Apply online via pmuy.gov.in or submit a paper form at your nearest Indane, HP Gas, or Bharatgas distributor.',
      'Keep non-sensitive documents ready: BPL/AAY ration card or family composition proof, residence proof, and recent photograph of the adult woman applicant.',
      'Collect your LPG consumer number and confirm refill subsidy credits directly in your passbook after completing distributor e-KYC.',
    ],
    risks: [
      'Biometric e-KYC pending with the gas distributor pauses refill subsidies.',
      'Subsidy goes to the most recently NPCI-seeded bank account — check if you opened another account.',
    ],
    statusUrl: 'https://www.pmuy.gov.in',
    statusLabel: 'PMUY Official Portal',
    officialUrl: 'https://www.pmuy.gov.in',
    officialLabel: 'PMUY Official Portal',
    sources: [
      { label: 'PMUY Portal', url: 'https://www.pmuy.gov.in' },
      { label: 'DBT Bharat', url: 'https://dbtbharat.gov.in/' },
    ],
    officeContact: 'Nearest Indane / HP / Bharatgas distributor',
    portalName: 'PMUY (pmuy.gov.in)',
    escalationDept: 'Oil Company Area Office / LPG Grievance Helpline (1906)',
  },
  {
    id: 'pmjay',
    shortName: 'PM-JAY',
    name: 'Ayushman Bharat PM-JAY Health Cover',
    nameLocal: {
      hi: 'आयुष्मान भारत पीएम-जेएवाई स्वास्थ्य सुरक्षा',
      or: 'ଆୟୁଷ୍ମାନ ଭାରତ PM-JAY ସ୍ୱାସ୍ଥ୍ୟ ସୁରକ୍ଷା',
    },
    ministry: 'National Health Authority',
    summary: 'Cashless hospital treatment cover up to ₹5 lakh per family per year at empanelled public and private hospitals.',
    payoutLabel: 'Up to ₹5,00,000/family/year cashless hospital treatment cover',
    payoutAmount: 0,
    frequency: 'annual',
    cycleDays: 365,
    firstPayWindowMinDays: 7,
    firstPayWindowMaxDays: 30,
    exclusions: [
      'Household not listed in SECC / state eligible beneficiary database (check senior 70+ rules where notified)',
      'Beware of fake WhatsApp links charging money — card verification is free at government centres',
    ],
    documents: [
      'State ration card / family ID card',
      'Photo ID proof showing matching family member names',
    ],
    applySteps: [
      'Check free family eligibility on beneficiary.nha.gov.in or visit the Ayushman Mitra desk at any empanelled hospital or CSC.',
      'Keep non-sensitive documents ready: state ration card / family ID card and photo ID proof showing matching family member names.',
      'Download your verified Ayushman Card for free from the official portal or collect it at the CSC / hospital desk before admission.',
    ],
    risks: [
      'Beware of fake WhatsApp links charging "₹500 to download Ayushman Card" — verification is free at government centres.',
      'Family name spelling mismatch between ration card and ID slows hospital pre-authorization.',
    ],
    statusUrl: 'https://beneficiary.nha.gov.in',
    statusLabel: 'PM-JAY Beneficiary Portal',
    officialUrl: 'https://beneficiary.nha.gov.in',
    officialLabel: 'PM-JAY Beneficiary Portal',
    sources: [
      { label: 'PM-JAY Beneficiary Portal', url: 'https://beneficiary.nha.gov.in' },
      { label: 'National Health Authority', url: 'https://nha.gov.in/' },
    ],
    officeContact: 'Ayushman Mitra desk at empanelled hospital or nearest CSC',
    portalName: 'PM-JAY (beneficiary.nha.gov.in)',
    escalationDept: 'State Health Agency / PM-JAY Helpline (14555)',
  },
  {
    id: 'nfbs',
    shortName: 'NFBS',
    name: 'National Family Benefit Scheme',
    nameLocal: {
      hi: 'राष्ट्रीय पारिवारिक लाभ योजना',
      or: 'ଜାତୀୟ ପାରିବାରିକ ଲାଭ ଯୋଜନା (NFBS)',
    },
    ministry: 'NSAP / Ministry of Rural Development',
    summary: 'One-time lump-sum grant of ₹20,000 via DBT to a BPL household on the death of the primary breadwinner (aged 18–59).',
    payoutLabel: '₹20,000 one-time lump-sum grant via DBT',
    payoutAmount: 20000,
    frequency: 'milestone',
    cycleDays: 60,
    firstPayWindowMinDays: 30,
    firstPayWindowMaxDays: 90,
    exclusions: [
      'Household not listed in BPL / eligible state records',
      'Deceased breadwinner was outside age 18–59 years',
      'Delayed submission past state window without condonation approval',
    ],
    documents: [
      'Official death certificate of the primary breadwinner',
      'BPL / income proof and age proof',
      'Surviving applicant’s passbook copy (active, NPCI-mapped)',
    ],
    applySteps: [
      'Check your state’s NFBS application channel on myscheme.gov.in, or visit the Block / Tehsil Social Welfare Office with no middleman fees.',
      'Keep non-sensitive documents ready: official death certificate of the primary breadwinner, BPL/income proof, age proof, and surviving applicant’s passbook copy.',
      'Collect a stamped submission receipt and track lump-sum grant approval status via your state e-District or Social Welfare portal.',
    ],
    risks: [
      'Delayed submission beyond state time limits may require condonation approval.',
      'Ensure the surviving head’s bank account is active and NPCI-mapped before applying.',
    ],
    statusUrl: 'https://www.myscheme.gov.in',
    statusLabel: 'myScheme Official Portal',
    officialUrl: 'https://www.myscheme.gov.in',
    officialLabel: 'myScheme Official Portal',
    sources: [
      { label: 'myScheme Portal', url: 'https://www.myscheme.gov.in' },
      { label: 'NSAP Portal', url: 'https://nsap.nic.in/' },
      { label: 'CPGRAMS', url: 'https://pgportal.gov.in/' },
    ],
    officeContact: 'Block Development Office / Tehsil Social Welfare Office',
    portalName: 'myScheme / State e-District',
    escalationDept: 'District Social Welfare Officer / District Collector',
  },
  {
    id: 'pm_vishwakarma',
    shortName: 'PM Vishwakarma',
    name: 'PM Vishwakarma Artisan Support',
    nameLocal: {
      hi: 'पीएम विश्वकर्मा कारीगर सहायता योजना',
      or: 'PM ବିଶ୍ୱକର୍ମା କାରିଗର ସହାୟତା ଯୋଜନା',
    },
    ministry: 'Ministry of Micro, Small & Medium Enterprises',
    summary: 'Training stipend, ₹15,000 toolkit e-voucher, and collateral-free enterprise credit for 18 traditional artisan trades.',
    payoutLabel: '₹500/day training stipend + ₹15,000 toolkit voucher + credit support',
    payoutAmount: 15000,
    frequency: 'milestone',
    cycleDays: 60,
    firstPayWindowMinDays: 30,
    firstPayWindowMaxDays: 90,
    exclusions: [
      'Applicant not working in one of the 18 notified traditional artisan trades',
      'Government employees and their immediate family members',
      'Unofficial apps or SMS links demanding registration fees are scams',
    ],
    documents: [
      'Family ration card copy',
      'Basic craft / trade proof',
      'Active savings bank passbook front page',
    ],
    applySteps: [
      'Confirm your trade is in the 18 eligible artisan categories on pmvishwakarma.gov.in, then register free at your nearest Common Service Centre (CSC).',
      'Keep non-sensitive documents ready: family ration card copy, basic craft/trade proof, and passbook front page of your active savings account.',
      'Track the 3-stage verification (Gram Panchayat/ULB → District → Screening Committee) and download your PM Vishwakarma ID certificate from the portal.',
    ],
    risks: [
      'Unofficial apps or SMS links demanding "registration fee" are scams.',
      'Requires 3-stage verification (Gram Panchayat/ULB → District → Screening Committee).',
    ],
    statusUrl: 'https://www.pmvishwakarma.gov.in',
    statusLabel: 'PM Vishwakarma Portal',
    officialUrl: 'https://www.pmvishwakarma.gov.in',
    officialLabel: 'PM Vishwakarma Portal',
    sources: [
      { label: 'PM Vishwakarma Portal', url: 'https://www.pmvishwakarma.gov.in' },
      { label: 'MSME Ministry', url: 'https://msme.gov.in/' },
    ],
    officeContact: 'Nearest Common Service Centre (CSC) / Gram Panchayat verification desk',
    portalName: 'PM Vishwakarma (pmvishwakarma.gov.in)',
    escalationDept: 'District Implementation Committee / MSME Helpline',
  },
];

export const SCHEME_BY_ID: Record<CivicSchemeId, CivicScheme> = Object.fromEntries(
  CIVIC_SCHEMES.map((s) => [s.id, s])
) as Record<CivicSchemeId, CivicScheme>;

export interface HelpStepTemplate {
  step: number;
  title: string;
  detail: string;
  where: string;
}

/**
 * Generates an 11-step, scheme-specific interactive Help Desk Guide checklist for any of the 15 schemes.
 */
export function buildHelpDeskChecklist(scheme: CivicScheme): HelpStepTemplate[] {
  let step5Detail = 'Complete pending biometric or alternate verification if biometric match failed.';
  if (scheme.id === 'ignoaps' || scheme.id === 'ignwps') {
    step5Detail = 'Submit annual life verification (Jeevan Pramaan / Panchayat check) if overdue.';
  } else if (scheme.id === 'pmkisan') {
    step5Detail = 'Verify e-KYC and land seeding both display "Yes" on PM-KISAN status.';
  } else if (scheme.id === 'igndps') {
    step5Detail = 'Ensure your UDID / disability certificate validity and percentage are updated.';
  } else if (scheme.id === 'pmuy') {
    step5Detail = 'Complete biometric e-KYC with your Indane / HP / Bharatgas distributor.';
  } else if (scheme.id === 'nsp_post_matric') {
    step5Detail = 'Confirm One Time Registration (OTR) and college/institute verification are complete before deadline.';
  } else if (scheme.id === 'pm_vishwakarma') {
    step5Detail = 'Confirm all 3 verification stages (Gram Panchayat/ULB → District → Screening Committee) are approved.';
  } else if (scheme.id === 'pmmvy') {
    step5Detail = 'Verify your MCP card entry and Anganwadi approval dates match your bank passbook name.';
  }

  return [
    {
      step: 1,
      title: 'Confirm your application or card ID',
      detail: `Write down your ${scheme.shortName} registration, beneficiary, or card number and approval date (never share OTP or PIN).`,
      where: 'Your printed receipt or SMS',
    },
    {
      step: 2,
      title: 'Check official status online',
      detail: `Open ${scheme.portalName} and confirm whether your entry shows Approved, Pending, Rejected, or Stopped.`,
      where: scheme.portalName,
    },
    {
      step: 3,
      title: 'Run a Name Check across documents',
      detail: 'Compare exact spelling, initials, and word order across Aadhaar, bank passbook, ration/job card, and scheme record.',
      where: 'Names tab in JanSahaay',
    },
    {
      step: 4,
      title: 'Verify Aadhaar–bank DBT seeding (NPCI)',
      detail: 'Ask your bank branch to confirm your active account is seeded for DBT on the NPCI mapper—linking Aadhaar for KYC is not enough.',
      where: 'Bank branch / npci.org.in',
    },
    {
      step: 5,
      title: 'Complete e-KYC or scheme verification',
      detail: step5Detail,
      where: 'CSC, bank, distributor, or Panchayat desk',
    },
    {
      step: 6,
      title: 'Check bank account status',
      detail: 'Confirm the account is active (not frozen or dormant), within transaction limits, and has not been closed or merged with an old IFSC.',
      where: 'Home bank branch',
    },
    {
      step: 7,
      title: `Visit the local ${scheme.shortName} desk`,
      detail: `Take photocopies of non-sensitive proofs (no OTPs) to the ${scheme.officeContact} and ask for the exact hold reason in writing.`,
      where: scheme.officeContact,
    },
    {
      step: 8,
      title: 'Submit a written request and take a receipt',
      detail: 'Generate a clean letter in the Check tab, submit it in person or by speed post, and ask for a stamped diary/acknowledgment number.',
      where: 'Check tab → Written letter',
    },
    {
      step: 9,
      title: 'Record your promised reply date',
      detail: 'Log the submission date, officer/office name, and promised reply date inside Complaints I sent so overdue follow-ups are flagged.',
      where: 'Check tab → Complaints I sent',
    },
    {
      step: 10,
      title: 'Escalate on CPGRAMS if unresolved',
      detail: `If no action happens after 15–30 days, file an online grievance on pgportal.gov.in citing ${scheme.escalationDept} and your diary number.`,
      where: 'CPGRAMS (pgportal.gov.in)',
    },
    {
      step: 11,
      title: 'Use Right to Information (RTI) if still stuck',
      detail: 'If your written grievance gets no clear reason after 30 days, file a brief RTI asking for the file movement date, pending objection, and officer responsible.',
      where: 'Public Information Officer / rtionline.gov.in',
    },
  ];
}

export const CPGRAMS_STEPS = [
  'Go to pgportal.gov.in and register with your mobile/email (official .gov.in domain only).',
  'Select "Lodge Public Grievance" and choose the matching ministry or state government department.',
  'Paste a factual summary (date applied, scheme name, diary number, months pending) without writing Aadhaar, bank account, or PIN numbers.',
  'Upload a non-sensitive acknowledgment copy if needed (PDF/JPG under size limit).',
  'Save the registration number (e.g., MORUR/E/...) and check status every 15 days.',
];

export const RTI_GUIDANCE = [
  'Ask specific factual questions: "On what date was my application processed?", "What exact objection is recorded on file?", "Who is the officer handling it?"',
  'Keep the RTI short (1 page) and avoid writing private financial credentials.',
  'Central RTI applications can be filed on rtionline.gov.in (₹10 fee; BPL applicants are exempt with proof). States have matching State RTI portals.',
  'Public Information Officers must ordinarily reply within 30 days. If delayed, you can file a First Appeal within 30 days.',
];
