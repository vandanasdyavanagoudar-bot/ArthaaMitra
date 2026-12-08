import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // 1. SAVINGS AND BANKING
  {
    id: 'q-sb-1',
    categoryId: 'savings-banking',
    categoryLabel: {
      en: 'Savings and Banking',
      kn: 'ಉಳಿತಾಯ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್',
      hi: 'बचत और बैंकिंग',
    },
    question: {
      en: 'What is the smartest habit when you receive your monthly income or pocket money?',
      kn: 'ತಿಂಗಳ ಆದಾಯ ಅಥವಾ ಪಾಕೆಟ್ ಮನಿ ಕೈಗೆ ಬಂದಾಗ ಅನುಸರಿಸಬೇಕಾದ ಉತ್ತಮ ಅಭ್ಯಾಸ ಯಾವುದು?',
      hi: 'जब आपको मासिक आय या पॉकेट मनी मिले, तो सबसे समझदार आदत क्या है?',
    },
    options: [
      {
        en: 'Spend everything first and save only if coins remain',
        kn: 'ಮೊದಲು ಪೂರ್ತಿ ಖರ್ಚು ಮಾಡಿ, ಕೊನೆಯಲ್ಲಿ ಉಳಿದರೆ ಮಾತ್ರ ಉಳಿಸುವುದು',
        hi: 'पहले सब कुछ खर्च करें और कुछ सिक्के बचें तभी बचाएँ',
      },
      {
        en: 'Set aside a fixed saving amount first, then manage expenses with the rest',
        kn: 'ಮೊದಲು ನಿಗದಿತ ಉಳಿತಾಯವನ್ನು ಪಕ್ಕಕ್ಕಿಟ್ಟು, ಉಳಿದ ಹಣದಲ್ಲಿ ಖರ್ಚು ನಿರ್ವಹಿಸುವುದು',
        hi: 'पहले एक तय बचत राशि अलग रखें, फिर बाकी पैसों से खर्च चलाएँ',
      },
      {
        en: 'Keep all cash hidden under a mattress at home',
        kn: 'ಎಲ್ಲಾ ಹಣವನ್ನು ಮನೆಯಲ್ಲಿ ಹಾಸಿಗೆಯ ಕೆಳಗೆ ಬಚ್ಚಿಡುವುದು',
        hi: 'सारा नकद घर में गद्दे के नीचे छिपाकर रखें',
      },
      {
        en: 'Borrow money before spending your own',
        kn: 'ಸ್ವಂತ ಹಣ ಖರ್ಚು ಮಾಡುವ ಮೊದಲು ಸಾಲ ಮಾಡುವುದು',
        hi: 'अपना पैसा खर्च करने से पहले उधार लें',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Saving first (Income − Savings = Expenses) ensures your savings grow steadily even if you start with ₹100 or ₹500.',
      kn: 'ಮೊದಲು ಉಳಿತಾಯ ಮಾಡುವುದರಿಂದ (ಆದಾಯ − ಉಳಿತಾಯ = ಖರ್ಚು) ಸಣ್ಣ ಮೊತ್ತದಿಂದಲೂ ಕ್ರಮೇಣ ಉತ್ತಮ ನಿಧಿ ಸಂಗ್ರಹವಾಗುತ್ತದೆ.',
      hi: 'पहले बचत करने (आय − बचत = खर्च) से आपकी बचत लगातार बढ़ती है, भले ही आप ₹100 या ₹500 से शुरुआत करें।',
    },
  },
  {
    id: 'q-sb-2',
    categoryId: 'savings-banking',
    categoryLabel: {
      en: 'Savings and Banking',
      kn: 'ಉಳಿತಾಯ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್',
      hi: 'बचत और बैंकिंग',
    },
    question: {
      en: 'Which bank account allows ₹0 minimum balance and is ideal for universal financial access in India?',
      kn: 'ಭಾರತದಲ್ಲಿ ₹0 ಕನಿಷ್ಠ ಬ್ಯಾಲೆನ್ಸ್ ಸೌಲಭ್ಯ ಹೊಂದಿರುವ ಮೂಲಭೂತ ಬ್ಯಾಂಕ್ ಖಾತೆ ಯಾವುದು?',
      hi: 'भारत में कौन-सा बैंक खाता ₹0 न्यूनतम बैलेंस की सुविधा देता है और सभी के लिए उपयोगी है?',
    },
    options: [
      {
        en: 'Business Current Account',
        kn: 'ವ್ಯಾಪಾರ ಚಾಲ್ತಿ ಖಾತೆ (Current Account)',
        hi: 'व्यापार चालू खाता (Current Account)',
      },
      {
        en: 'Jan Dhan / Basic Savings Bank Deposit Account (BSBDA)',
        kn: 'ಜನ ಧನ್ / ಮೂಲಭೂತ ಉಳಿತಾಯ ಖಾತೆ (BSBDA)',
        hi: 'जन धन / बुनियादी बचत बैंक जमा खाता (BSBDA)',
      },
      {
        en: 'Corporate Overdraft Account',
        kn: 'ಕಾರ್ಪೊರೇಟ್ ಓವರ್‌ಡ್ರಾಫ್ಟ್ ಖಾತೆ',
        hi: 'कॉरपोरेट ओवरड्राफ्ट खाता',
      },
      {
        en: 'Foreign Currency Account',
        kn: 'ವಿದೇಶಿ ಕರೆನ್ಸಿ ಖಾತೆ',
        hi: 'विदेशी मुद्रा खाता',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Jan Dhan (BSBDA) accounts require ₹0 minimum balance, include a RuPay debit card, and receive DBT subsidies smoothly.',
      kn: 'ಜನ ಧನ್ (BSBDA) ಖಾತೆಯಲ್ಲಿ ಕನಿಷ್ಠ ಬ್ಯಾಲೆನ್ಸ್ ಇಡುವ ಅಗತ್ಯವಿಲ್ಲ ಮತ್ತು ಸರ್ಕಾರಿ ಸಬ್ಸಿಡಿಗಳು ನೇರವಾಗಿ ಜಮೆಯಾಗುತ್ತವೆ.',
      hi: 'जन धन (BSBDA) खाते में ₹0 न्यूनतम बैलेंस की जरूरत होती है, RuPay डेबिट कार्ड मिलता है और सरकारी सब्सिडी (DBT) आसानी से आती है।',
    },
  },
  {
    id: 'q-sb-3',
    categoryId: 'savings-banking',
    categoryLabel: {
      en: 'Savings and Banking',
      kn: 'ಉಳಿತಾಯ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್',
      hi: 'बचत और बैंकिंग',
    },
    question: {
      en: 'Why should you always register a "Nominee" when opening a bank account or deposit?',
      kn: 'ಬ್ಯಾಂಕ್ ಖಾತೆ ಅಥವಾ ಠೇವಣಿ ತೆರೆಯುವಾಗ "ನಾಮಿನಿ" (Nominee) ಹೆಸರನ್ನು ಏಕೆ ದಾಖಲಿಸಬೇಕು?',
      hi: 'बैंक खाता या जमा खोलते समय हमेशा "नॉमिनी" (Nominee) का नाम क्यों दर्ज करना चाहिए?',
    },
    options: [
      {
        en: 'So your family can smoothly claim your funds if something happens to you',
        kn: 'ಖಾತೆದಾರರ ನಂತರ ಕುಟುಂಬದವರು ಸುಲಭವಾಗಿ ಹಣವನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗುತ್ತದೆ',
        hi: 'ताकि अनहोनी होने पर आपका परिवार आसानी से आपके पैसे प्राप्त कर सके',
      },
      {
        en: 'It removes the need for KYC verification',
        kn: 'ಇದರಿಂದ ಕೆವೈಸಿ (KYC) ಅಗತ್ಯವಿರುವುದಿಲ್ಲ',
        hi: 'इससे KYC सत्यापन की आवश्यकता खत्म हो जाती है',
      },
      {
        en: 'It waives ATM PIN security',
        kn: 'ಇದರಿಂದ ಎಟಿಎಂ ಪಿನ್ ಅಗತ್ಯವಿರುವುದಿಲ್ಲ',
        hi: 'इससे ATM PIN की सुरक्षा हट जाती है',
      },
      {
        en: 'It doubles your account balance automatically',
        kn: 'ಖಾತೆಯ ಹಣ ತಾನಾಗಿಯೇ ದುಪ್ಪಟ್ಟಾಗುತ್ತದೆ',
        hi: 'इससे खाते की राशि अपने आप दोगुनी हो जाती है',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Adding a nominee ensures a trusted family member can claim your bank balance without lengthy legal delays.',
      kn: 'ನಾಮಿನಿ ಇದ್ದರೆ ಕುಟುಂಬದ ಸದಸ್ಯರು ಕಾನೂನು ತೊಡಕುಗಳಿಲ್ಲದೆ ಬ್ಯಾಂಕ್ ಖಾತೆಯ ಹಣವನ್ನು ಪಡೆಯಬಹುದು.',
      hi: 'नॉमिनी जोड़ने से परिवार का भरोसेमंद सदस्य लंबी कानूनी देरी के बिना बैंक की जमा राशि प्राप्त कर सकता है।',
    },
  },
  {
    id: 'q-sb-4',
    categoryId: 'savings-banking',
    categoryLabel: {
      en: 'Savings and Banking',
      kn: 'ಉಳಿತಾಯ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್',
      hi: 'बचत और बैंकिंग',
    },
    question: {
      en: 'Which deposit option is designed for someone who wants to save ₹1,000 every month for 2 years?',
      kn: 'ಪ್ರತಿ ತಿಂಗಳು ₹1,000 ರಂತೆ 2 ವರ್ಷಗಳ ಕಾಲ ನಿಯಮಿತವಾಗಿ ಉಳಿಸಲು ಬಯಸುವವರಿಗೆ ಯಾವುದು ಸೂಕ್ತ?',
      hi: 'जो व्यक्ति 2 साल तक हर महीने ₹1,000 बचाना चाहता है, उसके लिए कौन-सा जमा विकल्प बना है?',
    },
    options: [
      {
        en: 'Recurring Deposit (RD)',
        kn: 'ಆವರ್ತಕ ಠೇವಣಿ (Recurring Deposit - RD)',
        hi: 'आवर्ती जमा (Recurring Deposit - RD)',
      },
      {
        en: 'Current Account',
        kn: 'ಚಾಲ್ತಿ ಖಾತೆ',
        hi: 'चालू खाता (Current Account)',
      },
      {
        en: 'Credit Card Loan',
        kn: 'ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ ಸಾಲ',
        hi: 'क्रेडिट कार्ड ऋण',
      },
      {
        en: 'Cheque Book',
        kn: 'ಚೆಕ್ ಪುಸ್ತಕ',
        hi: 'चेक बुक',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A Recurring Deposit (RD) lets you deposit a fixed amount every month, while a Fixed Deposit (FD) is for investing a lump sum once.',
      kn: 'ಪ್ರತಿ ತಿಂಗಳು ನಿಗದಿತ ಮೊತ್ತ ಉಳಿಸಲು ಆರ್‌ಡಿ (RD) ಸೂಕ್ತವಾಗಿದೆ; ಒಮ್ಮೆಲೇ ದೊಡ್ಡ ಮೊತ್ತ ಇಡಲು ಎಫ್‌ಡಿ (FD) ಬಳಸಲಾಗುತ್ತದೆ.',
      hi: 'आवर्ती जमा (RD) में आप हर महीने तय राशि जमा करते हैं, जबकि सावधि जमा (FD) एकमुश्त बड़ी राशि रखने के लिए होती है।',
    },
  },
  {
    id: 'q-sb-5',
    categoryId: 'savings-banking',
    categoryLabel: {
      en: 'Savings and Banking',
      kn: 'ಉಳಿತಾಯ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್',
      hi: 'बचत और बैंकिंग',
    },
    question: {
      en: 'How many months of basic household expenses should an emergency fund ideally cover?',
      kn: 'ಒಂದು ಕುಟುಂಬದ ತುರ್ತು ನಿಧಿಯು (Emergency Fund) ಕನಿಷ್ಠ ಎಷ್ಟು ತಿಂಗಳ ಮೂಲಭೂತ ವೆಚ್ಚಕ್ಕೆ ಸಾಕಾಗುವಂತಿರಬೇಕು?',
      hi: 'एक परिवार के आपातकालीन फंड में कम से कम कितने महीनों का ज़रूरी घरेलू खर्च होना चाहिए?',
    },
    options: [
      { en: '3 to 6 months', kn: '3 ರಿಂದ 6 ತಿಂಗಳು', hi: '3 से 6 महीने' },
      { en: '3 days', kn: '3 ದಿನಗಳು', hi: '3 दिन' },
      { en: '20 years', kn: '20 ವರ್ಷಗಳು', hi: '20 वर्ष' },
      {
        en: 'Emergency funds are unnecessary',
        kn: 'ತುರ್ತು ನಿಧಿ ಅಗತ್ಯವಿಲ್ಲ',
        hi: 'आपातकालीन फंड की कोई जरूरत नहीं',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Having 3 to 6 months of essential expenses in a liquid bank account prevents high-interest borrowing during medical or income emergencies.',
      kn: '3 ರಿಂದ 6 ತಿಂಗಳ ಅಗತ್ಯ ವೆಚ್ಚದಷ್ಟು ಹಣ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿದ್ದರೆ ಅನಾರೋಗ್ಯ ಅಥವಾ ಆಪತ್ತಿನ ಸಮಯದಲ್ಲಿ ದುಬಾರಿ ಸಾಲ ಮಾಡಬೇಕಾಗುವುದಿಲ್ಲ.',
      hi: 'बैंक खाते में 3 से 6 महीने का ज़रूरी खर्च सुरक्षित रहने से बीमारी या आमदनी रुकने पर महँगा कर्ज लेने से बचाव होता है।',
    },
  },

  // 2. BUDGET MANAGEMENT
  {
    id: 'q-bm-1',
    categoryId: 'budget-management',
    categoryLabel: {
      en: 'Budget Management',
      kn: 'ಬಜೆಟ್ ನಿರ್ವಹಣೆ',
      hi: 'बजट प्रबंधन',
    },
    question: {
      en: 'What is the main purpose of creating a monthly budget?',
      kn: 'ಮಾಸಿಕ ಬಜೆಟ್ ತಯಾರಿಸುವುದರ ಮುಖ್ಯ ಉದ್ದೇಶವೇನು?',
      hi: 'मासिक बजट बनाने का मुख्य उद्देश्य क्या है?',
    },
    options: [
      {
        en: 'To plan where every rupee of income goes so needs and savings are met',
        kn: 'ಆದಾಯದ ಪ್ರತಿಯೊಂದು ರೂಪಾಯಿ ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ ಎಂದು ಯೋಜಿಸಿ ಅಗತ್ಯ ಮತ್ತು ಉಳಿತಾಯ ಪೂರೈಸುವುದು',
        hi: 'यह योजना बनाना कि आय का हर रुपया कहाँ जाएगा ताकि ज़रूरतें और बचत पूरी हो सकें',
      },
      {
        en: 'To stop spending on groceries completely',
        kn: 'ದಿನಸಿ ಖರೀದಿಯನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ನಿಲ್ಲಿಸುವುದು',
        hi: 'राशन खरीदना पूरी तरह बंद करना',
      },
      {
        en: 'To hide money from family members',
        kn: 'ಕುಟುಂಬದವರಿಂದ ಹಣ ಬಚ್ಚಿಡುವುದು',
        hi: 'परिवार के सदस्यों से पैसे छिपाना',
      },
      {
        en: 'To take more personal loans',
        kn: 'ಹೆಚ್ಚು ವೈಯಕ್ತಿಕ ಸಾಲ ಪಡೆಯುವುದು',
        hi: 'अधिक पर्सनल लोन लेना',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'A budget acts as a monthly map for your income—ensuring bills, food, and savings are covered before optional spending.',
      kn: 'ಬಜೆಟ್ ನಿಮ್ಮ ಹಣಕ್ಕೆ ದಾರಿ ತೋರಿಸುವ ನಕ್ಷೆಯಂತೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ; ಮೊದಲು ಅಗತ್ಯಗಳು ಮತ್ತು ಉಳಿತಾಯಕ್ಕೆ ಹಣ ಮೀಸಲಿಡಲು ನೆರವಾಗುತ್ತದೆ.',
      hi: 'बजट आपकी आय का एक नक्शा है—यह सुनिश्चित करता है कि गैर-ज़रूरी खर्च से पहले बिल, भोजन और बचत पूरे हो जाएँ।',
    },
  },
  {
    id: 'q-bm-2',
    categoryId: 'budget-management',
    categoryLabel: {
      en: 'Budget Management',
      kn: 'ಬಜೆಟ್ ನಿರ್ವಹಣೆ',
      hi: 'बजट प्रबंधन',
    },
    question: {
      en: 'Which of the following is an essential "Need" rather than a "Want"?',
      kn: 'ಈ ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಯಾವುದು "ಬಯಕೆ" ಅಲ್ಲ, ಅತ್ಯಗತ್ಯ "ಅಗತ್ಯ" (Need) ಆಗಿದೆ?',
      hi: 'इनमें से कौन-सी चीज़ "इच्छा" (Want) नहीं बल्कि ज़रूरी "आवश्यकता" (Need) है?',
    },
    options: [
      {
        en: 'Monthly ration groceries and essential medicines',
        kn: 'ತಿಂಗಳ ದಿನಸಿ ಸಾಮಗ್ರಿ ಮತ್ತು ಅಗತ್ಯ ಔಷಧಗಳು',
        hi: 'महीने का राशन और ज़रूरी दवाइयाँ',
      },
      {
        en: 'Upgrading a working phone to the newest model',
        kn: 'ಚೆನ್ನಾಗಿರುವ ಫೋನ್ ಬಿಟ್ಟು ಹೊಸ ಮಾಡೆಲ್ ಫೋನ್ ಖರೀದಿ',
        hi: 'अच्छे चल रहे फोन को छोड़कर नया मॉडल खरीदना',
      },
      {
        en: 'Frequent restaurant fast-food orders',
        kn: 'ಪದೇ ಪದೇ ಹೋಟೆಲ್ ಫಾಸ್ಟ್ ಫುಡ್ ಆರ್ಡರ್',
        hi: 'बार-बार होटल से फास्ट-फूड मँगवाना',
      },
      {
        en: 'Expensive branded party shoes',
        kn: 'ದುಬಾರಿ ಬ್ರಾಂಡೆಡ್ ಪಾರ್ಟಿ ಶೂಗಳು',
        hi: 'महँगे ब्रांडेड पार्टी जूते',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Food, shelter, basic health, utilities, and education are Needs; lifestyle upgrades and entertainment are Wants.',
      kn: 'ಆಹಾರ, ವಸತಿ, ಆರೋಗ್ಯ, ವಿದ್ಯುತ್ ಮತ್ತು ಶಿಕ್ಷಣ ಇವು ಅಗತ್ಯಗಳು (Needs); ಐಷಾರಾಮಿ ಮತ್ತು ಮನರಂಜನೆ ಬಯಕೆಗಳು (Wants).',
      hi: 'भोजन, आवास, स्वास्थ्य, बिजली-पानी और शिक्षा "ज़रूरतें" हैं; दिखावे और मनोरंजन से जुड़े खर्च "इच्छाएँ" हैं।',
    },
  },
  {
    id: 'q-bm-3',
    categoryId: 'budget-management',
    categoryLabel: {
      en: 'Budget Management',
      kn: 'ಬಜೆಟ್ ನಿರ್ವಹಣೆ',
      hi: 'बजट प्रबंधन',
    },
    question: {
      en: 'Under the 50/30/20 budgeting rule, if a family earns ₹20,000 per month, how much is targeted for Savings (20%)?',
      kn: '50/30/20 ನಿಯಮದ ಪ್ರಕಾರ, ₹20,000 ಮಾಸಿಕ ಆದಾಯದಲ್ಲಿ ಉಳಿತಾಯದ (20%) ಗುರಿ ಎಷ್ಟು?',
      hi: '50/30/20 बजट नियम के अनुसार, यदि किसी परिवार की मासिक आय ₹20,000 है, तो बचत (20%) का लक्ष्य कितना होगा?',
    },
    options: [
      { en: '₹1,000', kn: '₹1,000', hi: '₹1,000' },
      { en: '₹4,000', kn: '₹4,000', hi: '₹4,000' },
      { en: '₹10,000', kn: '₹10,000', hi: '₹10,000' },
      { en: '₹6,000', kn: '₹6,000', hi: '₹6,000' },
    ],
    correctIndex: 1,
    explanation: {
      en: '20% of ₹20,000 = ₹4,000 for Savings, while 50% (₹10,000) covers Needs and 30% (₹6,000) covers Wants.',
      kn: '₹20,000 ರ 20% = ₹4,000 ಉಳಿತಾಯಕ್ಕೆ, 50% (₹10,000) ಅಗತ್ಯಗಳಿಗೆ ಮತ್ತು 30% (₹6,000) ಬಯಕೆಗಳಿಗೆ.',
      hi: '₹20,000 का 20% = ₹4,000 बचत के लिए, जबकि 50% (₹10,000) ज़रूरतों और 30% (₹6,000) इच्छाओं के लिए होता है।',
    },
  },
  {
    id: 'q-bm-4',
    categoryId: 'budget-management',
    categoryLabel: {
      en: 'Budget Management',
      kn: 'ಬಜೆಟ್ ನಿರ್ವಹಣೆ',
      hi: 'बजट प्रबंधन',
    },
    question: {
      en: 'What is a practical way for seasonal farmers or irregular earners to avoid month-end cash shortages?',
      kn: 'ಕೃಷಿ ಅಥವಾ ಏರಿಳಿತದ ಆದಾಯ ಹೊಂದಿರುವವರು ಹಣದ ಕೊರತೆಯಾಗದಂತೆ ತಡೆಯಲು ಉತ್ತಮ ಮಾರ್ಗ ಯಾವುದು?',
      hi: 'मौसमी किसानों या अनियमित आमदनी वालों के लिए महीने के अंत में पैसे की कमी से बचने का व्यावहारिक तरीका क्या है?',
    },
    options: [
      {
        en: 'Spend all harvest money in the first week',
        kn: 'ಬೆಳೆ ಬಂದ ಮೊದಲ ವಾರದಲ್ಲೇ ಎಲ್ಲಾ ಹಣ ಖರ್ಚು ಮಾಡುವುದು',
        hi: 'फसल बिकने के पहले ही हफ्ते में सारा पैसा खर्च कर देना',
      },
      {
        en: 'Build a separate buffer fund during high-income months to support lean months',
        kn: 'ಹೆಚ್ಚು ಆದಾಯ ಬಂದ ತಿಂಗಳಲ್ಲಿ ಸ್ವಲ್ಪ ಹಣವನ್ನು ಬಫರ್ ನಿಧಿಯಾಗಿ ಉಳಿಸಿ ಕಡಿಮೆ ಆದಾಯದ ತಿಂಗಳಲ್ಲಿ ಬಳಸುವುದು',
        hi: 'अच्छी आमदनी वाले महीनों में अलग बफ़र फंड बचाना ताकि कम आमदनी वाले महीनों में काम आए',
      },
      {
        en: 'Never write down expenses',
        kn: 'ವೆಚ್ಚಗಳನ್ನು ಎಂದಿಗೂ ಬರೆದಿಡದಿರುವುದು',
        hi: 'खर्चों को कभी न लिखना',
      },
      {
        en: 'Borrow at 3% per month for groceries',
        kn: 'ದಿನಸಿಗಾಗಿ ತಿಂಗಳಿಗೆ 3% ಬಡ್ಡಿಗೆ ಸಾಲ ಮಾಡುವುದು',
        hi: 'राशन के लिए 3% मासिक ब्याज पर उधार लेना',
      },
    ],
    correctIndex: 1,
    explanation: {
      en: 'Saving extra during peak earning months and tracking weekly spending keeps cash flow steady throughout the year.',
      kn: 'ಹೆಚ್ಚು ಆದಾಯ ಬರುವ ತಿಂಗಳಲ್ಲಿ ಬಫರ್ ನಿಧಿ ತೆಗೆದಿಡುವುದರಿಂದ ವರ್ಷಪೂರ್ತಿ ಕುಟುಂಬದ ವೆಚ್ಚವನ್ನು ಸುಗಮವಾಗಿ ನಡೆಸಬಹುದು.',
      hi: 'अच्छी कमाई वाले महीनों में अतिरिक्त बचत रखने और साप्ताहिक खर्च लिखने से पूरे साल घर का खर्च आसानी से चलता है।',
    },
  },

  // 3. DIGITAL PAYMENT SAFETY
  {
    id: 'q-dps-1',
    categoryId: 'digital-payment-safety',
    categoryLabel: {
      en: 'Digital Payment Safety',
      kn: 'ಡಿಜಿಟಲ್ ಪಾವತಿ ಸುರಕ್ಷತೆ',
      hi: 'डिजिटल भुगतान सुरक्षा',
    },
    question: {
      en: 'What does UPI allow you to do with your bank account?',
      kn: 'ಯುಪಿಐ (UPI) ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯೊಂದಿಗೆ ಏನು ಮಾಡಲು ಅನುವು ಮಾಡಿಕೊಡುತ್ತದೆ?',
      hi: 'UPI आपको अपने बैंक खाते से क्या करने की सुविधा देता है?',
    },
    options: [
      {
        en: 'Transfer money 24×7 directly between bank accounts using a mobile phone',
        kn: 'ಮೊಬೈಲ್ ಫೋನ್ ಮೂಲಕ ದಿನದ 24 ಗಂಟೆಯೂ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್‌ನಿಂದ ಬ್ಯಾಂಕ್‌ಗೆ ಹಣ ವರ್ಗಾಯಿಸಲು',
        hi: 'मोबाइल फोन से 24×7 सीधे बैंक खातों के बीच पैसे भेजने और पाने की सुविधा',
      },
      {
        en: 'Print physical currency notes at home',
        kn: 'ಮನೆಯಲ್ಲಿ ನೋಟುಗಳನ್ನು ಮುದ್ರಿಸಲು',
        hi: 'घर पर कागज़ के नोट छापने की सुविधा',
      },
      {
        en: 'Bypass bank KYC rules permanently',
        kn: 'ಬ್ಯಾಂಕ್ ಕೆವೈಸಿ ನಿಯಮಗಳನ್ನು ತಪ್ಪಿಸಲು',
        hi: 'हमेशा के लिए बैंक के KYC नियमों से बचने की सुविधा',
      },
      {
        en: 'Increase loan amounts without repayment',
        kn: 'ಮರುಪಾವತಿ ಇಲ್ಲದೆ ಸಾಲ ಹೆಚ್ಚಿಸಿಕೊಳ್ಳಲು',
        hi: 'बिना चुकाए कर्ज की राशि बढ़ाने की सुविधा',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'UPI (Unified Payments Interface) connects bank accounts for instant, secure 24×7 transfers via UPI ID, phone number, or QR code.',
      kn: 'ಯುಪಿಐ (UPI) ಬ್ಯಾಂಕ್ ಖಾತೆಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ ಮೊಬೈಲ್, ಯುಪಿಐ ಐಡಿ ಅಥವಾ ಕ್ಯೂಆರ್ ಕೋಡ್ ಮೂಲಕ ತಕ್ಷಣ ಹಣ ವರ್ಗಾವಣೆಗೆ ನೆರವಾಗುತ್ತದೆ.',
      hi: 'UPI (यूनिफाइड पेमेंट्स इंटरफेस) बैंक खातों को जोड़ता है ताकि UPI ID, मोबाइल नंबर या QR कोड से 24×7 तुरंत पैसे भेजे जा सकें।',
    },
  },
  {
    id: 'q-dps-2',
    categoryId: 'digital-payment-safety',
    categoryLabel: {
      en: 'Digital Payment Safety',
      kn: 'ಡಿಜಿಟಲ್ ಪಾವತಿ ಸುರಕ್ಷತೆ',
      hi: 'डिजिटल भुगतान सुरक्षा',
    },
    question: {
      en: 'A stranger tells you to scan a QR code and enter your UPI PIN to RECEIVE ₹3,000 refund. What should you do?',
      kn: 'ಅಪರಿಚಿತರು "₹3,000 ರೀಫಂಡ್ ಪಡೆಯಲು ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಯುಪಿಐ ಪಿನ್ ಹಾಕಿ" ಎಂದರೆ ಏನು ಮಾಡಬೇಕು?',
      hi: 'कोई अनजान व्यक्ति कहे कि "₹3,000 रिफंड पाने के लिए QR कोड स्कैन करें और UPI PIN डालें", तो आपको क्या करना चाहिए?',
    },
    options: [
      {
        en: 'Refuse immediately—UPI PIN is ONLY for sending money, never for receiving it',
        kn: 'ತಕ್ಷಣ ನಿರಾಕರಿಸಿ—ಯುಪಿಐ ಪಿನ್ ಕೇವಲ ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ, ಪಡೆಯಲು ಪಿನ್ ಬೇಕಿಲ್ಲ',
        hi: 'तुरंत मना कर दें—UPI PIN सिर्फ पैसे भेजने के लिए होता है, पैसे पाने के लिए कभी नहीं',
      },
      {
        en: 'Enter your UPI PIN fast before the offer expires',
        kn: 'ಆಫರ್ ಮುಗಿಯುವ ಮುನ್ನ ತಕ್ಷಣ ಪಿನ್ ನಮೂದಿಸಿ',
        hi: 'ऑफर खत्म होने से पहले जल्दी से UPI PIN डाल दें',
      },
      {
        en: 'Share your ATM PIN instead',
        kn: 'ಬದಲಿಗೆ ಎಟಿಎಂ ಪಿನ್ ನೀಡಿ',
        hi: 'उसकी जगह अपना ATM PIN बता दें',
      },
      {
        en: 'Send ₹10 first to test',
        kn: 'ಪರೀಕ್ಷಿಸಲು ಮೊದಲು ₹10 ಕಳುಹಿಸಿ',
        hi: 'जाँचने के लिए पहले ₹10 भेज दें',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Entering your UPI PIN always deducts money from your bank account. Receiving money never requires scanning a QR or typing a PIN.',
      kn: 'ಯುಪಿಐ ಪಿನ್ ಹಾಕಿದರೆ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತವಾಗುತ್ತದೆ; ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ ಪಿನ್ ಅಥವಾ ಕ್ಯೂಆರ್ ಸ್ಕ್ಯಾನ್ ಅಗತ್ಯವಿಲ್ಲ.',
      hi: 'UPI PIN डालने से हमेशा आपके खाते से पैसे कटते हैं। पैसे प्राप्त करने के लिए कभी भी QR स्कैन करने या PIN डालने की जरूरत नहीं होती।',
    },
  },
  {
    id: 'q-dps-3',
    categoryId: 'digital-payment-safety',
    categoryLabel: {
      en: 'Digital Payment Safety',
      kn: 'ಡಿಜಿಟಲ್ ಪಾವತಿ ಸುರಕ್ಷತೆ',
      hi: 'डिजिटल भुगतान सुरक्षा',
    },
    question: {
      en: 'Someone calls claiming to be from your bank and asks for your 6-digit OTP to stop your account from closing. What is true?',
      kn: 'ಬ್ಯಾಂಕ್‌ನಿಂದ ಕರೆ ಮಾಡುತ್ತಿದ್ದೇನೆ ಎಂದು ಹೇಳಿ ಖಾತೆ ಬ್ಲಾಕ್ ಆಗದಂತೆ ತಡೆಯಲು 6 ಅಂಕಿಯ OTP ಕೇಳಿದರೆ ನಿಜವೇನು?',
      hi: 'कोई खुद को बैंक अधिकारी बताकर कॉल करे और खाता बंद होने से रोकने के लिए 6 अंकों का OTP पूछे, तो सच क्या है?',
    },
    options: [
      {
        en: 'Real banks NEVER ask for your OTP, PIN, or CVV over phone calls',
        kn: 'ನಿಜವಾದ ಬ್ಯಾಂಕ್‌ಗಳು ಎಂದಿಗೂ ಫೋನ್‌ನಲ್ಲಿ OTP, PIN ಅಥವಾ CVV ಕೇಳುವುದಿಲ್ಲ',
        hi: 'असली बैंक कभी भी फोन कॉल पर OTP, PIN या CVV नहीं पूछते',
      },
      {
        en: 'Banks always verify KYC using phone OTPs',
        kn: 'ಬ್ಯಾಂಕ್‌ಗಳು ಯಾವಾಗಲೂ ಫೋನ್ OTP ಮೂಲಕವೇ ಕೆವೈಸಿ ಮಾಡುತ್ತವೆ',
        hi: 'बैंक हमेशा फोन पर OTP पूछकर ही KYC करते हैं',
      },
      {
        en: 'It is safe to share the last 3 digits of an OTP',
        kn: 'OTP ಯ ಕೊನೆಯ 3 ಅಂಕಿಗಳನ್ನು ಹೇಳುವುದರಿಂದ ತೊಂದರೆಯಿಲ್ಲ',
        hi: 'OTP के आखिरी 3 अंक बता देना सुरक्षित है',
      },
      {
        en: 'You should install AnyDesk so they can verify',
        kn: 'ಅವರು ಪರಿಶೀಲಿಸಲು AnyDesk ಆ್ಯಪ್ ಹಾಕಿಕೊಳ್ಳಬೇಕು',
        hi: 'जाँच के लिए आपको AnyDesk ऐप डाउनलोड कर लेना चाहिए',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Never share OTP, UPI PIN, ATM PIN, or CVV with anyone. Visit your official bank branch or official bank app for KYC.',
      kn: 'ಯಾರಿಗೂ OTP, PIN ಅಥವಾ CVV ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಕೆವೈಸಿಗಾಗಿ ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ.',
      hi: 'किसी को भी OTP, UPI PIN, ATM PIN या CVV न बताएँ। KYC के लिए हमेशा अपनी बैंक शाखा या आधिकारिक बैंक ऐप का उपयोग करें।',
    },
  },
  {
    id: 'q-dps-4',
    categoryId: 'digital-payment-safety',
    categoryLabel: {
      en: 'Digital Payment Safety',
      kn: 'ಡಿಜಿಟಲ್ ಪಾವತಿ ಸುರಕ್ಷತೆ',
      hi: 'डिजिटल भुगतान सुरक्षा',
    },
    question: {
      en: 'Which of these is a major red flag of online payment fraud?',
      kn: 'ಈ ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಆನ್‌ಲೈನ್ ಪಾವತಿ ವಂಚನೆಯ ಪ್ರಮುಖ ಲಕ್ಷಣ ಯಾವುದು?',
      hi: 'इनमें से कौन-सा ऑनलाइन भुगतान धोखाधड़ी का बड़ा संकेत है?',
    },
    options: [
      {
        en: 'A caller asks you to install a screen-sharing app (like AnyDesk or TeamViewer) to fix a refund',
        kn: 'ರೀಫಂಡ್ ಸರಿಪಡಿಸಲು ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ (AnyDesk/TeamViewer) ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ಕೇಳುವುದು',
        hi: 'कॉल करने वाला रिफंड ठीक करने के लिए स्क्रीन-शेयरिंग ऐप (जैसे AnyDesk या TeamViewer) इंस्टॉल करने को कहे',
      },
      {
        en: 'Checking your passbook at a bank branch',
        kn: 'ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ಪಾಸ್‌ಬುಕ್ ಪರಿಶೀಲಿಸುವುದು',
        hi: 'बैंक शाखा में अपनी पासबुक अपडेट कराना',
      },
      {
        en: 'Verifying a shopkeeper’s printed QR name before paying ₹100',
        kn: '₹100 ಪಾವತಿಸುವ ಮೊದಲು ಅಂಗಡಿಯವರ ಹೆಸರು ಪರಿಶೀಲಿಸುವುದು',
        hi: '₹100 देने से पहले दुकानदार के QR कोड पर दिखने वाला नाम जाँचना',
      },
      {
        en: 'Enabling SMS alerts for bank transactions',
        kn: 'ಬ್ಯಾಂಕ್ ವಹಿವಾಟುಗಳಿಗೆ SMS ಅಲರ್ಟ್ ಸಕ್ರಿಯಗೊಳಿಸುವುದು',
        hi: 'बैंक लेनदेन के लिए SMS अलर्ट चालू रखना',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Screen-sharing apps let fraudsters view your SMS OTPs and banking screen remotely. Never install them for callers.',
      kn: 'ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್‌ಗಳಿಂದ ವಂಚಕರು ನಿಮ್ಮ ಫೋನ್ ಪರದೆ ಮತ್ತು OTP ಗಳನ್ನು ನೇರವಾಗಿ ನೋಡಬಲ್ಲರು.',
      hi: 'स्क्रीन-शेयरिंग ऐप से ठग दूर बैठे ही आपके फोन की स्क्रीन और SMS OTP देख सकते हैं। किसी कॉल करने वाले के कहने पर इन्हें कभी इंस्टॉल न करें।',
    },
  },
  {
    id: 'q-dps-5',
    categoryId: 'digital-payment-safety',
    categoryLabel: {
      en: 'Digital Payment Safety',
      kn: 'ಡಿಜಿಟಲ್ ಪಾವತಿ ಸುರಕ್ಷತೆ',
      hi: 'डिजिटल भुगतान सुरक्षा',
    },
    question: {
      en: 'Which national cyber fraud helpline number should you call immediately if money is stolen online in India?',
      kn: 'ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಹಣ ವಂಚನೆಯಾದರೆ ಭಾರತದಲ್ಲಿ ತಕ್ಷಣ ಕರೆ ಮಾಡಬೇಕಾದ ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆ ಯಾವುದು?',
      hi: 'भारत में ऑनलाइन पैसे की ठगी होने पर तुरंत किस राष्ट्रीय साइबर धोखाधड़ी हेल्पलाइन नंबर पर कॉल करना चाहिए?',
    },
    options: [
      { en: '1930', kn: '1930', hi: '1930' },
      { en: '108', kn: '108', hi: '108' },
      { en: '1000', kn: '1000', hi: '1000' },
      { en: '1999', kn: '1999', hi: '1999' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Dial 1930 right away and report on cybercrime.gov.in alongside notifying your bank to freeze fraudulent transfers.',
      kn: 'ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ದೂರು ನೀಡಿ ಹಾಗೂ ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸಿ.',
      hi: 'तुरंत 1930 पर कॉल करें, cybercrime.gov.in पर शिकायत दर्ज करें और संदिग्ध लेनदेन रोकने के लिए अपने बैंक को सूचित करें।',
    },
  },

  // 4. LOANS AND INSURANCE
  {
    id: 'q-li-1',
    categoryId: 'loans-insurance',
    categoryLabel: {
      en: 'Loans and Insurance',
      kn: 'ಸಾಲ ಮತ್ತು ವಿಮೆ',
      hi: 'कर्ज और बीमा',
    },
    question: {
      en: 'If an informal moneylender charges "3% per month" interest, what is that equal to per year?',
      kn: 'ಖಾಸಗಿ ಬಡ್ಡಿದಾರ "ತಿಂಗಳಿಗೆ 3% ಬಡ್ಡಿ" ಎಂದರೆ ಅದು ವರ್ಷಕ್ಕೆ ಎಷ್ಟು ಬಡ್ಡಿ ದರವಾಗುತ್ತದೆ?',
      hi: 'अगर कोई साहूकार "3% प्रति माह" ब्याज लेता है, तो वह सालाना कितने प्रतिशत के बराबर है?',
    },
    options: [
      { en: '36% per year', kn: 'ವರ್ಷಕ್ಕೆ 36%', hi: '36% प्रति वर्ष' },
      { en: '12% per year', kn: 'ವರ್ಷಕ್ಕೆ 12%', hi: '12% प्रति वर्ष' },
      { en: '3% per year', kn: 'ವರ್ಷಕ್ಕೆ 3%', hi: '3% प्रति वर्ष' },
      { en: '9% per year', kn: 'ವರ್ಷಕ್ಕೆ 9%', hi: '9% प्रति वर्ष' },
    ],
    correctIndex: 0,
    explanation: {
      en: '3% × 12 months = 36% per year—about 3 to 4 times costlier than formal bank or SHG loans.',
      kn: 'ತಿಂಗಳಿಗೆ 3% × 12 ತಿಂಗಳು = ವಾರ್ಷಿಕ 36%! ಇದು ಬ್ಯಾಂಕ್ ಸಾಲಕ್ಕಿಂತ 3–4 ಪಟ್ಟು ಹೆಚ್ಚು ದುಬಾರಿ.',
      hi: '3% × 12 महीने = 36% प्रति वर्ष—यह बैंक या स्वयं सहायता समूह के कर्ज से लगभग 3 से 4 गुना महँगा पड़ता है।',
    },
  },
  {
    id: 'q-li-2',
    categoryId: 'loans-insurance',
    categoryLabel: {
      en: 'Loans and Insurance',
      kn: 'ಸಾಲ ಮತ್ತು ವಿಮೆ',
      hi: 'कर्ज और बीमा',
    },
    question: {
      en: 'Using Simple Interest SI = (P × R × T) / 100, what is the simple interest on ₹10,000 at 8% per year for 2 years?',
      kn: 'ಸರಳ ಬಡ್ಡಿ ಸೂತ್ರದ ಪ್ರಕಾರ, ₹10,000 ಕ್ಕೆ ವಾರ್ಷಿಕ 8% ದರದಲ್ಲಿ 2 ವರ್ಷಕ್ಕೆ ಸರಳ ಬಡ್ಡಿ ಎಷ್ಟು?',
      hi: 'साधारण ब्याज के सूत्र SI = (P × R × T) / 100 से ₹10,000 पर 8% सालाना की दर से 2 साल का साधारण ब्याज कितना होगा?',
    },
    options: [
      { en: '₹1,600', kn: '₹1,600', hi: '₹1,600' },
      { en: '₹800', kn: '₹800', hi: '₹800' },
      { en: '₹2,400', kn: '₹2,400', hi: '₹2,400' },
      { en: '₹11,600', kn: '₹11,600', hi: '₹11,600' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'SI = (10,000 × 8 × 2) / 100 = ₹1,600. Compound interest, by contrast, also calculates interest on prior interest.',
      kn: 'ಸರಳ ಬಡ್ಡಿ = (10,000 × 8 × 2) / 100 = ₹1,600. ಚಕ್ರಬಡ್ಡಿಯಲ್ಲಿ ಹಿಂದಿನ ಬಡ್ಡಿಯ ಮೇಲೂ ಬಡ್ಡಿ ಸೇರುತ್ತದೆ.',
      hi: 'साधारण ब्याज = (10,000 × 8 × 2) / 100 = ₹1,600। जबकि चक्रवृद्धि ब्याज में पुराने ब्याज पर भी ब्याज जुड़ता है।',
    },
  },
  {
    id: 'q-li-3',
    categoryId: 'loans-insurance',
    categoryLabel: {
      en: 'Loans and Insurance',
      kn: 'ಸಾಲ ಮತ್ತು ವಿಮೆ',
      hi: 'कर्ज और बीमा',
    },
    question: {
      en: 'What does EMI stand for when repaying a bank loan?',
      kn: 'ಬ್ಯಾಂಕ್ ಸಾಲ ಮರುಪಾವತಿಯಲ್ಲಿ ಬಳಸುವ EMI ಪದದ ಪೂರ್ಣ ರೂಪವೇನು?',
      hi: 'बैंक कर्ज चुकाते समय EMI का पूरा नाम क्या होता है?',
    },
    options: [
      {
        en: 'Equated Monthly Installment',
        kn: 'ಈಕ್ವೇಟೆಡ್ ಮಂತ್ಲಿ ಇನ್‌ಸ್ಟಾಲ್‌ಮೆಂಟ್ (ಸಮಾನ ಮಾಸಿಕ ಕಂತು)',
        hi: 'इक्वेटेड मंथली इंस्टॉलमेंट (समान मासिक किस्त)',
      },
      {
        en: 'Extra Money Income',
        kn: 'ಎಕ್ಸ್‌ಟ್ರಾ ಮನಿ ಇನ್‌ಕಮ್',
        hi: 'एक्स्ट्रा मनी इनकम',
      },
      {
        en: 'Emergency Medical Insurance',
        kn: 'ತುರ್ತು ವೈದ್ಯಕೀಯ ವಿಮೆ',
        hi: 'इमरजेंसी मेडिकल इंश्योरेंस',
      },
      {
        en: 'Easy Money Interest',
        kn: 'ಸುಲಭ ಹಣದ ಬಡ್ಡಿ',
        hi: 'ईज़ी मनी इंटरेस्ट',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'EMI stands for Equated Monthly Installment—a fixed monthly payment covering both part of the principal and interest.',
      kn: 'EMI ಎಂದರೆ ಸಮಾನ ಮಾಸಿಕ ಕಂತು; ಪ್ರತಿ ತಿಂಗಳ ಕಂತಿನಲ್ಲಿ ಅಸಲು ಮತ್ತು ಬಡ್ಡಿ ಎರಡೂ ಸೇರಿರುತ್ತವೆ.',
      hi: 'EMI का अर्थ है समान मासिक किस्त—यह हर महीने चुकाई जाने वाली एक तय राशि है जिसमें मूलधन और ब्याज दोनों शामिल होते हैं।',
    },
  },
  {
    id: 'q-li-4',
    categoryId: 'loans-insurance',
    categoryLabel: {
      en: 'Loans and Insurance',
      kn: 'ಸಾಲ ಮತ್ತು ವಿಮೆ',
      hi: 'कर्ज और बीमा',
    },
    question: {
      en: 'Why is having Health or Accident Insurance important for a household?',
      kn: 'ಒಂದು ಕುಟುಂಬಕ್ಕೆ ಆರೋಗ್ಯ ಅಥವಾ ಅಪಘಾತ ವಿಮೆ ಏಕೆ ಮುಖ್ಯವಾಗಿದೆ?',
      hi: 'किसी परिवार के लिए स्वास्थ्य या दुर्घटना बीमा होना क्यों महत्वपूर्ण है?',
    },
    options: [
      {
        en: 'It protects family savings from being wiped out during major medical emergencies or tragedies',
        kn: 'ದೊಡ್ಡ ಆಸ್ಪತ್ರೆ ವೆಚ್ಚ ಅಥವಾ ಆಪತ್ತಿನ ಸಮಯದಲ್ಲಿ ಕುಟುಂಬದ ಉಳಿತಾಯ ಕರಗದಂತೆ ಕಾಪಾಡುತ್ತದೆ',
        hi: 'यह बड़े अस्पताल खर्च या अनहोनी के समय परिवार की जमा बचत को खत्म होने से बचाता है',
      },
      {
        en: 'It guarantees fixed monthly stock-market profits',
        kn: 'ಇದು ಪ್ರತಿ ತಿಂಗಳು ಷೇರು ಮಾರುಕಟ್ಟೆಯ ಲಾಭ ನೀಡುತ್ತದೆ',
        hi: 'यह हर महीने शेयर बाज़ार से तय मुनाफा देता है',
      },
      {
        en: 'It removes the need for a bank account',
        kn: 'ಇದರಿಂದ ಬ್ಯಾಂಕ್ ಖಾತೆಯ ಅಗತ್ಯವಿರುವುದಿಲ್ಲ',
        hi: 'इससे बैंक खाते की जरूरत नहीं रहती',
      },
      {
        en: 'It cancels utility bills',
        kn: 'ವಿದ್ಯುತ್ ಬಿಲ್ ಮನ್ನಾ ಮಾಡುತ್ತದೆ',
        hi: 'इससे बिजली के बिल माफ़ हो जाते हैं',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Insurance acts as a financial safety shield against unexpected hospital bills, accidents, crop loss, or death of an earner.',
      kn: 'ವಿಮೆಯು ಅನಿರೀಕ್ಷಿತ ಆಸ್ಪತ್ರೆ ಬಿಲ್, ಅಪಘಾತ, ಬೆಳೆ ನಷ್ಟ ಅಥವಾ ದುಡಿಯುವ ವ್ಯಕ್ತಿಯ ಅಗಾಲಿಕ ನಿಧನದ ವೇಳೆ ಕುಟುಂಬಕ್ಕೆ ಆರ್ಥಿಕ ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ.',
      hi: 'बीमा अचानक आने वाले अस्पताल बिल, दुर्घटना, फसल नुकसान या कमाने वाले सदस्य के न रहने पर परिवार को आर्थिक सुरक्षा कवच देता है।',
    },
  },
  {
    id: 'q-li-5',
    categoryId: 'loans-insurance',
    categoryLabel: {
      en: 'Loans and Insurance',
      kn: 'ಸಾಲ ಮತ್ತು ವಿಮೆ',
      hi: 'कर्ज और बीमा',
    },
    question: {
      en: 'Which practice is part of responsible borrowing?',
      kn: 'ಈ ಕೆಳಗಿನವುಗಳಲ್ಲಿ ಜವಾಬ್ದಾರಿಯುತ ಸಾಲದ ಅಭ್ಯಾಸ ಯಾವುದು?',
      hi: 'इनमें से कौन-सी आदत ज़िम्मेदारी से कर्ज लेने का हिस्सा है?',
    },
    options: [
      {
        en: 'Keeping monthly EMIs within 30%–35% of income and paying every EMI on time',
        kn: 'ಮಾಸಿಕ EMI ಆದಾಯದ 30%–35% ಒಳಗಿರುವಂತೆ ನೋಡಿಕೊಂಡು ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ಕಟ್ಟುವುದು',
        hi: 'मासिक EMI को आय के 30%–35% के भीतर रखना और हर किस्त समय पर चुकाना',
      },
      {
        en: 'Signing blank loan forms without reading interest rates',
        kn: 'ಬಡ್ಡಿ ದರ ಓದದೆ ಖಾಲಿ ಸಾಲದ ಪತ್ರಕ್ಕೆ ಸಹಿ ಹಾಕುವುದು',
        hi: 'ब्याज दर पढ़े बिना खाली कर्ज फॉर्म पर हस्ताक्षर कर देना',
      },
      {
        en: 'Using an unregistered phone app that reads all your contacts',
        kn: 'ಫೋನ್ ಕಾಂಟ್ಯಾಕ್ಟ್‌ಗಳನ್ನು ಓದುವ ಅನಧಿಕೃತ ಆ್ಯಪ್‌ನಲ್ಲಿ ಸಾಲ ಪಡೆಯುವುದು',
        hi: 'आपके फोन के सारे संपर्क पढ़ने वाले अनधिकृत लोन ऐप से कर्ज लेना',
      },
      {
        en: 'Taking one loan just to pay off another every month',
        kn: 'ಪ್ರತಿ ತಿಂಗಳು ಹಳೆಯ ಸಾಲ ತೀರಿಸಲು ಹೊಸ ಸಾಲ ಮಾಡುವುದು',
        hi: 'हर महीने एक कर्ज चुकाने के लिए दूसरा कर्ज लेना',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Keeping EMIs affordable, borrowing from formal banks/SHGs, and paying on time protects your family budget and CIBIL score.',
      kn: 'ಕೈಗೆಟಕುವ EMI ಮಿತಿ, ಬ್ಯಾಂಕ್/SHG ಮೂಲಕ ಸಾಲ ಮತ್ತು ಸಮಯಕ್ಕೆ ಸರಿಯಾದ ಮರುಪಾವತಿ ನಿಮ್ಮ ಕುಟುಂಬ ಮತ್ತು ಸಿಬಿಲ್ ಸ್ಕೋರ್ ರಕ್ಷಿಸುತ್ತದೆ.',
      hi: 'किफायती EMI रखना, बैंक या स्वयं सहायता समूह से कर्ज लेना और समय पर भुगतान करना आपके परिवार के बजट व CIBIL स्कोर की रक्षा करता है।',
    },
  },

  // 5. GOVERNMENT SCHEMES
  {
    id: 'q-sch-1',
    categoryId: 'schemes',
    categoryLabel: {
      en: 'Insurance & Govt Schemes',
      kn: 'ವಿಮೆ ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
      hi: 'बीमा और सरकारी योजनाएँ',
    },
    question: {
      en: 'Under Pradhan Mantri Suraksha Bima Yojana (PMSBY), what is the annual premium for ₹2,00,000 accidental cover?',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಸುರಕ್ಷಾ ಬಿಮಾ ಯೋಜನೆ (PMSBY) ಅಡಿಯಲ್ಲಿ ₹2,00,000 ಅಪಘಾತ ವಿಮೆಗೆ ವಾರ್ಷಿಕ ಪ್ರೀಮಿಯಂ ಎಷ್ಟು?',
      hi: 'प्रधानमंत्री सुरक्षा बीमा योजना (PMSBY) के तहत ₹2,00,000 के दुर्घटना बीमा के लिए सालाना प्रीमियम कितना है?',
    },
    options: [
      { en: '₹20 per year', kn: 'ವರ್ಷಕ್ಕೆ ₹20', hi: '₹20 प्रति वर्ष' },
      { en: '₹2,000 per year', kn: 'ವರ್ಷಕ್ಕೆ ₹2,000', hi: '₹2,000 प्रति वर्ष' },
      { en: '₹5,000 per year', kn: 'ವರ್ಷಕ್ಕೆ ₹5,000', hi: '₹5,000 प्रति वर्ष' },
      { en: '₹500 per month', kn: 'ತಿಂಗಳಿಗೆ ₹500', hi: '₹500 प्रति माह' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'PMSBY offers ₹2 lakh accidental death/disability cover for eligible account holders aged 18–70 at ₹20 per year.',
      kn: '18–70 ವರ್ಷ ವಯಸ್ಸಿನ ಅರ್ಹ ಖಾತೆದಾರರಿಗೆ ವರ್ಷಕ್ಕೆ ₹20 ಪ್ರೀಮಿಯಂನಲ್ಲಿ ₹2 ಲಕ್ಷದ ಅಪಘಾತ ವಿಮಾ ರಕ್ಷಣೆ ಸಿಗುತ್ತದೆ.',
      hi: 'PMSBY 18 से 70 वर्ष के पात्र खाताधारकों को सिर्फ ₹20 प्रति वर्ष में ₹2 लाख का दुर्घटना मृत्यु/विकलांगता बीमा देता है।',
    },
  },
  {
    id: 'q-sch-2',
    categoryId: 'schemes',
    categoryLabel: {
      en: 'Insurance & Govt Schemes',
      kn: 'ವಿಮೆ ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
      hi: 'बीमा और सरकारी योजनाएँ',
    },
    question: {
      en: 'Which government savings scheme is specifically created for a girl child below age 10?',
      kn: '10 ವರ್ಷದೊಳಗಿನ ಹೆಣ್ಣು ಮಗುವಿನ ಶಿಕ್ಷಣ ಮತ್ತು ಭವಿಷ್ಯಕ್ಕಾಗಿ ರೂಪಿಸಲಾದ ಸರ್ಕಾರಿ ಉಳಿತಾಯ ಯೋಜನೆ ಯಾವುದು?',
      hi: '10 वर्ष से कम उम्र की बालिका के लिए विशेष रूप से कौन-सी सरकारी बचत योजना बनाई गई है?',
    },
    options: [
      {
        en: 'Sukanya Samriddhi Yojana (SSY)',
        kn: 'ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಯೋಜನೆ (SSY)',
        hi: 'सुकन्या समृद्धि योजना (SSY)',
      },
      {
        en: 'Pradhan Mantri Fasal Bima Yojana',
        kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ',
        hi: 'प्रधानमंत्री फसल बीमा योजना',
      },
      {
        en: 'Atal Pension Yojana',
        kn: 'ಅಟಲ್ ಪಿಂಚಣಿ ಯೋಜನೆ',
        hi: 'अटल पेंशन योजना',
      },
      {
        en: 'Kisan Credit Card',
        kn: 'ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್',
        hi: 'किसान क्रेडिट कार्ड',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Sukanya Samriddhi Yojana (SSY) can be opened at banks or post offices for a girl child below 10 years of age.',
      kn: '10 ವರ್ಷದೊಳಗಿನ ಹೆಣ್ಣು ಮಗುವಿನ ಹೆಸರಿನಲ್ಲಿ ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿಯಲ್ಲಿ ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಖಾತೆ ತೆರೆಯಬಹುದು.',
      hi: '10 वर्ष से कम उम्र की बेटी के नाम पर बैंक या डाकघर में सुकन्या समृद्धि योजना (SSY) खाता खोला जा सकता है।',
    },
  },
  {
    id: 'q-sch-3',
    categoryId: 'schemes',
    categoryLabel: {
      en: 'Insurance & Govt Schemes',
      kn: 'ವಿಮೆ ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
      hi: 'बीमा और सरकारी योजनाएँ',
    },
    question: {
      en: 'What is the entry age limit for joining Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY) and its annual premium?',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಜೀವನ್ ಜ್ಯೋತಿ ಬಿಮಾ ಯೋಜನೆ (PMJJBY) ಸೇರಲು ವಯೋಮಿತಿ ಮತ್ತು ವಾರ್ಷಿಕ ಪ್ರೀಮಿಯಂ ಎಷ್ಟು?',
      hi: 'प्रधानमंत्री जीवन ज्योति बीमा योजना (PMJJBY) में जुड़ने की आयु सीमा और सालाना प्रीमियम कितना है?',
    },
    options: [
      {
        en: '18 to 50 years · ₹436 per year',
        kn: '18 ರಿಂದ 50 ವರ್ಷ · ವರ್ಷಕ್ಕೆ ₹436',
        hi: '18 से 50 वर्ष · ₹436 प्रति वर्ष',
      },
      {
        en: '18 to 70 years · ₹20 per year',
        kn: '18 ರಿಂದ 70 ವರ್ಷ · ವರ್ಷಕ್ಕೆ ₹20',
        hi: '18 से 70 वर्ष · ₹20 प्रति वर्ष',
      },
      {
        en: '25 to 60 years · ₹2,000 per year',
        kn: '25 ರಿಂದ 60 ವರ್ಷ · ವರ್ಷಕ್ಕೆ ₹2,000',
        hi: '25 से 60 वर्ष · ₹2,000 प्रति वर्ष',
      },
      {
        en: 'Below 10 years · ₹250 per year',
        kn: '10 ವರ್ಷದೊಳಗೆ · ವರ್ಷಕ್ಕೆ ₹250',
        hi: '10 वर्ष से कम · ₹250 प्रति वर्ष',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'PMJJBY covers ages 18–50 at entry (renewable up to age 55) at ₹436/year, with a 30-day lien period for non-accidental deaths.',
      kn: 'PMJJBY ಯೋಜನೆಗೆ 18–50 ವರ್ಷದೊಳಗೆ ಸೇರಬಹುದು (55 ರವರೆಗೆ ನವೀಕರಣ), ವಾರ್ಷಿಕ ಪ್ರೀಮಿಯಂ ₹436 ಆಗಿದೆ.',
      hi: 'PMJJBY में 18–50 वर्ष की उम्र में ₹436 सालाना पर जुड़ सकते हैं (55 वर्ष तक नवीनीकरण), जिसमें सामान्य मृत्यु पर 30 दिन की प्रतीक्षा अवधि होती है।',
    },
  },
  {
    id: 'q-sch-4',
    categoryId: 'schemes',
    categoryLabel: {
      en: 'Insurance & Govt Schemes',
      kn: 'ವಿಮೆ ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
      hi: 'बीमा और सरकारी योजनाएँ',
    },
    question: {
      en: 'Who is eligible to enroll as a new subscriber in Atal Pension Yojana (APY)?',
      kn: 'ಅಟಲ್ ಪಿಂಚಣಿ ಯೋಜನೆ (APY) ಗೆ ಹೊಸದಾಗಿ ಸೇರಲು ಯಾರು ಅರ್ಹರಾಗಿದ್ದಾರೆ?',
      hi: 'अटल पेंशन योजना (APY) में नए सदस्य के रूप में जुड़ने के लिए कौन पात्र है?',
    },
    options: [
      {
        en: 'Indian citizens aged 18 to 40 with a savings account who are NOT income-tax payers',
        kn: 'ಉಳಿತಾಯ ಖಾತೆ ಹೊಂದಿರುವ ಮತ್ತು ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿಸದ 18–40 ವರ್ಷದ ಭಾರತೀಯ ನಾಗರಿಕರು',
        hi: 'बचत खाते वाले 18 से 40 वर्ष के भारतीय नागरिक जो आयकरदाता (Income-Tax Payer) नहीं हैं',
      },
      {
        en: 'Only senior citizens above age 65',
        kn: 'ಕೇವಲ 65 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಹಿರಿಯ ನಾಗರಿಕರು',
        hi: 'केवल 65 वर्ष से अधिक उम्र के वरिष्ठ नागरिक',
      },
      {
        en: 'All income-tax payers aged 45 to 60',
        kn: '45 ರಿಂದ 60 ವರ್ಷದ ಎಲ್ಲಾ ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರು',
        hi: '45 से 60 वर्ष के सभी आयकरदाता',
      },
      {
        en: 'Only central government employees',
        kn: 'ಕೇವಲ ಕೇಂದ್ರ ಸರ್ಕಾರಿ ನೌಕರರು',
        hi: 'केवल केंद्र सरकार के कर्मचारी',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'APY is open to non-taxpaying citizens aged 18–40 years with a savings account, offering ₹1,000–₹5,000 guaranteed pension from age 60.',
      kn: 'ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿಸದ 18–40 ವರ್ಷದ ನಾಗರಿಕರು APY ಸೇರಿ 60 ವರ್ಷದ ನಂತರ ₹1,000–₹5,000 ಪಿಂಚಣಿ ಪಡೆಯಬಹುದು.',
      hi: 'APY में 18–40 वर्ष के गैर-आयकरदाता नागरिक बचत खाते से जुड़कर 60 की उम्र के बाद ₹1,000–₹5,000 की पक्की मासिक पेंशन पा सकते हैं।',
    },
  },
  {
    id: 'q-sch-5',
    categoryId: 'schemes',
    categoryLabel: {
      en: 'Insurance & Govt Schemes',
      kn: 'ವಿಮೆ ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
      hi: 'बीमा और सरकारी योजनाएँ',
    },
    question: {
      en: 'What is the maturity tenure and annual deposit range for a Public Provident Fund (PPF) account?',
      kn: 'ಸಾರ್ವಜನಿಕ ಭವಿಷ್ಯ ನಿಧಿ (PPF) ಖಾತೆಯ ಪಕ್ವತಾ ಅವಧಿ ಮತ್ತು ವಾರ್ಷಿಕ ಠೇವಣಿ ಮಿತಿ ಎಷ್ಟು?',
      hi: 'लोक भविष्य निधि (PPF) खाते की परिपक्वता अवधि और सालाना जमा सीमा क्या है?',
    },
    options: [
      {
        en: '15 full financial years · ₹500 to ₹1,50,000 per year',
        kn: '15 ಪೂರ್ಣ ಆರ್ಥಿಕ ವರ್ಷಗಳು · ವರ್ಷಕ್ಕೆ ₹500 ರಿಂದ ₹1,50,000',
        hi: '15 पूर्ण वित्तीय वर्ष · ₹500 से ₹1,50,000 प्रति वर्ष',
      },
      {
        en: '3 years · ₹100 to ₹10,000 per year',
        kn: '3 ವರ್ಷಗಳು · ವರ್ಷಕ್ಕೆ ₹100 ರಿಂದ ₹10,000',
        hi: '3 वर्ष · ₹100 से ₹10,000 प्रति वर्ष',
      },
      {
        en: '21 years · ₹250 to ₹1,50,000 per year',
        kn: '21 ವರ್ಷಗಳು · ವರ್ಷಕ್ಕೆ ₹250 ರಿಂದ ₹1,50,000',
        hi: '21 वर्ष · ₹250 से ₹1,50,000 प्रति वर्ष',
      },
      {
        en: '5 years · Minimum ₹25,000 per year',
        kn: '5 ವರ್ಷಗಳು · ಕನಿಷ್ಠ ₹25,000',
        hi: '5 वर्ष · न्यूनतम ₹25,000 प्रति वर्ष',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'PPF matures after 15 complete financial years (extendable in 5-year blocks) and accepts ₹500 to ₹1,50,000 per financial year.',
      kn: 'PPF ಖಾತೆ 15 ಪೂರ್ಣ ಆರ್ಥಿಕ ವರ್ಷಗಳಿಗೆ ಪಕ್ವವಾಗುತ್ತದೆ (ನಂತರ 5 ವರ್ಷಗಳಂತೆ ವಿಸ್ತರಿಸಬಹುದು) ಹಾಗೂ ವರ್ಷಕ್ಕೆ ₹500–₹1,50,000 ಜಮಾ ಮಾಡಬಹುದು.',
      hi: 'PPF खाता 15 पूर्ण वित्तीय वर्षों में परिपक्व होता है (जिसे 5-5 साल के लिए बढ़ाया जा सकता है) और इसमें सालाना ₹500 से ₹1,50,000 तक जमा किए जा सकते हैं।',
    },
  },
  {
    id: 'q-sch-6',
    categoryId: 'schemes',
    categoryLabel: {
      en: 'Insurance & Govt Schemes',
      kn: 'ವಿಮೆ ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
      hi: 'बीमा और सरकारी योजनाएँ',
    },
    question: {
      en: 'Under PMJDY, what condition applies to claim the inbuilt RuPay debit card accidental insurance cover?',
      kn: 'PMJDY ರೂಪೇ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಅಪಘಾತ ವಿಮಾ ರಕ್ಷಣೆ ಪಡೆಯಲು ಯಾವ ಷರತ್ತು ಅನ್ವಯಿಸುತ್ತದೆ?',
      hi: 'PMJDY के तहत RuPay डेबिट कार्ड के साथ मिलने वाला दुर्घटना बीमा क्लेम करने के लिए कौन-सी शर्त लागू होती है?',
    },
    options: [
      {
        en: 'At least one customer-induced transaction within 90 days prior to the accident (including accident date)',
        kn: 'ಅಪಘಾತದ ಹಿಂದಿನ 90 ದಿನಗಳಲ್ಲಿ ಕನಿಷ್ಠ ಒಂದು ಕಾರ್ಡ್ ವಹಿವಾಟು ನಡೆಸಿರಬೇಕು',
        hi: 'दुर्घटना से पहले के 90 दिनों के भीतर (दुर्घटना की तारीख सहित) कार्ड से कम से कम एक लेनदेन किया गया हो',
      },
      {
        en: 'Maintaining a ₹50,000 minimum balance daily',
        kn: 'ಪ್ರತಿದಿನ ₹50,000 ಕನಿಷ್ಠ ಬ್ಯಾಲೆನ್ಸ್ ಕಾಯ್ದುಕೊಳ್ಳಬೇಕು',
        hi: 'रोज़ाना ₹50,000 न्यूनतम बैलेंस बनाए रखना',
      },
      {
        en: 'Paying ₹500 monthly card fee',
        kn: 'ತಿಂಗಳಿಗೆ ₹500 ಕಾರ್ಡ್ ಶುಲ್ಕ ಕಟ್ಟಬೇಕು',
        hi: 'हर महीने ₹500 कार्ड शुल्क देना',
      },
      {
        en: 'No transaction is ever needed after opening the account',
        kn: 'ಖಾತೆ ತೆರೆದ ನಂತರ ಯಾವುದೇ ವಹಿವಾಟು ಅಗತ್ಯವಿಲ್ಲ',
        hi: 'खाता खोलने के बाद कभी किसी लेनदेन की जरूरत नहीं होती',
      },
    ],
    correctIndex: 0,
    explanation: {
      en: 'To remain eligible for the PMJDY RuPay accident cover, the cardholder must perform at least one transaction (ATM, PoS, e-commerce, or Bank Mitra) within 90 days before the accident.',
      kn: 'ವಿಮೆ ಪಡೆಯಲು ಅಪಘಾತದ ದಿನಾಂಕದ ಹಿಂದಿನ 90 ದಿನಗಳ ಒಳಗೆ ಕನಿಷ್ಠ ಒಂದು ಬಾರಿ ರೂಪೇ ಕಾರ್ಡ್ ವಹಿವಾಟು ನಡೆಸಿರಬೇಕು.',
      hi: 'PMJDY RuPay दुर्घटना बीमा के पात्र बने रहने के लिए दुर्घटना से 90 दिनों के भीतर ATM, PoS, ऑनलाइन या बैंक मित्र के ज़रिए कम से कम एक कार्ड लेनदेन जरूरी है।',
    },
  },
];
