import { Language } from '../types';

export const UI_TEXT = {
  brandName: {
    en: 'ArthaMitra',
    kn: 'ಅರ್ಥಮಿತ್ರ',
    hi: 'अर्थमित्र',
  },
  brandSubtitle: {
    en: 'Financial Literacy Awareness Platform',
    kn: 'ಆರ್ಥಿಕ ಸಾಕ್ಷರತಾ ಜಾಗೃತಿ ವೇದಿಕೆ',
    hi: 'वित्तीय साक्षरता जागरूकता मंच',
  },
  nav: {
    home: { en: 'Home', kn: 'ಮುಖಪುಟ', hi: 'होम' },
    learn: { en: 'Learn', kn: 'ಕಲಿಕೆ', hi: 'सीखें' },
    tools: { en: 'Tools', kn: 'ಸಾಧನಗಳು', hi: 'उपकरण' },
    schemesSafety: {
      en: 'Schemes & Safety',
      kn: 'ಯೋಜನೆ ಮತ್ತು ಸುರಕ್ಷತೆ',
      hi: 'योजनाएँ व सुरक्षा',
    },
    progress: { en: 'Progress', kn: 'ಪ್ರಗತಿ', hi: 'प्रगति' },
  },
  subnav: {
    education: { en: 'Financial Lessons', kn: 'ಆರ್ಥಿಕ ಪಾಠಗಳು', hi: 'वित्तीय पाठ' },
    quiz: { en: 'Interactive Quizzes', kn: 'ರಸಪ್ರಶ್ನೆಗಳು', hi: 'इंटरैक्टिव क्विज़' },
    calculators: {
      en: 'Savings & Interest Calculators',
      kn: 'ಉಳಿತಾಯ ಮತ್ತು ಬಡ್ಡಿ ಕ್ಯಾಲ್ಕುಲೇಟರ್',
      hi: 'बचत और ब्याज कैलकुलेटर',
    },
    budget: {
      en: 'Budget & Expense Tracker',
      kn: 'ಮಾಸಿಕ ಬಜೆಟ್ ಮತ್ತು ವೆಚ್ಚ ಟ್ರ್ಯಾಕರ್',
      hi: 'बजट और खर्च ट्रैकर',
    },
    schemes: {
      en: 'Government Schemes',
      kn: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
      hi: 'सरकारी योजनाएँ',
    },
    safety: {
      en: 'UPI & Banking Safety',
      kn: 'ಯುಪಿಐ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್ ಸುರಕ್ಷತೆ',
      hi: 'UPI और बैंकिंग सुरक्षा',
    },
  },
  languageToggle: {
    switchToKn: 'ಕನ್ನಡ',
    switchToEn: 'English',
    switchToHi: 'हिन्दी',
    ariaLabel: {
      en: 'Select language',
      kn: 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      hi: 'भाषा चुनें',
    },
  },
  home: {
    kicker: {
      en: 'India Financial Literacy Initiative · English, Kannada & Hindi',
      kn: 'ಭಾರತೀಯ ಆರ್ಥಿಕ ಸಾಕ್ಷರತಾ ಅಭಿಯಾನ · ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಹಿಂದಿ',
      hi: 'भारतीय वित्तीय साक्षरता पहल · हिन्दी, कन्नड़ और अंग्रेज़ी',
    },
    heroTitle: {
      en: 'Practical money skills for every student, farmer, and family.',
      kn: 'ಪ್ರತಿಯೊಬ್ಬ ವಿದ್ಯಾರ್ಥಿ, ರೈತ ಮತ್ತು ಕುಟುಂಬಕ್ಕೂ ಸರಳ ಹಾಗೂ ಉಪಯುಕ್ತ ಹಣಕಾಸು ಜ್ಞಾನ.',
      hi: 'हर छात्र, किसान और परिवार के लिए सरल और उपयोगी पैसों की समझ।',
    },
    heroSubtitle: {
      en: 'Understand savings, banking, loans, Indian government schemes, monthly budgeting in ₹, and digital payment safety in clear everyday language.',
      kn: 'ಉಳಿತಾಯ, ಬ್ಯಾಂಕಿಂಗ್, ಸಾಲ, ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ರೂಪಾಯಿ (₹) ಲೆಕ್ಕದಲ್ಲಿ ಮಾಸಿಕ ಬಜೆಟ್ ಮತ್ತು ಡಿಜಿಟಲ್ ಪಾವತಿ ಸುರಕ್ಷತೆಯನ್ನು ಸುಲಭವಾಗಿ ಕಲಿಯಿರಿ.',
      hi: 'बचत, बैंकिंग, कर्ज, भारतीय सरकारी योजनाओं, ₹ में मासिक बजट और डिजिटल भुगतान सुरक्षा को सरल रोज़मर्रा की भाषा में समझें।',
    },
    primaryCta: {
      en: 'Start Learning',
      kn: 'ಕಲಿಕೆ ಆರಂಭಿಸಿ',
      hi: 'सीखना शुरू करें',
    },
    secondaryCta: {
      en: 'Open Budget Planner',
      kn: 'ಬಜೆಟ್ ಯೋಜಕ ತೆರೆಯಿರಿ',
      hi: 'बजट प्लानर खोलें',
    },
    stats: [
      {
        value: '19',
        label: {
          en: 'Guided Money Lessons',
          kn: 'ಮಾರ್ಗದರ್ಶಿತ ಹಣಕಾಸು ಪಾಠಗಳು',
          hi: 'सरल वित्तीय पाठ',
        },
      },
      {
        value: '21',
        label: {
          en: 'Practice Quiz Questions',
          kn: 'ಅಭ್ಯಾಸ ರಸಪ್ರಶ್ನೆಗಳು',
          hi: 'अभ्यास क्विज़ प्रश्न',
        },
      },
      {
        value: '8',
        label: {
          en: 'Govt Schemes Covered',
          kn: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಮಾಹಿತಿ',
          hi: 'सरकारी योजनाओं की जानकारी',
        },
      },
      {
        value: '1930',
        label: {
          en: 'Cyber Fraud Helpline',
          kn: 'ಸೈಬರ್ ವಂಚನೆ ಸಹಾಯವಾಣಿ',
          hi: 'साइबर धोखाधड़ी हेल्पलाइन',
        },
      },
    ],
    modulesHeading: {
      en: 'Explore every tool in one place',
      kn: 'ಎಲ್ಲಾ ಹಣಕಾಸು ಸಾಧನಗಳನ್ನು ಒಂದೇ ಕಡೆ ಪಡೆಯಿರಿ',
      hi: 'सभी वित्तीय उपकरण एक ही जगह पाएँ',
    },
    modulesSubheading: {
      en: 'Step-by-step lessons, calculators in ₹, budget tracking, and fraud protection built for beginners.',
      kn: 'ಆರಂಭಿಕರಿಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ಪಾಠಗಳು, ₹ ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ಗಳು, ವೆಚ್ಚ ದಾಖಲೆ ಮತ್ತು ವಂಚನೆ ತಡೆ ಮಾಹಿತಿ.',
      hi: 'शुरुआती लोगों के लिए आसान पाठ, ₹ में कैलकुलेटर, बजट ट्रैकिंग और धोखाधड़ी से बचाव की जानकारी।',
    },
    cards: {
      education: {
        meta: {
          en: '4 Categories · 19 Guided Lessons',
          kn: '4 ವಿಭಾಗಗಳು · 19 ಮಾರ್ಗದರ್ಶಿತ ಪಾಠಗಳು',
          hi: '4 श्रेणियाँ · 19 आसान पाठ',
        },
        title: {
          en: 'Financial Learning Module',
          kn: 'ಆರ್ಥಿಕ ಕಲಿಕಾ ವಿಭಾಗ',
          hi: 'वित्तीय शिक्षा मॉड्यूल',
        },
        desc: {
          en: 'Explore Savings & Banking, Budget Management, Digital Payment Safety, and Loans & Insurance with quizzes.',
          kn: 'ಉಳಿತಾಯ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್, ಬಜೆಟ್ ನಿರ್ವಹಣೆ, ಡಿಜಿಟಲ್ ಪಾವತಿ ಸುರಕ್ಷತೆ ಹಾಗೂ ಸಾಲ ಮತ್ತು ವಿಮೆಯನ್ನು ರಸಪ್ರಶ್ನೆಗಳೊಂದಿಗೆ ಕಲಿಯಿರಿ.',
          hi: 'बचत और बैंकिंग, बजट प्रबंधन, डिजिटल भुगतान सुरक्षा और कर्ज व बीमा को क्विज़ के साथ सीखें।',
        },
        action: { en: 'Explore Lessons', kn: 'ಪಾಠಗಳನ್ನು ಓದಿ', hi: 'पाठ पढ़ें' },
      },
      quiz: {
        meta: {
          en: 'Instant Explanations · Score Tracking',
          kn: 'ತಕ್ಷಣದ ವಿವರಣೆ · ಅಂಕ ದಾಖಲೆ',
          hi: 'तुरंत व्याख्या · स्कोर ट्रैकिंग',
        },
        title: {
          en: 'Interactive Literacy Quizzes',
          kn: 'ಸಂವಾದಾತ್ಮಕ ರಸಪ್ರಶ್ನೆಗಳು',
          hi: 'इंटरैक्टिव साक्षरता क्विज़',
        },
        desc: {
          en: 'Test your knowledge across banking, loans, and UPI safety with clear answers in English, Kannada, and Hindi.',
          kn: 'ಬ್ಯಾಂಕಿಂಗ್, ಸಾಲ ಮತ್ತು ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆ ಕುರಿತು ನಿಮ್ಮ ಜ್ಞಾನವನ್ನು ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಹಿಂದಿಯಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ.',
          hi: 'बैंकिंग, कर्ज और UPI सुरक्षा से जुड़े अपने ज्ञान को हिन्दी, कन्नड़ और अंग्रेज़ी में परखें।',
        },
        action: { en: 'Take a Quiz', kn: 'ರಸಪ್ರಶ್ನೆ ಆಡಿ', hi: 'क्विज़ खेलें' },
      },
      calculators: {
        meta: {
          en: 'Savings Goal · Simple Interest',
          kn: 'ಉಳಿತಾಯ ಗುರಿ · ಸರಳ ಬಡ್ಡಿ',
          hi: 'बचत लक्ष्य · साधारण ब्याज',
        },
        title: {
          en: 'Rupee Savings & Interest Calculators',
          kn: 'ಉಳಿತಾಯ ಮತ್ತು ಬಡ್ಡಿ ಕ್ಯಾಲ್ಕುಲೇಟರ್',
          hi: 'रुपये बचत और ब्याज कैलकुलेटर',
        },
        desc: {
          en: 'See how ₹500 or ₹2,000 saved monthly grows over time, and compare bank interest against local moneylenders.',
          kn: 'ತಿಂಗಳಿಗೆ ₹500 ಅಥವಾ ₹2,000 ಉಳಿಸಿದರೆ ಎಷ್ಟು ಬೆಳೆಯುತ್ತದೆ ಮತ್ತು ಬ್ಯಾಂಕ್ ಬಡ್ಡಿ ವ್ಯತ್ಯಾಸವನ್ನು ಲೆಕ್ಕ ಹಾಕಿ.',
          hi: 'देखें कि हर महीने ₹500 या ₹2,000 बचाने पर रकम कैसे बढ़ती है और बैंक ब्याज की तुलना करें।',
        },
        action: {
          en: 'Open Calculators',
          kn: 'ಲೆಕ್ಕಾಚಾರ ಮಾಡಿ',
          hi: 'कैलकुलेटर खोलें',
        },
      },
      budget: {
        meta: {
          en: '50-30-20 Planner · Expense Ledger',
          kn: '50-30-20 ನಿಯಮ · ವೆಚ್ಚ ಪಟ್ಟಿ',
          hi: '50-30-20 नियम · खर्च खाता',
        },
        title: {
          en: 'Monthly Budget & Expense Tracker',
          kn: 'ಮಾಸಿಕ ಬಜೆಟ್ ಮತ್ತು ವೆಚ್ಚ ಟ್ರ್ಯಾಕರ್',
          hi: 'मासिक बजट और खर्च ट्रैकर',
        },
        desc: {
          en: 'Enter monthly income, categorize daily expenses into Needs, Wants, and Savings, and track remaining balance.',
          kn: 'ನಿಮ್ಮ ಮಾಸಿಕ ಆದಾಯ ನಮೂದಿಸಿ, ದೈನಂದಿನ ವೆಚ್ಚಗಳನ್ನು ದಾಖಲಿಸಿ ಮತ್ತು ಉಳಿತಾಯದ ಗುರಿಯನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಿ.',
          hi: 'अपनी मासिक आय दर्ज करें, रोज़ के खर्चों को ज़रूरत, इच्छा और बचत में बाँटें और शेष राशि देखें।',
        },
        action: { en: 'Track Expenses', kn: 'ವೆಚ್ಚ ದಾಖಲಿಸಿ', hi: 'खर्च दर्ज करें' },
      },
      schemes: {
        meta: {
          en: 'PMJDY · PMSBY · SSY · APY · PPF · PMFBY',
          kn: 'ಜನ ಧನ್ · ಸುರಕ್ಷಾ ವಿಮೆ · ಸುಕನ್ಯಾ · ಪಿಂಚಣಿ · ಬೆಳೆ ವಿಮೆ',
          hi: 'जन धन · सुरक्षा बीमा · सुकन्या · अटल पेंशन · फसल बीमा',
        },
        title: {
          en: 'Government Financial Schemes',
          kn: 'ಸರ್ಕಾರಿ ಆರ್ಥಿಕ ಯೋಜನೆಗಳು',
          hi: 'सरकारी वित्तीय योजनाएँ',
        },
        desc: {
          en: 'Clear eligibility criteria, annual benefits, required documents, and application steps for key central welfare schemes.',
          kn: 'ಅರ್ಹತೆ, ಲಾಭಗಳು, ಅಗತ್ಯ ದಾಖಲೆಗಳು ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನದ ಸಂಪೂರ್ಣ ಮಾಹಿತಿ.',
          hi: 'प्रमुख सरकारी योजनाओं की पात्रता, लाभ, ज़रूरी दस्तावेज़ और आवेदन करने की आसान जानकारी।',
        },
        action: { en: 'View Schemes', kn: 'ಯೋಜನೆಗಳನ್ನು ನೋಡಿ', hi: 'योजनाएँ देखें' },
      },
      safety: {
        meta: {
          en: 'UPI PIN · OTP Scams · Helpline 1930',
          kn: 'ಯುಪಿಐ ಪಿನ್ · ಓಟಿಪಿ ವಂಚನೆ · ಸಹಾಯವಾಣಿ 1930',
          hi: 'UPI पिन · OTP धोखाधड़ी · हेल्पलाइन 1930',
        },
        title: {
          en: 'Digital Safety & Scam Simulator',
          kn: 'ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆ ಮತ್ತು ವಂಚನೆ ಪರೀಕ್ಷೆ',
          hi: 'डिजिटल सुरक्षा और ठगी अभ्यास',
        },
        desc: {
          en: 'Practice spotting fake lottery SMS, QR receive scams, and KYC fraud before they affect your bank account.',
          kn: 'ನಕಲಿ ಲಾಟರಿ ಸಂದೇಶ, ಕ್ಯೂಆರ್ ಕೋಡ್ ಮತ್ತು ಕೆವೈಸಿ ವಂಚನೆಗಳನ್ನು ಗುರುತಿಸುವುದನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ.',
          hi: 'नकली लॉटरी संदेश, QR कोड ठगी और KYC धोखाधड़ी को पहचानने का अभ्यास करें।',
        },
        action: { en: 'Practice Safety', kn: 'ಸುರಕ್ಷತೆ ಅಭ್ಯಾಸ', hi: 'सुरक्षा अभ्यास' },
      },
    },
    spotlightSchemes: {
      heading: {
        en: 'Built for rural households, students, and small earners',
        kn: 'ಗ್ರಾಮೀಣ ಕುಟುಂಬಗಳು, ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಸಣ್ಣ ಉದ್ಯಮಿಗಳಿಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ',
        hi: 'ग्रामीण परिवारों, छात्रों और छोटे कामगारों के लिए तैयार',
      },
      body: {
        en: 'Whether opening a zero-balance Jan Dhan account, comparing a crop loan interest rate, or managing hostel pocket money, ArthaMitra translates complex financial terms into plain, actionable guidance.',
        kn: 'ಶೂನ್ಯ ಬ್ಯಾಲೆನ್ಸ್ ಜನ ಧನ್ ಖಾತೆ ತೆರೆಯುವುದರಿಂದ ಹಿಡಿದು ಬೆಳೆ ಸಾಲದ ಬಡ್ಡಿ ಹೋಲಿಕೆ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿಗಳ ಹಾಸ್ಟೆಲ್ ವೆಚ್ಚ ನಿರ್ವಹಣೆಯವರೆಗೆ ಪ್ರತಿಯೊಂದು ವಿಷಯವನ್ನೂ ಸರಳವಾಗಿ ವಿವರಿಸಲಾಗಿದೆ.',
        hi: 'चाहे ज़ीरो-बैलेंस जन धन खाता खोलना हो, फसल ऋण की ब्याज दर समझनी हो या हॉस्टल के पॉकेट मनी का हिसाब रखना हो—अर्थमित्र हर वित्तीय बात को सरल भाषा में समझाता है।',
      },
      cta: {
        en: 'View Learning Progress',
        kn: 'ನಿಮ್ಮ ಕಲಿಕಾ ಪ್ರಗತಿ ನೋಡಿ',
        hi: 'सीखने की प्रगति देखें',
      },
    },
  },
  education: {
    heading: {
      en: 'Financial Learning Module',
      kn: 'ಆರ್ಥಿಕ ಕಲಿಕಾ ವಿಭಾಗ',
      hi: 'वित्तीय शिक्षा मॉड्यूल',
    },
    subheading: {
      en: 'Explore 4 core categories with simple English, Kannada, and Hindi explanations, ₹ examples, and short quizzes.',
      kn: 'ಸರಳ ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಹಿಂದಿ ವಿವರಣೆ, ₹ ಉದಾಹರಣೆಗಳು ಮತ್ತು ಕಿರು ರಸಪ್ರಶ್ನೆಗಳೊಂದಿಗೆ 4 ಮುಖ್ಯ ವಿಭಾಗಗಳನ್ನು ಕಲಿಯಿರಿ.',
      hi: 'हिन्दी, कन्नड़ और अंग्रेज़ी में सरल व्याख्या, ₹ के उदाहरणों और छोटे क्विज़ के साथ 4 मुख्य श्रेणियाँ सीखें।',
    },
    overallProgress: {
      en: 'Overall Learning Progress',
      kn: 'ಒಟ್ಟು ಕಲಿಕಾ ಪ್ರಗತಿ',
      hi: 'कुल सीखने की प्रगति',
    },
    lessonsCompletedSuffix: {
      en: 'lessons completed',
      kn: 'ಪಾಠಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ',
      hi: 'पाठ पूरे हुए',
    },
    categoriesLabel: { en: 'Categories', kn: 'ವಿಭಾಗಗಳು', hi: 'श्रेणियाँ' },
    topicsCountLabel: { en: 'Topics', kn: 'ವಿಷಯಗಳು', hi: 'विषय' },
    noTopicsInFilter: {
      en: 'No topics in this filter for this category.',
      kn: 'ಈ ಫಿಲ್ಟರ್‌ನಲ್ಲಿ ಈ ವಿಭಾಗದ ಪಾಠಗಳಿಲ್ಲ.',
      hi: 'इस फ़िल्टर में इस श्रेणी का कोई पाठ नहीं है।',
    },
    readMore: { en: 'Read More', kn: 'ಹೆಚ್ಚು ಓದಿ', hi: 'विस्तार से पढ़ें' },
    backToCategories: {
      en: 'Back to All Categories',
      kn: 'ಎಲ್ಲಾ ವಿಭಾಗಗಳಿಗೆ ಹಿಂತಿರುಗಿ',
      hi: 'सभी श्रेणियों पर वापस जाएँ',
    },
    previousLesson: { en: 'Previous Lesson', kn: 'ಹಿಂದಿನ ಪಾಠ', hi: 'पिछला पाठ' },
    nextLesson: { en: 'Next Lesson', kn: 'ಮುಂದಿನ ಪಾಠ', hi: 'अगला पाठ' },
    takeCategoryQuiz: {
      en: 'Short Category Quiz',
      kn: 'ವಿಭಾಗದ ಕಿರು ರಸಪ್ರಶ್ನೆ',
      hi: 'श्रेणी लघु क्विज़',
    },
    fullQuizLink: {
      en: 'Open Full Quiz Page',
      kn: 'ಪೂರ್ಣ ರಸಪ್ರಶ್ನೆ ಪುಟ ತೆರೆಯಿರಿ',
      hi: 'पूरा क्विज़ पेज खोलें',
    },
    filterAll: { en: 'All Topics', kn: 'ಎಲ್ಲಾ ವಿಷಯಗಳು', hi: 'सभी विषय' },
    filterCompleted: { en: 'Completed', kn: 'ಪೂರ್ಣಗೊಂಡಿದೆ', hi: 'पूर्ण' },
    filterPending: { en: 'Remaining', kn: 'ಬಾಕಿ ಇರುವುದು', hi: 'बाकी' },
    completedTopicsHeading: {
      en: 'Completed Topics',
      kn: 'ಪೂರ್ಣಗೊಂಡ ವಿಷಯಗಳು',
      hi: 'पूर्ण विषय',
    },
    remainingTopicsHeading: {
      en: 'Remaining Topics',
      kn: 'ಬಾಕಿ ಇರುವ ವಿಷಯಗಳು',
      hi: 'बाकी विषय',
    },
    completedCountLabel: { en: 'Completed', kn: 'ಪೂರ್ಣಗೊಂಡಿದೆ', hi: 'पूर्ण' },
    remainingCountLabel: { en: 'Remaining', kn: 'ಬಾಕಿ', hi: 'बाकी' },
    emptyCompletedTopics: {
      en: 'No topics completed yet. Open any remaining topic and click "Complete Topic" to track your progress.',
      kn: 'ಇನ್ನೂ ಯಾವುದೇ ವಿಷಯ ಪೂರ್ಣಗೊಂಡಿಲ್ಲ. ಬಾಕಿ ಇರುವ ವಿಷಯವನ್ನು ತೆರೆದು "ವಿಷಯ ಪೂರ್ಣಗೊಳಿಸಿ" ಬಟನ್ ಒತ್ತಿ.',
      hi: 'अभी तक कोई विषय पूरा नहीं हुआ है। किसी भी बाकी विषय को खोलें और "विषय पूरा करें" बटन दबाएँ।',
    },
    emptyRemainingTopics: {
      en: 'Great job! You have completed all financial learning topics.',
      kn: 'ಅಭಿನಂದನೆಗಳು! ನೀವು ಎಲ್ಲಾ ಆರ್ಥಿಕ ಕಲಿಕಾ ವಿಷಯಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ.',
      hi: 'बधाई हो! आपने सभी वित्तीय शिक्षा विषय पूरे कर लिए हैं।',
    },
    markComplete: {
      en: 'Complete Topic',
      kn: 'ವಿಷಯ ಪೂರ್ಣಗೊಳಿಸಿ',
      hi: 'विषय पूरा करें',
    },
    completedLabel: { en: 'Completed', kn: 'ಪೂರ್ಣಗೊಂಡಿದೆ', hi: 'पूर्ण हुआ' },
    keyTakeaways: { en: 'Key Takeaways', kn: 'ಮುಖ್ಯ ಅಂಶಗಳು', hi: 'मुख्य बातें' },
    practicalRule: {
      en: 'Everyday Rule of Thumb',
      kn: 'ದೈನಂದಿನ ಪ್ರಾಯೋಗಿಕ ಸಲಹೆ',
      hi: 'रोज़मर्रा की उपयोगी सलाह',
    },
    realExample: {
      en: 'Illustrative Example in ₹',
      kn: 'ರೂಪಾಯಿ (₹) ಮಾದರಿ ಉದಾಹರಣೆ',
      hi: 'रुपये (₹) में उदाहरण',
    },
    testTopicBtn: {
      en: 'Take Category Quiz',
      kn: 'ವಿಭಾಗದ ರಸಪ್ರಶ್ನೆ ಆಡಿ',
      hi: 'श्रेणी क्विज़ खेलें',
    },
    minutesRead: { en: 'min read', kn: 'ನಿಮಿಷದ ಓದು', hi: 'मिनट का पाठ' },
    quizSectionTitle: {
      en: 'Category Quick Check Quiz',
      kn: 'ವಿಭಾಗದ ಕಿರು ಪರೀಕ್ಷಾ ರಸಪ್ರಶ್ನೆ',
      hi: 'श्रेणी त्वरित जाँच क्विज़',
    },
    quizSectionDesc: {
      en: 'Test what you learned in this category with instant answers and explanations.',
      kn: 'ಈ ವಿಭಾಗದಲ್ಲಿ ನೀವು ಕಲಿತದ್ದನ್ನು ತಕ್ಷಣದ ಉತ್ತರ ಮತ್ತು ವಿವರಣೆಗಳೊಂದಿಗೆ ಪರೀಕ್ಷಿಸಿ.',
      hi: 'तुरंत उत्तर और व्याख्या के साथ परखें कि आपने इस श्रेणी में क्या सीखा।',
    },
    retakeCategoryQuiz: {
      en: 'Retake Category Quiz',
      kn: 'ಮತ್ತೊಮ್ಮೆ ರಸಪ್ರಶ್ನೆ ಆಡಿ',
      hi: 'श्रेणी क्विज़ फिर से दें',
    },
  },
  quiz: {
    heading: {
      en: 'Financial Literacy Quiz',
      kn: 'ಆರ್ಥಿಕ ಸಾಕ್ಷರತಾ ರಸಪ್ರಶ್ನೆ',
      hi: 'वित्तीय साक्षरता क्विज़',
    },
    subheading: {
      en: 'Choose a category, answer the questions, and read explanations to strengthen your knowledge.',
      kn: 'ವಿಷಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ, ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ ಮತ್ತು ವಿವರಣೆಗಳನ್ನು ಓದಿ ನಿಮ್ಮ ಜ್ಞಾನವನ್ನು ಹೆಚ್ಚಿಸಿಕೊಳ್ಳಿ.',
      hi: 'अपनी श्रेणी चुनें, प्रश्नों के उत्तर दें और अपनी समझ मज़बूत करने के लिए व्याख्या पढ़ें।',
    },
    allCategories: { en: 'All Topics', kn: 'ಎಲ್ಲಾ ವಿಷಯಗಳು', hi: 'सभी विषय' },
    questionOf: { en: 'Question', kn: 'ಪ್ರಶ್ನೆ', hi: 'प्रश्न' },
    ofLabel: { en: 'of', kn: 'ರಲ್ಲಿ', hi: 'में से' },
    currentScore: { en: 'Score', kn: 'ಅಂಕಗಳು', hi: 'स्कोर' },
    correctBadge: { en: 'Correct Answer', kn: 'ಸರಿಯಾದ ಉತ್ತರ', hi: 'सही उत्तर' },
    wrongBadge: { en: 'Needs Review', kn: 'ತಪ್ಪಾದ ಉತ್ತರ', hi: 'समीक्षा की आवश्यकता' },
    nextQuestion: { en: 'Next Question', kn: 'ಮುಂದಿನ ಪ್ರಶ್ನೆ', hi: 'अगला प्रश्न' },
    finishQuiz: {
      en: 'View Final Score',
      kn: 'ಅಂತಿಮ ಫಲಿತಾಂಶ ನೋಡಿ',
      hi: 'अंतिम स्कोर देखें',
    },
    restartQuiz: {
      en: 'Try Another Quiz',
      kn: 'ಮತ್ತೊಂದು ರಸಪ್ರಶ್ನೆ ಆಡಿ',
      hi: 'दूसरा क्विज़ खेलें',
    },
    summaryTitle: {
      en: 'Quiz Completed',
      kn: 'ರಸಪ್ರಶ್ನೆ ಪೂರ್ಣಗೊಂಡಿದೆ',
      hi: 'क्विज़ पूरा हुआ',
    },
    summaryGood: {
      en: 'Strong financial awareness! Keep practicing and explore the budget and safety tools.',
      kn: 'ಅತ್ಯುತ್ತಮ ಆರ್ಥಿಕ ಅರಿವು! ಹೀಗೆಯೇ ಅಭ್ಯಾಸ ಮುಂದುವರಿಸಿ ಮತ್ತು ಬಜೆಟ್ ಹಾಗೂ ಸುರಕ್ಷತಾ ಸಾಧನಗಳನ್ನು ಬಳಸಿ.',
      hi: 'बहुत बढ़िया वित्तीय समझ! अभ्यास जारी रखें और बजट व सुरक्षा उपकरणों का उपयोग करें।',
    },
    summaryPractice: {
      en: 'Good start! Revisit the Financial Education lessons to sharpen these concepts.',
      kn: 'ಉತ್ತಮ ಆರಂಭ! ಈ ಪರಿಕಲ್ಪನೆಗಳನ್ನು ಇನ್ನಷ್ಟು ಸ್ಪಷ್ಟಪಡಿಸಿಕೊಳ್ಳಲು ಆರ್ಥಿಕ ಪಾಠಗಳನ್ನು ಮತ್ತೆ ಓದಿ.',
      hi: 'अच्छी शुरुआत! इन बातों को और अच्छे से समझने के लिए वित्तीय पाठ दोबारा पढ़ें।',
    },
    pastAttempts: {
      en: 'Recent Quiz History',
      kn: 'ಇತ್ತೀಚಿನ ರಸಪ್ರಶ್ನೆ ದಾಖಲೆ',
      hi: 'हालिया क्विज़ इतिहास',
    },
    noAttempts: {
      en: 'Complete a quiz to see your score history here.',
      kn: 'ನಿಮ್ಮ ಅಂಕಗಳ ದಾಖಲೆಯನ್ನು ನೋಡಲು ಒಂದು ರಸಪ್ರಶ್ನೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
      hi: 'यहाँ अपना स्कोर इतिहास देखने के लिए एक क्विज़ पूरा करें।',
    },
  },
  calculators: {
    heading: {
      en: 'Savings & Simple Interest Calculators',
      kn: 'ಉಳಿತಾಯ ಮತ್ತು ಸರಳ ಬಡ್ಡಿ ಕ್ಯಾಲ್ಕುಲೇಟರ್',
      hi: 'बचत और साधारण ब्याज कैलकुलेटर',
    },
    subheading: {
      en: 'Plan recurring savings goals or check how much interest a loan or deposit earns in ₹.',
      kn: 'ನಿಮ್ಮ ಉಳಿತಾಯ ಗುರಿಯನ್ನು ಯೋಜಿಸಿ ಅಥವಾ ಸಾಲ ಮತ್ತು ಠೇವಣಿಯ ಬಡ್ಡಿಯನ್ನು ₹ ಲೆಕ್ಕದಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
      hi: 'अपने मासिक बचत लक्ष्य की योजना बनाएँ या जानें कि ₹ में कर्ज या जमा पर कितना ब्याज बनता है।',
    },
    tabSavings: {
      en: 'Monthly Savings Calculator',
      kn: 'ಮಾಸಿಕ ಉಳಿತಾಯ ಕ್ಯಾಲ್ಕುಲೇಟರ್',
      hi: 'मासिक बचत कैलकुलेटर',
    },
    tabInterest: {
      en: 'Simple Interest Calculator',
      kn: 'ಸರಳ ಬಡ್ಡಿ ಕ್ಯಾಲ್ಕುಲೇಟರ್',
      hi: 'साधारण ब्याज कैलकुलेटर',
    },
    monthlyDeposit: {
      en: 'Monthly Saving Amount (₹)',
      kn: 'ಮಾಸಿಕ ಉಳಿತಾಯ ಮೊತ್ತ (₹)',
      hi: 'मासिक बचत राशि (₹)',
    },
    annualRate: {
      en: 'Expected Annual Interest Rate (%)',
      kn: 'ವಾರ್ಷಿಕ ಬಡ್ಡಿ ದರ (%)',
      hi: 'अनुमानित वार्षिक ब्याज दर (%)',
    },
    rateHintLow: { en: '3% (Savings)', kn: '3% (ಉಳಿತಾಯ)', hi: '3% (बचत)' },
    rateHintMid: { en: '7% (RD/FD)', kn: '7% (RD/FD)', hi: '7% (RD/FD)' },
    siHintMid: { en: '9% (Bank)', kn: '9% (ಬ್ಯಾಂಕ್)', hi: '9% (बैंक)' },
    siHintHigh: { en: '36% (3%/mo)', kn: '36% (ತಿಂಗಳಿಗೆ 3%)', hi: '36% (3%/माह)' },
    yearsLabel: { en: 'Time Period (Years)', kn: 'ಅವಧಿ (ವರ್ಷಗಳು)', hi: 'अवधि (वर्ष)' },
    totalInvested: { en: 'Total Amount Saved', kn: 'ಒಟ್ಟು ಉಳಿಸಿದ ಹಣ', hi: 'कुल बचाई गई राशि' },
    interestEarned: {
      en: 'Estimated Interest Earned',
      kn: 'ಅಂದಾಜು ಗಳಿಸಿದ ಬಡ್ಡಿ',
      hi: 'अनुमानित अर्जित ब्याज',
    },
    maturityValue: {
      en: 'Total Maturity Value',
      kn: 'ಒಟ್ಟು ಪಕ್ವತಾ ಮೊತ್ತ',
      hi: 'कुल परिपक्वता राशि',
    },
    yearlyBreakdown: {
      en: 'Year-by-Year Growth Projection',
      kn: 'ವರ್ಷಾವಾರು ಉಳಿತಾಯ ಬೆಳವಣಿಗೆ',
      hi: 'साल-दर-साल बचत वृद्धि',
    },
    yearCol: { en: 'Year', kn: 'ವರ್ಷ', hi: 'वर्ष' },
    depositedCol: { en: 'Deposited', kn: 'ಜಮಾ ಹಣ', hi: 'जमा राशि' },
    interestCol: { en: 'Interest', kn: 'ಬಡ್ಡಿ', hi: 'ब्याज' },
    balanceCol: { en: 'Total Balance', kn: 'ಒಟ್ಟು ಮೊತ್ತ', hi: 'कुल राशि' },
    principalLabel: {
      en: 'Principal Loan / Deposit Amount (₹)',
      kn: 'ಅಸಲು ಮೊತ್ತ (₹)',
      hi: 'मूलधन / जमा राशि (₹)',
    },
    siRateLabel: {
      en: 'Annual Interest Rate (% per year)',
      kn: 'ವಾರ್ಷಿಕ ಬಡ್ಡಿ ದರ (%)',
      hi: 'वार्षिक ब्याज दर (% प्रति वर्ष)',
    },
    siTimeLabel: {
      en: 'Duration (Years)',
      kn: 'ಕಾಲಾವಧಿ (ವರ್ಷಗಳಲ್ಲಿ)',
      hi: 'समयावधि (वर्षों में)',
    },
    formulaLabel: {
      en: 'Formula: Simple Interest = (P × R × T) / 100',
      kn: 'ಸೂತ್ರ: ಸರಳ ಬಡ್ಡಿ = (ಅಸಲು × ದರ × ಕಾಲ) / 100',
      hi: 'सूत्र: साधारण ब्याज = (मूलधन × दर × समय) / 100',
    },
    totalInterest: { en: 'Total Simple Interest', kn: 'ಒಟ್ಟು ಸರಳ ಬಡ್ಡಿ', hi: 'कुल साधारण ब्याज' },
    totalPayable: {
      en: 'Total Amount (Principal + Interest)',
      kn: 'ಒಟ್ಟು ಮೊತ್ತ (ಅಸಲು + ಬಡ್ಡಿ)',
      hi: 'कुल राशि (मूलधन + ब्याज)',
    },
    monthlyInterest: {
      en: 'Average Interest Per Month',
      kn: 'ತಿಂಗಳ ಸರಾಸರಿ ಬಡ್ಡಿ',
      hi: 'प्रति माह औसत ब्याज',
    },
    bankVsInformalTitle: {
      en: 'Bank Loan vs Informal Moneylender Warning',
      kn: 'ಬ್ಯಾಂಕ್ ಸಾಲ ಮತ್ತು ಖಾಸಗಿ ಬಡ್ಡಿ ವ್ಯವಹಾರದ ಎಚ್ಚರಿಕೆ',
      hi: 'बैंक ऋण बनाम साहूकार से कर्ज की चेतावनी',
    },
    bankVsInformalDesc: {
      en: 'Many informal lenders quote "3% per month", which equals 36% per year—nearly 3 to 4 times costlier than a formal bank or SHG loan (9%–12% per year). Always calculate the yearly rate before borrowing.',
      kn: 'ಖಾಸಗಿ ಸಾಲಗಾರರು "ತಿಂಗಳಿಗೆ 3 ರೂ. ಬಡ್ಡಿ" ಎಂದರೆ ಅದು ವಾರ್ಷಿಕ 36% ಆಗುತ್ತದೆ. ಇದು ಬ್ಯಾಂಕ್ ಅಥವಾ ಸ್ವ-ಸಹಾಯ ಸಂಘದ (9%–12%) ಸಾಲಕ್ಕಿಂತ 3–4 ಪಟ್ಟು ಹೆಚ್ಚು. ಸಾಲ ಪಡೆಯುವ ಮೊದಲು ವಾರ್ಷಿಕ ಬಡ್ಡಿ ಲೆಕ್ಕ ಹಾಕಿ.',
      hi: 'कई अनौपचारिक साहूकार "3% प्रति माह" ब्याज बताते हैं, जो साल में 36% हो जाता है—यह बैंक या स्वयं सहायता समूह (9%–12% सालाना) से 3–4 गुना महँगा है। कर्ज लेने से पहले हमेशा सालाना ब्याज दर जरूर जोड़ें।',
    },
  },
  budget: {
    heading: {
      en: 'Monthly Budget Planner & Expense Tracker',
      kn: 'ಮಾಸಿಕ ಬಜೆಟ್ ಯೋಜಕ ಮತ್ತು ವೆಚ್ಚ ಟ್ರ್ಯಾಕರ್',
      hi: 'मासिक बजट प्लानर और खर्च ट्रैकर',
    },
    subheading: {
      en: 'Set your monthly income and log daily expenses using the simple 50-30-20 guideline.',
      kn: 'ನಿಮ್ಮ ಮಾಸಿಕ ಆದಾಯವನ್ನು ನಮೂದಿಸಿ ಮತ್ತು ಸರಳ 50-30-20 ನಿಯಮದ ಪ್ರಕಾರ ದೈನಂದಿನ ವೆಚ್ಚಗಳನ್ನು ದಾಖಲಿಸಿ.',
      hi: 'अपनी मासिक आय तय करें और आसान 50-30-20 नियम के अनुसार रोज़ाना के खर्च दर्ज करें।',
    },
    monthlyIncomeLabel: {
      en: 'Monthly Income (₹)',
      kn: 'ಮಾಸಿಕ ಆದಾಯ (₹)',
      hi: 'मासिक आय (₹)',
    },
    totalSpentLabel: { en: 'Total Expenses', kn: 'ಒಟ್ಟು ಖರ್ಚು', hi: 'कुल खर्च' },
    totalSavedLabel: { en: 'Allocated Savings', kn: 'ಉಳಿತಾಯ ಮೊತ್ತ', hi: 'निर्धारित बचत' },
    remainingLabel: { en: 'Remaining Balance', kn: 'ಉಳಿದ ಹಣ', hi: 'शेष राशि' },
    ruleTitle: {
      en: '50-30-20 Budget Guide',
      kn: '50-30-20 ಬಜೆಟ್ ಮಾರ್ಗದರ್ಶಿ',
      hi: '50-30-20 बजट मार्गदर्शिका',
    },
    needsLabel: { en: 'Needs (50% Target)', kn: 'ಅಗತ್ಯಗಳು (50% ಗುರಿ)', hi: 'ज़रूरतें (50% लक्ष्य)' },
    wantsLabel: { en: 'Wants (30% Target)', kn: 'ಬಯಕೆಗಳು (30% ಗುರಿ)', hi: 'इच्छाएँ (30% लक्ष्य)' },
    savingsLabel: { en: 'Savings (20% Target)', kn: 'ಉಳಿತಾಯ (20% ಗುರಿ)', hi: 'बचत (20% लक्ष्य)' },
    addExpenseTitle: {
      en: 'Add New Entry',
      kn: 'ಹೊಸ ವೆಚ್ಚ / ಉಳಿತಾಯ ಸೇರಿಸಿ',
      hi: 'नया खर्च या बचत जोड़ें',
    },
    descPlaceholder: {
      en: 'e.g., Ration groceries, Bus pass, Hostel fee',
      kn: 'ಉದಾ: ದಿನಸಿ, ಬಸ್ ಪಾಸ್, ಹಾಸ್ಟೆಲ್ ಶುಲ್ಕ',
      hi: 'जैसे: राशन, बस पास, हॉस्टल शुल्क',
    },
    descLabel: { en: 'Description', kn: 'ವಿವರ', hi: 'विवरण' },
    amountLabel: { en: 'Amount (₹)', kn: 'ಮೊತ್ತ (₹)', hi: 'राशि (₹)' },
    categoryLabel: { en: 'Category', kn: 'ವರ್ಗ', hi: 'श्रेणी' },
    typeLabel: { en: 'Budget Group', kn: 'ಬಜೆಟ್ ಗುಂಪು', hi: 'बजट वर्ग' },
    dateLabel: { en: 'Date', kn: 'ದಿನಾಂಕ', hi: 'तारीख' },
    addBtn: { en: 'Add Entry', kn: 'ಸೇರಿಸಿ', hi: 'जोड़ें' },
    resetBtn: {
      en: 'Reset Sample Data',
      kn: 'ಮಾದರಿ ಡೇಟಾ ಮರುಹೊಂದಿಸಿ',
      hi: 'नमूना डेटा रीसेट करें',
    },
    filterAll: { en: 'All', kn: 'ಎಲ್ಲಾ', hi: 'सभी' },
    typeNeed: { en: 'Need', kn: 'ಅಗತ್ಯ', hi: 'ज़रूरत' },
    typeWant: { en: 'Want', kn: 'ಬಯಕೆ', hi: 'इच्छा' },
    typeSaving: { en: 'Saving', kn: 'ಉಳಿತಾಯ', hi: 'बचत' },
    ledgerTitle: {
      en: 'Monthly Expense Ledger',
      kn: 'ಮಾಸಿಕ ವೆಚ್ಚದ ಪಟ್ಟಿ',
      hi: 'मासिक खर्च खाता',
    },
    emptyLedger: {
      en: 'No entries match this filter. Add a new expense above or reset sample data.',
      kn: 'ಈ ವಿಭಾಗದಲ್ಲಿ ಯಾವುದೇ ದಾಖಲೆಗಳಿಲ್ಲ. ಮೇಲೆ ಹೊಸ ವೆಚ್ಚವನ್ನು ಸೇರಿಸಿ.',
      hi: 'इस फ़िल्टर में कोई प्रविष्टि नहीं मिली। ऊपर नया खर्च जोड़ें या नमूना डेटा रीसेट करें।',
    },
    formError: {
      en: 'Please enter a valid description and positive ₹ amount.',
      kn: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ವಿವರ ಮತ್ತು ಧನಾತ್ಮಕ ₹ ಮೊತ್ತವನ್ನು ನಮೂದಿಸಿ.',
      hi: 'कृपया सही विवरण और ₹ की सही राशि दर्ज करें।',
    },
    deleteLabel: { en: 'Remove', kn: 'ತೆಗೆದುಹಾಕಿ', hi: 'हटाएँ' },
  },
  schemes: {
    heading: {
      en: 'Government Financial Schemes',
      kn: 'ಸರ್ಕಾರಿ ಆರ್ಥಿಕ ಯೋಜನೆಗಳು',
      hi: 'सरकारी वित्तीय योजनाएँ',
    },
    subheading: {
      en: 'Key banking, insurance, pension, student, and farmer schemes available across India.',
      kn: 'ಭಾರತದಾದ್ಯಂತ ವಿದ್ಯಾರ್ಥಿಗಳು, ರೈತರು ಮತ್ತು ಕುಟುಂಬಗಳಿಗೆ ಲಭ್ಯವಿರುವ ಪ್ರಮುಖ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು.',
      hi: 'पूरे भारत में छात्रों, किसानों और परिवारों के लिए उपलब्ध प्रमुख बैंकिंग, बीमा, पेंशन और बचत योजनाएँ।',
    },
    searchPlaceholder: {
      en: 'Search schemes (e.g., Jan Dhan, Pension, Farmer, Girl child)...',
      kn: 'ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ (ಉದಾ: ಜನ ಧನ್, ಪಿಂಚಣಿ, ರೈತ, ವಿಮೆ)...',
      hi: 'योजना खोजें (जैसे: जन धन, पेंशन, किसान, बेटी)...',
    },
    categories: {
      all: { en: 'All Schemes', kn: 'ಎಲ್ಲಾ ಯೋಜನೆಗಳು', hi: 'सभी योजनाएँ' },
      banking: { en: 'Banking & Pension', kn: 'ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ಪಿಂಚಣಿ', hi: 'बैंकिंग और पेंशन' },
      insurance: { en: 'Insurance', kn: 'ವಿಮಾ ಯೋಜನೆಗಳು', hi: 'बीमा योजनाएँ' },
      savings: { en: 'Savings & Business', kn: 'ಉಳಿತಾಯ ಮತ್ತು ಉದ್ಯಮ', hi: 'बचत और व्यवसाय' },
      rural: { en: 'Farmers & Rural', kn: 'ರೈತರು ಮತ್ತು ಗ್ರಾಮೀಣ', hi: 'किसान और ग्रामीण' },
    },
    introduction: { en: 'Overview', kn: 'ಯೋಜನೆಯ ಪರಿಚಯ', hi: 'योजना का परिचय' },
    eligibility: {
      en: 'Who Can Apply (Eligibility)',
      kn: 'ಯಾರು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು (ಅರ್ಹತೆ)',
      hi: 'कौन आवेदन कर सकता है (पात्रता)',
    },
    ageLimit: { en: 'Age Limit', kn: 'ವಯೋಮಿತಿ', hi: 'आयु सीमा' },
    keyBenefits: { en: 'Key Benefits', kn: 'ಪ್ರಮುಖ ಪ್ರಯೋಜನಗಳು', hi: 'मुख्य लाभ' },
    depositOrPremium: {
      en: 'Deposit / Premium',
      kn: 'ಠೇವಣಿ / ಪ್ರೀಮಿಯಂ',
      hi: 'जमा राशि / प्रीमियम',
    },
    documents: { en: 'Documents Required', kn: 'ಅಗತ್ಯವಿರುವ ದಾಖಲೆಗಳು', hi: 'आवश्यक दस्तावेज़' },
    applicationSteps: {
      en: 'How to Apply (Steps)',
      kn: 'ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಹಂತಗಳು',
      hi: 'आवेदन करने के चरण',
    },
    howToApply: { en: 'Where to Apply', kn: 'ಎಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಬೇಕು', hi: 'कहाँ आवेदन करें' },
    conditionsAndLimitations: {
      en: 'Key Conditions & Notes',
      kn: 'ಪ್ರಮುಖ ಷರತ್ತುಗಳು ಮತ್ತು ಸೂಚನೆಗಳು',
      hi: 'मुख्य शर्तें और ध्यान देने योग्य बातें',
    },
    officialSource: { en: 'Official Portal', kn: 'ಅಧಿಕೃತ ಜಾಲತಾಣ', hi: 'आधिकारिक पोर्टल' },
    saveScheme: { en: 'Bookmark Scheme', kn: 'ಯೋಜನೆ ಉಳಿಸಿ', hi: 'योजना सहेजें' },
    savedScheme: { en: 'Bookmarked', kn: 'ಉಳಿಸಲಾಗಿದೆ', hi: 'सहेजी गई' },
    showDetails: {
      en: 'View Full Details',
      kn: 'ಸಂಪೂರ್ಣ ವಿವರ ನೋಡಿ',
      hi: 'पूरा विवरण देखें',
    },
    hideDetails: { en: 'Hide Details', kn: 'ವಿವರ ಮುಚ್ಚಿ', hi: 'विवरण छिपाएँ' },
    noResults: {
      en: 'No matching schemes found. Try clearing your search.',
      kn: 'ಯಾವುದೇ ಯೋಜನೆ ಕಂಡುಬಂದಿಲ್ಲ. ಹುಡುಕಾಟವನ್ನು ತೆರವುಗೊಳಿಸಿ.',
      hi: 'कोई मिलती-जुलती योजना नहीं मिली। कृपया खोज शब्द बदलकर देखें।',
    },
  },
  safety: {
    heading: {
      en: 'Digital Payment & Banking Safety',
      kn: 'ಡಿಜಿಟಲ್ ಪಾವತಿ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್ ಸುರಕ್ಷತೆ',
      hi: 'डिजिटल भुगतान और बैंकिंग सुरक्षा',
    },
    subheading: {
      en: 'Protect your hard-earned money from UPI scams, fake KYC calls, and OTP fraud.',
      kn: 'ಯುಪಿಐ ವಂಚನೆ, ನಕಲಿ ಕೆವೈಸಿ ಕರೆಗಳು ಮತ್ತು ಓಟಿಪಿ ಮೋಸದಿಂದ ನಿಮ್ಮ ಕಷ್ಟದ ಹಣವನ್ನು ರಕ್ಷಿಸಿಕೊಳ್ಳಿ.',
      hi: 'UPI धोखाधड़ी, नकली KYC कॉल और OTP ठगी से अपनी मेहनत की कमाई सुरक्षित रखें।',
    },
    emergencyTitle: {
      en: 'If You Suspect Fraud: Act Within Minutes',
      kn: 'ವಂಚನೆ ಅನುಮಾನ ಬಂದರೆ ತಕ್ಷಣ ಹೀಗೆ ಮಾಡಿ',
      hi: 'धोखाधड़ी की आशंका हो तो तुरंत कदम उठाएँ',
    },
    emergencyBody: {
      en: 'Call the National Cyber Crime Helpline 1930 immediately or report online at cybercrime.gov.in. Notify your bank branch or helpline right away to freeze suspicious UPI or card transactions.',
      kn: 'ತಕ್ಷಣ ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ. ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯನ್ನು ತಾತ್ಕಾಲಿಕವಾಗಿ ತಡೆಹಿಡಿಯಲು ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸಿ.',
      hi: 'तुरंत राष्ट्रीय साइबर अपराध हेल्पलाइन 1930 पर कॉल करें या cybercrime.gov.in पर शिकायत दर्ज करें। संदिग्ध UPI या कार्ड लेनदेन रोकने के लिए तुरंत अपने बैंक को सूचित करें।',
    },
    goldenRulesTitle: {
      en: 'Essential Safety Rules',
      kn: 'ಅತ್ಯಗತ್ಯ ಸುರಕ್ಷತಾ ನಿಯಮಗಳು',
      hi: 'ज़रूरी सुरक्षा नियम',
    },
    doLabel: { en: 'Safe Practice', kn: 'ಸುರಕ್ಷಿತ ಕ್ರಮ', hi: 'सुरक्षित तरीका' },
    dontLabel: { en: 'Never Do This', kn: 'ಎಂದಿಗೂ ಮಾಡಬೇಡಿ', hi: 'यह कभी न करें' },
    simulatorTitle: {
      en: 'Interactive Scam Spotter Practice',
      kn: 'ವಂಚನೆ ಗುರುತಿಸುವ ಪ್ರಾಯೋಗಿಕ ಪರೀಕ್ಷೆ',
      hi: 'धोखाधड़ी पहचानने का अभ्यास',
    },
    simulatorSubtitle: {
      en: 'Read each real-world message or call scenario and decide whether it is Safe or a Scam.',
      kn: 'ಪ್ರತಿಯೊಂದು ಸಂದೇಶ ಅಥವಾ ಕರೆಯ ಸನ್ನಿವೇಶವನ್ನು ಓದಿ, ಅದು ಸುರಕ್ಷಿತವೇ ಅಥವಾ ವಂಚನೆಯೇ ಎಂದು ಗುರುತಿಸಿ.',
      hi: 'हर वास्तविक संदेश या कॉल की स्थिति पढ़ें और तय करें कि यह सुरक्षित है या धोखाधड़ी।',
    },
    btnSafe: { en: 'Mark as Safe', kn: 'ಸುರಕ್ಷಿತವಾಗಿದೆ', hi: 'सुरक्षित मानें' },
    btnScam: { en: 'Report as Scam', kn: 'ಇದು ವಂಚನೆ', hi: 'धोखाधड़ी बताएँ' },
    correctChoice: { en: 'Right Call!', kn: 'ಸರಿಯಾದ ನಿರ್ಧಾರ!', hi: 'सही पहचान!' },
    wrongChoice: { en: 'Watch Out!', kn: 'ಎಚ್ಚರ!', hi: 'सावधान!' },
    resetScenarios: {
      en: 'Reset Practice Scenarios',
      kn: 'ಅಭ್ಯಾಸ ಮರುಹೊಂದಿಸಿ',
      hi: 'अभ्यास रीसेट करें',
    },
  },
  dashboard: {
    heading: {
      en: 'Student Learning Dashboard',
      kn: 'ವಿದ್ಯಾರ್ಥಿ ಕಲಿಕಾ ಪ್ರಗತಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      hi: 'छात्र सीखने की प्रगति डैशबोर्ड',
    },
    subheading: {
      en: 'Track your 19 financial lessons, quiz attempts, highest score, category progress, and earned achievement badges.',
      kn: 'ನಿಮ್ಮ 19 ಆರ್ಥಿಕ ಪಾಠಗಳು, ರಸಪ್ರಶ್ನೆ ಪ್ರಯತ್ನಗಳು, ಗರಿಷ್ಠ ಅಂಕ, ವಿಭಾಗವಾರು ಪ್ರಗತಿ ಮತ್ತು ಸಾಧನಾ ಬ್ಯಾಡ್ಜ್‌ಗಳನ್ನು ಇಲ್ಲಿ ನೋಡಿ.',
      hi: 'अपने 19 वित्तीय पाठ, क्विज़ प्रयास, उच्चतम स्कोर, श्रेणीवार प्रगति और अर्जित बैज यहाँ देखें।',
    },
    overallProgressTitle: {
      en: 'Overall Learning Progress',
      kn: 'ಒಟ್ಟು ಕಲಿಕಾ ಪ್ರಗತಿ',
      hi: 'कुल सीखने की प्रगति',
    },
    lessonsCompleted: {
      en: 'Total Lessons Completed',
      kn: 'ಪೂರ್ಣಗೊಂಡ ಒಟ್ಟು ಪಾಠಗಳು',
      hi: 'पूरे किए गए कुल पाठ',
    },
    quizAttemptsLabel: {
      en: 'Quiz Attempts',
      kn: 'ರಸಪ್ರಶ್ನೆ ಪ್ರಯತ್ನಗಳು',
      hi: 'क्विज़ प्रयास',
    },
    highestQuizScore: {
      en: 'Highest Quiz Score',
      kn: 'ಗರಿಷ್ಠ ರಸಪ್ರಶ್ನೆ ಅಂಕ',
      hi: 'उच्चतम क्विज़ स्कोर',
    },
    avgQuizScore: {
      en: 'Average Quiz Score',
      kn: 'ಸರಾಸರಿ ರಸಪ್ರಶ್ನೆ ಅಂಕ',
      hi: 'औसत क्विज़ स्कोर',
    },
    safetyChecks: {
      en: 'Scam Scenarios Solved',
      kn: 'ಪರಿಹರಿಸಿದ ವಂಚನೆ ಸನ್ನಿವೇಶಗಳು',
      hi: 'हल किए गए सुरक्षा अभ्यास',
    },
    savedSchemes: {
      en: 'Bookmarked Schemes',
      kn: 'ಉಳಿಸಿದ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
      hi: 'बुकमार्क की गई योजनाएँ',
    },
    noSavedSchemesHint: {
      en: 'Bookmark schemes from the Government Schemes section to keep them handy here.',
      kn: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ವಿಭಾಗದಿಂದ ನಿಮಗೆ ಬೇಕಾದ ಯೋಜನೆಗಳನ್ನು ಉಳಿಸಿ ಇಲ್ಲಿ ನೋಡಿ.',
      hi: 'यहाँ तुरंत देखने के लिए सरकारी योजनाएँ अनुभाग से योजनाओं को बुकमार्क करें।',
    },
    categoryProgressTitle: {
      en: 'Category-Wise Learning Progress',
      kn: 'ವಿಭಾಗವಾರು ಕಲಿಕಾ ಪ್ರಗತಿ',
      hi: 'श्रेणीवार सीखने की प्रगति',
    },
    curriculumTitle: {
      en: 'Lesson Checklist by Category',
      kn: 'ವಿಭಾಗವಾರು ಪಾಠಗಳ ಪಟ್ಟಿ',
      hi: 'श्रेणी के अनुसार पाठ सूची',
    },
    badgesTitle: {
      en: 'Achievement Badges',
      kn: 'ಸಾಧನಾ ಬ್ಯಾಡ್ಜ್‌ಗಳು',
      hi: 'उपलब्धि बैज',
    },
    badgesSubtitle: {
      en: 'Complete lessons and quizzes across ArthaMitra to unlock every milestone.',
      kn: 'ಪ್ರತಿಯೊಂದು ಮೈಲಿಗಲ್ಲನ್ನು ತಲುಪಲು ಅರ್ಥಮಿತ್ರದ ಪಾಠಗಳು ಮತ್ತು ರಸಪ್ರಶ್ನೆಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
      hi: 'हर उपलब्धि अनलॉक करने के लिए अर्थमित्र के पाठ और क्विज़ पूरे करें।',
    },
    badgeEarned: { en: 'Unlocked', kn: 'ಗಳಿಸಲಾಗಿದೆ', hi: 'अनलॉक किया गया' },
    badgeLocked: { en: 'In Progress', kn: 'ಪ್ರಗತಿಯಲ್ಲಿದೆ', hi: 'प्रगति में' },
    badgesEarnedCount: {
      en: 'Badges Unlocked',
      kn: 'ಗಳಿಸಿದ ಬ್ಯಾಡ್ಜ್‌ಗಳು',
      hi: 'अर्जित बैज',
    },
    recentQuizzesTitle: {
      en: 'Recent Quiz Attempts',
      kn: 'ಇತ್ತೀಚಿನ ರಸಪ್ರಶ್ನೆ ದಾಖಲೆ',
      hi: 'हालिया क्विज़ प्रयास',
    },
    continueBtn: {
      en: 'Open Learning Module',
      kn: 'ಕಲಿಕಾ ವಿಭಾಗ ತೆರೆಯಿರಿ',
      hi: 'शिक्षा मॉड्यूल खोलें',
    },
    budgetSnapshotTitle: {
      en: 'Current Monthly Budget Snapshot',
      kn: 'ಪ್ರಸ್ತುತ ಮಾಸಿಕ ಬಜೆಟ್ ಸಾರಾಂಶ',
      hi: 'वर्तमान मासिक बजट सारांश',
    },
    openBudgetBtn: { en: 'Manage Budget', kn: 'ಬಜೆಟ್ ನಿರ್ವಹಿಸಿ', hi: 'बजट संभालें' },
    resetProgressBtn: {
      en: 'Reset Learning Progress',
      kn: 'ಕಲಿಕಾ ಪ್ರಗತಿ ಮರುಹೊಂದಿಸಿ',
      hi: 'सीखने की प्रगति रीसेट करें',
    },
    noQuizYet: {
      en: 'No quizzes taken yet',
      kn: 'ಇನ್ನೂ ಯಾವುದೇ ರಸಪ್ರಶ್ನೆ ತೆಗೆದುಕೊಂಡಿಲ್ಲ',
      hi: 'अभी तक कोई क्विज़ नहीं दिया गया',
    },
    takeQuizBtn: {
      en: 'Take First Quiz',
      kn: 'ಮೊದಲ ರಸಪ್ರಶ್ನೆ ಆಡಿ',
      hi: 'पहला क्विज़ खेलें',
    },
    autoSaveNote: {
      en: 'Progress saves automatically in your browser so it stays ready when you return.',
      kn: 'ನಿಮ್ಮ ಪ್ರಗತಿ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಉಳಿಸಲ್ಪಡುತ್ತದೆ.',
      hi: 'आपकी प्रगति ब्राउज़र में अपने आप सहेजी जाती है ताकि वापस आने पर तैयार रहे।',
    },
  },
  footer: {
    tagline: {
      en: 'Empowering Indian students, rural families, and citizens with practical financial literacy in English, Kannada, and Hindi.',
      kn: 'ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಹಿಂದಿಯಲ್ಲಿ ಸರಳ ಹಣಕಾಸು ಶಿಕ್ಷಣದ ಮೂಲಕ ವಿದ್ಯಾರ್ಥಿಗಳು, ಗ್ರಾಮೀಣ ಕುಟುಂಬಗಳು ಮತ್ತು ನಾಗರಿಕರನ್ನು ಸಬಲೀಕರಣಗೊಳಿಸಲಾಗುತ್ತಿದೆ.',
      hi: 'हिन्दी, कन्नड़ और अंग्रेज़ी में सरल वित्तीय शिक्षा के माध्यम से भारतीय छात्रों, ग्रामीण परिवारों और नागरिकों को सशक्त बनाना।',
    },
    quickLinks: { en: 'Platform Modules', kn: 'ವೇದಿಕೆಯ ವಿಭಾಗಗಳು', hi: 'प्लेटफ़ॉर्म मॉड्यूल' },
    helplineTitle: {
      en: 'Important Citizen Helplines (India)',
      kn: 'ಪ್ರಮುಖ ನಾಗರಿಕ ಸಹಾಯವಾಣಿಗಳು (ಭಾರತ)',
      hi: 'महत्वपूर्ण नागरिक हेल्पलाइन (भारत)',
    },
    helplineCyber: {
      en: 'Cyber Fraud Helpline: 1930',
      kn: 'ಸೈಬರ್ ವಂಚನೆ ಸಹಾಯವಾಣಿ: 1930',
      hi: 'साइबर धोखाधड़ी हेल्पलाइन: 1930',
    },
    helplineRbi: {
      en: 'RBI Sachet / Banking Ombudsman: 14448',
      kn: 'ಆರ್‌ಬಿಐ ಬ್ಯಾಂಕಿಂಗ್ ಸಹಾಯವಾಣಿ: 14448',
      hi: 'RBI सचेत / बैंकिंग लोकपाल: 14448',
    },
    helplineNote: {
      en: 'Educational tool using sample figures for awareness. Verify official scheme terms at your nearest bank branch or CSC.',
      kn: 'ಜಾಗೃತಿಗಾಗಿ ಮಾದರಿ ಅಂಕಿಅಂಶಗಳನ್ನು ಬಳಸಲಾಗಿದೆ. ಅಧಿಕೃತ ಯೋಜನೆ ವಿವರಗಳಿಗೆ ಹತ್ತಿರದ ಬ್ಯಾಂಕ್ ಅಥವಾ ಸಿಎಸ್‌ಸಿ ಕೇಂದ್ರವನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      hi: 'जागरूकता के लिए नमूना आँकड़ों वाला शैक्षिक मंच। योजनाओं की आधिकारिक शर्तों की पुष्टि नज़दीकी बैंक शाखा या CSC केंद्र पर करें।',
    },
  },
} as const;

export function t(
  item: { en: string; kn: string; hi?: string },
  lang: Language
): string {
  return item[lang] || item.en;
}
