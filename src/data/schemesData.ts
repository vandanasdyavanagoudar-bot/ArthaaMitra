import { GovernmentScheme } from '../types';

export const GOVERNMENT_SCHEMES: GovernmentScheme[] = [
  {
    id: 'pmjdy',
    category: 'banking',
    categoryLabel: {
      en: 'Banking & Pension',
      kn: 'ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಪಿಂಚಣಿ',
      hi: 'बैंकिंग और पेंशन',
    },
    name: {
      en: 'Pradhan Mantri Jan Dhan Yojana (PMJDY)',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಜನ ಧನ್ ಯೋಜನೆ (PMJDY)',
      hi: 'प्रधानमंत्री जन धन योजना (PMJDY)',
    },
    shortTagline: {
      en: 'National Mission for Financial Inclusion offering zero-balance bank accounts and RuPay debit cards.',
      kn: 'ಶೂನ್ಯ ಬ್ಯಾಲೆನ್ಸ್ ಬ್ಯಾಂಕ್ ಖಾತೆ ಮತ್ತು ರೂಪೇ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ನೀಡುವ ರಾಷ್ಟ್ರೀಯ ಆರ್ಥಿಕ ಸೇರ್ಪಡೆ ಯೋಜನೆ.',
      hi: 'ज़ीरो-बैलेंस बैंक खाता और RuPay डेबिट कार्ड देने वाला राष्ट्रीय वित्तीय समावेशन मिशन।',
    },
    benefitHighlight: {
      en: '₹0 Min Balance · RuPay Card · Up to ₹10,000 OD',
      kn: '₹0 ಕನಿಷ್ಠ ಬ್ಯಾಲೆನ್ಸ್ · ರೂಪೇ ಕಾರ್ಡ್ · ₹10,000 ವರೆಗೆ ಓವರ್‌ಡ್ರಾಫ್ಟ್',
      hi: '₹0 न्यूनतम बैलेंस · RuPay कार्ड · ₹10,000 तक ओवरड्राफ्ट',
    },
    introduction: {
      en: 'Launched by the Government of India in August 2014, PMJDY aims to ensure universal access to affordable banking facilities—such as a Basic Savings Bank Deposit Account (BSBDA), Direct Benefit Transfers (DBT), credit, insurance, and pension—for every unbanked household and adult.',
      kn: 'ಪ್ರತಿಯೊಂದು ಕುಟುಂಬಕ್ಕೂ ಬ್ಯಾಂಕಿಂಗ್ ಸೌಲಭ್ಯ ತಲುಪಿಸಲು ಭಾರತ ಸರ್ಕಾರವು ಆಗಸ್ಟ್ 2014 ರಲ್ಲಿ PMJDY ಆರಂಭಿಸಿತು. ಇದು ಶೂನ್ಯ ಬ್ಯಾಲೆನ್ಸ್ ಉಳಿತಾಯ ಖಾತೆ, ಸರ್ಕಾರಿ ಸಬ್ಸಿಡಿಗಳ ನೇರ ಜಮೆ (DBT), ವಿಮೆ ಮತ್ತು ಪಿಂಚಣಿ ಸೌಲಭ್ಯಗಳಿಗೆ ದಾರಿ ಮಾಡಿಕೊಡುತ್ತದೆ.',
      hi: 'भारत सरकार द्वारा अगस्त 2014 में शुरू की गई PMJDY का उद्देश्य हर परिवार और वयस्क को सस्ती बैंकिंग सुविधाएँ—जैसे बुनियादी बचत खाता (BSBDA), प्रत्यक्ष लाभ अंतरण (DBT), ऋण, बीमा और पेंशन—उपलब्ध कराना है।',
    },
    eligibility: {
      en: 'Any Indian citizen/resident who does not have a bank account can open a PMJDY account. Minors above 10 years of age can also open an account.',
      kn: 'ಬ್ಯಾಂಕ್ ಖಾತೆ ಇಲ್ಲದ ಯಾವುದೇ ಭಾರತೀಯ ನಾಗರಿಕರು PMJDY ಖಾತೆ ತೆರೆಯಬಹುದು. 10 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಅಪ್ರಾಪ್ತರೂ ಸಹ ಖಾತೆ ತೆರೆಯಬಹುದು.',
      hi: 'कोई भी भारतीय नागरिक/निवासी जिसका बैंक खाता नहीं है, PMJDY खाता खोल सकता है। 10 वर्ष से अधिक उम्र के बच्चे भी खाता खोल सकते हैं।',
    },
    ageLimit: {
      en: 'No upper age cap to open the bank account (10+ years for independent minor operation). Overdraft facility is available for ages 18 to 65 years.',
      kn: 'ಖಾತೆ ತೆರೆಯಲು ಗರಿಷ್ಠ ವಯೋಮಿತಿ ಇಲ್ಲ (10+ ವರ್ಷದ ಮಕ್ಕಳಿಗೆ ಸ್ವತಂತ್ರ ನಿರ್ವಹಣೆ). ಓವರ್‌ಡ್ರಾಫ್ಟ್ ಸೌಲಭ್ಯಕ್ಕೆ 18 ರಿಂದ 65 ವರ್ಷ ವಯೋಮಿತಿ.',
      hi: 'बैंक खाता खोलने की कोई अधिकतम आयु सीमा नहीं (10+ वर्ष के बच्चे स्वयं चला सकते हैं)। ओवरड्राफ्ट सुविधा 18 से 65 वर्ष की आयु के लिए है।',
    },
    benefits: [
      {
        en: 'Zero minimum balance requirement with regular savings interest on deposits.',
        kn: 'ಕನಿಷ್ಠ ಬ್ಯಾಲೆನ್ಸ್ ಇಡುವ ಅಗತ್ಯವಿಲ್ಲ; ಖಾತೆಯಲ್ಲಿನ ಹಣಕ್ಕೆ ಉಳಿತಾಯ ಬಡ್ಡಿ ಸಿಗುತ್ತದೆ.',
        hi: 'न्यूनतम बैलेंस रखने की कोई बाध्यता नहीं और जमा राशि पर सामान्य बचत ब्याज मिलता है।',
      },
      {
        en: 'Free RuPay Debit Card with inbuilt accidental insurance cover of ₹2 lakh for accounts opened after August 28, 2018 (₹1 lakh for accounts opened on or before that date).',
        kn: 'ಉಚಿತ ರೂಪೇ ಡೆಬಿಟ್ ಕಾರ್ಡ್; ಆಗಸ್ಟ್ 28, 2018 ರ ನಂತರ ತೆರೆದ ಖಾತೆಗಳಿಗೆ ₹2 ಲಕ್ಷದ ಅಪಘಾತ ವಿಮಾ ರಕ್ಷಣೆ (ಅದಕ್ಕೂ ಹಿಂದಿನ ಖಾತೆಗಳಿಗೆ ₹1 ಲಕ್ಷ).',
        hi: 'मुफ्त RuPay डेबिट कार्ड, जिस पर 28 अगस्त 2018 के बाद खुले खातों में ₹2 लाख का दुर्घटना बीमा कवर मिलता है (उससे पहले के खातों में ₹1 लाख)।',
      },
      {
        en: 'Overdraft (OD) facility up to ₹10,000 for eligible account holders (up to ₹2,000 without conditions; higher limit after 6 months of satisfactory operation).',
        kn: 'ಅರ್ಹ ಖಾತೆದಾರರಿಗೆ ₹10,000 ವರೆಗೆ ಓವರ್‌ಡ್ರಾಫ್ಟ್ (OD) ಸೌಲಭ್ಯ (6 ತಿಂಗಳ ಉತ್ತಮ ವಹಿವಾಟಿನ ನಂತರ; ₹2,000 ವರೆಗೆ ಷರತ್ತುಗಳಿಲ್ಲದೆ).',
        hi: 'पात्र खाताधारकों को ₹10,000 तक ओवरड्राफ्ट (OD) सुविधा (बिना शर्त ₹2,000 तक; 6 महीने के संतोषजनक संचालन के बाद अधिक सीमा)।',
      },
      {
        en: 'Seamless receipt of Direct Benefit Transfers (DBT) such as scholarships, LPG subsidies, and PM-KISAN.',
        kn: 'ವಿದ್ಯಾರ್ಥಿವೇತನ, ಗ್ಯಾಸ್ ಸಬ್ಸಿಡಿ ಮತ್ತು ಪಿಎಂ-ಕಿಸಾನ್ ಹಣ ನೇರವಾಗಿ ಖಾತೆಗೆ ಜಮೆಯಾಗುತ್ತದೆ.',
        hi: 'छात्रवृत्ति, रसोई गैस सब्सिडी और PM-KISAN जैसी सरकारी सहायता (DBT) सीधे खाते में प्राप्त होती है।',
      },
    ],
    depositOrPremium: {
      en: '₹0 account opening fee and ₹0 minimum balance required. Standard savings bank interest rates apply as per the bank.',
      kn: 'ಖಾತೆ ತೆರೆಯಲು ₹0 ಶುಲ್ಕ ಮತ್ತು ₹0 ಕನಿಷ್ಠ ಬ್ಯಾಲೆನ್ಸ್. ಬ್ಯಾಂಕ್ ನಿಯಮದಂತೆ ಸಾಮಾನ್ಯ ಉಳಿತಾಯ ಬಡ್ಡಿ ಸಿಗುತ್ತದೆ.',
      hi: 'खाता खोलने का शुल्क ₹0 और न्यूनतम बैलेंस ₹0। बैंक नियमों के अनुसार सामान्य बचत ब्याज मिलता है।',
    },
    documents: [
      {
        en: 'Aadhaar Card, Voter ID, Driving License, PAN Card, Passport, or NREGA Job Card',
        kn: 'ಆಧಾರ್ ಕಾರ್ಡ್, ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ, ಚಾಲನಾ ಪರವಾನಗಿ, ಪ್ಯಾನ್, ಪಾಸ್‌ಪೋರ್ಟ್ ಅಥವಾ ನರೇಗಾ ಕಾರ್ಡ್',
        hi: 'आधार कार्ड, मतदाता पहचान पत्र, ड्राइविंग लाइसेंस, पैन कार्ड, पासपोर्ट या मनरेगा जॉब कार्ड',
      },
      {
        en: 'Two passport-size photographs and filled PMJDY account opening form (if no official KYC document is available, a "Small Account" can be opened with self-attested photo/signature for 12 months)',
        kn: 'ಎರಡು ಪಾಸ್‌ಪೋರ್ಟ್ ಫೋಟೋಗಳು ಮತ್ತು ಭರ್ತಿ ಮಾಡಿದ PMJDY ಫಾರ್ಮ್ (ದಾಖಲೆ ಇಲ್ಲದಿದ್ದರೆ ಸಣ್ಣ ಖಾತೆ ತೆರೆಯುವ ಸೌಲಭ್ಯ)',
        hi: 'दो पासपोर्ट आकार के फोटो और भरा हुआ PMJDY खाता खोलने का फॉर्म (यदि कोई आधिकारिक KYC दस्तावेज़ न हो, तो स्व-सत्यापित फोटो/हस्ताक्षर से 12 महीने के लिए "छोटा खाता" खोला जा सकता है)',
      },
    ],
    applicationSteps: [
      {
        en: 'Visit any Public Sector Bank, Private Bank, Regional Rural Bank (Grameena Bank), or nearby Bank Mitra / CSC outlet.',
        kn: 'ಹತ್ತಿರದ ಸಾರ್ವಜನಿಕ/ಖಾಸಗಿ ಬ್ಯಾಂಕ್, ಗ್ರಾಮೀಣ ಬ್ಯಾಂಕ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಮಿತ್ರ / ಸಿಎಸ್‌ಸಿ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.',
        hi: 'किसी भी सरकारी बैंक, निजी बैंक, क्षेत्रीय ग्रामीण बैंक या नज़दीकी बैंक मित्र / CSC केंद्र पर जाएँ।',
      },
      {
        en: 'Request the PMJDY (Basic Savings Bank Deposit) account opening form and fill in your personal & nominee details.',
        kn: 'PMJDY ಖಾತೆ ತೆರೆಯುವ ಫಾರ್ಮ್ ಪಡೆದು ನಿಮ್ಮ ವಿವರ ಮತ್ತು ನಾಮಿನಿ ಹೆಸರನ್ನು ಭರ್ತಿ ಮಾಡಿ.',
        hi: 'PMJDY खाता खोलने का फॉर्म लेकर अपनी जानकारी और नॉमिनी का विवरण भरें।',
      },
      {
        en: 'Submit your Aadhaar/KYC copy for verification and link your active mobile number for SMS alerts.',
        kn: 'ಆಧಾರ್/ಕೆವೈಸಿ ಪ್ರತಿ ನೀಡಿ ದೃಢೀಕರಿಸಿ ಮತ್ತು SMS ಅಲರ್ಟ್‌ಗಾಗಿ ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ಲಿಂಕ್ ಮಾಡಿ.',
        hi: 'सत्यापन के लिए आधार/KYC प्रति जमा करें और SMS अलर्ट के लिए अपना चालू मोबाइल नंबर लिंक कराएँ।',
      },
      {
        en: 'Collect your passbook and RuPay debit card, and perform at least one transaction to keep the card active.',
        kn: 'ಪಾಸ್‌ಬುಕ್ ಮತ್ತು ರೂಪೇ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಪಡೆದು, ಕಾರ್ಡ್ ಸಕ್ರಿಯವಾಗಿರಿಸಲು ಕನಿಷ್ಠ ಒಂದು ವಹಿವಾಟು ನಡೆಸಿ.',
        hi: 'अपनी पासबुक और RuPay डेबिट कार्ड प्राप्त करें, तथा कार्ड को सक्रिय रखने के लिए कम से कम एक लेनदेन जरूर करें।',
      },
    ],
    whereToApply: {
      en: 'Any scheduled commercial bank branch, Regional Rural Bank (Grameena Bank), or Bank Mitra / Business Correspondent center.',
      kn: 'ಯಾವುದೇ ರಾಷ್ಟ್ರೀಕೃತ/ಖಾಸಗಿ ಬ್ಯಾಂಕ್ ಶಾಖೆ, ಗ್ರಾಮೀಣ ಬ್ಯಾಂಕ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಮಿತ್ರ ಕೇಂದ್ರ.',
      hi: 'कोई भी अनुसूचित वाणिज्यिक बैंक शाखा, क्षेत्रीय ग्रामीण बैंक या बैंक मित्र केंद्र।',
    },
    conditionsAndLimitations: [
      {
        en: 'To claim the inbuilt RuPay accidental insurance, the cardholder must have performed at least one financial or non-financial transaction (ATM, PoS, e-commerce, or Bank Mitra) within 90 days prior to the accident (including accident date).',
        kn: 'ರೂಪೇ ಕಾರ್ಡ್ ಅಪಘಾತ ವಿಮೆ ಪಡೆಯಲು, ಅಪಘಾತದ ದಿನಾಂಕದ ಹಿಂದಿನ 90 ದಿನಗಳಲ್ಲಿ ಕನಿಷ್ಠ ಒಂದು ಬಾರಿ ಕಾರ್ಡ್ ಬಳಸಿ ವಹಿವಾಟು (ATM/PoS/ಬ್ಯಾಂಕ್ ಮಿತ್ರ) ನಡೆಸಿರಬೇಕು.',
        hi: 'RuPay दुर्घटना बीमा का दावा करने के लिए, कार्डधारक ने दुर्घटना से पहले के 90 दिनों के भीतर (दुर्घटना की तारीख सहित) ATM, PoS, ऑनलाइन या बैंक मित्र से कम से कम एक लेनदेन किया होना जरूरी है।',
      },
      {
        en: 'Total credit in a "Small Account" (opened without full official KYC) cannot exceed ₹1 lakh in a year and balance cannot exceed ₹50,000 at any time until full KYC is submitted.',
        kn: 'ಪೂರ್ಣ ಕೆವೈಸಿ ಇಲ್ಲದೆ ತೆರೆದ "ಸಣ್ಣ ಖಾತೆ"ಯಲ್ಲಿ ವರ್ಷಕ್ಕೆ ಗರಿಷ್ಠ ₹1 ಲಕ್ಷ ಜಮೆ ಮತ್ತು ₹50,000 ಬ್ಯಾಲೆನ್ಸ್ ಮಿತಿ ಇರುತ್ತದೆ.',
        hi: 'बिना पूर्ण KYC के खोले गए "छोटे खाते" में सालाना कुल जमा ₹1 लाख से अधिक और किसी भी समय बैलेंस ₹50,000 से अधिक नहीं हो सकता।',
      },
    ],
    officialWebsiteUrl: 'https://pmjdy.gov.in/',
    officialWebsiteLabel: 'pmjdy.gov.in',
    sourceAttribution: {
      en: 'Department of Financial Services (financialservices.gov.in) & PMJDY Portal',
      kn: 'ಹಣಕಾಸು ಸೇವೆಗಳ ಇಲಾಖೆ (financialservices.gov.in) ಮತ್ತು PMJDY ಪೋರ್ಟಲ್',
      hi: 'वित्तीय सेवाएँ विभाग (financialservices.gov.in) और PMJDY पोर्टल',
    },
    lastVerified: {
      en: 'Last verified: November 2026',
      kn: 'ಕೊನೆಯದಾಗಿ ಪರಿಶೀಲಿಸಿದ್ದು: ನವೆಂಬರ್ 2026',
      hi: 'अंतिम सत्यापन: नवंबर 2026',
    },
  },
  {
    id: 'pmsby',
    category: 'insurance',
    categoryLabel: {
      en: 'Insurance',
      kn: 'ವಿಮಾ ಯೋಜನೆಗಳು',
      hi: 'बीमा योजनाएँ',
    },
    name: {
      en: 'Pradhan Mantri Suraksha Bima Yojana (PMSBY)',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಸುರಕ್ಷಾ ಬಿಮಾ ಯೋಜನೆ (PMSBY)',
      hi: 'प्रधानमंत्री सुरक्षा बीमा योजना (PMSBY)',
    },
    shortTagline: {
      en: 'One-year renewable personal accident insurance scheme providing death and disability protection.',
      kn: 'ಅಪಘಾತದಿಂದಾಗುವ ಮರಣ ಮತ್ತು ಅಂಗವೈಕಲ್ಯಕ್ಕೆ ಕಡಿಮೆ ವೆಚ್ಚದಲ್ಲಿ ವಾರ್ಷಿಕ ವಿಮಾ ರಕ್ಷಣೆ ನೀಡುವ ಯೋಜನೆ.',
      hi: 'दुर्घटना में मृत्यु और विकलांगता से सुरक्षा देने वाली एक-वर्षीय नवीकरणीय व्यक्तिगत दुर्घटना बीमा योजना।',
    },
    benefitHighlight: {
      en: '₹20/year Premium · ₹2 Lakh Accident Cover',
      kn: 'ವರ್ಷಕ್ಕೆ ₹20 ಪ್ರೀಮಿಯಂ · ₹2 ಲಕ್ಷ ಅಪಘಾತ ವಿಮೆ',
      hi: '₹20/वर्ष प्रीमियम · ₹2 लाख दुर्घटना बीमा',
    },
    introduction: {
      en: 'PMSBY is a Government of India social security scheme backed by public sector general insurance companies and banks. It protects families of workers, farmers, students, and daily earners against sudden financial shock caused by accidents.',
      kn: 'ರೈತರು, ಕಾರ್ಮಿಕರು, ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಕುಟುಂಬಗಳನ್ನು ಅಪಘಾತದಿಂದಾಗುವ ಆರ್ಥಿಕ ಸಂಕಷ್ಟದಿಂದ ರಕ್ಷಿಸಲು ಭಾರತ ಸರ್ಕಾರವು ಬ್ಯಾಂಕ್‌ಗಳು ಮತ್ತು ವಿಮಾ ಕಂಪನಿಗಳ ಸಹಯೋಗದಲ್ಲಿ PMSBY ಯೋಜನೆಯನ್ನು ಜಾರಿಗೊಳಿಸಿದೆ.',
      hi: 'PMSBY भारत सरकार की एक सामाजिक सुरक्षा योजना है जिसे सरकारी सामान्य बीमा कंपनियों और बैंकों के माध्यम से चलाया जाता है। यह मजदूरों, किसानों, छात्रों और कामकाजी परिवारों को दुर्घटना से होने वाले अचानक आर्थिक संकट से बचाती है।',
    },
    eligibility: {
      en: 'Any Indian citizen with an individual bank or Post Office savings account who gives auto-debit consent.',
      kn: 'ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿಯಲ್ಲಿ ವೈಯಕ್ತಿಕ ಉಳಿತಾಯ ಖಾತೆ ಹೊಂದಿರುವ ಮತ್ತು ಆಟೋ-ಡೆಬಿಟ್ ಅನುಮತಿ ನೀಡುವ ಭಾರತೀಯ ನಾಗರಿಕರು.',
      hi: 'व्यक्तिगत बैंक या डाकघर बचत खाता रखने वाला कोई भी भारतीय नागरिक जो ऑटो-डेबिट की सहमति दे।',
    },
    ageLimit: {
      en: '18 to 70 years (cover terminates automatically upon attaining 70 years of age).',
      kn: '18 ರಿಂದ 70 ವರ್ಷಗಳು (70 ವರ್ಷ ತುಂಬಿದ ನಂತರ ವಿಮಾ ರಕ್ಷಣೆ ಕೊನೆಗೊಳ್ಳುತ್ತದೆ).',
      hi: '18 से 70 वर्ष (70 वर्ष की आयु पूरी होने पर बीमा सुरक्षा स्वतः समाप्त हो जाती है)।',
    },
    benefits: [
      {
        en: '₹2,00,000 payout to the nominee in case of accidental death.',
        kn: 'ಅಪಘಾತದಿಂದ ಮರಣ ಹೊಂದಿದಲ್ಲಿ ನಾಮಿನಿಗೆ ₹2,00,000 ಪರಿಹಾರ.',
        hi: 'दुर्घटना में मृत्यु होने पर नॉमिनी को ₹2,00,000 का भुगतान।',
      },
      {
        en: '₹2,00,000 for total and irrecoverable loss of both eyes, or loss of use of both hands or feet, or loss of sight of one eye and loss of use of one hand/foot.',
        kn: 'ಎರಡೂ ಕಣ್ಣು/ಕೈ/ಕಾಲುಗಳ ಸಂಪೂರ್ಣ ಶಾಶ್ವತ ನಷ್ಟವಾದಲ್ಲಿ ₹2,00,000 ಪರಿಹಾರ.',
        hi: 'दोनों आँखों की रोशनी या दोनों हाथ/पैर पूरी तरह बेकार होने, या एक आँख और एक हाथ/पैर की स्थायी क्षति पर ₹2,00,000।',
      },
      {
        en: '₹1,00,000 for total and irrecoverable loss of sight of one eye or loss of use of one hand or one foot.',
        kn: 'ಒಂದು ಕಣ್ಣು ಅಥವಾ ಒಂದು ಕೈ/ಕಾಲಿನ ಸಂಪೂರ್ಣ ಶಾಶ್ವತ ನಷ್ಟಕ್ಕೆ ₹1,00,000 ಪರಿಹಾರ.',
        hi: 'एक आँख की रोशनी जाने या एक हाथ/पैर के पूरी तरह बेकार होने पर ₹1,00,000।',
      },
    ],
    depositOrPremium: {
      en: '₹20 per annum per subscriber (revised from ₹12 effective June 1, 2022), auto-debited from the linked bank account on or before May 31 each year for the June 1 – May 31 policy year.',
      kn: 'ವರ್ಷಕ್ಕೆ ₹20 ಪ್ರೀಮಿಯಂ (ಜೂನ್ 1 ರಿಂದ ಮೇ 31 ರ ಅವಧಿಗೆ ಪ್ರತಿ ವರ್ಷ ಮೇ 31 ರೊಳಗೆ ಬ್ಯಾಂಕ್ ಖಾತೆಯಿಂದ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಕಡಿತವಾಗುತ್ತದೆ).',
      hi: '₹20 प्रति वर्ष प्रति सदस्य (1 जून 2022 से ₹12 से संशोधित), जो हर साल 1 जून से 31 मई की बीमा अवधि के लिए 31 मई या उससे पहले खाते से स्वतः कटता है।',
    },
    documents: [
      {
        en: 'Active Savings Bank or Post Office Savings Account with Aadhaar as primary KYC',
        kn: 'ಆಧಾರ್ ಲಿಂಕ್ ಆಗಿರುವ ಸಕ್ರಿಯ ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿ ಉಳಿತಾಯ ಖಾತೆ',
        hi: 'आधार KYC से जुड़ा चालू बैंक या डाकघर बचत खाता',
      },
      {
        en: 'Signed PMSBY Enrolment-cum-Auto-Debit Consent Form with Nominee details',
        kn: 'ನಾಮಿನಿ ವಿವರಗಳೊಂದಿಗೆ ಸಹಿ ಮಾಡಿದ PMSBY ನೋಂದಣಿ ಮತ್ತು ಆಟೋ-ಡೆಬಿಟ್ ಅನುಮತಿ ಪತ್ರ',
        hi: 'नॉमिनी विवरण के साथ हस्ताक्षरित PMSBY नामांकन एवं ऑटो-डेबिट सहमति फॉर्म',
      },
    ],
    applicationSteps: [
      {
        en: 'Visit your bank branch, Post Office, or Bank Mitra where your savings account is held (or log into your bank’s official mobile app/net banking).',
        kn: 'ನಿಮ್ಮ ಉಳಿತಾಯ ಖಾತೆ ಇರುವ ಬ್ಯಾಂಕ್ ಶಾಖೆ, ಅಂಚೆ ಕಚೇರಿ ಅಥವಾ ಬ್ಯಾಂಕ್ ಮಿತ್ರ ಬಳಿಗೆ ಹೋಗಿ (ಅಥವಾ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ಬಳಸಿ).',
        hi: 'जिस बैंक शाखा या डाकघर में आपका बचत खाता है वहाँ जाएँ (या बैंक के आधिकारिक मोबाइल ऐप/नेट बैंकिंग में लॉगिन करें)।',
      },
      {
        en: 'Fill out the PMSBY consent form, specify your nominee, and authorize the ₹20 annual auto-debit.',
        kn: 'PMSBY ಫಾರ್ಮ್ ಭರ್ತಿ ಮಾಡಿ, ನಾಮಿನಿ ಹೆಸರು ಬರೆದು ₹20 ವಾರ್ಷಿಕ ಆಟೋ-ಡೆಬಿಟ್‌ಗೆ ಸಹಿ ಹಾಕಿ.',
        hi: 'PMSBY सहमति फॉर्म भरें, नॉमिनी का नाम लिखें और ₹20 वार्षिक ऑटो-डेबिट की अनुमति दें।',
      },
      {
        en: 'Ensure at least ₹20+ balance is available in your account every May for uninterrupted yearly renewal.',
        kn: 'ಪ್ರತಿ ವರ್ಷ ಮೇ ತಿಂಗಳಲ್ಲಿ ನವೀಕರಣಕ್ಕಾಗಿ ಖಾತೆಯಲ್ಲಿ ಕನಿಷ್ಠ ₹20 ಕ್ಕಿಂತ ಹೆಚ್ಚು ಬ್ಯಾಲೆನ್ಸ್ ಇರುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ.',
        hi: 'लगातार सालाना नवीनीकरण के लिए हर साल मई में खाते में कम से कम ₹20 से अधिक बैलेंस बनाए रखें।',
      },
    ],
    whereToApply: {
      en: 'Your participating Bank branch, Post Office, Bank Mitra center, or bank net banking / mobile banking portal.',
      kn: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಶಾಖೆ, ಅಂಚೆ ಕಚೇರಿ, ಬ್ಯಾಂಕ್ ಮಿತ್ರ ಅಥವಾ ಬ್ಯಾಂಕಿನ ನೆಟ್/ಮೊಬೈಲ್ ಬ್ಯಾಂಕಿಂಗ್.',
      hi: 'आपकी बैंक शाखा, डाकघर, बैंक मित्र केंद्र या बैंक का नेट बैंकिंग/मोबाइल बैंकिंग पोर्टल।',
    },
    conditionsAndLimitations: [
      {
        en: 'Covers accidents only—death due to illness, natural causes, or suicide is not covered under PMSBY.',
        kn: 'ಕೇವಲ ಅಪಘಾತಗಳಿಗೆ ಮಾತ್ರ ರಕ್ಷಣೆ ಇದೆ—ಸಹಜ ಮರಣ ಅಥವಾ ಅನಾರೋಗ್ಯದಿಂದ ಮರಣಕ್ಕೆ ಈ ಯೋಜನೆಯಲ್ಲಿ ಪರಿಹಾರ ಸಿಗುವುದಿಲ್ಲ.',
        hi: 'इसमें केवल दुर्घटनाएँ कवर होती हैं—बीमारी, प्राकृतिक मृत्यु या आत्महत्या इसके दायरे में नहीं आते।',
      },
      {
        en: 'Enrollment is permitted through only ONE bank account per person; duplicate covers are invalid.',
        kn: 'ಒಬ್ಬ ವ್ಯಕ್ತಿ ಕೇವಲ ಒಂದು ಬ್ಯಾಂಕ್ ಖಾತೆಯ ಮೂಲಕ ಮಾತ್ರ ನೋಂದಾಯಿಸಿಕೊಳ್ಳಬಹುದು.',
        hi: 'एक व्यक्ति केवल एक ही बैंक खाते से पंजीकरण कर सकता है; एक से अधिक कवर अमान्य होंगे।',
      },
      {
        en: 'If auto-debit fails on May 31 due to insufficient balance, the cover lapses unless renewed as per rules.',
        kn: 'ಮೇ 31 ರಂದು ಖಾತೆಯಲ್ಲಿ ಹಣವಿಲ್ಲದೆ ಆಟೋ-ಡೆಬಿಟ್ ವಿಫಲವಾದರೆ ವಿಮಾ ರಕ್ಷಣೆ ನಿಂತುಹೋಗುತ್ತದೆ.',
        hi: 'यदि 31 मई को कम बैलेंस के कारण ऑटो-डेबिट विफल हो जाता है, तो नियमों के अनुसार नवीनीकरण होने तक कवर समाप्त हो जाता है।',
      },
    ],
    officialWebsiteUrl: 'https://jansuraksha.gov.in/',
    officialWebsiteLabel: 'jansuraksha.gov.in',
    sourceAttribution: {
      en: 'Department of Financial Services (financialservices.gov.in) & JanSuraksha Portal',
      kn: 'ಹಣಕಾಸು ಸೇವೆಗಳ ಇಲಾಖೆ (financialservices.gov.in) ಮತ್ತು ಜನಸುರಕ್ಷಾ ಪೋರ್ಟಲ್',
      hi: 'वित्तीय सेवाएँ विभाग (financialservices.gov.in) और जनसुरक्षा पोर्टल',
    },
    lastVerified: {
      en: 'Last verified: November 2026',
      kn: 'ಕೊನೆಯದಾಗಿ ಪರಿಶೀಲಿಸಿದ್ದು: ನವೆಂಬರ್ 2026',
      hi: 'अंतिम सत्यापन: नवंबर 2026',
    },
  },
  {
    id: 'pmjjby',
    category: 'insurance',
    categoryLabel: {
      en: 'Insurance',
      kn: 'ವಿಮಾ ಯೋಜನೆಗಳು',
      hi: 'बीमा योजनाएँ',
    },
    name: {
      en: 'Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY)',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಜೀವನ್ ಜ್ಯೋತಿ ಬಿಮಾ ಯೋಜನೆ (PMJJBY)',
      hi: 'प्रधानमंत्री जीवन ज्योति बीमा योजना (PMJJBY)',
    },
    shortTagline: {
      en: 'One-year renewable term life insurance providing ₹2 lakh family support upon death due to any cause.',
      kn: 'ಯಾವುದೇ ಕಾರಣದಿಂದ ಸಂಭವಿಸುವ ಮರಣಕ್ಕೆ ಕುಟುಂಬಕ್ಕೆ ₹2 ಲಕ್ಷ ಆರ್ಥಿಕ ನೆರವು ನೀಡುವ ವಾರ್ಷಿಕ ಜೀವ ವಿಮೆ.',
      hi: 'किसी भी कारण से मृत्यु होने पर परिवार को ₹2 लाख की सहायता देने वाली एक-वर्षीय नवीकरणीय जीवन बीमा योजना।',
    },
    benefitHighlight: {
      en: '₹436/year Premium · ₹2 Lakh Life Cover',
      kn: 'ವರ್ಷಕ್ಕೆ ₹436 ಪ್ರೀಮಿಯಂ · ₹2 ಲಕ್ಷ ಜೀವ ವಿಮೆ',
      hi: '₹436/वर्ष प्रीमियम · ₹2 लाख जीवन बीमा',
    },
    introduction: {
      en: 'PMJJBY is a government-backed term life insurance scheme administered through LIC and other approved life insurers via banks and Post Offices. It helps protect dependents if the breadwinner passes away due to illness or accident.',
      kn: 'ಕುಟುಂಬದ ಆಧಾರಸ್ತಂಭದ ಅಕಾಲಿಕ ನಿಧನದ ಸಂದರ್ಭದಲ್ಲಿ ಕುಟುಂಬಕ್ಕೆ ಆಸರೆಯಾಗಲು ಭಾರತ ಸರ್ಕಾರವು ಬ್ಯಾಂಕ್‌ಗಳು, ಅಂಚೆ ಕಚೇರಿ ಮತ್ತು ಎಲ್‌ಐಸಿ/ವಿಮಾ ಸಂಸ್ಥೆಗಳ ಮೂಲಕ PMJJBY ಜೀವ ವಿಮಾ ಯೋಜನೆಯನ್ನು ನೀಡುತ್ತಿದೆ.',
      hi: 'PMJJBY सरकार समर्थित टर्म जीवन बीमा योजना है जिसे बैंकों और डाकघरों के ज़रिए LIC और अन्य स्वीकृत बीमा कंपनियों द्वारा चलाया जाता है। बीमारी या दुर्घटना में कमाने वाले के न रहने पर यह आश्रित परिवार की आर्थिक मदद करती है।',
    },
    eligibility: {
      en: 'Resident Indian citizens holding an individual Savings Bank or Post Office savings account.',
      kn: 'ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿಯಲ್ಲಿ ವೈಯಕ್ತಿಕ ಉಳಿತಾಯ ಖಾತೆ ಹೊಂದಿರುವ ಭಾರತೀಯ ನಾಗರಿಕರು.',
      hi: 'व्यक्तिगत बैंक या डाकघर बचत खाता रखने वाले निवासी भारतीय नागरिक।',
    },
    ageLimit: {
      en: 'Entry age: 18 to 50 years. Subscribers who join before age 50 can renew cover every year up to age 55.',
      kn: 'ಸೇರ್ಪಡೆ ವಯಸ್ಸು: 18 ರಿಂದ 50 ವರ್ಷಗಳು. 50 ವರ್ಷದೊಳಗೆ ಸೇರಿದವರು 55 ವರ್ಷ ತುಂಬುವವರೆಗೆ ಪ್ರತಿ ವರ್ಷ ನವೀಕರಿಸಬಹುದು.',
      hi: 'प्रवेश आयु: 18 से 50 वर्ष। 50 वर्ष से पहले जुड़ने वाले सदस्य 55 वर्ष की आयु तक हर साल नवीनीकरण कर सकते हैं।',
    },
    benefits: [
      {
        en: '₹2,00,000 death benefit paid to the nominee upon death of the insured due to any cause (natural illness or accident).',
        kn: 'ವಿಮಾದಾರರು ಸಹಜ ಅನಾರೋಗ್ಯ ಅಥವಾ ಅಪಘಾತ—ಯಾವುದೇ ಕಾರಣದಿಂದ ಮರಣ ಹೊಂದಿದರೂ ನಾಮಿನಿಗೆ ₹2,00,000 ಸಿಗುತ್ತದೆ.',
        hi: 'बीमाधारक की किसी भी कारण (बीमारी या दुर्घटना) से मृत्यु होने पर नॉमिनी को ₹2,00,000 का भुगतान।',
      },
      {
        en: 'Simple enrollment without a medical examination test.',
        kn: 'ವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆಯ ಅಗತ್ಯವಿಲ್ಲದೆ ಸರಳ ನೋಂದಣಿ.',
        hi: 'बिना किसी मेडिकल जाँच के आसान नामांकन।',
      },
    ],
    depositOrPremium: {
      en: '₹436 per annum per member (annual policy period June 1 to May 31), auto-debited from the bank account. Pro-rata premium applies for new members enrolling in later quarters (₹342 for Sep–Nov, ₹228 for Dec–Feb, ₹114 for Mar–May).',
      kn: 'ವಾರ್ಷಿಕ ಪ್ರೀಮಿಯಂ ₹436 (ಜೂನ್ 1 ರಿಂದ ಮೇ 31 ರ ಅವಧಿ). ವರ್ಷದ ಮಧ್ಯದಲ್ಲಿ ಸೇರುವವರಿಗೆ ತ್ರೈಮಾಸಿಕದ ಆಧಾರದ ಮೇಲೆ ಕಡಿಮೆ ಪ್ರೀಮಿಯಂ (₹342 / ₹228 / ₹114) ಅನ್ವಯವಾಗುತ್ತದೆ.',
      hi: '₹436 प्रति वर्ष प्रति सदस्य (बीमा वर्ष 1 जून से 31 मई), खाते से ऑटो-डेबिट। बाद की तिमाहियों में जुड़ने वाले नए सदस्यों के लिए अनुपातिक प्रीमियम (सितंबर–नवंबर ₹342, दिसंबर–फरवरी ₹228, मार्च–मई ₹114) लगता है।',
    },
    documents: [
      {
        en: 'Active Savings Bank / Post Office Account and Aadhaar KYC',
        kn: 'ಸಕ್ರಿಯ ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿ ಉಳಿತಾಯ ಖಾತೆ ಮತ್ತು ಆಧಾರ್ ಕೆವೈಸಿ',
        hi: 'चालू बैंक / डाकघर बचत खाता और आधार KYC',
      },
      {
        en: 'Completed PMJJBY Consent-cum-Declaration Form with Nominee details',
        kn: 'ನಾಮಿನಿ ವಿವರಗಳೊಂದಿಗೆ ಭರ್ತಿ ಮಾಡಿದ PMJJBY ಅನುಮತಿ ಮತ್ತು ಘೋಷಣಾ ಪತ್ರ',
        hi: 'नॉमिनी विवरण के साथ भरा हुआ PMJJBY सहमति एवं घोषणा फॉर्म',
      },
    ],
    applicationSteps: [
      {
        en: 'Visit your bank branch, Post Office, or log into your bank’s net banking / mobile app.',
        kn: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಶಾಖೆ, ಅಂಚೆ ಕಚೇರಿಗೆ ಭೇಟಿ ನೀಡಿ ಅಥವಾ ಬ್ಯಾಂಕಿನ ಮೊಬೈಲ್ ಆ್ಯಪ್ ತೆರೆಯಿರಿ.',
        hi: 'अपनी बैंक शाखा, डाकघर जाएँ या अपने बैंक के नेट बैंकिंग / मोबाइल ऐप में लॉगिन करें।',
      },
      {
        en: 'Submit the PMJJBY enrollment form with nominee name, relationship, and auto-debit consent.',
        kn: 'ನಾಮಿನಿ ಹೆಸರು, ಸಂಬಂಧ ಮತ್ತು ₹436 ಆಟೋ-ಡೆಬಿಟ್ ಅನುಮತಿಯೊಂದಿಗೆ PMJJBY ಫಾರ್ಮ್ ಸಲ್ಲಿಸಿ.',
        hi: 'नॉमिनी का नाम, संबंध और ₹436 ऑटो-डेबिट सहमति के साथ PMJJBY फॉर्म जमा करें।',
      },
      {
        en: 'Keep sufficient balance before May 31 each year so auto-renewal succeeds.',
        kn: 'ಪ್ರತಿ ವರ್ಷ ಮೇ 31 ರೊಳಗೆ ಖಾತೆಯಲ್ಲಿ ಸಾಕಷ್ಟು ಬ್ಯಾಲೆನ್ಸ್ ಇಟ್ಟುಕೊಳ್ಳಿ.',
        hi: 'हर साल 31 मई से पहले खाते में पर्याप्त बैलेंस रखें ताकि ऑटो-रिन्यूअल पूरा हो सके।',
      },
    ],
    whereToApply: {
      en: 'Any participating Bank branch, India Post Office, Bank Mitra desk, or bank mobile app.',
      kn: 'ಭಾಗವಹಿಸುವ ಬ್ಯಾಂಕ್ ಶಾಖೆ, ಅಂಚೆ ಕಚೇರಿ, ಬ್ಯಾಂಕ್ ಮಿತ್ರ ಅಥವಾ ಬ್ಯಾಂಕ್ ಮೊಬೈಲ್ ಆ್ಯಪ್.',
      hi: 'कोई भी सहभागी बैंक शाखा, भारतीय डाकघर, बैंक मित्र डेस्क या बैंक मोबाइल ऐप।',
    },
    conditionsAndLimitations: [
      {
        en: '30-Day Lien Period: For new enrollments, death due to natural causes or illness within the first 30 days from enrollment is NOT covered (accidental death is covered from day one).',
        kn: '30 ದಿನಗಳ ಲಿಯನ್ (Lien) ಅವಧಿ: ಹೊಸದಾಗಿ ನೋಂದಾಯಿಸಿದ ಮೊದಲ 30 ದಿನಗಳಲ್ಲಿ ಅನಾರೋಗ್ಯ/ಸಹಜ ಮರಣ ಸಂಭವಿಸಿದರೆ ಪರಿಹಾರ ಸಿಗುವುದಿಲ್ಲ (ಅಪಘಾತ ಮರಣಕ್ಕೆ ಮೊದಲ ದಿನದಿಂದಲೇ ರಕ್ಷಣೆ ಇದೆ).',
        hi: '30-दिन की प्रतीक्षा अवधि: नए पंजीकरण के पहले 30 दिनों के भीतर बीमारी या प्राकृतिक कारण से मृत्यु कवर नहीं होती (दुर्घटना मृत्यु पहले दिन से कवर होती है)।',
      },
      {
        en: 'Only one PMJJBY cover is allowed per person across all bank accounts; this is pure term life cover with no maturity payout if the subscriber survives.',
        kn: 'ಒಬ್ಬರಿಗೆ ಒಂದೇ ಖಾತೆಯಲ್ಲಿ ಮಾತ್ರ ಅವಕಾಶ. ಇದು ಶುದ್ಧ ಜೀವ ವಿಮೆಯಾಗಿರುವುದರಿಂದ ಅವಧಿ ಪೂರ್ಣಗೊಂಡ ನಂತರ ಮೆಚ್ಯೂರಿಟಿ ಹಣ ಸಿಗುವುದಿಲ್ಲ.',
        hi: 'सभी बैंक खातों में प्रति व्यक्ति केवल एक ही PMJJBY कवर मान्य है; यह शुद्ध जीवन सुरक्षा बीमा है, इसलिए जीवित रहने पर कोई परिपक्वता राशि नहीं मिलती।',
      },
    ],
    officialWebsiteUrl: 'https://jansuraksha.gov.in/',
    officialWebsiteLabel: 'jansuraksha.gov.in',
    sourceAttribution: {
      en: 'Department of Financial Services (financialservices.gov.in) & JanSuraksha Portal',
      kn: 'ಹಣಕಾಸು ಸೇವೆಗಳ ಇಲಾಖೆ (financialservices.gov.in) ಮತ್ತು ಜನಸುರಕ್ಷಾ ಪೋರ್ಟಲ್',
      hi: 'वित्तीय सेवाएँ विभाग (financialservices.gov.in) और जनसुरक्षा पोर्टल',
    },
    lastVerified: {
      en: 'Last verified: November 2026',
      kn: 'ಕೊನೆಯದಾಗಿ ಪರಿಶೀಲಿಸಿದ್ದು: ನವೆಂಬರ್ 2026',
      hi: 'अंतिम सत्यापन: नवंबर 2026',
    },
  },
  {
    id: 'ssy',
    category: 'savings',
    categoryLabel: {
      en: 'Small Savings',
      kn: 'ಸಣ್ಣ ಉಳಿತಾಯ',
      hi: 'लघु बचत',
    },
    name: {
      en: 'Sukanya Samriddhi Yojana (SSY)',
      kn: 'ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಯೋಜನೆ (SSY)',
      hi: 'सुकन्या समृद्धि योजना (SSY)',
    },
    shortTagline: {
      en: 'Government small-savings scheme dedicated to a girl child’s higher education and future financial security.',
      kn: 'ಹೆಣ್ಣು ಮಗುವಿನ ಉನ್ನತ ಶಿಕ್ಷಣ ಮತ್ತು ಭವಿಷ್ಯದ ಭದ್ರತೆಗಾಗಿ ರೂಪಿಸಲಾದ ಸರ್ಕಾರಿ ಸಣ್ಣ ಉಳಿತಾಯ ಯೋಜನೆ.',
      hi: 'बेटी की उच्च शिक्षा और भविष्य की आर्थिक सुरक्षा के लिए समर्पित सरकारी लघु बचत योजना।',
    },
    benefitHighlight: {
      en: '8.2% p.a.* · ₹250–₹1.5L/year · Tax-Free (EEE)',
      kn: '8.2% ವಾರ್ಷಿಕ ಬಡ್ಡಿ* · ₹250–₹1.5 ಲಕ್ಷ/ವರ್ಷ · ತೆರಿಗೆ ಮುಕ್ತ',
      hi: '8.2% सालाना ब्याज* · ₹250–₹1.5 लाख/वर्ष · कर-मुक्त (EEE)',
    },
    introduction: {
      en: 'Launched under the Beti Bachao Beti Padhao campaign, Sukanya Samriddhi Account (SSA/SSY) encourages parents to build a dedicated long-term education and future corpus for their daughter with sovereign backing.',
      kn: 'ಬೇಟಿ ಬಚಾವೋ ಬೇಟಿ ಪಢಾವೋ ಅಭಿಯಾನದಡಿ ಪೋಷಕರು ತಮ್ಮ ಹೆಣ್ಣು ಮಗಳ ಉನ್ನತ ಶಿಕ್ಷಣ ಮತ್ತು ಭವಿಷ್ಯಕ್ಕಾಗಿ ದೀರ್ಘಾವಧಿಯ ಸುರಕ್ಷಿತ ನಿಧಿ ನಿರ್ಮಿಸಲು ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಯೋಜನೆ ನೆರವಾಗುತ್ತದೆ.',
      hi: '"बेटी बचाओ बेटी पढ़ाओ" अभियान के तहत शुरू की गई सुकन्या समृद्धि योजना माता-पिता को सरकारी गारंटी के साथ अपनी बेटी की शिक्षा और भविष्य के लिए दीर्घकालिक बचत करने के लिए प्रोत्साहित करती है।',
    },
    eligibility: {
      en: 'Natural or legal guardian of a resident Indian girl child. Maximum 2 accounts per family (exception allowed for twins/triplets born in the first or second birth).',
      kn: 'ಭಾರತೀಯ ನಿವಾಸಿ ಹೆಣ್ಣು ಮಗುವಿನ ನೈಸರ್ಗಿಕ ಅಥವಾ ಕಾನೂನುಬದ್ಧ ಪೋಷಕರು ಖಾತೆ ತೆರೆಯಬಹುದು. ಒಂದು ಕುಟುಂಬದಲ್ಲಿ ಗರಿಷ್ಠ 2 ಹೆಣ್ಣು ಮಕ್ಕಳಿಗೆ ಮಾತ್ರ ಅವಕಾಶ (ಅವಳಿ ಮಕ್ಕಳಿಗೆ ವಿನಾಯಿತಿ).',
      hi: 'निवासी भारतीय बालिका के माता-पिता या कानूनी अभिभावक। एक परिवार में अधिकतम 2 बेटियों के खाते खोले जा सकते हैं (जुड़वाँ/तिड़वाँ बेटियों के मामले में अपवाद मान्य)।',
    },
    ageLimit: {
      en: 'Girl child must be below 10 years of age at the time of opening the account.',
      kn: 'ಖಾತೆ ತೆರೆಯುವ ಸಮಯದಲ್ಲಿ ಹೆಣ್ಣು ಮಗುವಿನ ವಯಸ್ಸು 10 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ಇರಬೇಕು.',
      hi: 'खाता खोलते समय बालिका की आयु 10 वर्ष से कम होनी चाहिए।',
    },
    benefits: [
      {
        en: 'Current notified interest rate: 8.2% per annum, compounded annually (subject to quarterly review by the Ministry of Finance).',
        kn: 'ಪ್ರಸ್ತುತ ಅಧಿಸೂಚಿತ ಬಡ್ಡಿ ದರ: ವಾರ್ಷಿಕ 8.2%, ವಾರ್ಷಿಕ ಚಕ್ರಬಡ್ಡಿ (ಹಣಕಾಸು ಸಚಿವಾಲಯವು ಪ್ರತಿ ತ್ರೈಮಾಸಿಕಕ್ಕೆ ದರವನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ).',
        hi: 'वर्तमान अधिसूचित ब्याज दर: 8.2% प्रति वर्ष, वार्षिक चक्रवृद्धि (वित्त मंत्रालय द्वारा हर तिमाही समीक्षा के अधीन)।',
      },
      {
        en: 'Up to 50% of the balance at the end of the preceding financial year can be withdrawn for the girl’s higher education after she turns 18 or passes Class 10.',
        kn: 'ಮಗಳಿಗೆ 18 ವರ್ಷ ತುಂಬಿದ ನಂತರ ಅಥವಾ 10ನೇ ತರಗತಿ ಉತ್ತೀರ್ಣರಾದ ನಂತರ ಉನ್ನತ ಶಿಕ್ಷಣಕ್ಕಾಗಿ ಹಿಂದಿನ ವರ್ಷದ ಬ್ಯಾಲೆನ್ಸ್‌ನ 50% ವರೆಗೆ ಹಣ ಹಿಂಪಡೆಯಬಹುದು.',
        hi: 'बेटी के 18 वर्ष के होने या कक्षा 10 पास करने के बाद उच्च शिक्षा के लिए पिछले वर्ष के शेष बैलेंस का 50% तक निकाला जा सकता है।',
      },
      {
        en: 'EEE Tax Status: Contributions qualify for Section 80C deduction (under old tax regime), and both interest and maturity proceeds are exempt from income tax.',
        kn: 'EEE ತೆರಿಗೆ ವಿನಾಯಿತಿ: ಹಳೆ ತೆರಿಗೆ ಪದ್ಧತಿಯಲ್ಲಿ 80C ಕಡಿತ ಲಭ್ಯವಿದ್ದು, ಬಡ್ಡಿ ಮತ್ತು ಪಕ್ವತಾ ಮೊತ್ತವು ಆದಾಯ ತೆರಿಗೆಯಿಂದ ಮುಕ್ತವಾಗಿದೆ.',
        hi: 'EEE कर लाभ: पुरानी कर व्यवस्था में धारा 80C की छूट मिलती है, तथा अर्जित ब्याज और परिपक्वता राशि भी पूरी तरह कर-मुक्त है।',
      },
    ],
    depositOrPremium: {
      en: 'Minimum ₹250 and maximum ₹1,50,000 per financial year (in multiples of ₹50). Deposits are made for up to 15 years from the date of opening; account matures after 21 years.',
      kn: 'ಆರ್ಥಿಕ ವರ್ಷದಲ್ಲಿ ಕನಿಷ್ಠ ₹250 ರಿಂದ ಗರಿಷ್ಠ ₹1,50,000 ವರೆಗೆ ಜಮಾ ಮಾಡಬಹುದು. ಖಾತೆ ತೆರೆದ ದಿನದಿಂದ 15 ವರ್ಷಗಳವರೆಗೆ ಹಣ ಕಟ್ಟಬೇಕು; 21 ವರ್ಷಕ್ಕೆ ಪಕ್ವವಾಗುತ್ತದೆ.',
      hi: 'प्रति वित्तीय वर्ष न्यूनतम ₹250 और अधिकतम ₹1,50,000 (₹50 के गुणकों में)। खाता खोलने से 15 वर्षों तक जमा करना होता है और 21 वर्ष में खाता परिपक्व होता है।',
    },
    documents: [
      {
        en: 'Girl child’s Birth Certificate',
        kn: 'ಹೆಣ್ಣು ಮಗುವಿನ ಜನನ ಪ್ರಮಾಣಪತ್ರ',
        hi: 'बालिका का जन्म प्रमाण पत्र',
      },
      {
        en: 'Parent/Guardian KYC documents (Aadhaar, PAN, Address Proof) and passport photographs',
        kn: 'ಪೋಷಕರ ಆಧಾರ್, ಪ್ಯಾನ್, ವಿಳಾಸ ದಾಖಲೆ ಮತ್ತು ಪಾಸ್‌ಪೋರ್ಟ್ ಭಾವಚಿತ್ರಗಳು',
        hi: 'अभिभावक के KYC दस्तावेज़ (आधार, पैन, पता प्रमाण) और पासपोर्ट फोटो',
      },
    ],
    applicationSteps: [
      {
        en: 'Visit any India Post Office or authorized Public/Private Sector Bank branch.',
        kn: 'ಯಾವುದೇ ಅಂಚೆ ಕಚೇರಿ ಅಥವಾ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ.',
        hi: 'किसी भी भारतीय डाकघर या अधिकृत सरकारी/निजी बैंक शाखा में जाएँ।',
      },
      {
        en: 'Submit the SSY Account Opening Form along with the child’s birth certificate and guardian KYC.',
        kn: 'ಮಗುವಿನ ಜನನ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಪೋಷಕರ ಕೆವೈಸಿ ದಾಖಲೆಗಳೊಂದಿಗೆ SSY ಫಾರ್ಮ್ ಸಲ್ಲಿಸಿ.',
        hi: 'बेटी के जन्म प्रमाण पत्र और अभिभावक के KYC दस्तावेज़ों के साथ SSY खाता खोलने का फॉर्म जमा करें।',
      },
      {
        en: 'Make an initial deposit of at least ₹250 (and deposit at least ₹250 every financial year for 15 years).',
        kn: 'ಕನಿಷ್ಠ ₹250 ಆರಂಭಿಕ ಠೇವಣಿ ಕಟ್ಟಿ ಪಾಸ್‌ಬುಕ್ ಪಡೆಯಿರಿ (ಪ್ರತಿ ವರ್ಷ ಕನಿಷ್ಠ ₹250 ಜಮಾ ಮಾಡಿ).',
        hi: 'कम से कम ₹250 की शुरुआती राशि जमा करें (और 15 वर्षों तक हर वित्तीय वर्ष में कम से कम ₹250 जमा करें)।',
      },
    ],
    whereToApply: {
      en: 'Any India Post Office or authorized Commercial Bank branch.',
      kn: 'ಭಾರತದ ಯಾವುದೇ ಅಂಚೆ ಕಚೇರಿ ಅಥವಾ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಶಾಖೆ.',
      hi: 'कोई भी भारतीय डाकघर या अधिकृत वाणिज्यिक बैंक शाखा।',
    },
    conditionsAndLimitations: [
      {
        en: 'Interest rate (currently 8.2% p.a.) is set by the Government of India on a quarterly basis and may change over the 21-year tenure.',
        kn: 'ಬಡ್ಡಿ ದರವನ್ನು (ಪ್ರಸ್ತುತ 8.2%) ಸರ್ಕಾರವು ಪ್ರತಿ ತ್ರೈಮಾಸಿಕದಲ್ಲಿ ಪರಿಷ್ಕರಿಸುವುದರಿಂದ ಭವಿಷ್ಯದಲ್ಲಿ ಬದಲಾಗಬಹುದು.',
        hi: 'ब्याज दर (वर्तमान में 8.2% सालाना) भारत सरकार द्वारा हर तिमाही तय की जाती है और 21 वर्ष की अवधि में बदल सकती है।',
      },
      {
        en: 'Long lock-in: Full maturity occurs 21 years from account opening (or on marriage after age 18); premature closure is permitted only for specific extreme medical/compassionate grounds after 5 years.',
        kn: '21 ವರ್ಷಗಳ ಲಾಕ್-ಇನ್ ಅವಧಿ ಇರುತ್ತದೆ; 5 ವರ್ಷದ ನಂತರ ತುರ್ತು ವೈದ್ಯಕೀಯ ಕಾರಣಗಳಂತಹ ವಿಶೇಷ ಸಂದರ್ಭಗಳಲ್ಲಿ ಮಾತ್ರ ಅವಧಿಪೂರ್ವ ಮುಚ್ಚಲು ಅವಕಾಶವಿದೆ.',
        hi: 'लंबा लॉक-इन समय: खाता खोलने से 21 वर्ष में पूर्ण परिपक्वता होती है (या 18 की उम्र के बाद विवाह पर); 5 वर्ष बाद केवल गंभीर बीमारी जैसी विशेष परिस्थितियों में ही समय-पूर्व बंद किया जा सकता है।',
      },
      {
        en: 'If ₹250 is not deposited in any financial year, the account becomes irregular and can be revived with a ₹50 default fee per missed year plus minimum ₹250 deposit.',
        kn: 'ಯಾವುದೇ ವರ್ಷ ₹250 ಕಟ್ಟದಿದ್ದರೆ ಖಾತೆ ನಿಷ್ಕ್ರಿಯವಾಗುತ್ತದೆ; ಪ್ರತಿ ಬಾಕಿ ವರ್ಷಕ್ಕೆ ₹50 ದಂಡದೊಂದಿಗೆ ₹250 ಕಟ್ಟಿ ಪುನರುಜ್ಜೀವನಗೊಳಿಸಬೇಕು.',
        hi: 'यदि किसी वित्तीय वर्ष में ₹250 जमा नहीं किए गए, तो खाता अनियमित हो जाता है और प्रत्येक छूटे वर्ष के लिए ₹50 शुल्क व न्यूनतम ₹250 जमा करके चालू किया जा सकता है।',
      },
    ],
    officialWebsiteUrl: 'https://www.nsiindia.gov.in/',
    officialWebsiteLabel: 'nsiindia.gov.in',
    sourceAttribution: {
      en: 'National Savings Institute (nsiindia.gov.in) & India Post (indiapost.gov.in)',
      kn: 'ರಾಷ್ಟ್ರೀಯ ಉಳಿತಾಯ ಸಂಸ್ಥೆ (nsiindia.gov.in) ಮತ್ತು ಭಾರತೀಯ ಅಂಚೆ',
      hi: 'राष्ट्रीय बचत संस्थान (nsiindia.gov.in) और भारतीय डाक',
    },
    lastVerified: {
      en: 'Last verified: November 2026 (*rate reviewed quarterly)',
      kn: 'ಕೊನೆಯದಾಗಿ ಪರಿಶೀಲಿಸಿದ್ದು: ನವೆಂಬರ್ 2026 (*ಬಡ್ಡಿ ದರ ತ್ರೈಮಾಸಿಕ ಪರಿಷ್ಕರಣೆಗೆ ಒಳಪಟ್ಟಿದೆ)',
      hi: 'अंतिम सत्यापन: नवंबर 2026 (*ब्याज दर तिमाही समीक्षा के अधीन)',
    },
  },
  {
    id: 'apy',
    category: 'banking',
    categoryLabel: {
      en: 'Banking & Pension',
      kn: 'ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಪಿಂಚಣಿ',
      hi: 'बैंकिंग और पेंशन',
    },
    name: {
      en: 'Atal Pension Yojana (APY)',
      kn: 'ಅಟಲ್ ಪಿಂಚಣಿ ಯೋಜನೆ (APY)',
      hi: 'अटल पेंशन योजना (APY)',
    },
    shortTagline: {
      en: 'Guaranteed monthly pension scheme from age 60 for workers in the unorganised sector.',
      kn: 'ಅಸಂಘಟಿತ ವಲಯದ ಕಾರ್ಮಿಕರಿಗೆ 60 ವರ್ಷದ ನಂತರ ಖಚಿತ ಮಾಸಿಕ ಪಿಂಚಣಿ ನೀಡುವ ಯೋಜನೆ.',
      hi: 'असंगठित क्षेत्र के कामगारों के लिए 60 वर्ष की आयु के बाद गारंटीकृत मासिक पेंशन योजना।',
    },
    benefitHighlight: {
      en: '₹1,000 – ₹5,000/month Pension from Age 60',
      kn: '60 ವರ್ಷದ ನಂತರ ತಿಂಗಳಿಗೆ ₹1,000 – ₹5,000 ಪಿಂಚಣಿ',
      hi: '60 की उम्र से ₹1,000 – ₹5,000/माह पेंशन',
    },
    introduction: {
      en: 'Administered by the Pension Fund Regulatory and Development Authority (PFRDA), APY helps self-employed individuals, farmers, shop helpers, and informal workers build a guaranteed lifelong monthly pension after turning 60.',
      kn: 'PFRDA ನಿರ್ವಹಿಸುವ ಅಟಲ್ ಪಿಂಚಣಿ ಯೋಜನೆಯು ರೈತರು, ಸಣ್ಣ ವ್ಯಾಪಾರಿಗಳು, ಗೃಹ ಕಾರ್ಮಿಕರು ಮತ್ತು ಸ್ವಯಂ ಉದ್ಯೋಗಿಗಳಿಗೆ ವೃದ್ಧಾಪ್ಯದಲ್ಲಿ (60 ವರ್ಷದ ನಂತರ) ಜೀವನಪರ್ಯಂತ ನಿಶ್ಚಿತ ಮಾಸಿಕ ಪಿಂಚಣಿ ಒದಗಿಸುತ್ತದೆ.',
      hi: 'PFRDA द्वारा संचालित अटल पेंशन योजना (APY) स्वरोजगार करने वालों, किसानों, दुकान कर्मचारियों और असंगठित कामगारों को 60 वर्ष की आयु के बाद जीवनभर पक्की मासिक पेंशन पाने में मदद करती है।',
    },
    eligibility: {
      en: 'Any Indian citizen with a Savings Bank or Post Office savings account who is NOT an income-tax payer (income-tax payers are barred from new APY enrolments effective October 1, 2022).',
      kn: 'ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಉಳಿತಾಯ ಖಾತೆ ಹೊಂದಿರುವ ಮತ್ತು ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿಸದ ಭಾರತೀಯ ನಾಗರಿಕರು (ಅಕ್ಟೋಬರ್ 1, 2022 ರಿಂದ ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರು ಹೊಸದಾಗಿ ಸೇರಲು ಅರ್ಹರಲ್ಲ).',
      hi: 'बचत बैंक या डाकघर बचत खाता रखने वाला कोई भी भारतीय नागरिक जो आयकरदाता न हो (1 अक्टूबर 2022 से आयकरदाताओं के नए APY पंजीकरण पर रोक है)।',
    },
    ageLimit: {
      en: 'Entry age: 18 to 40 years (minimum 20 years of contribution required; pension starts at age 60).',
      kn: 'ಸೇರ್ಪಡೆ ವಯಸ್ಸು: 18 ರಿಂದ 40 ವರ್ಷಗಳು (ಕನಿಷ್ಠ 20 ವರ್ಷ ಕೊಡುಗೆ ಅಗತ್ಯ; 60ನೇ ವಯಸ್ಸಿನಲ್ಲಿ ಪಿಂಚಣಿ ಆರಂಭ).',
      hi: 'प्रवेश आयु: 18 से 40 वर्ष (न्यूनतम 20 वर्षों का योगदान जरूरी; पेंशन 60 वर्ष से शुरू होती है)।',
    },
    benefits: [
      {
        en: 'Guaranteed minimum monthly pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000, or ₹5,000 starting at age 60.',
        kn: '60 ವರ್ಷದ ನಂತರ ತಿಂಗಳಿಗೆ ₹1,000, ₹2,000, ₹3,000, ₹4,000 ಅಥವಾ ₹5,000 ಖಚಿತ ಪಿಂಚಣಿ ಆಯ್ಕೆ.',
        hi: '60 वर्ष की आयु से ₹1,000, ₹2,000, ₹3,000, ₹4,000 या ₹5,000 की न्यूनतम गारंटीकृत मासिक पेंशन।',
      },
      {
        en: 'After the subscriber’s demise, the spouse is entitled to receive the same monthly pension for life.',
        kn: 'ಚಂದಾದಾರರ ನಿಧನದ ನಂತರ ಅವರ ಸಂಗಾತಿಗೆ ಜೀವನಪರ್ಯಂತ ಅದೇ ಮಾಸಿಕ ಪಿಂಚಣಿ ಮುಂದುವರಿಯುತ್ತದೆ.',
        hi: 'सदस्य के निधन के बाद उनके जीवनसाथी को आजीवन वही मासिक पेंशन मिलती रहती है।',
      },
      {
        en: 'After the demise of both subscriber and spouse, the accumulated pension corpus (e.g., ₹1.7 lakh for ₹1,000 pension slab up to ₹8.5 lakh for ₹5,000 pension slab) is returned to the nominee.',
        kn: 'ಚಂದಾದಾರರು ಮತ್ತು ಸಂಗಾತಿ ಇಬ್ಬರ ನಂತರ ಸಂಗ್ರಹವಾದ ಪಿಂಚಣಿ ನಿಧಿಯನ್ನು (₹1.7 ಲಕ್ಷದಿಂದ ₹8.5 ಲಕ್ಷದವರೆಗೆ) ನಾಮಿನಿಗೆ ಹಿಂತಿರುಗಿಸಲಾಗುತ್ತದೆ.',
        hi: 'सदस्य और जीवनसाथी दोनों के बाद, जमा हुई पेंशन राशि (₹1,000 पेंशन के लिए ₹1.7 लाख से लेकर ₹5,000 पेंशन के लिए ₹8.5 लाख तक) नॉमिनी को वापस दे दी जाती है।',
      },
    ],
    depositOrPremium: {
      en: 'Monthly, quarterly, or half-yearly auto-debit contribution based on joining age and chosen pension slab. For example, joining at age 18 requires ₹42/month for ₹1,000 pension or ₹210/month for ₹5,000 pension (higher monthly amount if joining later, e.g. at age 35 or 39).',
      kn: 'ಸೇರುವ ವಯಸ್ಸು ಮತ್ತು ಪಿಂಚಣಿ ಮೊತ್ತಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಮಾಸಿಕ/ತ್ರೈಮಾಸಿಕ ಆಟೋ-ಡೆಬಿಟ್ ಕಂತು ಇರುತ್ತದೆ. ಉದಾ: 18ನೇ ವಯಸ್ಸಿನಲ್ಲಿ ₹1,000 ಪಿಂಚಣಿಗೆ ತಿಂಗಳಿಗೆ ₹42 ಅಥವಾ ₹5,000 ಪಿಂಚಣಿಗೆ ₹210.',
      hi: 'जुड़ने की उम्र और चुनी गई पेंशन राशि के आधार पर मासिक, तिमाही या छमाही ऑटो-डेबिट योगदान। जैसे 18 वर्ष की उम्र में ₹1,000 पेंशन के लिए ₹42/माह या ₹5,000 पेंशन के लिए ₹210/माह।',
    },
    documents: [
      {
        en: 'Active Savings Bank / Post Office Account and Mobile Number',
        kn: 'ಸಕ್ರಿಯ ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿ ಉಳಿತಾಯ ಖಾತೆ ಮತ್ತು ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
        hi: 'चालू बैंक / डाकघर बचत खाता और मोबाइल नंबर',
      },
      {
        en: 'Aadhaar Card and Nominee / Spouse details',
        kn: 'ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಸಂಗಾತಿ/ನಾಮಿನಿ ವಿವರಗಳು',
        hi: 'आधार कार्ड और जीवनसाथी / नॉमिनी का विवरण',
      },
    ],
    applicationSteps: [
      {
        en: 'Visit the bank branch or Post Office where you hold a savings account (or use net banking / eNPS APY portal).',
        kn: 'ನಿಮ್ಮ ಉಳಿತಾಯ ಖಾತೆ ಇರುವ ಬ್ಯಾಂಕ್ ಶಾಖೆ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿಗೆ ಭೇಟಿ ನೀಡಿ (ಅಥವಾ ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಬಳಸಿ).',
        hi: 'जिस बैंक शाखा या डाकघर में आपका बचत खाता है वहाँ जाएँ (या नेट बैंकिंग / eNPS APY पोर्टल का उपयोग करें)।',
      },
      {
        en: 'Submit the APY registration form choosing your pension slab (₹1,000–₹5,000), debit frequency (monthly/quarterly/half-yearly), and nominee.',
        kn: 'ನಿಮ್ಮ ಪಿಂಚಣಿ ಮೊತ್ತ (₹1,000–₹5,000), ಕಂತಿನ ಅವಧಿ ಮತ್ತು ನಾಮಿನಿ ವಿವರಗಳೊಂದಿಗೆ APY ಫಾರ್ಮ್ ಸಲ್ಲಿಸಿ.',
        hi: 'अपना पेंशन स्लैब (₹1,000–₹5,000), किस्त की अवधि और नॉमिनी चुनकर APY पंजीकरण फॉर्म जमा करें।',
      },
      {
        en: 'Maintain adequate savings balance on the scheduled debit date every month and download your PRAN card.',
        kn: 'ಪ್ರತಿ ತಿಂಗಳು ಕಂತು ಕಡಿತವಾಗುವ ದಿನಾಂಕದಂದು ಖಾತೆಯಲ್ಲಿ ಸಾಕಷ್ಟು ಹಣವಿರುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ ಮತ್ತು PRAN ಸಂಖ್ಯೆ ಪಡೆಯಿರಿ.',
        hi: 'हर महीने तय कटौती की तारीख पर खाते में पर्याप्त बैलेंस रखें और अपना PRAN कार्ड डाउनलोड करें।',
      },
    ],
    whereToApply: {
      en: 'Any participating Bank branch, Post Office, Bank Mitra, or bank online portal.',
      kn: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಶಾಖೆ, ಅಂಚೆ ಕಚೇರಿ, ಬ್ಯಾಂಕ್ ಮಿತ್ರ ಅಥವಾ ಬ್ಯಾಂಕ್ ಆನ್‌ಲೈನ್ ಪೋರ್ಟಲ್.',
      hi: 'कोई भी सहभागी बैंक शाखा, डाकघर, बैंक मित्र या बैंक का ऑनलाइन पोर्टल।',
    },
    conditionsAndLimitations: [
      {
        en: 'Income-tax payers (under Income Tax Act) are NOT eligible to join APY on or after October 1, 2022; if enrolled wrongly, the account is liable to closure.',
        kn: 'ಅಕ್ಟೋಬರ್ 1, 2022 ರ ನಂತರ ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿಸುವವರು APY ಗೆ ಸೇರಲು ಅರ್ಹರಲ್ಲ.',
        hi: '1 अक्टूबर 2022 से आयकरदाता APY में शामिल होने के पात्र नहीं हैं; गलत तरीके से जुड़ने पर खाता बंद किया जा सकता है।',
      },
      {
        en: 'Voluntary exit before age 60 is discouraged and permitted only in exceptional circumstances (terminal illness or death), returning only subscriber contributions and net interest.',
        kn: '60 ವರ್ಷಕ್ಕಿಂತ ಮುನ್ನ ಯೋಜನೆಯಿಂದ ಹೊರಬಂದರೆ ಪೂರ್ಣ ಪಿಂಚಣಿ ಲಾಭ ಸಿಗುವುದಿಲ್ಲ; ತುರ್ತು ಅನಾರೋಗ್ಯ/ಮರಣದಂತಹ ವಿಶೇಷ ಸಂದರ್ಭಗಳಲ್ಲಿ ಮಾತ್ರ ಅವಕಾಶವಿದೆ.',
        hi: '60 की उम्र से पहले योजना से बाहर निकलने की अनुमति केवल गंभीर बीमारी या मृत्यु जैसी विशेष स्थितियों में ही होती है।',
      },
    ],
    officialWebsiteUrl: 'https://www.npscra.nsdl.co.in/scheme-details.php',
    officialWebsiteLabel: 'npscra.nsdl.co.in',
    sourceAttribution: {
      en: 'PFRDA (npscra.nsdl.co.in) & Department of Financial Services (financialservices.gov.in)',
      kn: 'PFRDA ಮತ್ತು ಹಣಕಾಸು ಸೇವೆಗಳ ಇಲಾಖೆ (financialservices.gov.in)',
      hi: 'PFRDA (npscra.nsdl.co.in) और वित्तीय सेवाएँ विभाग (financialservices.gov.in)',
    },
    lastVerified: {
      en: 'Last verified: November 2026',
      kn: 'ಕೊನೆಯದಾಗಿ ಪರಿಶೀಲಿಸಿದ್ದು: ನವೆಂಬರ್ 2026',
      hi: 'अंतिम सत्यापन: नवंबर 2026',
    },
  },
  {
    id: 'ppf',
    category: 'savings',
    categoryLabel: {
      en: 'Small Savings',
      kn: 'ಸಣ್ಣ ಉಳಿತಾಯ',
      hi: 'लघु बचत',
    },
    name: {
      en: 'Public Provident Fund (PPF)',
      kn: 'ಸಾರ್ವಜನಿಕ ಭವಿಷ್ಯ ನಿಧಿ (PPF)',
      hi: 'लोक भविष्य निधि (PPF)',
    },
    shortTagline: {
      en: 'Long-term, sovereign-backed 15-year tax-free savings scheme open to all resident Indians.',
      kn: 'ಎಲ್ಲಾ ಭಾರತೀಯ ನಿವಾಸಿಗಳಿಗೆ ಲಭ್ಯವಿರುವ 15 ವರ್ಷಗಳ ಸುರಕ್ಷಿತ, ತೆರಿಗೆ-ಮುಕ್ತ ದೀರ್ಘಾವಧಿ ಉಳಿತಾಯ ಯೋಜನೆ.',
      hi: 'सभी निवासी भारतीयों के लिए उपलब्ध 15 वर्षों की सरकारी गारंटी वाली कर-मुक्त दीर्घकालिक बचत योजना।',
    },
    benefitHighlight: {
      en: '7.1% p.a.* · ₹500–₹1.5L/year · 15-Year Tenure',
      kn: '7.1% ವಾರ್ಷಿಕ ಬಡ್ಡಿ* · ₹500–₹1.5 ಲಕ್ಷ/ವರ್ಷ · 15 ವರ್ಷ ಅವಧಿ',
      hi: '7.1% सालाना ब्याज* · ₹500–₹1.5 लाख/वर्ष · 15 साल अवधि',
    },
    introduction: {
      en: 'The Public Provident Fund (PPF) is a Central Government small-savings scheme ideal for students, self-employed workers, farmers, and salaried citizens looking to build long-term retirement, education, or family wealth safely.',
      kn: 'ಸಾರ್ವಜನಿಕ ಭವಿಷ್ಯ ನಿಧಿ (PPF) ಕೇಂದ್ರ ಸರ್ಕಾರದ ಅತ್ಯಂತ ಸುರಕ್ಷಿತ ದೀರ್ಘಾವಧಿ ಉಳಿತಾಯ ಯೋಜನೆಯಾಗಿದೆ. ನಿವೃತ್ತಿ, ಮಕ್ಕಳ ಶಿಕ್ಷಣ ಅಥವಾ ಕುಟುಂಬದ ಭವಿಷ್ಯಕ್ಕಾಗಿ ಹಣ ಕೂಡಿಡಲು ಇದು ಸೂಕ್ತವಾಗಿದೆ.',
      hi: 'लोक भविष्य निधि (PPF) केंद्र सरकार की सुरक्षित लघु बचत योजना है, जो छात्रों, स्वरोजगार करने वालों, किसानों और नौकरीपेशा लोगों के लिए दीर्घकालिक बचत बनाने का बेहतरीन साधन है।',
    },
    eligibility: {
      en: 'Any resident Indian adult individual (one account per citizen). A guardian can also open one PPF account on behalf of a minor. NRIs cannot open new PPF accounts.',
      kn: 'ಯಾವುದೇ ನಿವಾಸಿ ಭಾರತೀಯ ವಯಸ್ಕರು ಒಂದು PPF ಖಾತೆ ತೆರೆಯಬಹುದು. ಅಪ್ರಾಪ್ತ ಮಕ್ಕಳ ಹೆಸರಿನಲ್ಲಿ ಪೋಷಕರು ಖಾತೆ ತೆರೆಯಬಹುದು (NRI ಗಳಿಗೆ ಹೊಸ ಖಾತೆಗೆ ಅವಕಾಶವಿಲ್ಲ).',
      hi: 'कोई भी निवासी भारतीय वयस्क (प्रति नागरिक एक खाता)। अभिभावक नाबालिग की ओर से भी एक PPF खाता खोल सकते हैं। NRI नया खाता नहीं खोल सकते।',
    },
    ageLimit: {
      en: 'No minimum or maximum age limit (minors through guardian; adults independently).',
      kn: 'ಕನಿಷ್ಠ ಅಥವಾ ಗರಿಷ್ಠ ವಯೋಮಿತಿ ಇಲ್ಲ (ಅಪ್ರಾಪ್ತರಿಗೆ ಪೋಷಕರ ಮೂಲಕ).',
      hi: 'कोई न्यूनतम या अधिकतम आयु सीमा नहीं (नाबालिग अभिभावक के माध्यम से; वयस्क स्वयं)।',
    },
    benefits: [
      {
        en: 'Current notified interest rate: 7.1% per annum, compounded yearly (reviewed quarterly by the Ministry of Finance).',
        kn: 'ಪ್ರಸ್ತುತ ಅಧಿಸೂಚಿತ ಬಡ್ಡಿ ದರ: ವಾರ್ಷಿಕ 7.1%, ವಾರ್ಷಿಕ ಚಕ್ರಬಡ್ಡಿ (ತ್ರೈಮಾಸಿಕ ಪರಿಷ್ಕರಣೆಗೆ ಒಳಪಟ್ಟಿದೆ).',
        hi: 'वर्तमान अधिसूचित ब्याज दर: 7.1% प्रति वर्ष, वार्षिक चक्रवृद्धि (वित्त मंत्रालय द्वारा हर तिमाही समीक्षा के अधीन)।',
      },
      {
        en: 'EEE Tax Status: Eligible for Section 80C deduction (old tax regime), and both annual interest and maturity amount are tax-free.',
        kn: 'EEE ತೆರಿಗೆ ವಿನಾಯಿತಿ: ಠೇವಣಿಗೆ 80C ಕಡಿತ (ಹಳೆ ತೆರಿಗೆ ಪದ್ಧತಿ), ಹಾಗೂ ಬಡ್ಡಿ ಮತ್ತು ಪಕ್ವತಾ ಮೊತ್ತವು ಸಂಪೂರ್ಣ ತೆರಿಗೆ ಮುಕ್ತ.',
        hi: 'EEE कर लाभ: जमा राशि पर धारा 80C की छूट (पुरानी कर व्यवस्था में) तथा सालाना ब्याज और परिपक्वता राशि दोनों कर-मुक्त हैं।',
      },
      {
        en: 'Loan facility available from the 3rd to 6th financial year, and partial withdrawals permitted from the 7th financial year onwards.',
        kn: '3 ರಿಂದ 6ನೇ ಆರ್ಥಿಕ ವರ್ಷದ ನಡುವೆ ಸಾಲ ಸೌಲಭ್ಯ ಹಾಗೂ 7ನೇ ಆರ್ಥಿಕ ವರ್ಷದಿಂದ ಭಾಗಶಃ ಹಣ ಹಿಂಪಡೆಯುವ ಅವಕಾಶ.',
        hi: 'तीसरे से छठे वित्तीय वर्ष तक ऋण सुविधा उपलब्ध है, और सातवें वित्तीय वर्ष से आंशिक निकासी की अनुमति मिलती है।',
      },
      {
        en: 'After 15 full financial years, the account can be extended in blocks of 5 years with or without fresh deposits.',
        kn: '15 ಆರ್ಥಿಕ ವರ್ಷಗಳು ಪೂರ್ಣಗೊಂಡ ನಂತರ 5 ವರ್ಷಗಳ ಬ್ಲಾಕ್‌ಗಳಲ್ಲಿ ಖಾತೆಯನ್ನು ವಿಸ್ತರಿಸಬಹುದು.',
        hi: '15 पूर्ण वित्तीय वर्षों के बाद, खाते को नई जमा के साथ या उसके बिना 5-5 वर्षों के लिए आगे बढ़ाया जा सकता है।',
      },
    ],
    depositOrPremium: {
      en: 'Minimum ₹500 and maximum ₹1,50,000 per financial year (combined total across self and minor accounts). Deposits can be made in lump sum or installments.',
      kn: 'ಒಂದು ಆರ್ಥಿಕ ವರ್ಷದಲ್ಲಿ ಕನಿಷ್ಠ ₹500 ರಿಂದ ಗರಿಷ್ಠ ₹1,50,000 ವರೆಗೆ (ಸ್ವಂತ ಮತ್ತು ಅಪ್ರಾಪ್ತ ಖಾತೆ ಸೇರಿ) ಕಂತುಗಳಲ್ಲಿ ಅಥವಾ ಒಮ್ಮೆಲೇ ಜಮಾ ಮಾಡಬಹುದು.',
      hi: 'प्रति वित्तीय वर्ष न्यूनतम ₹500 और अधिकतम ₹1,50,000 (स्वयं और नाबालिग खाते मिलाकर)। राशि एकमुश्त या किस्तों में जमा की जा सकती है।',
    },
    documents: [
      {
        en: 'Aadhaar Card, PAN Card, and Address Proof',
        kn: 'ಆಧಾರ್ ಕಾರ್ಡ್, ಪ್ಯಾನ್ ಕಾರ್ಡ್ ಮತ್ತು ವಿಳಾಸದ ಪುರಾವೆ',
        hi: 'आधार कार्ड, पैन कार्ड और पता प्रमाण पत्र',
      },
      {
        en: 'Passport-size photograph, PPF Account Opening Form, and Nominee details',
        kn: 'ಪಾಸ್‌ಪೋರ್ಟ್ ಫೋಟೋ, PPF ಖಾತೆ ತೆರೆಯುವ ಫಾರ್ಮ್ ಮತ್ತು ನಾಮಿನಿ ವಿವರ',
        hi: 'पासपोर्ट आकार का फोटो, PPF खाता खोलने का फॉर्म और नॉमिनी विवरण',
      },
    ],
    applicationSteps: [
      {
        en: 'Visit any India Post Office or authorized bank branch (or open online via your bank’s net banking if KYC is already linked).',
        kn: 'ಹತ್ತಿರದ ಅಂಚೆ ಕಚೇರಿ ಅಥವಾ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ (ಅಥವಾ ಬ್ಯಾಂಕಿನ ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಮೂಲಕ ತೆರೆಯಿರಿ).',
        hi: 'किसी भी भारतीय डाकघर या अधिकृत बैंक शाखा में जाएँ (या यदि KYC जुड़ा है तो अपने बैंक के नेट बैंकिंग से ऑनलाइन खोलें)।',
      },
      {
        en: 'Submit the PPF form with PAN, Aadhaar, nominee name, and initial deposit (minimum ₹500).',
        kn: 'ಪ್ಯಾನ್, ಆಧಾರ್, ನಾಮಿನಿ ಹೆಸರು ಮತ್ತು ಕನಿಷ್ಠ ₹500 ಠೇವಣಿಯೊಂದಿಗೆ PPF ಫಾರ್ಮ್ ಸಲ್ಲಿಸಿ.',
        hi: 'PAN, आधार, नॉमिनी नाम और शुरुआती जमा (न्यूनतम ₹500) के साथ PPF फॉर्म जमा करें।',
      },
      {
        en: 'Deposit at least ₹500 in every financial year (preferably before the 5th of the month to maximize monthly interest calculation).',
        kn: 'ಪ್ರತಿ ಆರ್ಥಿಕ ವರ್ಷದಲ್ಲಿ ಕನಿಷ್ಠ ₹500 ಜಮಾ ಮಾಡಿ (ಪ್ರತಿ ತಿಂಗಳ 5ನೇ ತಾರೀಖಿನೊಳಗೆ ಜಮಾ ಮಾಡಿದರೆ ಆ ತಿಂಗಳ ಬಡ್ಡಿ ಸಿಗುತ್ತದೆ).',
        hi: 'हर वित्तीय वर्ष में कम से कम ₹500 जरूर जमा करें (मासिक ब्याज का पूरा लाभ पाने के लिए महीने की 5 तारीख से पहले जमा करना बेहतर रहता है)।',
      },
    ],
    whereToApply: {
      en: 'India Post Offices and authorized Public/Private Sector Banks across India.',
      kn: 'ಭಾರತೀಯ ಅಂಚೆ ಕಚೇರಿಗಳು ಮತ್ತು ಅಧಿಕೃತ ಸಾರ್ವಜನಿಕ/ಖಾಸಗಿ ಬ್ಯಾಂಕ್‌ಗಳು.',
      hi: 'पूरे भारत में भारतीय डाकघर और अधिकृत सरकारी व निजी बैंक।',
    },
    conditionsAndLimitations: [
      {
        en: '15-year lock-in period (counted from the end of the financial year in which the account was opened). Premature closure is permitted only after 5 years for specified emergencies like life-threatening illness or higher education.',
        kn: '15 ವರ್ಷಗಳ ಲಾಕ್-ಇನ್ ಅವಧಿ ಇರುತ್ತದೆ. 5 ವರ್ಷಗಳ ನಂತರ ಗಂಭೀರ ಅನಾರೋಗ್ಯ ಅಥವಾ ಉನ್ನತ ಶಿಕ್ಷಣದಂತಹ ನಿರ್ದಿಷ್ಟ ಕಾರಣಗಳಿಗೆ ಮಾತ್ರ ಅವಧಿಪೂರ್ವ ಮುಚ್ಚಲು ಅವಕಾಶವಿದೆ.',
        hi: '15 वर्ष की लॉक-इन अवधि होती है। 5 वर्षों के बाद गंभीर बीमारी या उच्च शिक्षा जैसी विशेष आपात स्थितियों में ही समय से पहले खाता बंद करने की अनुमति मिलती है।',
      },
      {
        en: 'Failing to deposit at least ₹500 in a financial year makes the account discontinued; revival requires ₹50 penalty per defaulted year plus ₹500 arrears per year.',
        kn: 'ವರ್ಷಕ್ಕೆ ಕನಿಷ್ಠ ₹500 ಜಮಾ ಮಾಡದಿದ್ದರೆ ಖಾತೆ ನಿಷ್ಕ್ರಿಯವಾಗುತ್ತದೆ; ಪುನರುಜ್ಜೀವನಕ್ಕೆ ಪ್ರತಿ ವರ್ಷಕ್ಕೆ ₹50 ದಂಡ ಮತ್ತು ₹500 ಬಾಕಿ ಪಾವತಿಸಬೇಕು.',
        hi: 'किसी वित्तीय वर्ष में कम से कम ₹500 जमा न करने पर खाता बंद (Discontinued) हो जाता है; पुनः चालू करने के लिए हर छूटे वर्ष पर ₹50 जुर्माना और ₹500 जमा देने होते हैं।',
      },
      {
        en: 'Interest rate (currently 7.1% p.a.) is reviewed quarterly by the Central Government and is not permanently fixed for 15 years.',
        kn: 'ಬಡ್ಡಿ ದರ (ಪ್ರಸ್ತುತ 7.1%) ತ್ರೈಮಾಸಿಕವಾಗಿ ಪರಿಷ್ಕರಿಸಲ್ಪಡುವುದರಿಂದ 15 ವರ್ಷಗಳವರೆಗೆ ಒಂದೇ ದರ ಸ್ಥಿರವಾಗಿರುವುದಿಲ್ಲ.',
        hi: 'ब्याज दर (वर्तमान में 7.1% सालाना) केंद्र सरकार द्वारा हर तिमाही में बदली जा सकती है, यह पूरे 15 सालों के लिए स्थायी नहीं होती।',
      },
    ],
    officialWebsiteUrl: 'https://www.nsiindia.gov.in/',
    officialWebsiteLabel: 'nsiindia.gov.in',
    sourceAttribution: {
      en: 'National Savings Institute (nsiindia.gov.in) & India Post (indiapost.gov.in)',
      kn: 'ರಾಷ್ಟ್ರೀಯ ಉಳಿತಾಯ ಸಂಸ್ಥೆ (nsiindia.gov.in) ಮತ್ತು ಭಾರತೀಯ ಅಂಚೆ',
      hi: 'राष्ट्रीय बचत संस्थान (nsiindia.gov.in) और भारतीय डाक',
    },
    lastVerified: {
      en: 'Last verified: November 2026 (*rate reviewed quarterly)',
      kn: 'ಕೊನೆಯದಾಗಿ ಪರಿಶೀಲಿಸಿದ್ದು: ನವೆಂಬರ್ 2026 (*ಬಡ್ಡಿ ದರ ತ್ರೈಮಾಸಿಕ ಪರಿಷ್ಕರಣೆಗೆ ಒಳಪಟ್ಟಿದೆ)',
      hi: 'अंतिम सत्यापन: नवंबर 2026 (*ब्याज दर तिमाही समीक्षा के अधीन)',
    },
  },
  {
    id: 'pmfby',
    category: 'rural',
    categoryLabel: {
      en: 'Farmers & Rural',
      kn: 'ರೈತರು ಮತ್ತು ಗ್ರಾಮೀಣ',
      hi: 'किसान और ग्रामीण',
    },
    name: {
      en: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ (PMFBY)',
      hi: 'प्रधानमंत्री फसल बीमा योजना (PMFBY)',
    },
    shortTagline: {
      en: 'Low-premium crop insurance protecting farmers against natural calamities, pests, and unseasonal rain.',
      kn: 'ಪ್ರಕೃತಿ ವಿಕೋಪ, ಕೀಟಬಾಧೆ ಮತ್ತು ಅಕಾಲಿಕ ಮಳೆಯಿಂದಾಗುವ ಬೆಳೆ ನಷ್ಟಕ್ಕೆ ರೈತರಿಗೆ ಕಡಿಮೆ ದರದ ವಿಮೆ.',
      hi: 'प्राकृतिक आपदाओं, कीटों और बेमौसम बारिश से किसानों की फसल की सुरक्षा करने वाला कम प्रीमियम बीमा।',
    },
    benefitHighlight: {
      en: '2% Kharif · 1.5% Rabi · 5% Commercial Farmer Share',
      kn: 'ಖರೀಫ್ 2% · ರಬಿ 1.5% · ವಾಣಿಜ್ಯ ಬೆಳೆ 5% ಪ್ರೀಮಿಯಂ',
      hi: 'खरीफ 2% · रबी 1.5% · वाणिज्यिक फसल 5% किसान हिस्सा',
    },
    introduction: {
      en: 'PMFBY provides comprehensive crop insurance coverage from pre-sowing to post-harvest stages so farmers do not fall into debt after drought, floods, hailstorms, or pest attacks.',
      kn: 'ಬರಗಾಲ, ಪ್ರವಾಹ, ಆಲಿಕಲ್ಲು ಮಳೆ ಅಥವಾ ಕೀಟಬಾಧೆಯಿಂದ ಬೆಳೆ ನಷ್ಟವಾದಾಗ ರೈತರು ಸಾಲದ ಸುಳಿಗೆ ಸಿಲುಕದಂತೆ ತಡೆಯಲು PMFBY ಬೆಳೆ ವಿಮಾ ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ.',
      hi: 'PMFBY बुवाई से लेकर कटाई के बाद तक फसल बीमा सुरक्षा देती है ताकि सूखा, बाढ़, ओलावृष्टि या कीट प्रकोप से नुकसान होने पर किसान कर्ज के जाल में न फँसें।',
    },
    eligibility: {
      en: 'All farmers including sharecroppers and tenant farmers growing notified crops in notified areas (voluntary for both loanee and non-loanee farmers).',
      kn: 'ಅಧಿಸೂಚಿತ ಪ್ರದೇಶಗಳಲ್ಲಿ ಅಧಿಸೂಚಿತ ಬೆಳೆ ಬೆಳೆಯುವ ಎಲ್ಲಾ ರೈತರು, ಪಾಲುದಾರ ರೈತರು ಮತ್ತು ಗೇಣಿ ರೈತರು.',
      hi: 'अधिसूचित क्षेत्रों में अधिसूचित फसलें उगाने वाले सभी किसान, बटाईदार और किरायेदार किसान (ऋणी और गैर-ऋणी दोनों के लिए स्वैच्छिक)।',
    },
    ageLimit: {
      en: 'All adult farmers / landholders / cultivators as per state land & KYC records.',
      kn: 'ರಾಜ್ಯದ ಭೂ ಮತ್ತು ಕೆವೈಸಿ ದಾಖಲೆಗಳ ಪ್ರಕಾರ ಎಲ್ಲಾ ಅರ್ಹ ವಯಸ್ಕ ರೈತರು.',
      hi: 'राज्य के भूमि व KYC रिकॉर्ड के अनुसार सभी पात्र वयस्क किसान और काश्तकार।',
    },
    benefits: [
      {
        en: 'Farmers pay capped low premiums: 2% of sum insured for Kharif food/oilseed crops, 1.5% for Rabi crops, and 5% for annual commercial/horticultural crops; the remaining actuarial premium is subsidized by Central and State Governments.',
        kn: 'ರೈತರು ಖರೀಫ್ ಬೆಳೆಗೆ 2%, ರಬಿ ಬೆಳೆಗೆ 1.5% ಮತ್ತು ವಾಣಿಜ್ಯ/ತೋಟಗಾರಿಕೆ ಬೆಳೆಗೆ 5% ಪ್ರೀಮಿಯಂ ಮಾತ್ರ ಪಾವತಿಸುತ್ತಾರೆ; ಉಳಿದ ಹಣವನ್ನು ಸರ್ಕಾರ ಭರಿಸುತ್ತದೆ.',
        hi: 'किसानों को बहुत कम प्रीमियम देना होता है: खरीफ के लिए 2%, रबी के लिए 1.5% और वाणिज्यिक/बागवानी फसलों के लिए 5%; बाकी प्रीमियम केंद्र और राज्य सरकारें वहन करती हैं।',
      },
      {
        en: 'Covers prevented sowing, mid-season adversity, standing crop yield loss, localized hailstorm/landslide, and post-harvest cyclone/unseasonal rain up to 14 days.',
        kn: 'ಬಿತ್ತನೆ ವೈಫಲ್ಯ, ಬೆಳೆ ನಷ್ಟ, ಆಲಿಕಲ್ಲು ಮಳೆ ಮತ್ತು ಕೊಯ್ಲಿನ ನಂತರ 14 ದಿನಗಳವರೆಗೆ ಒಣಗಲು ಬಿಟ್ಟ ಬೆಳೆಗೆ ಮಳೆ ಹಾನಿಯಾದರೂ ಪರಿಹಾರ ಲಭ್ಯ.',
        hi: 'बुवाई न हो पाने, खड़ी फसल में नुकसान, ओलावृष्टि/भूस्खलन तथा कटाई के बाद 14 दिनों तक खेत में सूखने रखी फसल के नुकसान पर भी भरपाई मिलती है।',
      },
    ],
    depositOrPremium: {
      en: '2% (Kharif), 1.5% (Rabi), or 5% (Commercial/Horticulture) of the notified Scale of Finance / Sum Insured per hectare.',
      kn: 'ವಿಮಾ ಮೊತ್ತದ 2% (ಖರೀಫ್), 1.5% (ರಬಿ) ಅಥವಾ 5% (ವಾಣಿಜ್ಯ ಬೆಳೆ).',
      hi: 'बीमा राशि का 2% (खरीफ), 1.5% (रबी) या 5% (वाणिज्यिक/बागवानी फसल)।',
    },
    documents: [
      {
        en: 'Land Record (RTC / Pahani) or registered Tenancy/Sharecropping agreement, Aadhaar Card, Bank Passbook, and Sowing Certificate',
        kn: 'ಪಹಣಿ (RTC) ಅಥವಾ ಗೇಣಿ ಒಪ್ಪಂದ ಪತ್ರ, ಆಧಾರ್ ಕಾರ್ಡ್, ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಮತ್ತು ಬಿತ್ತನೆ ಪ್ರಮಾಣಪತ್ರ',
        hi: 'भूमि रिकॉर्ड (खतौनी/RTC/पट्टेदारी प्रमाण), आधार कार्ड, बैंक पासबुक और बुवाई प्रमाणपत्र',
      },
    ],
    applicationSteps: [
      {
        en: 'Check notified crops and seasonal cut-off dates on pmfby.gov.in or at your local Raitha Samparka Kendra.',
        kn: 'ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ ಅಥವಾ pmfby.gov.in ನಲ್ಲಿ ಅಧಿಸೂಚಿತ ಬೆಳೆ ಮತ್ತು ಕೊನೆಯ ದಿನಾಂಕ ಪರಿಶೀಲಿಸಿ.',
        hi: 'pmfby.gov.in या अपने स्थानीय कृषि सेवा केंद्र पर अधिसूचित फसलों और अंतिम तारीख की जाँच करें।',
      },
      {
        en: 'Apply through your Cooperative/Rural Bank, Common Service Centre (CSC / Grama One), or the PMFBY portal before the cut-off date.',
        kn: 'ಸಹಕಾರಿ ಬ್ಯಾಂಕ್, ಗ್ರಾಮ ಒನ್ / ಸಿಎಸ್‌ಸಿ ಕೇಂದ್ರ ಅಥವಾ PMFBY ಪೋರ್ಟಲ್ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        hi: 'अंतिम तारीख से पहले अपने सहकारी/ग्रामीण बैंक, CSC केंद्र या PMFBY पोर्टल से आवेदन करें।',
      },
      {
        en: 'Report any localized crop damage within 72 hours via the Crop Insurance App or toll-free helpline 14447.',
        kn: 'ಬೆಳೆ ಹಾನಿಯಾದ 72 ಗಂಟೆಗಳ ಒಳಗೆ ಕ್ರಾಪ್ ಇನ್ಶುರೆನ್ಸ್ ಆ್ಯಪ್ ಅಥವಾ ಸಹಾಯವಾಣಿ 14447 ಮೂಲಕ ಮಾಹಿತಿ ನೀಡಿ.',
        hi: 'किसी भी स्थानीय फसल नुकसान की सूचना 72 घंटे के भीतर क्रॉप इंश्योरेंस ऐप या टोल-फ्री हेल्पलाइन 14447 पर दें।',
      },
    ],
    whereToApply: {
      en: 'Cooperative / Commercial Banks, CSC / Grama One centers, or pmfby.gov.in.',
      kn: 'ಸಹಕಾರಿ/ಗ್ರಾಮೀಣ ಬ್ಯಾಂಕ್, ಸಿಎಸ್‌ಸಿ / ಗ್ರಾಮ ಒನ್ ಕೇಂದ್ರ ಅಥವಾ pmfby.gov.in.',
      hi: 'सहकारी / वाणिज्यिक बैंक, CSC केंद्र या pmfby.gov.in पोर्टल।',
    },
    conditionsAndLimitations: [
      {
        en: 'Must enroll strictly before the seasonal cut-off date; crop loss claims must be reported within 72 hours for localized calamities.',
        kn: 'ನಿಗದಿತ ಕೊನೆಯ ದಿನಾಂಕದೊಳಗೆ ನೋಂದಣಿ ಕಡ್ಡಾಯ; ಪ್ರಕೃತಿ ವಿಕೋಪದ ನಷ್ಟವನ್ನು 72 ಗಂಟೆಯೊಳಗೆ ವರದಿ ಮಾಡಬೇಕು.',
        hi: 'मौसम की तय अंतिम तारीख से पहले पंजीकरण अनिवार्य है; आपदा से फसल नुकसान की सूचना 72 घंटे के भीतर देनी होती है।',
      },
    ],
    officialWebsiteUrl: 'https://pmfby.gov.in/',
    officialWebsiteLabel: 'pmfby.gov.in',
    sourceAttribution: {
      en: 'Ministry of Agriculture & Farmers Welfare (pmfby.gov.in)',
      kn: 'ಕೃಷಿ ಮತ್ತು ರೈತರ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ (pmfby.gov.in)',
      hi: 'कृषि एवं किसान कल्याण मंत्रालय (pmfby.gov.in)',
    },
    lastVerified: {
      en: 'Last verified: November 2026',
      kn: 'ಕೊನೆಯದಾಗಿ ಪರಿಶೀಲಿಸಿದ್ದು: ನವೆಂಬರ್ 2026',
      hi: 'अंतिम सत्यापन: नवंबर 2026',
    },
  },
];
