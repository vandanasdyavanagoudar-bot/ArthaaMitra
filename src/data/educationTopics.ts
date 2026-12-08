import { LearningCategory, LearningTopic } from '../types';

const EXAMPLE_DISCLAIMER = {
  en: 'Note: Numbers shown above are illustrative examples for learning purposes only. Actual bank or post office interest rates vary by institution and time, and returns are not guaranteed.',
  kn: 'ಗಮನಿಸಿ: ಇಲ್ಲಿ ನೀಡಿರುವ ಅಂಕಿಅಂಶಗಳು ಕೇವಲ ಕಲಿಕೆಗಾಗಿ ಮಾದರಿ ಉದಾಹರಣೆಗಳಾಗಿವೆ. ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿ ಬಡ್ಡಿ ದರಗಳು ಕಾಲಕಾಲಕ್ಕೆ ಬದಲಾಗುತ್ತವೆ ಮತ್ತು ಖಚಿತ ಲಾಭದ ಭರವಸೆ ಇರುವುದಿಲ್ಲ.',
  hi: 'नोट: ऊपर दिखाए गए आँकड़े केवल सीखने के लिए उदाहरण हैं। वास्तविक बैंक या डाकघर की ब्याज दरें संस्था और समय के अनुसार बदलती हैं और रिटर्न की कोई गारंटी नहीं होती।',
};

export const LEARNING_CATEGORIES: LearningCategory[] = [
  {
    id: 'savings-banking',
    orderLabel: '01',
    title: {
      en: 'Savings and Banking',
      kn: 'ಉಳಿತಾಯ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್',
      hi: 'बचत और बैंकिंग',
    },
    description: {
      en: 'Understand the habit of saving, types of Indian bank accounts, opening an account with KYC, FDs/RDs, and building an emergency fund.',
      kn: 'ಉಳಿತಾಯದ ಮಹತ್ವ, ಬ್ಯಾಂಕ್ ಖಾತೆಗಳ ವಿಧಗಳು, ಖಾತೆ ತೆರೆಯುವ ವಿಧಾನ, ಎಫ್‌ಡಿ/ಆರ್‌ಡಿ ಮತ್ತು ತುರ್ತು ನಿಧಿಯ ಅಗತ್ಯವನ್ನು ಕಲಿಯಿರಿ.',
      hi: 'बचत की आदत, भारतीय बैंक खातों के प्रकार, KYC के साथ खाता खोलना, FD/RD और आपातकालीन फंड बनाना समझें।',
    },
    image: '/src/assets/images/edu_rural_banking_1795530997959.jpg',
    imageAlt:
      'Rural banking correspondent explaining bank passbook and debit card to a resident',
    topics: [
      {
        id: 'sb-what-is-saving',
        categoryId: 'savings-banking',
        readTimeMinutes: 3,
        title: {
          en: 'What is saving?',
          kn: 'ಉಳಿತಾಯ ಎಂದರೇನು?',
          hi: 'बचत क्या है?',
        },
        shortSummary: {
          en: 'Setting aside a part of your income before spending, so you are prepared for future needs and goals.',
          kn: 'ಭವಿಷ್ಯದ ಅಗತ್ಯಗಳು ಮತ್ತು ಗುರಿಗಳಿಗಾಗಿ ಖರ್ಚು ಮಾಡುವ ಮೊದಲು ಆದಾಯದ ಒಂದು ಭಾಗವನ್ನು ಪಕ್ಕಕ್ಕೆ ಇಡುವುದು.',
          hi: 'खर्च करने से पहले अपनी आय का एक हिस्सा अलग रखना, ताकि आप भविष्य की जरूरतों और लक्ष्यों के लिए तैयार रहें।',
        },
        explanation: [
          {
            en: 'Saving means keeping aside a portion of your regular income—whether from salary, farming, small business, or student pocket money—instead of spending all of it right away.',
            kn: 'ಉಳಿತಾಯ ಎಂದರೆ ನಿಮ್ಮ ಸಂಬಳ, ಕೃಷಿ ಆದಾಯ, ಸಣ್ಣ ವ್ಯಾಪಾರ ಅಥವಾ ವಿದ್ಯಾರ್ಥಿಗಳ ಪಾಕೆಟ್ ಮನಿ—ಯಾವುದೇ ಆದಾಯವನ್ನು ಪೂರ್ತಿ ಖರ್ಚು ಮಾಡದೆ, ಅದರ ಒಂದು ಭಾಗವನ್ನು ಭವಿಷ್ಯಕ್ಕಾಗಿ ಸುರಕ್ಷಿತವಾಗಿ ತೆಗೆದಿಡುವುದು.',
            hi: 'बचत का अर्थ है अपनी नियमित आय—चाहे वह वेतन, खेती, छोटे व्यापार या छात्र के पॉकेट मनी से हो—को तुरंत पूरा खर्च करने के बजाय उसका एक हिस्सा अलग सुरक्षित रखना।',
          },
          {
            en: 'A helpful habit is: Income minus Savings = Expenses. When you save first and spend what remains, your savings grow steadily even if you start with small rupee amounts.',
            kn: 'ಒಂದು ಉತ್ತಮ ಅಭ್ಯಾಸವೆಂದರೆ: ಆದಾಯ ಕಳೆದು ಉಳಿತಾಯ = ಖರ್ಚು. ಮೊದಲು ಉಳಿತಾಯ ಮಾಡಿ ಉಳಿದ ಹಣದಲ್ಲಿ ಖರ್ಚು ಮಾಡಿದರೆ, ಸಣ್ಣ ಮೊತ್ತದಿಂದಲೂ ಕ್ರಮೇಣ ದೊಡ್ಡ ನಿಧಿ ನಿರ್ಮಾಣವಾಗುತ್ತದೆ.',
            hi: 'एक अच्छी आदत है: आय − बचत = खर्च। जब आप पहले बचत करते हैं और बचे पैसों से खर्च चलाते हैं, तो छोटे रुपये से शुरू करके भी आपकी बचत धीरे-धीरे बढ़ती है।',
          },
        ],
        exampleTitle: {
          en: 'Saving ₹50 a day as a student or earner',
          kn: 'ದಿನಕ್ಕೆ ₹50 ಉಳಿತಾಯದ ಉದಾಹರಣೆ',
          hi: 'छात्र या कामगार के रूप में रोज़ ₹50 बचाने का उदाहरण',
        },
        exampleBody: {
          en: 'For example, if you set aside ₹50 every day, in 30 days you accumulate ₹1,500. Over 12 months, those small daily savings add up to ₹18,000 in principal alone—enough to buy college textbooks or repair a bicycle without borrowing.',
          kn: 'ಉದಾಹರಣೆಗೆ, ನೀವು ಪ್ರತಿದಿನ ₹50 ಉಳಿಸಿದರೆ 30 ದಿನಗಳಲ್ಲಿ ₹1,500 ಸಂಗ್ರಹವಾಗುತ್ತದೆ. 12 ತಿಂಗಳಲ್ಲಿ ಕೇವಲ ನಿಮ್ಮ ಅಸಲು ಉಳಿತಾಯವೇ ₹18,000 ಆಗುತ್ತದೆ—ಇದರಿಂದ ಸಾಲ ಮಾಡದೆ ಪುಸ್ತಕ ಅಥವಾ ಅಗತ್ಯ ವಸ್ತುಗಳನ್ನು ಖರೀದಿಸಬಹುದು.',
          hi: 'उदाहरण के लिए, यदि आप हर दिन ₹50 अलग रखते हैं, तो 30 दिनों में ₹1,500 जमा होते हैं। 12 महीनों में यह छोटी-सी रोज़ाना बचत केवल मूलधन में ही ₹18,000 बन जाती है—जिससे आप बिना उधार लिए किताबें या ज़रूरी सामान खरीद सकते हैं।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: 'Save first on the day you receive income, not only if money is left over at month-end.',
            kn: 'ತಿಂಗಳ ಕೊನೆಯಲ್ಲಿ ಉಳಿದರೆ ನೋಡೋಣ ಎನ್ನದೆ, ಆದಾಯ ಬಂದ ದಿನವೇ ಮೊದಲು ಉಳಿಸಿ.',
            hi: 'जिस दिन आय मिले उसी दिन पहले बचत करें, महीने के अंत में पैसे बचने का इंतज़ार न करें।',
          },
          {
            en: 'Keep saved money in a bank or Post Office account rather than in a cash box at home, so it stays safe from theft or impulse spending.',
            kn: 'ಹಣವನ್ನು ಮನೆಯಲ್ಲಿ ಇಡುವ ಬದಲು ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿಯಲ್ಲಿ ಇಟ್ಟರೆ ಕಳ್ಳತನ ಅಥವಾ ಅನಗತ್ಯ ಖರ್ಚು ತಪ್ಪುತ್ತದೆ.',
            hi: 'बचाया गया पैसा घर के डिब्बे में रखने के बजाय बैंक या डाकघर खाते में रखें, ताकि वह चोरी और फिजूलखर्ची से सुरक्षित रहे।',
          },
        ],
        practicalTip: {
          en: 'Begin with an amount you can comfortably repeat every week or month, such as ₹100 or ₹500.',
          kn: 'ಪ್ರತಿ ವಾರ ಅಥವಾ ತಿಂಗಳು ಸುಲಭವಾಗಿ ಮುಂದುವರಿಸಬಹುದಾದ ₹100 ಅಥವಾ ₹500 ರಂತಹ ಸಣ್ಣ ಮೊತ್ತದಿಂದ ಆರಂಭಿಸಿ.',
          hi: 'ऐसी छोटी राशि से शुरुआत करें जिसे आप हर हफ्ते या महीने आसानी से दोहरा सकें, जैसे ₹100 या ₹500।',
        },
      },
      {
        id: 'sb-account-types',
        categoryId: 'savings-banking',
        readTimeMinutes: 4,
        title: {
          en: 'Types of bank accounts',
          kn: 'ಬ್ಯಾಂಕ್ ಖಾತೆಗಳ ವಿಧಗಳು',
          hi: 'बैंक खातों के प्रकार',
        },
        shortSummary: {
          en: 'Comparing Savings Accounts, Jan Dhan (BSBDA), Current Accounts, and Salary Accounts in India.',
          kn: 'ಉಳಿತಾಯ ಖಾತೆ, ಜನ ಧನ್ (BSBDA), ಚಾಲ್ತಿ ಖಾತೆ ಮತ್ತು ವೇತನ ಖಾತೆಗಳ ನಡುವಿನ ವ್ಯತ್ಯಾಸ.',
          hi: 'भारत में बचत खाता, जन धन (BSBDA), चालू खाता और वेतन खाते की तुलना।',
        },
        explanation: [
          {
            en: 'Indian banks offer different types of accounts depending on whether you are a student, farmer, homemaker, salaried worker, or shop owner. Choosing the right one prevents unnecessary minimum-balance penalties.',
            kn: 'ನೀವು ವಿದ್ಯಾರ್ಥಿ, ರೈತ, ಗೃಹಿಣಿ, ನೌಕರ ಅಥವಾ ವ್ಯಾಪಾರಿಯಾಗಿರಲಿ—ನಿಮ್ಮ ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕಂತೆ ಬ್ಯಾಂಕ್‌ಗಳು ವಿವಿಧ ಖಾತೆಗಳನ್ನು ನೀಡುತ್ತವೆ. ಸರಿಯಾದ ಖಾತೆ ಆಯ್ಕೆ ಮಾಡುವುದರಿಂದ ಅನಗತ್ಯ ದಂಡ ತಪ್ಪುತ್ತದೆ.',
            hi: 'भारतीय बैंक छात्र, किसान, गृहिणी, नौकरीपेशा या दुकानदार की जरूरत के अनुसार अलग-अलग खाते देते हैं। सही खाता चुनने से न्यूनतम बैलेंस के जुर्माने से बचाव होता है।',
          },
          {
            en: 'A Savings Account is meant for individuals and families to store money safely and earn modest interest. A Basic Savings Bank Deposit Account (BSBDA / Jan Dhan) requires ₹0 minimum balance. A Current Account is designed for shops and businesses that make many daily transactions and usually earns no interest.',
            kn: 'ಉಳಿತಾಯ ಖಾತೆ (Savings Account) ಕುಟುಂಬಗಳು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಹಣ ಉಳಿಸಿ ಬಡ್ಡಿ ಗಳಿಸಲು ಸೂಕ್ತವಾಗಿದೆ. ಜನ ಧನ್ (BSBDA) ಖಾತೆಗೆ ಕನಿಷ್ಠ ಬ್ಯಾಲೆನ್ಸ್ (₹0) ಅಗತ್ಯವಿಲ್ಲ. ಚಾಲ್ತಿ ಖಾತೆ (Current Account) ಪ್ರತಿದಿನ ಹೆಚ್ಚು ವಹಿವಾಟು ನಡೆಸುವ ವ್ಯಾಪಾರಿಗಳಿಗಾಗಿದೆ; ಇದಕ್ಕೆ ಬಡ್ಡಿ ಸಿಗುವುದಿಲ್ಲ.',
            hi: 'बचत खाता (Savings Account) व्यक्तियों और परिवारों के लिए पैसे सुरक्षित रखने व ब्याज पाने के लिए होता है। जन धन (BSBDA) खाते में ₹0 न्यूनतम बैलेंस चाहिए। चालू खाता (Current Account) रोज़ कई लेनदेन करने वाले व्यापारियों के लिए होता है और इस पर आमतौर पर ब्याज नहीं मिलता।',
          },
        ],
        exampleTitle: {
          en: 'Picking the right account for a family vs a shop',
          kn: 'ಕುಟುಂಬಕ್ಕೆ ಮತ್ತು ಅಂಗಡಿಗೆ ಸೂಕ್ತವಾದ ಖಾತೆ',
          hi: 'परिवार और दुकान के लिए सही खाता चुनना',
        },
        exampleBody: {
          en: 'A college student or daily-wage worker opening a Jan Dhan / BSBDA account pays ₹0 penalty even if the balance drops to ₹50. Meanwhile, a grocery store owner handling 40 supplier and customer payments daily uses a Current Account so transactions are not restricted.',
          kn: 'ವಿದ್ಯಾರ್ಥಿ ಅಥವಾ ಕೂಲಿ ಕಾರ್ಮಿಕರು ಜನ ಧನ್ / BSBDA ಖಾತೆ ತೆರೆದರೆ ಖಾತೆಯಲ್ಲಿ ₹50 ಇದ್ದರೂ ದಂಡ ಬೀಳುವುದಿಲ್ಲ. ಆದರೆ ಪ್ರತಿದಿನ 40ಕ್ಕೂ ಹೆಚ್ಚು ವಹಿವಾಟು ನಡೆಸುವ ದಿನಸಿ ಅಂಗಡಿಯವರು ಚಾಲ್ತಿ ಖಾತೆ ಬಳಸುತ್ತಾರೆ.',
          hi: 'कॉलेज छात्र या दिहाड़ी मजदूर यदि जन धन / BSBDA खाता खोलें, तो बैलेंस ₹50 रहने पर भी ₹0 जुर्माना लगता है। वहीं रोज़ 40 ग्राहकों और सप्लायरों से लेनदेन करने वाला किराना दुकानदार चालू खाता (Current Account) उपयोग करता है।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: 'Savings Account: Ideal for personal savings, DBT subsidies, scholarships, and UPI payments.',
            kn: 'ಉಳಿತಾಯ ಖಾತೆ: ವೈಯಕ್ತಿಕ ಉಳಿತಾಯ, ಸರ್ಕಾರಿ ಸಬ್ಸಿಡಿ (DBT), ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಯುಪಿಐಗೆ ಉತ್ತಮ.',
            hi: 'बचत खाता: निजी बचत, सरकारी सब्सिडी (DBT), छात्रवृत्ति और UPI भुगतान के लिए उत्तम।',
          },
          {
            en: 'Jan Dhan (BSBDA): Zero minimum balance, RuPay debit card, and no hidden maintenance charges.',
            kn: 'ಜನ ಧನ್ (BSBDA): ಶೂನ್ಯ ಬ್ಯಾಲೆನ್ಸ್, ರೂಪೇ ಕಾರ್ಡ್ ಮತ್ತು ನಿರ್ವಹಣಾ ಶುಲ್ಕವಿಲ್ಲ.',
            hi: 'जन धन (BSBDA): ज़ीरो न्यूनतम बैलेंस, RuPay डेबिट कार्ड और कोई छिपा रखरखाव शुल्क नहीं।',
          },
          {
            en: 'Current Account: Built for frequent business deposits and withdrawals with higher transaction limits.',
            kn: 'ಚಾಲ್ತಿ ಖಾತೆ: ವ್ಯಾಪಾರದ ದೈನಂದಿನ ಹೆಚ್ಚಿನ ಹಣದ ವಹಿವಾಟುಗಳಿಗೆ ಮಾತ್ರ ಸೂಕ್ತ.',
            hi: 'चालू खाता: व्यापार में बार-बार जमा-निकासी और अधिक लेनदेन सीमा के लिए उपयुक्त।',
          },
        ],
        practicalTip: {
          en: 'Before opening any account, ask the bank staff: "What is the minimum balance required in this specific account?"',
          kn: 'ಯಾವುದೇ ಖಾತೆ ತೆರೆಯುವ ಮೊದಲು ಬ್ಯಾಂಕ್ ಸಿಬ್ಬಂದಿಯನ್ನು "ಈ ಖಾತೆಗೆ ಕನಿಷ್ಠ ಬ್ಯಾಲೆನ್ಸ್ ಎಷ್ಟಿರಬೇಕು?" ಎಂದು ಕೇಳಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
          hi: 'कोई भी खाता खोलने से पहले बैंक कर्मचारी से जरूर पूछें: "इस खाते में कम से कम कितना बैलेंस रखना आवश्यक है?"',
        },
      },
      {
        id: 'sb-how-to-open',
        categoryId: 'savings-banking',
        readTimeMinutes: 4,
        title: {
          en: 'How to open a bank account',
          kn: 'ಬ್ಯಾಂಕ್ ಖಾತೆ ತೆರೆಯುವುದು ಹೇಗೆ?',
          hi: 'बैंक खाता कैसे खोलें?',
        },
        shortSummary: {
          en: 'Step-by-step guide to KYC documents, nominee registration, passbook, and ATM card setup.',
          kn: 'ಕೆವೈಸಿ (KYC) ದಾಖಲೆಗಳು, ನಾಮಿನಿ ನೋಂದಣಿ, ಪಾಸ್‌ಬುಕ್ ಮತ್ತು ಎಟಿಎಂ ಕಾರ್ಡ್ ಪಡೆಯುವ ಹಂತಗಳು.',
          hi: 'KYC दस्तावेज़, नॉमिनी पंजीकरण, पासबुक और ATM कार्ड पाने की चरण-दर-चरण जानकारी।',
        },
        explanation: [
          {
            en: 'Opening a bank account in India is straightforward. You can visit a nearby public or private bank branch, a Rural Regional Bank (Grameena Bank), a Post Office, or an authorized Bank Mitra / Business Correspondent center.',
            kn: 'ಭಾರತದಲ್ಲಿ ಬ್ಯಾಂಕ್ ಖಾತೆ ತೆರೆಯುವುದು ತುಂಬಾ ಸುಲಭ. ನೀವು ಹತ್ತಿರದ ಬ್ಯಾಂಕ್ ಶಾಖೆ, ಗ್ರಾಮೀಣ ಬ್ಯಾಂಕ್, ಅಂಚೆ ಕಚೇರಿ ಅಥವಾ ಬ್ಯಾಂಕ್ ಮಿತ್ರ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ ಖಾತೆ ತೆರೆಯಬಹುದು.',
            hi: 'भारत में बैंक खाता खोलना बहुत आसान है। आप नज़दीकी सरकारी या निजी बैंक शाखा, क्षेत्रीय ग्रामीण बैंक, डाकघर या अधिकृत बैंक मित्र केंद्र पर जा सकते हैं।',
          },
          {
            en: 'Banks follow KYC (Know Your Customer) rules to verify your identity and address. You also fill in a Nominee name—a trusted family member who can claim the account balance smoothly if something unexpected happens to you.',
            kn: 'ನಿಮ್ಮ ಗುರುತು ಮತ್ತು ವಿಳಾಸವನ್ನು ದೃಢೀಕರಿಸಲು ಬ್ಯಾಂಕ್‌ಗಳು ಕೆವೈಸಿ (KYC) ನಿಯಮ ಅನುಸರಿಸುತ್ತವೆ. ಜೊತೆಗೆ ನಾಮಿನಿ (Nominee) ಹೆಸರನ್ನು ನಮೂದಿಸಬೇಕು—ಇದರಿಂದ ಖಾತೆದಾರರ ನಂತರ ಕುಟುಂಬದವರಿಗೆ ಹಣ ಪಡೆಯುವುದು ಸುಲಭವಾಗುತ್ತದೆ.',
            hi: 'आपकी पहचान और पते की पुष्टि के लिए बैंक KYC (अपने ग्राहक को जानें) नियमों का पालन करते हैं। साथ ही आप एक नॉमिनी (परिवार का भरोसेमंद सदस्य) का नाम लिखते हैं, जो अनहोनी होने पर आसानी से खाते का पैसा ले सके।',
          },
        ],
        exampleTitle: {
          en: 'Documents checklist for a first-time applicant',
          kn: 'ಮೊದಲ ಬಾರಿಗೆ ಖಾತೆ ತೆರೆಯುವವರ ದಾಖಲೆಗಳ ಪಟ್ಟಿ',
          hi: 'पहली बार खाता खोलने वाले के लिए दस्तावेज़ सूची',
        },
        exampleBody: {
          en: 'Suppose Kavya, a 19-year-old student, visits a bank branch to open an account for her ₹5,000 scholarship. She carries her original Aadhaar Card, PAN Card (or Form 60 if she has no PAN), two passport photos, and her active mobile phone for SMS alerts.',
          kn: '19 ವರ್ಷದ ವಿದ್ಯಾರ್ಥಿನಿ ಕಾವ್ಯಾ ₹5,000 ವಿದ್ಯಾರ್ಥಿವೇತನ ಪಡೆಯಲು ಖಾತೆ ತೆರೆಯಲು ಹೋದಾಗ, ಮೂಲ ಆಧಾರ್ ಕಾರ್ಡ್, ಪ್ಯಾನ್ ಕಾರ್ಡ್ (ಇಲ್ಲದಿದ್ದರೆ ಫಾರ್ಮ್ 60), 2 ಪಾಸ್‌ಪೋರ್ಟ್ ಫೋಟೋ ಮತ್ತು SMS ಅಲರ್ಟ್‌ಗಾಗಿ ಮೊಬೈಲ್ ತೆಗೆದುಕೊಂಡು ಹೋಗುತ್ತಾಳೆ.',
          hi: 'मान लीजिए 19 वर्षीय छात्रा काव्या ₹5,000 की छात्रवृत्ति पाने के लिए खाता खोलने बैंक जाती है। वह अपने साथ मूल आधार कार्ड, पैन कार्ड (न होने पर फॉर्म 60), दो पासपोर्ट फोटो और SMS अलर्ट के लिए अपना चालू मोबाइल फोन लेकर जाती है।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: 'Carry original + photocopies of Identity & Address Proof (Aadhaar, Voter ID, Driving License, or Passport).',
            kn: 'ಗುರುತು ಮತ್ತು ವಿಳಾಸ ದಾಖಲೆಗಳ (ಆಧಾರ್, ಮತದಾರರ ಚೀಟಿ ಇತ್ಯಾದಿ) ಮೂಲ ಮತ್ತು ಜೆರಾಕ್ಸ್ ಪ್ರತಿಗಳನ್ನು ಕೊಂಡೊಯ್ಯಿರಿ.',
            hi: 'पहचान और पते के प्रमाण (आधार, वोटर ID, ड्राइविंग लाइसेंस या पासपोर्ट) की मूल प्रति और फोटोकॉपी साथ ले जाएँ।',
          },
          {
            en: 'Always link your own active mobile number for OTP and transaction SMS alerts—never use a stranger’s number.',
            kn: 'ಯಾವಾಗಲೂ ನಿಮ್ಮದೇ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ಖಾತೆಗೆ ಲಿಂಕ್ ಮಾಡಿ; ಅಪರಿಚಿತರ ಸಂಖ್ಯೆ ನೀಡಬೇಡಿ.',
            hi: 'OTP और लेनदेन के SMS अलर्ट के लिए हमेशा अपना खुद का चालू मोबाइल नंबर ही लिंक कराएँ—किसी अनजान व्यक्ति का नंबर न दें।',
          },
          {
            en: 'Collect your Passbook and verify that your name, IFSC code, and nominee are printed accurately.',
            kn: 'ಪಾಸ್‌ಬುಕ್ ಪಡೆದ ನಂತರ ನಿಮ್ಮ ಹೆಸರು, ಐಎಫ್‌ಎಸ್‌ಸಿ (IFSC) ಕೋಡ್ ಮತ್ತು ನಾಮಿನಿ ಹೆಸರು ಸರಿಯಾಗಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.',
            hi: 'अपनी पासबुक लेकर जांचें कि आपका नाम, IFSC कोड और नॉमिनी का नाम सही छपा है या नहीं।',
          },
        ],
        practicalTip: {
          en: 'Minors aged 10 years and above can also open and operate a basic savings account independently under RBI rules.',
          kn: 'ಆರ್‌ಬಿಐ ನಿಯಮಗಳ ಪ್ರಕಾರ 10 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಮಕ್ಕಳೂ ಸಹ ಸ್ವತಂತ್ರವಾಗಿ ಉಳಿತಾಯ ಖಾತೆ ತೆರೆಯಬಹುದು.',
          hi: 'RBI नियमों के अनुसार 10 वर्ष और उससे अधिक उम्र के बच्चे भी स्वतंत्र रूप से बुनियादी बचत खाता खोलकर चला सकते हैं।',
        },
      },
      {
        id: 'sb-fd-rd',
        categoryId: 'savings-banking',
        readTimeMinutes: 4,
        title: {
          en: 'Fixed deposits and recurring deposits',
          kn: 'ಸ್ಥಿರ ಠೇವಣಿ (FD) ಮತ್ತು ಆವರ್ತಕ ಠೇವಣಿ (RD)',
          hi: 'सावधि जमा (FD) और आवर्ती जमा (RD)',
        },
        shortSummary: {
          en: 'How FDs lock a lump sum and RDs build monthly savings habits at higher interest than regular savings accounts.',
          kn: 'ಒಮ್ಮೆಲೇ ಹಣ ಇಡುವ ಎಫ್‌ಡಿ ಮತ್ತು ಪ್ರತಿ ತಿಂಗಳು ಹಣ ಉಳಿಸುವ ಆರ್‌ಡಿ ಖಾತೆಗಳು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ.',
          hi: 'FD एकमुश्त रकम पर और RD हर महीने की बचत पर सामान्य बचत खाते से अधिक ब्याज कैसे देते हैं।',
        },
        explanation: [
          {
            en: 'A regular savings account keeps your money ready anytime, so it pays a lower interest rate. When you do not need money immediately, Fixed Deposits (FD) and Recurring Deposits (RD) let you earn relatively higher interest.',
            kn: 'ಸಾಮಾನ್ಯ ಉಳಿತಾಯ ಖಾತೆಯಲ್ಲಿ ಹಣ ಯಾವಾಗ ಬೇಕಾದರೂ ತೆಗೆಯಬಹುದಾದ್ದರಿಂದ ಬಡ್ಡಿ ಕಡಿಮೆ ಇರುತ್ತದೆ. ತಕ್ಷಣ ಹಣದ ಅಗತ್ಯವಿಲ್ಲದಿದ್ದಾಗ ಸ್ಥಿರ ಠೇವಣಿ (FD) ಅಥವಾ ಆವರ್ತಕ ಠೇವಣಿ (RD) ಮೂಲಕ ಹೆಚ್ಚಿನ ಬಡ್ಡಿ ಪಡೆಯಬಹುದು.',
            hi: 'सामान्य बचत खाते से पैसा कभी भी निकाला जा सकता है, इसलिए उस पर ब्याज कम मिलता है। जब आपको तुरंत पैसों की जरूरत न हो, तो सावधि जमा (FD) और आवर्ती जमा (RD) में अपेक्षाकृत अधिक ब्याज मिलता है।',
          },
          {
            en: 'In a Fixed Deposit (FD), you deposit one lump sum—such as ₹20,000—for a chosen period (from 7 days up to 10 years). In a Recurring Deposit (RD), you deposit a fixed amount every month—such as ₹1,000/month—for 1 to 5 years.',
            kn: 'ಸ್ಥಿರ ಠೇವಣಿಯಲ್ಲಿ (FD) ನೀವು ₹20,000 ನಂತಹ ಒಟ್ಟು ಮೊತ್ತವನ್ನು ನಿಗದಿತ ಅವಧಿಗೆ ಒಮ್ಮೆಲೇ ಇಡುತ್ತೀರಿ. ಆವರ್ತಕ ಠೇವಣಿಯಲ್ಲಿ (RD) ಪ್ರತಿ ತಿಂಗಳು ₹1,000 ನಂತಹ ನಿಗದಿತ ಮೊತ್ತವನ್ನು 1 ರಿಂದ 5 ವರ್ಷಗಳವರೆಗೆ ಜಮಾ ಮಾಡುತ್ತೀರಿ.',
            hi: 'FD में आप ₹20,000 जैसी एकमुश्त रकम एक तय अवधि (7 दिन से 10 साल) के लिए जमा करते हैं। RD में आप हर महीने एक तय रकम—जैसे ₹1,000 प्रति माह—1 से 5 साल तक लगातार जमा करते हैं।',
          },
        ],
        exampleTitle: {
          en: 'Illustrative FD vs RD comparison',
          kn: 'ಎಫ್‌ಡಿ ಮತ್ತು ಆರ್‌ಡಿ ಮಾದರಿ ಹೋಲಿಕೆ',
          hi: 'FD और RD की उदाहरण तुलना',
        },
        exampleBody: {
          en: 'Suppose a family receives ₹24,000 after harvest and puts it in a 2-year FD at an illustrative 6.5% annual rate—they deposit once and let it grow. Another salaried worker without lump sum puts ₹1,000 per month into a 24-month RD (₹24,000 total deposited) to build savings step by step.',
          kn: 'ಒಂದು ಕುಟುಂಬವು ಬೆಳೆ ಮಾರಾಟದ ₹24,000 ಹಣವನ್ನು 2 ವರ್ಷದ ಎಫ್‌ಡಿಯಲ್ಲಿ (ಮಾದರಿ 6.5% ದರ) ಒಮ್ಮೆಲೇ ಇಡಬಹುದು. ಒಟ್ಟಿಗೆ ಹಣವಿಲ್ಲದ ಉದ್ಯೋಗಿ ಪ್ರತಿ ತಿಂಗಳು ₹1,000 ರಂತೆ 24 ತಿಂಗಳ ಆರ್‌ಡಿ (ಒಟ್ಟು ₹24,000) ಕಟ್ಟಬಹುದು.',
          hi: 'मान लीजिए एक परिवार को फसल बेचने के बाद ₹24,000 मिलते हैं और वे इसे 2 साल की FD (उदाहरण के लिए 6.5% सालाना ब्याज) में रख देते हैं। वहीं एक नौकरीपेशा व्यक्ति जिसके पास एकमुश्त पैसा नहीं है, वह हर महीने ₹1,000 की 24-महीने की RD (कुल ₹24,000 जमा) करके धीरे-धीरे बचत बनाता है।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: 'FD: Best when you already have a lump sum you will not spend for months or years.',
            kn: 'FD: ನಿಮ್ಮ ಬಳಿ ಈಗಾಗಲೇ ಇರುವ ದೊಡ್ಡ ಮೊತ್ತವನ್ನು ಕೆಲವು ತಿಂಗಳು/ವರ್ಷಗಳ ಕಾಲ ಸುರಕ್ಷಿತವಾಗಿ ಇಡಲು ಉತ್ತಮ.',
            hi: 'FD: तब उत्तम जब आपके पास पहले से एकमुश्त पैसा हो जिसे महीनों या सालों तक खर्च नहीं करना है।',
          },
          {
            en: 'RD: Best for students, salaried earners, and small vendors saving small monthly amounts.',
            kn: 'RD: ಪ್ರತಿ ತಿಂಗಳು ಸಣ್ಣ ಮೊತ್ತವನ್ನು ಶಿಸ್ತುಬದ್ಧವಾಗಿ ಉಳಿಸಲು ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ವೇತನದಾರರಿಗೆ ಉತ್ತಮ.',
            hi: 'RD: छात्रों, वेतनभोगियों और छोटे दुकानदारों के लिए हर महीने छोटी बचत करने का बढ़िया तरीका।',
          },
          {
            en: 'Early withdrawal before maturity may carry a small interest penalty—check terms beforehand.',
            kn: 'ಅವಧಿ ಮುಗಿಯುವ ಮುನ್ನ ಹಣ ಹಿಂಪಡೆದರೆ ಸಣ್ಣ ದಂಡ ಅಥವಾ ಕಡಿಮೆ ಬಡ್ಡಿ ಅನ್ವಯವಾಗಬಹುದು.',
            hi: 'अवधि पूरी होने से पहले पैसे निकालने पर थोड़ा ब्याज जुर्माना लग सकता है—शर्तें पहले पूछ लें।',
          },
        ],
        practicalTip: {
          en: 'Senior citizens typically receive an additional 0.25% to 0.50% interest on bank FDs—always check senior rates for elders.',
          kn: 'ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಬ್ಯಾಂಕ್ ಎಫ್‌ಡಿಗಳಲ್ಲಿ ಸಾಮಾನ್ಯವಾಗಿ 0.25%–0.50% ಹೆಚ್ಚುವರಿ ಬಡ್ಡಿ ಸಿಗುತ್ತದೆ.',
          hi: 'वरिष्ठ नागरिकों को आमतौर पर बैंक FD पर 0.25% से 0.50% अधिक ब्याज मिलता है—बुज़ुर्गों के लिए यह दर जरूर जाँचें।',
        },
      },
      {
        id: 'sb-emergency-savings',
        categoryId: 'savings-banking',
        readTimeMinutes: 3,
        title: {
          en: 'Importance of emergency savings',
          kn: 'ತುರ್ತು ನಿಧಿ (Emergency Savings) ಮಹತ್ವ',
          hi: 'आपातकालीन बचत (Emergency Fund) का महत्व',
        },
        shortSummary: {
          en: 'Why keeping 3–6 months of essential expenses accessible stops families from falling into high-interest debt.',
          kn: '3–6 ತಿಂಗಳ ಅಗತ್ಯ ವೆಚ್ಚದಷ್ಟು ಹಣ ಕೈಯಲ್ಲಿದ್ದರೆ ಆಪತ್ತಿನ ಸಮಯದಲ್ಲಿ ದುಬಾರಿ ಸಾಲ ಮಾಡುವುದನ್ನು ತಪ್ಪಿಸಬಹುದು.',
          hi: '3 से 6 महीने का ज़रूरी खर्च हाथ में रखने से परिवार मुसीबत में महँगे कर्ज के जाल से कैसे बचता है।',
        },
        explanation: [
          {
            en: 'Life brings unplanned events: sudden illness, crop damage, job loss, or urgent home repair. Without an emergency fund, families are often forced to borrow quickly from informal lenders at steep interest rates.',
            kn: 'ಜೀವನದಲ್ಲಿ ಅನಾರೋಗ್ಯ, ಬೆಳೆ ಹಾನಿ, ಉದ್ಯೋಗ ನಷ್ಟ ಅಥವಾ ಮನೆ ರಿಪೇರಿಯಂತಹ ಅನಿರೀಕ್ಷಿತ ಸಂದರ್ಭಗಳು ಬರುತ್ತವೆ. ತುರ್ತು ನಿಧಿ ಇಲ್ಲದಿದ್ದರೆ ಕುಟುಂಬಗಳು ಅನಿವಾರ್ಯವಾಗಿ ಹೆಚ್ಚಿನ ಬಡ್ಡಿಗೆ ಸಾಲ ಪಡೆಯಬೇಕಾಗುತ್ತದೆ.',
            hi: 'जीवन में कभी भी अनचाही मुसीबत आ सकती है: अचानक बीमारी, फसल नुकसान, नौकरी छूटना या घर की ज़रूरी मरम्मत। आपातकालीन फंड न होने पर परिवारों को मजबूरन साहूकारों से ऊँचे ब्याज पर कर्ज लेना पड़ता है।',
          },
          {
            en: 'Financial planners recommend gradually building an emergency reserve equal to 3 to 6 months of essential household expenses (food, rent, electricity, medicine) in a bank savings account or easily breakable FD.',
            kn: 'ಕನಿಷ್ಠ 3 ರಿಂದ 6 ತಿಂಗಳ ಮನೆಯ ಮೂಲಭೂತ ವೆಚ್ಚಗಳಿಗೆ (ಆಹಾರ, ಬಾಡಿಗೆ, ವಿದ್ಯುತ್, ಔಷಧ) ಸಾಕಾಗುವಷ್ಟು ಹಣವನ್ನು ಬ್ಯಾಂಕ್ ಉಳಿತಾಯ ಖಾತೆಯಲ್ಲಿ ತುರ್ತು ನಿಧಿಯಾಗಿ ಇಡುವುದು ಸುರಕ್ಷಿತ.',
            hi: 'सलाह दी जाती है कि घर के 3 से 6 महीने के ज़रूरी खर्च (भोजन, किराया, बिजली, दवाई) के बराबर पैसा बैंक बचत खाते या आसानी से टूटने वाली FD में इकट्ठा रखा जाए।',
          },
        ],
        exampleTitle: {
          en: 'How a ₹30,000 emergency fund protects a household',
          kn: '₹30,000 ತುರ್ತು ನಿಧಿ ಕುಟುಂಬವನ್ನು ಹೇಗೆ ಕಾಪಾಡುತ್ತದೆ',
          hi: '₹30,000 का आपातकालीन फंड परिवार की रक्षा कैसे करता है',
        },
        exampleBody: {
          en: 'If a family spends ₹10,000 a month on essentials, a ₹30,000 emergency fund covers 3 full months. When a sudden ₹12,000 hospital bill arrives, they pay from their savings rather than borrowing at 3% per month (36% per year) and paying thousands in interest.',
          kn: 'ಒಂದು ಕುಟುಂಬದ ತಿಂಗಳ ಅಗತ್ಯ ವೆಚ್ಚ ₹10,000 ಆಗಿದ್ದರೆ, ₹30,000 ತುರ್ತು ನಿಧಿಯು 3 ತಿಂಗಳ ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ. ಅನಿರೀಕ್ಷಿತವಾಗಿ ₹12,000 ಆಸ್ಪತ್ರೆ ಬಿಲ್ ಬಂದಾಗ ಸಾಲ ಮಾಡದೆ ತಮ್ಮದೇ ನಿಧಿಯಿಂದ ಪಾವತಿಸಬಹುದು.',
          hi: 'अगर किसी परिवार का महीने का ज़रूरी खर्च ₹10,000 है, तो ₹30,000 का आपातकालीन फंड 3 महीने की सुरक्षा देता है। अचानक ₹12,000 का अस्पताल बिल आने पर वे 3% मासिक (36% सालाना) ब्याज पर उधार लेने के बजाय अपनी बचत से भुगतान कर देते हैं।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: 'Keep emergency money liquid (easy to withdraw within hours) in a savings account or sweep-in FD.',
            kn: 'ತುರ್ತು ನಿಧಿಯು ಅಗತ್ಯವಿದ್ದಾಗ ತಕ್ಷಣ ತೆಗೆಯುವಂತೆ ಉಳಿತಾಯ ಖಾತೆಯಲ್ಲಿ ಸುಲಭವಾಗಿ ಲಭ್ಯವಿರಬೇಕು.',
            hi: 'आपातकालीन पैसा ऐसा रखें जिसे जरूरत पड़ने पर कुछ ही घंटों में निकाला जा सके, जैसे बचत खाता।',
          },
          {
            en: 'Use it strictly for true emergencies—not for festivals, vacations, or shopping sales.',
            kn: 'ಈ ಹಣವನ್ನು ಕೇವಲ ನಿಜವಾದ ತುರ್ತು ಪರಿಸ್ಥಿತಿಗಳಿಗೆ ಮಾತ್ರ ಬಳಸಿ; ಹಬ್ಬ ಅಥವಾ ಶಾಪಿಂಗ್‌ಗೆ ಬಳಸಬೇಡಿ.',
            hi: 'इस पैसे का उपयोग केवल असली आपात स्थिति में करें—त्योहारों, छुट्टियों या सेल में खरीदारी के लिए नहीं।',
          },
        ],
        practicalTip: {
          en: 'Even if your goal is ₹30,000, start with a first milestone of ₹5,000 and rebuild it whenever you use any part of it.',
          kn: 'ಮೊದಲ ಹಂತವಾಗಿ ಕನಿಷ್ಠ ₹5,000 ತುರ್ತು ನಿಧಿ ಸಂಗ್ರಹಿಸುವ ಗುರಿ ಇಟ್ಟುಕೊಳ್ಳಿ, ನಂತರ ಅದನ್ನು ಹೆಚ್ಚಿಸಿ.',
          hi: 'भले ही आपका लक्ष्य ₹30,000 हो, पहले ₹5,000 का छोटा लक्ष्य बनाएँ और इस्तेमाल करने पर इसे दोबारा भरते रहें।',
        },
      },
    ],
  },
  {
    id: 'budget-management',
    orderLabel: '02',
    title: {
      en: 'Budget Management',
      kn: 'ಬಜೆಟ್ ನಿರ್ವಹಣೆ',
      hi: 'बजट प्रबंधन',
    },
    description: {
      en: 'Master monthly budgeting, distinguish essential needs from wants, apply the 50/30/20 rule, and track ₹ income and expenses.',
      kn: 'ಬಜೆಟ್ ಅರ್ಥ, ಅಗತ್ಯ ಮತ್ತು ಬಯಕೆಗಳ ವ್ಯತ್ಯಾಸ, 50/30/20 ನಿಯಮ ಹಾಗೂ ಆದಾಯ-ಖರ್ಚು ನಿರ್ವಹಣೆಯನ್ನು ಕಲಿಯಿರಿ.',
      hi: 'मासिक बजट बनाना, ज़रूरत और इच्छा में अंतर समझना, 50/30/20 नियम लागू करना और ₹ में आय-व्यय का हिसाब रखना सीखें।',
    },
    image: '/src/assets/images/hero_arthamitra_learning_1795530996630.jpg',
    imageAlt:
      'Student and elder reviewing household financial notebook and monthly savings charts',
    topics: [
      {
        id: 'bm-meaning',
        categoryId: 'budget-management',
        readTimeMinutes: 3,
        title: {
          en: 'Meaning of budgeting',
          kn: 'ಬಜೆಟ್ ಎಂದರೇನು?',
          hi: 'बजट का अर्थ',
        },
        shortSummary: {
          en: 'A simple written plan showing how much money comes in and where every rupee goes each month.',
          kn: 'ತಿಂಗಳಲ್ಲಿ ಎಷ್ಟು ಹಣ ಬರುತ್ತದೆ ಮತ್ತು ಪ್ರತಿಯೊಂದು ರೂಪಾಯಿ ಎಲ್ಲಿಗೆ ಹೋಗುತ್ತದೆ ಎಂಬುದರ ಸರಳ ಲಿಖಿತ ಯೋಜನೆ.',
          hi: 'एक सरल लिखित योजना जो बताती है कि हर महीने कितना पैसा आता है और हर रुपया कहाँ खर्च होता है।',
        },
        explanation: [
          {
            en: 'A budget is not meant to restrict your happiness—it is a map for your money. It lists your expected income for the month and decides in advance how much goes toward groceries, bills, travel, savings, and personal spending.',
            kn: 'ಬಜೆಟ್ ಎಂದರೆ ಖರ್ಚು ನಿಲ್ಲಿಸುವುದಲ್ಲ, ಬದಲಿಗೆ ನಿಮ್ಮ ಹಣಕ್ಕೆ ಸರಿಯಾದ ದಾರಿ ತೋರಿಸುವ ನಕ್ಷೆ. ತಿಂಗಳಲ್ಲಿ ಬರುವ ಆದಾಯ ಮತ್ತು ದಿನಸಿ, ಬಿಲ್, ಪ್ರಯಾಣ, ಉಳಿತಾಯಗಳಿಗೆ ಎಷ್ಟು ಹಣ ಬೇಕು ಎಂಬುದನ್ನು ಮುಂಚಿತವಾಗಿ ಯೋಜಿಸುವುದೇ ಬಜೆಟ್.',
            hi: 'बजट आपकी खुशियाँ रोकने के लिए नहीं है—यह आपके पैसों का नक्शा है। इसमें महीने की संभावित आय लिखी जाती है और पहले से तय किया जाता है कि राशन, बिल, यात्रा, बचत और निजी खर्च पर कितना पैसा जाएगा।',
          },
          {
            en: 'Without a budget, small daily expenses—₹30 tea/snacks, ₹100 unplanned travel, online impulse buys—quietly empty your pocket before month-end.',
            kn: 'ಬಜೆಟ್ ಇಲ್ಲದಿದ್ದರೆ ಪ್ರತಿದಿನದ ₹30–₹100 ರಂತಹ ಸಣ್ಣ ಖರ್ಚುಗಳು ತಿಳಿಯದಂತೆಯೇ ತಿಂಗಳ ಕೊನೆಯಲ್ಲಿ ಜೇಬನ್ನು ಖಾಲಿ ಮಾಡುತ್ತವೆ.',
            hi: 'बजट के बिना छोटे-छोटे रोज़ाना के खर्च—जैसे ₹30 की चाय/नाश्ता, ₹100 का अनचाहा सफर या ऑनलाइन खरीदारी—महीना खत्म होने से पहले ही जेब खाली कर देते हैं।',
          },
        ],
        exampleTitle: {
          en: 'Tracking ₹15,000 monthly student / starter budget',
          kn: '₹15,000 ಮಾಸಿಕ ಆದಾಯದ ಬಜೆಟ್ ಉದಾಹರಣೆ',
          hi: '₹15,000 के मासिक छात्र / शुरुआती बजट का उदाहरण',
        },
        exampleBody: {
          en: 'If Arjun receives ₹15,000 per month (salary or family allowance), writing down ₹6,000 for hostel/rent, ₹4,000 for food, ₹1,000 for bus/mobile, ₹2,000 for personal wants, and ₹2,000 for savings ensures he never runs short in the last week.',
          kn: 'ಅರ್ಜುನ್ ತಿಂಗಳಿಗೆ ₹15,000 ಪಡೆದರೆ, ₹6,000 ಹಾಸ್ಟೆಲ್, ₹4,000 ಆಹಾರ, ₹1,000 ಬಸ್/ಮೊಬೈಲ್, ₹2,000 ವೈಯಕ್ತಿಕ ಖರ್ಚು ಮತ್ತು ₹2,000 ಉಳಿತಾಯಕ್ಕೆ ಬರೆದಿಟ್ಟರೆ ತಿಂಗಳ ಕೊನೆಯಲ್ಲಿ ಹಣದ ಕೊರತೆಯಾಗುವುದಿಲ್ಲ.',
          hi: 'यदि अर्जुन को हर महीने ₹15,000 मिलते हैं, तो ₹6,000 हॉस्टल/किराया, ₹4,000 भोजन, ₹1,000 बस/मोबाइल, ₹2,000 निजी इच्छाएँ और ₹2,000 बचत के लिए लिख लेने से आखिरी हफ्ते में पैसे की तंगी नहीं होती।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: 'Write your budget on paper, in a notebook, or using the ArthaMitra Budget Tracker at the start of every month.',
            kn: 'ಪ್ರತಿ ತಿಂಗಳ ಆರಂಭದಲ್ಲಿ ನೋಟ್‌ಬುಕ್ ಅಥವಾ ಅರ್ಥಮಿತ್ರ ಬಜೆಟ್ ಟ್ರ್ಯಾಕರ್‌ನಲ್ಲಿ ಆದಾಯ-ವೆಚ್ಚವನ್ನು ದಾಖಲಿಸಿ.',
            hi: 'हर महीने की शुरुआत में कागज़, डायरी या अर्थमित्र बजट ट्रैकर में अपना बजट लिखें।',
          },
          {
            en: 'Compare planned spending with actual spending every Sunday for 5 minutes.',
            kn: 'ಪ್ರತಿ ಭಾನುವಾರ 5 ನಿಮಿಷ ನಿಮ್ಮ ಅಂದಾಜು ವೆಚ್ಚ ಮತ್ತು ನಿಜವಾದ ಖರ್ಚನ್ನು ಹೋಲಿಸಿ ನೋಡಿ.',
            hi: 'हर रविवार 5 मिनट निकालकर तय बजट और असली खर्च का मिलान जरूर करें।',
          },
        ],
        practicalTip: {
          en: 'If your income varies by harvest or season, base your monthly budget on your lowest expected income month.',
          kn: 'ನಿಮ್ಮ ಆದಾಯ ಕೃಷಿ ಅಥವಾ ಋತುವಿಗೆ ತಕ್ಕಂತೆ ಬದಲಾಗುತ್ತಿದ್ದರೆ, ಕಡಿಮೆ ಆದಾಯದ ತಿಂಗಳನ್ನು ಆಧರಿಸಿ ಬಜೆಟ್ ರೂಪಿಸಿ.',
          hi: 'यदि आपकी आय फसल या मौसम के हिसाब से बदलती है, तो सबसे कम आय वाले महीने के आधार पर मासिक बजट बनाएँ।',
        },
      },
      {
        id: 'bm-needs-wants',
        categoryId: 'budget-management',
        readTimeMinutes: 3,
        title: {
          en: 'Difference between needs and wants',
          kn: 'ಅಗತ್ಯಗಳು ಮತ್ತು ಬಯಕೆಗಳ ನಡುವಿನ ವ್ಯತ್ಯಾಸ',
          hi: 'ज़रूरत और इच्छा में अंतर',
        },
        shortSummary: {
          en: 'Learning to prioritize essentials for living and education before optional lifestyle upgrades.',
          kn: 'ಜೀವನ ಮತ್ತು ಶಿಕ್ಷಣಕ್ಕೆ ಬೇಕಾದ ಅಗತ್ಯ ವಸ್ತುಗಳಿಗೆ ಮೊದಲು ಆದ್ಯತೆ ನೀಡುವುದನ್ನು ಕಲಿಯುವುದು.',
          hi: 'गैर-ज़रूरी शौक के खर्चों से पहले जीवन और पढ़ाई की ज़रूरी चीज़ों को प्राथमिकता देना सीखना।',
        },
        explanation: [
          {
            en: 'Needs are items essential for daily survival, health, work, and education—such as staple groceries, safe drinking water, basic clothing, house rent, school fees, electricity, and necessary medicine.',
            kn: 'ಅಗತ್ಯಗಳು (Needs) ಎಂದರೆ ಬದುಕಲು, ಆರೋಗ್ಯವಾಗಿರಲು, ಕೆಲಸ ಮತ್ತು ಶಿಕ್ಷಣಕ್ಕೆ ಅನಿವಾರ್ಯವಾದವು—ಉದಾಹರಣೆಗೆ ದಿನಸಿ, ಶುದ್ಧ ನೀರು, ಮನೆ ಬಾಡಿಗೆ, ವಿದ್ಯುತ್, ಶಾಲಾ ಶುಲ್ಕ ಮತ್ತು ಔಷಧಗಳು.',
            hi: 'ज़रूरतें (Needs) वे चीज़ें हैं जो जीने, स्वास्थ्य, काम और पढ़ाई के लिए अनिवार्य हैं—जैसे राशन, साफ पानी, साधारण कपड़े, घर का किराया, स्कूल फीस, बिजली और ज़रूरी दवाइयाँ।',
          },
          {
            en: 'Wants are items that are nice to have or enjoyable, but you can live comfortably without them or postpone buying them—such as upgrading a working phone, eating out frequently, or buying branded clothes on impulse.',
            kn: 'ಬಯಕೆಗಳು (Wants) ಎಂದರೆ ಇದ್ದರೆ ಚೆನ್ನಾಗಿರುತ್ತದೆ, ಆದರೆ ಅವಿಲ್ಲದೆಯೂ ಬದುಕಬಹುದು ಅಥವಾ ಸ್ವಲ್ಪ ದಿನ ಮುಂದೂಡಬಹುದು—ಉದಾಹರಣೆಗೆ ಹೊಸ ಮಾದರಿಯ ಫೋನ್, ಪದೇ ಪದೇ ಹೋಟೆಲ್ ಊಟ ಅಥವಾ ಅನಗತ್ಯ ಆನ್‌ಲೈನ್ ಶಾಪಿಂಗ್.',
            hi: 'इच्छाएँ (Wants) वे चीज़ें हैं जो अच्छी लगती हैं, लेकिन उनके बिना भी काम चल सकता है या उन्हें टाला जा सकता है—जैसे ठीक चलते फोन को बदलना, बार-बार बाहर खाना या बिना सोचे महँगे कपड़े खरीदना।',
          },
        ],
        exampleTitle: {
          en: 'Distinguishing ₹400 groceries vs ₹400 impulse order',
          kn: '₹400 ದಿನಸಿ ಮತ್ತು ₹400 ಅನಗತ್ಯ ಆರ್ಡರ್ ನಡುವಿನ ವ್ಯತ್ಯಾಸ',
          hi: '₹400 के राशन और ₹400 के फास्ट-फूड ऑर्डर में अंतर',
        },
        exampleBody: {
          en: 'Buying ₹400 worth of rice, dal, and vegetables feeds a family for days (a Need). Ordering ₹400 fast food online twice a week costs ₹3,200 per month (a Want). Cutting half of those Want orders saves ₹1,600 monthly.',
          kn: '₹400 ಕ್ಕೆ ಅಕ್ಕಿ, ಬೇಳೆ, ತರಕಾರಿ ತರುವುದು ಅಗತ್ಯ (Need). ಆದರೆ ವಾರಕ್ಕೆ ಎರಡು ಬಾರಿ ₹400 ರ ಫಾಸ್ಟ್ ಫುಡ್ ಆರ್ಡರ್ ಮಾಡಿದರೆ ತಿಂಗಳಿಗೆ ₹3,200 ಖರ್ಚಾಗುತ್ತದೆ (Want). ಅದನ್ನು ಅರ್ಧಕ್ಕೆ ಇಳಿಸಿದರೆ ತಿಂಗಳಿಗೆ ₹1,600 ಉಳಿಯುತ್ತದೆ.',
          hi: '₹400 में चावल, दाल और सब्ज़ी खरीदना पूरे परिवार का कई दिन पेट भरता है (यह ज़रूरत है)। लेकिन हफ्ते में दो बार ₹400 का फास्ट फूड ऑनलाइन मँगवाने पर महीने के ₹3,200 खर्च होते हैं (यह इच्छा है)। इन्हें आधा करने पर हर महीने ₹1,600 बच सकते हैं।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: 'Before any non-essential purchase over ₹500, wait 48 hours—most impulse urges pass.',
            kn: '₹500 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಅನಗತ್ಯ ವಸ್ತು ಖರೀದಿಸುವ ಮುನ್ನ 48 ಗಂಟೆ ಯೋಚಿಸಿ; ಆಸೆ ತಾನಾಗಿಯೇ ಕಡಿಮೆಯಾಗುತ್ತದೆ.',
            hi: '₹500 से अधिक की किसी भी गैर-ज़रूरी चीज़ को खरीदने से पहले 48 घंटे रुककर सोचें—ज्यादातर मन खुद ही बदल जाता है।',
          },
          {
            en: 'Always fund Needs and Savings before allocating money to Wants.',
            kn: 'ಬಯಕೆಗಳಿಗೆ ಹಣ ಖರ್ಚು ಮಾಡುವ ಮೊದಲು ಅಗತ್ಯಗಳು ಮತ್ತು ಉಳಿತಾಯಕ್ಕೆ ಹಣ ಮೀಸಲಿಡಿ.',
            hi: 'इच्छाओं पर खर्च करने से पहले हमेशा ज़रूरतों और बचत के लिए पैसे अलग रखें।',
          },
        ],
        practicalTip: {
          en: 'Ask yourself one question before buying: "If I skip this today, will my health, work, or studies suffer?"',
          kn: 'ಖರೀದಿಸುವ ಮೊದಲು ಪ್ರಶ್ನಿಸಿಕೊಳ್ಳಿ: "ಇದನ್ನು ಇಂದು ತೆಗೆದುಕೊಳ್ಳದಿದ್ದರೆ ನನ್ನ ಆರೋಗ್ಯ, ಕೆಲಸ ಅಥವಾ ಓದಿಗೆ ತೊಂದರೆಯಾಗುತ್ತದೆಯೇ?"',
          hi: 'खरीदने से पहले खुद से एक सवाल पूछें: "अगर मैं इसे आज न लूँ, तो क्या मेरी सेहत, काम या पढ़ाई पर कोई असर पड़ेगा?"',
        },
      },
      {
        id: 'bm-50-30-20',
        categoryId: 'budget-management',
        readTimeMinutes: 4,
        title: {
          en: '50/30/20 budgeting rule',
          kn: '50/30/20 ಬಜೆಟ್ ನಿಯಮ',
          hi: '50/30/20 बजट नियम',
        },
        shortSummary: {
          en: 'A simple guideline to divide monthly income: 50% Needs, 30% Wants, and 20% Savings.',
          kn: 'ಮಾಸಿಕ ಆದಾಯವನ್ನು ಹಂಚುವ ಸರಳ ಸೂತ್ರ: 50% ಅಗತ್ಯಗಳು, 30% ಬಯಕೆಗಳು ಮತ್ತು 20% ಉಳಿತಾಯ.',
          hi: 'मासिक आय को बाँटने का आसान तरीका: 50% ज़रूरतें, 30% इच्छाएँ और 20% बचत।',
        },
        explanation: [
          {
            en: 'The 50/30/20 rule is a popular starting framework for beginners. It suggests dividing your monthly take-home income into three clear buckets so you do not overspend on lifestyle or forget to save.',
            kn: 'ಆರಂಭಿಕರಿಗೆ ಹಣ ನಿರ್ವಹಿಸಲು 50/30/20 ನಿಯಮವು ಅತ್ಯುತ್ತಮ ಮಾರ್ಗದರ್ಶಿಯಾಗಿದೆ. ಇದು ನಿಮ್ಮ ತಿಂಗಳ ಆದಾಯವನ್ನು ಮೂರು ಸ್ಪಷ್ಟ ಭಾಗಗಳಾಗಿ ವಿಂಗಡಿಸುತ್ತದೆ.',
            hi: '50/30/20 नियम शुरुआती लोगों के लिए बहुत आसान तरीका है। इसके अनुसार अपनी मासिक आय को तीन हिस्सों में बाँटना चाहिए ताकि शौक पर ज्यादा खर्च न हो और बचत न छूटे।',
          },
          {
            en: '50% goes to Needs (food, rent, utilities, travel, school fees). 30% goes to Wants (entertainment, dining out, festivals, hobbies). 20% goes straight into Savings and Debt Repayment (RD, emergency fund, SSY, or paying off high-cost loans).',
            kn: '50% ಅಗತ್ಯಗಳಿಗೆ (ಆಹಾರ, ಬಾಡಿಗೆ, ಬಿಲ್, ಪ್ರಯಾಣ). 30% ಬಯಕೆಗಳಿಗೆ (ಮನರಂಜನೆ, ಹಬ್ಬ, ಪ್ರವಾಸ). 20% ಉಳಿತಾಯ ಮತ್ತು ಸಾಲ ಮರುಪಾವತಿಗೆ (ಆರ್‌ಡಿ, ತುರ್ತು ನಿಧಿ ಇತ್ಯಾದಿ).',
            hi: '50% ज़रूरतों पर (भोजन, किराया, बिल, आना-जाना, स्कूल फीस)। 30% इच्छाओं पर (मनोरंजन, बाहर खाना, त्योहार, शौक)। 20% सीधे बचत और कर्ज चुकाने में (RD, आपातकालीन फंड, SSY या महँगा कर्ज उतारने में)।',
          },
        ],
        exampleTitle: {
          en: '50/30/20 split on a ₹25,000 monthly income',
          kn: '₹25,000 ಮಾಸಿಕ ಆದಾಯದ ಮೇಲೆ 50/30/20 ವಿಭಜನೆ',
          hi: '₹25,000 मासिक आय पर 50/30/20 का बँटवारा',
        },
        exampleBody: {
          en: 'On ₹25,000 monthly income: 50% Needs = ₹12,500; 30% Wants = ₹7,500; 20% Savings = ₹5,000. If your essential Needs in a city cost 60% (₹15,000), simply reduce Wants to 20% (₹5,000) so your 20% Savings remains protected.',
          kn: '₹25,000 ಆದಾಯದಲ್ಲಿ: 50% ಅಗತ್ಯ = ₹12,500; 30% ಬಯಕೆ = ₹7,500; 20% ಉಳಿತಾಯ = ₹5,000. ನಗರದಲ್ಲಿ ಅಗತ್ಯ ವೆಚ್ಚ 60% (₹15,000) ಆದರೆ, ಬಯಕೆಗಳನ್ನು 20% (₹5,000) ಗೆ ಇಳಿಸಿ 20% ಉಳಿತಾಯವನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಿ.',
          hi: '₹25,000 की मासिक आय पर: 50% ज़रूरतें = ₹12,500; 30% इच्छाएँ = ₹7,500; 20% बचत = ₹5,000। यदि शहर में ज़रूरी खर्च 60% (₹15,000) हो जाए, तो इच्छाओं को घटाकर 20% (₹5,000) कर दें ताकि 20% बचत सुरक्षित रहे।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: '50/30/20 is a flexible guideline—rural or lower-income households may use 60/20/20 or 70/20/10.',
            kn: '50/30/20 ಒಂದು ಹೊಂದಿಕೊಳ್ಳುವ ನಿಯಮ; ಅಗತ್ಯಕ್ಕೆ ತಕ್ಕಂತೆ 60/20/20 ಅಥವಾ 70/20/10 ಸಹ ಬಳಸಬಹುದು.',
            hi: '50/30/20 एक लचीला नियम है—जरूरत पड़ने पर परिवार 60/20/20 या 70/20/10 भी अपना सकते हैं।',
          },
          {
            en: 'Always protect the savings slice first, even if it starts at 10% while repaying an old loan.',
            kn: 'ಹಳೆಯ ಸಾಲ ತೀರಿಸುವ ಸಮಯದಲ್ಲಿ ಕನಿಷ್ಠ 10% ಆದರೂ ಉಳಿತಾಯದ ಭಾಗವನ್ನು ಉಳಿಸಿಕೊಳ್ಳಿ.',
            hi: 'हमेशा बचत का हिस्सा बचाकर रखें, भले ही पुराना कर्ज चुकाते समय शुरुआत 10% से ही क्यों न हो।',
          },
        ],
        practicalTip: {
          en: 'Test your own household numbers right now in ArthaMitra’s Budget & Expense Tracker tool.',
          kn: 'ನಿಮ್ಮ ಕುಟುಂಬದ ನಿಜವಾದ ಅಂಕಿಅಂಶಗಳನ್ನು ಅರ್ಥಮಿತ್ರದ ಬಜೆಟ್ ಟ್ರ್ಯಾಕರ್‌ನಲ್ಲಿ ಹಾಕಿ ಪರೀಕ್ಷಿಸಿ.',
          hi: 'अर्थमित्र के बजट और खर्च ट्रैकर टूल में अभी अपने घर के असली आँकड़े डालकर जाँचें।',
        },
      },
      {
        id: 'bm-manage-income-expenses',
        categoryId: 'budget-management',
        readTimeMinutes: 4,
        title: {
          en: 'How to manage monthly income and expenses',
          kn: 'ಮಾಸಿಕ ಆದಾಯ ಮತ್ತು ವೆಚ್ಚವನ್ನು ನಿರ್ವಹಿಸುವುದು ಹೇಗೆ?',
          hi: 'मासिक आय और खर्च को कैसे संभालें?',
        },
        shortSummary: {
          en: 'Practical routines for recording daily expenses, handling irregular income, and avoiding month-end shortfalls.',
          kn: 'ದೈನಂದಿನ ವೆಚ್ಚ ಬರೆದಿಡುವ, ಏರಿಳಿತದ ಆದಾಯ ನಿಭಾಯಿಸುವ ಮತ್ತು ತಿಂಗಳ ಕೊನೆಯ ಕೊರತೆ ತಪ್ಪಿಸುವ ವಿಧಾನಗಳು.',
          hi: 'रोज़ के खर्च लिखने, अनियमित आमदनी संभालने और महीने के अंत में तंगी से बचने के व्यावहारिक तरीके।',
        },
        explanation: [
          {
            en: 'Managing monthly money well relies on three simple routines: (1) list all sources of income, (2) keep fixed bills separate from daily cash spending, and (3) review expenses weekly.',
            kn: 'ತಿಂಗಳ ಹಣವನ್ನು ಉತ್ತಮವಾಗಿ ನಿರ್ವಹಿಸಲು 3 ಸರಳ ಅಭ್ಯಾಸಗಳು ಸಾಕು: (1) ಎಲ್ಲಾ ಆದಾಯ ಮೂಲಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡಿ, (2) ನಿಗದಿತ ಬಿಲ್‌ಗಳ ಹಣವನ್ನು ಪ್ರತ್ಯೇಕಿಸಿ, (3) ವಾರಕ್ಕೊಮ್ಮೆ ಖರ್ಚು ಪರಿಶೀಲಿಸಿ.',
            hi: 'मासिक पैसों को संभालने के लिए तीन आसान आदतें काफी हैं: (1) आय के सभी स्रोतों की सूची बनाएँ, (2) तय बिलों का पैसा रोज़ के खर्च से अलग रखें, और (3) हर हफ्ते खर्च की समीक्षा करें।',
          },
          {
            en: 'For irregular earners like farmers, artisans, or daily-wage workers, keeping a separate "Buffer Envelope" or savings sub-account during good earning months covers lean months smoothly.',
            kn: 'ರೈತರು, ಕುಶಲಕರ್ಮಿಗಳು ಅಥವಾ ದಿನಗೂಲಿ ಕಾರ್ಮಿಕರು ಹೆಚ್ಚು ಆದಾಯ ಬರುವ ತಿಂಗಳಲ್ಲಿ ಸ್ವಲ್ಪ ಹಣವನ್ನು "ಬಫರ್ ನಿಧಿ"ಯಾಗಿ ಪ್ರತ್ಯೇಕಿಸಿಟ್ಟರೆ ಕೆಲಸ ಕಡಿಮೆಯಿರುವ ತಿಂಗಳಲ್ಲಿ ತೊಂದರೆಯಾಗುವುದಿಲ್ಲ.',
            hi: 'किसानों, कारीगरों या दिहाड़ी मजदूरों के लिए अच्छी कमाई वाले महीनों में एक अलग "बफ़र बचत" रखना कम काम वाले महीनों में घर का खर्च आराम से चलाने में मदद करता है।',
          },
        ],
        exampleTitle: {
          en: 'Weekly ₹200 "Cash Leak" discovery',
          kn: 'ವಾರದ ಸಣ್ಣ ವೆಚ್ಚಗಳ ಪತ್ತೆ ಉದಾಹರಣೆ',
          hi: 'छोटे-छोटे "नकद रिसाव" को पहचानने का उदाहरण',
        },
        exampleBody: {
          en: 'When Meena logged every expense for 30 days, she noticed ₹40 daily snacks and ₹150 weekly recharge add-ons cost ₹1,800 per month—nearly 10% of her ₹18,000 income. Cutting half saved ₹900/month for her RD.',
          kn: 'ಮೀನಾ 30 ದಿನಗಳ ಪ್ರತಿಯೊಂದು ಖರ್ಚನ್ನೂ ಬರೆದಿಟ್ಟಾಗ, ದಿನದ ₹40 ತಿಂಡಿ ಮತ್ತು ಸಣ್ಣ ರೀಚಾರ್ಜ್ ಸೇರಿ ತಿಂಗಳಿಗೆ ₹1,800 ಖರ್ಚಾಗುತ್ತಿರುವುದು ತಿಳಿಯಿತು. ಅದರಲ್ಲಿ ಅರ್ಧ ಕಡಿಮೆ ಮಾಡಿ ತಿಂಗಳಿಗೆ ₹900 ಉಳಿಸಿದರು.',
          hi: 'जब मीना ने 30 दिनों तक हर खर्च लिखा, तो देखा कि रोज़ ₹40 का नाश्ता और हफ्ते में ₹150 का अतिरिक्त रिचार्ज मिलकर महीने में ₹1,800 खर्च करा रहे थे—जो उनकी ₹18,000 की आय का 10% था। इसे आधा करके उन्होंने RD के लिए ₹900/माह बचाए।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: 'Pay fixed monthly bills (rent, electricity, school fee, EMI) within the first 5 days of income.',
            kn: 'ಬಾಡಿಗೆ, ವಿದ್ಯುತ್, ಶುಲ್ಕ ಮತ್ತು ಕಂತುಗಳನ್ನು ಆದಾಯ ಬಂದ ಮೊದಲ 5 ದಿನಗಳಲ್ಲಿ ಪಾವತಿಸಿಬಿಡಿ.',
            hi: 'आय आने के पहले 5 दिनों के भीतर तय मासिक बिल (किराया, बिजली, स्कूल फीस, EMI) भर दें।',
          },
          {
            en: 'Use digital UPI statements or a small pocket diary to record cash payments daily.',
            kn: 'ನಗದು ಖರ್ಚುಗಳನ್ನು ಚಿಕ್ಕ ಡೈರಿಯಲ್ಲಿ ಮತ್ತು ಯುಪಿಐ ವೆಚ್ಚಗಳನ್ನು ಆ್ಯಪ್ ಹಿಸ್ಟರಿಯಲ್ಲಿ ಪ್ರತಿದಿನ ಪರಿಶೀಲಿಸಿ.',
            hi: 'नकद भुगतान रोज़ एक छोटी डायरी में लिखें और डिजिटल खर्च UPI इतिहास में जाँचें।',
          },
        ],
        practicalTip: {
          en: 'Set a weekly cash limit (for example ₹1,000/week for small market buys) so your monthly budget stays on track.',
          kn: 'ವಾರದ ಸಣ್ಣ ಖರ್ಚುಗಳಿಗೆ ಒಂದು ಮಿತಿ (ಉದಾ: ವಾರಕ್ಕೆ ₹1,000) ನಿಗದಿಪಡಿಸಿಕೊಳ್ಳಿ.',
          hi: 'बाज़ार के छोटे खर्चों के लिए एक साप्ताहिक नकद सीमा तय करें (जैसे ₹1,000/सप्ताह) ताकि मासिक बजट न बिगड़े।',
        },
      },
    ],
  },
  {
    id: 'digital-payment-safety',
    orderLabel: '03',
    title: {
      en: 'Digital Payment Safety',
      kn: 'ಡಿಜಿಟಲ್ ಪಾವತಿ ಸುರಕ್ಷತೆ',
      hi: 'डिजिटल भुगतान सुरक्षा',
    },
    description: {
      en: 'Learn how UPI works, how to make safe digital transactions, protect OTPs and PINs, spot online frauds, and report scams on 1930.',
      kn: 'ಯುಪಿಐ ಎಂದರೇನು, ಸುರಕ್ಷಿತ ಪಾವತಿ, OTP ಮತ್ತು PIN ರಕ್ಷಣೆ, ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳು ಮತ್ತು 1930 ದೂರು ವಿಧಾನವನ್ನು ತಿಳಿಯಿರಿ.',
      hi: 'जानें कि UPI कैसे काम करता है, सुरक्षित डिजिटल लेनदेन कैसे करें, OTP व PIN कैसे बचाएँ और 1930 पर धोखाधड़ी की रिपोर्ट कैसे करें।',
    },
    image: '/src/assets/images/safety_upi_awareness_1795530998186.jpg',
    imageAlt:
      'Indian shopkeeper and student completing a safe UPI QR code payment at a market stall',
    topics: [
      {
        id: 'dps-what-is-upi',
        categoryId: 'digital-payment-safety',
        readTimeMinutes: 3,
        title: {
          en: 'What is UPI?',
          kn: 'ಯುಪಿಐ (UPI) ಎಂದರೇನು?',
          hi: 'UPI क्या है?',
        },
        shortSummary: {
          en: 'How Unified Payments Interface connects Indian bank accounts for instant 24×7 mobile transfers.',
          kn: 'ಮೊಬೈಲ್ ಮೂಲಕ ದಿನದ 24 ಗಂಟೆಯೂ ಬ್ಯಾಂಕ್ ಖಾತೆಗಳ ನಡುವೆ ತಕ್ಷಣ ಹಣ ವರ್ಗಾಯಿಸುವ ಭಾರತೀಯ ವ್ಯವಸ್ಥೆ.',
          hi: 'यूनिफाइड पेमेंट्स इंटरफेस मोबाइल के ज़रिए भारतीय बैंक खातों के बीच 24×7 तुरंत पैसे कैसे भेजता है।',
        },
        explanation: [
          {
            en: 'UPI stands for Unified Payments Interface, developed by NPCI (National Payments Corporation of India). It lets you link your bank account to apps like BHIM, PhonePe, Google Pay, or Paytm and send or receive money 24 hours a day using a UPI ID, mobile number, or QR code.',
            kn: 'UPI ಎಂದರೆ ಯುನಿಫೈಡ್ ಪೇಮೆಂಟ್ಸ್ ಇಂಟರ್‌ಫೇಸ್. ಇದನ್ನು NPCI ಅಭಿವೃದ್ಧಿಪಡಿಸಿದೆ. BHIM, PhonePe, GPay ಅಥವಾ Paytm ನಂತಹ ಆ್ಯಪ್‌ಗಳಿಗೆ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಯನ್ನು ಲಿಂಕ್ ಮಾಡಿ, ಕ್ಯೂಆರ್ ಕೋಡ್ ಅಥವಾ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಮೂಲಕ 24×7 ಹಣ ಕಳುಹಿಸಬಹುದು ಮತ್ತು ಪಡೆಯಬಹುದು.',
            hi: 'UPI का पूरा नाम यूनिफाइड पेमेंट्स इंटरफेस है, जिसे NPCI ने बनाया है। इसके ज़रिए आप अपने बैंक खाते को BHIM, PhonePe, Google Pay या Paytm जैसे ऐप से जोड़कर UPI ID, मोबाइल नंबर या QR कोड से 24 घंटे पैसे भेज और पा सकते हैं।',
          },
          {
            en: 'Every UPI payment requires two protections: your registered phone/SIM card (device verification) and your secret 4-digit or 6-digit UPI PIN.',
            kn: 'ಪ್ರತಿ ಯುಪಿಐ ವಹಿವಾಟಿಗೂ ಎರಡು ಹಂತದ ರಕ್ಷಣೆ ಇರುತ್ತದೆ: ನಿಮ್ಮ ಬ್ಯಾಂಕ್-ಲಿಂಕ್ ಆದ ಸಿಮ್ ಕಾರ್ಡ್ ಮತ್ತು ನಿಮ್ಮ ರಹಸ್ಯ 4 ಅಥವಾ 6 ಅಂಕಿಯ ಯುಪಿಐ ಪಿನ್ (UPI PIN).',
            hi: 'हर UPI भुगतान में दो सुरक्षा स्तर होते हैं: आपका बैंक से जुड़ा मोबाइल/सिम कार्ड और आपका गुप्त 4 या 6 अंकों का UPI PIN।',
          },
        ],
        exampleTitle: {
          en: 'Paying ₹180 for vegetables using UPI or *99#',
          kn: 'ತರಕಾರಿ ಅಂಗಡಿಯಲ್ಲಿ ₹180 ಯುಪಿಐ ಪಾವತಿ',
          hi: 'UPI या *99# से सब्ज़ी के ₹180 का भुगतान',
        },
        exampleBody: {
          en: 'At a local market, instead of worrying about ₹180 exact change, you scan the vendor’s QR code, see the vendor’s registered name on screen, enter ₹180, and type your UPI PIN. Money moves directly from your bank account to the vendor’s bank account in seconds. Feature-phone users without internet can also dial *99# for basic UPI banking.',
          kn: 'ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ₹180 ಚಿಲ್ಲರೆ ಸಮಸ್ಯೆಯಿಲ್ಲದೆ ಅಂಗಡಿಯ ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ, ಅಂಗಡಿಯವರ ಹೆಸರು ಖಚಿತಪಡಿಸಿಕೊಂಡು, ₹180 ಮತ್ತು ನಿಮ್ಮ ಯುಪಿಐ ಪಿನ್ ಹಾಕಿದರೆ ಕ್ಷಣಾರ್ಧದಲ್ಲಿ ಹಣ ಅವರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ತಲುಪುತ್ತದೆ. ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದ ಫೋನ್‌ಗಳಲ್ಲಿ *99# ಡಯಲ್ ಮಾಡಿ ಸಹ ಬಳಸಬಹುದು.',
          hi: 'बाज़ार में ₹180 के छुट्टे की चिंता किए बिना आप दुकानदार का QR कोड स्कैन करते हैं, स्क्रीन पर उनका नाम जाँचते हैं, ₹180 भरते हैं और अपना UPI PIN डालते हैं। कुछ ही सेकंड में पैसा सीधे उनके बैंक खाते में पहुँच जाता है। बिना इंटरनेट वाले साधारण फोन उपयोगकर्ता भी *99# डायल करके UPI सेवा ले सकते हैं।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: 'UPI transfers money straight between bank accounts—you do not need to load money into a wallet first.',
            kn: 'ಯುಪಿಐ ಹಣವನ್ನು ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಯಿಂದ ಖಾತೆಗೆ ವರ್ಗಾಯಿಸುತ್ತದೆ; ವ್ಯಾಲೆಟ್‌ಗೆ ಹಣ ತುಂಬಿಸುವ ಅಗತ್ಯವಿಲ್ಲ.',
            hi: 'UPI सीधे बैंक से बैंक खाते में पैसा भेजता है—पहले किसी वॉलेट में पैसा भरने की जरूरत नहीं होती।',
          },
          {
            en: 'Regular bank-to-bank UPI payments for consumers carry zero transaction fee.',
            kn: 'ಸಾಮಾನ್ಯ ಗ್ರಾಹಕರ ಬ್ಯಾಂಕ್-ಟು-ಬ್ಯಾಂಕ್ ಯುಪಿಐ ಪಾವತಿಗಳಿಗೆ ಯಾವುದೇ ಶುಲ್ಕವಿರುವುದಿಲ್ಲ.',
            hi: 'आम ग्राहकों के लिए बैंक-से-बैंक UPI भुगतान पर कोई शुल्क नहीं लगता।',
          },
        ],
        practicalTip: {
          en: 'Use the official BHIM app or your bank’s own UPI app if you want a clean, clutter-free interface in Kannada and English.',
          kn: 'ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸರಳವಾಗಿ ಬಳಸಲು ಅಧಿಕೃತ ಭೀಮ್ (BHIM) ಆ್ಯಪ್ ಅಥವಾ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ಬಳಸಬಹುದು.',
          hi: 'हिन्दी, कन्नड़ या अंग्रेज़ी में सरल उपयोग के लिए आप आधिकारिक BHIM ऐप या अपने बैंक का UPI ऐप इस्तेमाल कर सकते हैं।',
        },
      },
      {
        id: 'dps-safe-upi',
        categoryId: 'digital-payment-safety',
        readTimeMinutes: 3,
        title: {
          en: 'Safe UPI transactions',
          kn: 'ಸುರಕ್ಷಿತ ಯುಪಿಐ ವಹಿವಾಟುಗಳು',
          hi: 'सुरक्षित UPI लेनदेन',
        },
        shortSummary: {
          en: 'Essential habits to check before scanning QR codes, verifying receiver names, and approving collect requests.',
          kn: 'ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡುವಾಗ, ಹೆಸರು ಪರಿಶೀಲಿಸುವಾಗ ಮತ್ತು ಪಾವತಿ ವಿನಂತಿ ಒಪ್ಪುವಾಗ ವಹಿಸಬೇಕಾದ ಎಚ್ಚರಿಕೆ.',
          hi: 'QR कोड स्कैन करने, प्राप्तकर्ता का नाम जाँचने और पेमेंट रिक्वेस्ट स्वीकार करने से पहले ध्यान रखने योग्य बातें।',
        },
        explanation: [
          {
            en: 'UPI itself is highly secure, and almost all UPI losses happen when tricksters confuse users into approving a payment themselves. The single most important rule is: You ONLY enter your UPI PIN to SEND money—never to RECEIVE money.',
            kn: 'ಯುಪಿಐ ವ್ಯವಸ್ಥೆ ತುಂಬಾ ಸುರಕ್ಷಿತವಾಗಿದೆ; ಆದರೆ ವಂಚಕರು ಜನರನ್ನು ಗೊಂದಲಗೊಳಿಸಿ ತಾವೇ ಪಿನ್ ಹಾಕುವಂತೆ ಮಾಡುತ್ತಾರೆ. ಅತ್ಯಂತ ಮುಖ್ಯ ನಿಯಮ: ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ ಯುಪಿಐ ಪಿನ್ ಹಾಕಬೇಕು—ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ ಪಿನ್ ಹಾಕಬಾರದು.',
            hi: 'UPI प्रणाली अपने आप में बहुत सुरक्षित है; लगभग सभी नुकसान तब होते हैं जब ठग लोगों को भ्रमित करके खुद PIN डलवा लेते हैं। सबसे बड़ा नियम है: UPI PIN सिर्फ पैसे भेजने के लिए डाला जाता है—पैसे पाने के लिए कभी नहीं।',
          },
          {
            en: 'Before confirming any payment, verify three details on your screen: (1) Receiver’s full name, (2) Exact ₹ amount, and (3) That you initiated the payment—not an unexpected "Pay / Collect" pop-up.',
            kn: 'ಪಾವತಿ ದೃಢೀಕರಿಸುವ ಮುನ್ನ ಪರದೆಯ ಮೇಲೆ 3 ಅಂಶಗಳನ್ನು ನೋಡಿ: (1) ಹಣ ಪಡೆಯುವವರ ಹೆಸರು, (2) ಸರಿಯಾದ ₹ ಮೊತ್ತ, ಮತ್ತು (3) ನೀವೇ ಆ ಪಾವತಿಯನ್ನು ಆರಂಭಿಸಿದ್ದೀರಾ ಎಂಬುದು.',
            hi: 'किसी भी भुगतान को पूरा करने से पहले स्क्रीन पर तीन बातें जाँचें: (1) प्राप्तकर्ता का पूरा नाम, (2) सही ₹ राशि, और (3) कि भुगतान आपने खुद शुरू किया है—कोई अनचाहा "Pay / Collect" पॉप-अप नहीं।',
          },
        ],
        exampleTitle: {
          en: 'Checking the screen before paying ₹650',
          kn: '₹650 ಪಾವತಿಸುವ ಮುನ್ನ ಪರದೆ ಪರಿಶೀಲಿಸುವುದು',
          hi: '₹650 देने से पहले स्क्रीन जाँचने का उदाहरण',
        },
        exampleBody: {
          en: 'If a medical shop bill is ₹650, check that the app shows "Paying ₹650 to Sri Lakshmi Medicals" rather than "₹6,500" or an unknown personal name. Cover your phone screen with your hand while typing your 4-digit or 6-digit PIN in crowded shops.',
          kn: 'ಔಷಧ ಅಂಗಡಿಯ ಬಿಲ್ ₹650 ಆಗಿದ್ದರೆ, ಪರದೆಯ ಮೇಲೆ "Sri Lakshmi Medicals - ₹650" ಎಂದು ತೋರಿಸುತ್ತಿದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ (₹6,500 ಆಗದಂತೆ ಗಮನಿಸಿ). ಜನದಟ್ಟಣೆಯಲ್ಲಿ ಪಿನ್ ಟೈಪ್ ಮಾಡುವಾಗ ಕೈಯಿಂದ ಪರದೆ ಮರೆಮಾಡಿ.',
          hi: 'यदि मेडिकल स्टोर का बिल ₹650 है, तो जाँचें कि स्क्रीन पर "Sri Lakshmi Medicals को ₹650" ही दिख रहा है, न कि "₹6,500" या किसी अनजान व्यक्ति का नाम। भीड़ वाली दुकान में PIN टाइप करते समय हाथ से स्क्रीन ढकें।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: 'To receive ₹ from anyone, simply give your UPI ID or phone number and wait for the credit SMS—no PIN or QR scan is ever required.',
            kn: 'ಹಣ ಬರಲು ಕೇವಲ ನಿಮ್ಮ ಯುಪಿಐ ಐಡಿ ಅಥವಾ ಫೋನ್ ನಂಬರ್ ನೀಡಿದರೆ ಸಾಕು; ಪಿನ್ ಅಥವಾ ಕ್ಯೂಆರ್ ಸ್ಕ್ಯಾನ್ ಬೇಡ.',
            hi: 'किसी से ₹ पाने के लिए सिर्फ अपनी UPI ID या फोन नंबर दें और पैसा आने का SMS देखें—PIN या QR स्कैन की कभी जरूरत नहीं होती।',
          },
          {
            en: 'Reject unknown "Collect Money" requests immediately—approving them deducts money from your account.',
            kn: 'ಅಪರಿಚಿತರಿಂದ ಬರುವ "Pay / Collect Request" ಗಳನ್ನು ತಕ್ಷಣ ತಿರಸ್ಕರಿಸಿ (Decline).',
            hi: 'अनजान लोगों से आने वाले "Collect Money" अनुरोधों को तुरंत अस्वीकार (Decline) करें—इन्हें स्वीकार करने से आपके खाते से पैसे कट जाते हैं।',
          },
        ],
        practicalTip: {
          en: 'Set a daily UPI transaction limit inside your bank app (for example ₹5,000 or ₹10,000) to limit risk if your phone is lost.',
          kn: 'ಫೋನ್ ಕಳೆದುಹೋದರೆ ನಷ್ಟ ತಪ್ಪಿಸಲು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ದೈನಂದಿನ ಯುಪಿಐ ಮಿತಿಯನ್ನು (ಉದಾ: ₹5,000) ನಿಗದಿಪಡಿಸಿ.',
          hi: 'फोन खो जाने की स्थिति में जोखिम कम करने के लिए अपने बैंक ऐप में रोज़ाना की UPI सीमा (जैसे ₹5,000 या ₹10,000) तय करें।',
        },
      },
      {
        id: 'dps-otp-pin',
        categoryId: 'digital-payment-safety',
        readTimeMinutes: 3,
        title: {
          en: 'OTP and PIN protection',
          kn: 'ಓಟಿಪಿ (OTP) ಮತ್ತು ಪಿನ್ (PIN) ರಕ್ಷಣೆ',
          hi: 'OTP और PIN की सुरक्षा',
        },
        shortSummary: {
          en: 'Why One-Time Passwords, ATM PINs, CVVs, and UPI PINs must stay strictly private—even from callers claiming to be bank officials.',
          kn: 'ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿಗಳೆಂದು ಹೇಳಿ ಕರೆ ಮಾಡುವವರಿಗೂ ಏಕೆ OTP, ATM PIN ಮತ್ತು CVV ಹೇಳಬಾರದು.',
          hi: 'बैंक अधिकारी होने का दावा करने वाले कॉलर को भी OTP, ATM PIN, CVV और UPI PIN क्यों कभी नहीं बताना चाहिए।',
        },
        explanation: [
          {
            en: 'An OTP (One-Time Password) is a temporary digital key sent by your bank to confirm that YOU are authorizing a money transfer, card payment, or login. Sharing an OTP on a call or typing it on an unknown link gives a stranger direct permission to empty your account.',
            kn: 'OTP ಎಂದರೆ ಬ್ಯಾಂಕ್‌ನಿಂದ ಬರುವ ಒಂದು ಬಾರಿಯ ರಹಸ್ಯ ಸಂಖ್ಯೆ. ನೀವು ಹಣ ವರ್ಗಾವಣೆ ಅಥವಾ ಲಾಗಿನ್ ಮಾಡುತ್ತಿದ್ದೀರಿ ಎಂದು ಖಚಿತಪಡಿಸಲು ಇದು ಬರುತ್ತದೆ. ಫೋನ್‌ನಲ್ಲಿ ಅಥವಾ ಅಪರಿಚಿತ ಲಿಂಕ್‌ನಲ್ಲಿ OTP ನೀಡಿದರೆ ವಂಚಕರಿಗೆ ನಿಮ್ಮ ಹಣ ದೋಚಲು ಅನುಮತಿ ನೀಡಿದಂತಾಗುತ್ತದೆ.',
            hi: 'OTP (वन-टाइम पासवर्ड) आपके बैंक द्वारा भेजा गया एक अस्थायी डिजिटल ताला है जो पुष्टि करता है कि आप ही पैसे भेज रहे हैं या लॉगिन कर रहे हैं। फोन पर OTP बताने या अनजान लिंक पर डालने से ठग को आपका खाता खाली करने की सीधी अनुमति मिल जाती है।',
          },
          {
            en: 'Real banks, RBI, police, or government offices NEVER call or WhatsApp asking for your OTP, ATM PIN, net-banking password, or the 3-digit CVV printed on the back of your card.',
            kn: 'ನಿಜವಾದ ಬ್ಯಾಂಕ್‌ಗಳು, ಆರ್‌ಬಿಐ, ಪೊಲೀಸ್ ಅಥವಾ ಸರ್ಕಾರಿ ಅಧಿಕಾರಿಗಳು ಎಂದಿಗೂ ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಿ ನಿಮ್ಮ OTP, ATM PIN, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಕಾರ್ಡ್ ಹಿಂಬದಿಯ CVV ಕೇಳುವುದಿಲ್ಲ.',
            hi: 'असली बैंक, RBI, पुलिस या सरकारी दफ्तर कभी भी कॉल या WhatsApp करके आपका OTP, ATM PIN, नेट-बैंकिंग पासवर्ड या कार्ड के पीछे लिखा 3-अंकों का CVV नहीं पूछते।',
          },
        ],
        exampleTitle: {
          en: 'Spotting a fake KYC expiry call',
          kn: 'ನಕಲಿ ಕೆವೈಸಿ (KYC) ಕರೆಯನ್ನು ಗುರುತಿಸುವುದು',
          hi: 'नकली KYC कॉल को पहचानने का उदाहरण',
        },
        exampleBody: {
          en: 'A caller warns: "Your ₹25,000 bank account will be blocked in 1 hour unless you share the 6-digit OTP just sent to your phone." Remember: that SMS OTP is actually for a ₹25,000 debit attempt by the caller. Hang up immediately.',
          kn: 'ಯಾರೋ ಕರೆ ಮಾಡಿ "ನಿಮ್ಮ ₹25,000 ಇರುವ ಖಾತೆ 1 ಗಂಟೆಯಲ್ಲಿ ಬ್ಲಾಕ್ ಆಗುತ್ತದೆ, ಈಗ ಬಂದ 6 ಅಂಕಿಯ OTP ಹೇಳಿ" ಎಂದರೆ ಎಚ್ಚರ! ಆ OTP ನಿಮ್ಮ ಖಾತೆಯಿಂದ ₹25,000 ಕದಿಯಲು ಬಂದಿರುವುದಾಗಿರುತ್ತದೆ. ತಕ್ಷಣ ಕರೆ ಕಡಿತಗೊಳಿಸಿ.',
          hi: 'एक कॉलर डराता है: "अगर आपने अभी आया 6-अंकों का OTP नहीं बताया तो 1 घंटे में आपका ₹25,000 वाला खाता बंद हो जाएगा।" याद रखें: वह SMS OTP असल में कॉलर द्वारा आपके खाते से ₹25,000 निकालने की कोशिश का है। तुरंत फोन काट दें।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: 'Avoid weak PINs like 1234, 0000, or your birth year; never write your PIN on your ATM card or phone cover.',
            kn: '1234, 0000 ಅಥವಾ ಹುಟ್ಟಿದ ವರ್ಷದಂತಹ ಸುಲಭ ಪಿನ್ ಇಡಬೇಡಿ; ಕಾರ್ಡ್ ಅಥವಾ ಫೋನ್ ಕವರ್ ಮೇಲೆ ಪಿನ್ ಬರೆಯಬೇಡಿ.',
            hi: '1234, 0000 या जन्म वर्ष जैसे आसान PIN न रखें; कभी भी ATM कार्ड या फोन कवर पर PIN न लिखें।',
          },
          {
            en: 'Always lock your smartphone with a fingerprint, PIN, or pattern.',
            kn: 'ನಿಮ್ಮ ಸ್ಮಾರ್ಟ್‌ಫೋನ್‌ಗೆ ಯಾವಾಗಲೂ ಫಿಂಗರ್‌ಪ್ರಿಂಟ್ ಅಥವಾ ಪಿನ್ ಲಾಕ್ ಇರಲಿ.',
            hi: 'अपने स्मार्टफोन पर हमेशा फिंगरप्रिंट, PIN या पैटर्न लॉक लगाकर रखें।',
          },
        ],
        practicalTip: {
          en: 'Read the full SMS text around every OTP carefully—banks write whether the OTP is for "login" or "debiting ₹..."',
          kn: 'OTP ಬರುವ SMS ಅನ್ನು ಪೂರ್ತಿಯಾಗಿ ಓದಿ—ಅದು ಲಾಗಿನ್‌ಗೆ ಬಂದಿದೆಯೇ ಅಥವಾ ಹಣ ಕಡಿತವಾಗಲು (Debit ₹) ಬಂದಿದೆಯೇ ಎಂದು ಸ್ಪಷ್ಟವಾಗಿ ಬರೆದಿರುತ್ತದೆ.',
          hi: 'हर OTP के साथ आए पूरे SMS को ध्यान से पढ़ें—बैंक साफ लिखते हैं कि OTP "लॉगिन" के लिए है या "₹ निकालने (Debit)" के लिए।',
        },
      },
      {
        id: 'dps-common-frauds',
        categoryId: 'digital-payment-safety',
        readTimeMinutes: 4,
        title: {
          en: 'Common online payment frauds',
          kn: 'ಸಾಮಾನ್ಯ ಆನ್‌ಲೈನ್ ಪಾವತಿ ವಂಚನೆಗಳು',
          hi: 'आम ऑनलाइन भुगतान धोखाधड़ी',
        },
        shortSummary: {
          en: 'Recognizing fake customer care numbers, screen-sharing apps, lottery/reward scams, and fake UPI screenshots.',
          kn: 'ನಕಲಿ ಕಸ್ಟಮರ್ ಕೇರ್ ಸಂಖ್ಯೆ, ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್, ಲಾಟರಿ ಸಂದೇಶ ಮತ್ತು ನಕಲಿ ಯುಪಿಐ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳ ಬಗ್ಗೆ ಎಚ್ಚರ.',
          hi: 'नकली कस्टमर केयर नंबर, स्क्रीन-शेयरिंग ऐप, लॉटरी/इनाम ठगी और नकली UPI स्क्रीनशॉट की पहचान करना।',
        },
        explanation: [
          {
            en: 'Fraudsters use social tricks rather than hacking bank servers. Four common scams across India include: (1) Fake QR / Collect requests on second-hand buying websites, (2) Fake bank or electricity-board helpline numbers posted on search engines, (3) Screen-sharing apps like AnyDesk/TeamViewer that let scammers watch your OTPs, and (4) Fake "You won ₹50,000 cashback" links.',
            kn: 'ವಂಚಕರು ಜನರ ನಂಬಿಕೆ ಅಥವಾ ಭಯವನ್ನು ಬಳಸಿಕೊಂಡು ಮೋಸ ಮಾಡುತ್ತಾರೆ. ಭಾರತದಲ್ಲಿ ಕಂಡುಬರುವ 4 ಪ್ರಮುಖ ವಂಚನೆಗಳು: (1) ಹಳೆಯ ವಸ್ತು ಮಾರಾಟ ವೆಬ್‌ಸೈಟ್‌ಗಳಲ್ಲಿ ಕ್ಯೂಆರ್/ರಿಕ್ವೆಸ್ಟ್ ವಂಚನೆ, (2) ಗೂಗಲ್‌ನಲ್ಲಿ ಸಿಗುವ ನಕಲಿ ಕಸ್ಟಮರ್ ಕೇರ್ ನಂಬರ್‌ಗಳು, (3) AnyDesk/TeamViewer ನಂತಹ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್‌ಗಳು, (4) "₹50,000 ಲಾಟರಿ ಗೆದ್ದಿದ್ದೀರಿ" ಎಂಬ ನಕಲಿ ಲಿಂಕ್‌ಗಳು.',
            hi: 'ठग बैंक का सर्वर हैक करने के बजाय लोगों की भावनाओं से खेलते हैं। भारत में 4 आम धोखाधड़ी हैं: (1) पुराना सामान बेचने वाली साइट पर नकली QR / कलेक्ट रिक्वेस्ट, (2) इंटरनेट सर्च पर डाले गए नकली कस्टमर केयर नंबर, (3) AnyDesk/TeamViewer जैसे स्क्रीन-शेयरिंग ऐप जिनसे ठग आपका OTP देख लेते हैं, और (4) "आपने ₹50,000 कैशबैक जीता है" जैसे नकली लिंक।',
          },
          {
            en: 'Shopkeepers should also beware of fake payment screenshot apps—never trust a screenshot shown on a customer’s phone without checking your own bank SMS or soundbox alert.',
            kn: 'ಅಂಗಡಿಯವರು ಗ್ರಾಹಕರ ಫೋನ್‌ನಲ್ಲಿ ತೋರಿಸುವ ನಕಲಿ ಪಾವತಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ನಂಬಬೇಡಿ; ನಿಮ್ಮ ಫೋನ್‌ಗೆ ಬ್ಯಾಂಕ್ SMS ಅಥವಾ ಸೌಂಡ್‌ಬಾಕ್ಸ್ ಸಂದೇಶ ಬಂದಿದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
            hi: 'दुकानदारों को नकली पेमेंट स्क्रीनशॉट ऐप से भी सावधान रहना चाहिए—अपने खुद के बैंक SMS या साउंडबॉक्स अलर्ट को जाँचे बिना ग्राहक के फोन के स्क्रीनशॉट पर भरोसा न करें।',
          },
        ],
        exampleTitle: {
          en: 'The fake helpline search trap',
          kn: 'ನಕಲಿ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಯ ಬಲೆ',
          hi: 'नकली हेल्पलाइन नंबर के जाल का उदाहरण',
        },
        exampleBody: {
          en: 'If ₹499 gets stuck in a failed transaction, never search random numbers online. Scammers post fake toll-free numbers, ask you to install a remote-control app, and drain ₹15,000. Always open the "Help" section inside your official UPI app or check your bank passbook.',
          kn: '₹499 ವಹಿವಾಟು ಸಿಲುಕಿಕೊಂಡರೆ ಗೂಗಲ್‌ನಲ್ಲಿ ಸಿಗುವ ನಂಬರ್‌ಗೆ ಕರೆ ಮಾಡಬೇಡಿ; ವಂಚಕರು ನಕಲಿ ನಂಬರ್ ಹಾಕಿ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿಸಿ ₹15,000 ಕದಿಯಬಹುದು. ಯಾವಾಗಲೂ ಅಧಿಕೃತ ಆ್ಯಪ್‌ನ "Help" ವಿಭಾಗ ಅಥವಾ ಬ್ಯಾಂಕ್ ಶಾಖೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.',
          hi: 'यदि ₹499 का कोई लेनदेन अटक जाए, तो ऑनलाइन अनजान कस्टमर केयर नंबर न खोजें। ठग नकली टोल-फ्री नंबर डाल देते हैं और रिमोट-कंट्रोल ऐप डाउनलोड कराके ₹15,000 निकाल सकते हैं। हमेशा अपने आधिकारिक UPI ऐप के "Help" अनुभाग या बैंक शाखा का उपयोग करें।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: 'Never install screen-sharing or APK files sent via WhatsApp or SMS.',
            kn: 'ವಾಟ್ಸಾಪ್ ಅಥವಾ SMS ಮೂಲಕ ಬರುವ ಯಾವುದೇ ಅಪರಿಚಿತ ಆ್ಯಪ್ (.apk) ಅಥವಾ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಹಾಕಿಕೊಳ್ಳಬೇಡಿ.',
            hi: 'WhatsApp या SMS से भेजे गए किसी भी स्क्रीन-शेयरिंग ऐप या `.apk` फाइल को कभी इंस्टॉल न करें।',
          },
          {
            en: 'Only use customer care numbers printed on the back of your debit card or on the bank’s official website.',
            kn: 'ನಿಮ್ಮ ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಹಿಂಬದಿಯಲ್ಲಿ ಅಥವಾ ಬ್ಯಾಂಕ್ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿರುವ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಗೆ ಮಾತ್ರ ಕರೆ ಮಾಡಿ.',
            hi: 'केवल अपने डेबिट कार्ड के पीछे या बैंक की आधिकारिक वेबसाइट पर लिखे कस्टमर केयर नंबर का ही उपयोग करें।',
          },
        ],
        practicalTip: {
          en: 'Legitimate banks and apps automatically refund failed UPI transactions within 2–5 working days without you calling anyone.',
          kn: 'ವಿಫಲವಾದ ಯುಪಿಐ ವಹಿವಾಟಿನ ಹಣ 2–5 ಕೆಲಸದ ದಿನಗಳಲ್ಲಿ ತಾನಾಗಿಯೇ ಖಾತೆಗೆ ವಾಪಸ್ ಬರುತ್ತದೆ.',
          hi: 'असफल UPI लेनदेन का पैसा बिना किसी को कॉल किए 2 से 5 कार्यदिवसों में अपने आप खाते में वापस आ जाता है।',
        },
      },
      {
        id: 'dps-report-suspicious',
        categoryId: 'digital-payment-safety',
        readTimeMinutes: 3,
        title: {
          en: 'How to report suspicious transactions',
          kn: 'ಅನುಮಾನಾಸ್ಪದ ವಹಿವಾಟುಗಳನ್ನು ದೂರು ನೀಡುವುದು ಹೇಗೆ?',
          hi: 'संदिग्ध लेनदेन की शिकायत कैसे करें?',
        },
        shortSummary: {
          en: 'Immediate steps during the Golden Hour: dial 1930, file at cybercrime.gov.in, and freeze your card or UPI.',
          kn: 'ವಂಚನೆ ನಡೆದ ತಕ್ಷಣ ಮಾಡಬೇಕಾದ ಕ್ರಮಗಳು: 1930 ಗೆ ಕರೆ, cybercrime.gov.in ದೂರು ಮತ್ತು ಬ್ಯಾಂಕ್ ಖಾತೆ ತಡೆ.',
          hi: 'तुरंत उठाए जाने वाले कदम: 1930 पर कॉल करें, cybercrime.gov.in पर रिपोर्ट करें और कार्ड या UPI ब्लॉक कराएँ।',
        },
        explanation: [
          {
            en: 'If money is fraudulently deducted from your account, every minute counts. Acting within the first 1 to 2 hours (the "Golden Hour") significantly improves the chance of freezing stolen funds before scammers withdraw them.',
            kn: 'ನಿಮ್ಮ ಖಾತೆಯಿಂದ ವಂಚನೆಯಿಂದ ಹಣ ಕಡಿತವಾದರೆ ಪ್ರತಿ ನಿಮಿಷವೂ ಅಮೂಲ್ಯ. ಮೊದಲ 1–2 ಗಂಟೆಗಳ ಒಳಗೆ ದೂರು ನೀಡಿದರೆ ವಂಚಕರು ಹಣ ತೆಗೆಯುವ ಮುನ್ನವೇ ಅದನ್ನು ತಡೆಹಿಡಿಯಲು ಸಾಧ್ಯವಾಗುತ್ತದೆ.',
            hi: 'यदि आपके खाते से धोखाधड़ी से पैसा कट जाए, तो हर मिनट कीमती होता है। पहले 1 से 2 घंटे ("गोल्डन ऑवर") के अंदर शिकायत करने से ठगों के पैसा निकालने से पहले ही रकम को फ्रीज़ करने की संभावना बहुत बढ़ जाती है।',
          },
          {
            en: 'Follow three immediate steps in order: (1) Dial National Cyber Crime Helpline 1930, (2) Call your bank’s official emergency block number to freeze your UPI/debit card/net banking, and (3) Submit full transaction details at cybercrime.gov.in and your nearest police station.',
            kn: 'ತಕ್ಷಣ ಈ 3 ಕ್ರಮ ಕೈಗೊಳ್ಳಿ: (1) ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಸಹಾಯವಾಣಿ 1930 ಗೆ ಕರೆ ಮಾಡಿ, (2) ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ಕಾರ್ಡ್/ಯುಪಿಐ ಬ್ಲಾಕ್ ಮಾಡಿಸಿ, (3) cybercrime.gov.in ಪೋರ್ಟಲ್ ಮತ್ತು ಹತ್ತಿರದ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ.',
            hi: 'तुरंत ये तीन कदम उठाएँ: (1) राष्ट्रीय साइबर अपराध हेल्पलाइन 1930 पर कॉल करें, (2) अपने बैंक के आधिकारिक नंबर पर कॉल करके UPI/डेबिट कार्ड/नेट बैंकिंग ब्लॉक कराएँ, और (3) cybercrime.gov.in तथा नज़दीकी पुलिस थाने में पूरा विवरण दर्ज कराएँ।',
          },
        ],
        exampleTitle: {
          en: 'Details to keep ready when calling 1930',
          kn: '1930 ಗೆ ಕರೆ ಮಾಡುವಾಗ ಸಿದ್ಧವಾಗಿಟ್ಟುಕೊಳ್ಳಬೇಕಾದ ಮಾಹಿತಿ',
          hi: '1930 पर कॉल करते समय तैयार रखने योग्य जानकारी',
        },
        exampleBody: {
          en: 'If ₹8,000 is wrongly debited at 2:10 PM, note the 12-digit UTR / Transaction ID from your SMS, the exact time, your bank account number, and the scammer’s phone number or UPI ID. Calling 1930 immediately allows authorities to alert the receiving bank.',
          kn: 'ಮಧ್ಯಾಹ್ನ 2:10 ಕ್ಕೆ ₹8,000 ಕಡಿತವಾದರೆ, SMS ನಲ್ಲಿರುವ 12 ಅಂಕಿಯ UTR ಸಂಖ್ಯೆ, ಸಮಯ, ನಿಮ್ಮ ಖಾತೆ ಸಂಖ್ಯೆ ಮತ್ತು ವಂಚಕರ ಸಂಖ್ಯೆಯನ್ನು ಬರೆದಿಟ್ಟುಕೊಂಡು ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ.',
          hi: 'यदि दोपहर 2:10 बजे धोखे से ₹8,000 कट जाएँ, तो SMS से 12-अंकों का UTR / लेनदेन नंबर, सही समय, अपना बैंक खाता नंबर और ठग का फोन नंबर या UPI ID लिख लें। तुरंत 1930 पर कॉल करने से अधिकारी प्राप्त करने वाले बैंक को सचेत कर देते हैं।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: 'Helpline 1930 operates 24×7 across India for financial cyber fraud.',
            kn: 'ಸಹಾಯವಾಣಿ 1930 ಭಾರತದಾದ್ಯಂತ ದಿನದ 24 ಗಂಟೆಯೂ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.',
            hi: 'वित्तीय साइबर धोखाधड़ी के लिए हेल्पलाइन 1930 पूरे भारत में 24×7 काम करती है।',
          },
          {
            en: 'Save your bank’s official lost-card / fraud helpline number in your phone contacts today.',
            kn: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ನ ಅಧಿಕೃತ ವಂಚನೆ/ಕಾರ್ಡ್ ಬ್ಲಾಕ್ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಯನ್ನು ಇಂದೇ ಫೋನ್‌ನಲ್ಲಿ ಸೇವ್ ಮಾಡಿಟ್ಟುಕೊಳ್ಳಿ.',
            hi: 'आज ही अपने फोन में अपने बैंक का आधिकारिक कार्ड-ब्लॉक / धोखाधड़ी हेल्पलाइन नंबर सहेज लें।',
          },
        ],
        practicalTip: {
          en: 'Also check the "Chakshu" portal on Sanchar Saathi (sancharsaathi.gov.in) to report suspected fraud calls and SMS before losing money.',
          kn: 'ಹಣ ಕಳೆದುಕೊಳ್ಳುವ ಮುನ್ನವೇ ವಂಚನೆ ಕರೆ ಅಥವಾ SMS ಗಳನ್ನು ವರದಿ ಮಾಡಲು ಸಂಚಾರ್ ಸಾಥಿ (sancharsaathi.gov.in) "ಚಕ್ಷು" ಪೋರ್ಟಲ್ ಬಳಸಬಹುದು.',
          hi: 'पैसे गँवाने से पहले ही संदिग्ध फर्जी कॉल और SMS की रिपोर्ट करने के लिए संचार साथी (sancharsaathi.gov.in) के "चक्षु" पोर्टल का उपयोग करें।',
        },
      },
    ],
  },
  {
    id: 'loans-insurance',
    orderLabel: '04',
    title: {
      en: 'Loans and Insurance',
      kn: 'ಸಾಲ ಮತ್ತು ವಿಮೆ',
      hi: 'कर्ज और बीमा',
    },
    description: {
      en: 'Explore formal loan types, understand simple vs compound interest, calculate EMIs, learn why insurance matters, and borrow responsibly.',
      kn: 'ಸಾಲದ ವಿಧಗಳು, ಸರಳ ಮತ್ತು ಚಕ್ರಬಡ್ಡಿ, EMI ಅರ್ಥ, ವಿಮೆಯ ಮಹತ್ವ ಮತ್ತು ಜವಾಬ್ದಾರಿಯುತ ಸಾಲದ ನಿಯಮಗಳನ್ನು ಕಲಿಯಿರಿ.',
      hi: 'औपचारिक कर्ज के प्रकार, साधारण व चक्रवृद्धि ब्याज, EMI का अर्थ, बीमा का महत्व और ज़िम्मेदारी से कर्ज लेना सीखें।',
    },
    image: '/src/assets/images/schemes_community_growth_1795530998739.jpg',
    imageAlt:
      'Green farmlands and local rural cooperative center supporting community livelihoods',
    topics: [
      {
        id: 'li-loan-types',
        categoryId: 'loans-insurance',
        readTimeMinutes: 4,
        title: {
          en: 'Types of loans',
          kn: 'ಸಾಲದ ವಿಧಗಳು',
          hi: 'कर्ज (ऋण) के प्रकार',
        },
        shortSummary: {
          en: 'Education, Agriculture/KCC, Business/Mudra, Home, Gold, and Personal loans—and why formal banks beat moneylenders.',
          kn: 'ಶಿಕ್ಷಣ, ಕೃಷಿ (KCC), ವ್ಯಾಪಾರ (ಮುದ್ರಾ), ಗೃಹ, ಚಿನ್ನ ಮತ್ತು ವೈಯಕ್ತಿಕ ಸಾಲಗಳ ಪರಿಚಯ.',
          hi: 'शिक्षा, कृषि (KCC), व्यापार (मुद्रा), होम, गोल्ड और पर्सनल लोन—और बैंक साहूकारों से बेहतर क्यों हैं।',
        },
        explanation: [
          {
            en: 'A loan is borrowed money that must be repaid over time along with interest. Formal lenders—such as Public/Private Banks, Grameena Banks, Cooperative Societies, and registered Self-Help Groups (SHGs)—follow RBI rules and charge transparent annual rates.',
            kn: 'ಸಾಲ ಎಂದರೆ ನಿಗದಿತ ಅವಧಿಯಲ್ಲಿ ಬಡ್ಡಿಯೊಂದಿಗೆ ಮರುಪಾವತಿ ಮಾಡಬೇಕಾದ ಹಣ. ಬ್ಯಾಂಕ್‌ಗಳು, ಗ್ರಾಮೀಣ ಬ್ಯಾಂಕ್‌ಗಳು, ಸಹಕಾರಿ ಸಂಘಗಳು ಮತ್ತು ಸ್ವ-ಸಹಾಯ ಸಂಘಗಳು (SHG) ಆರ್‌ಬಿಐ ನಿಯಮಗಳಡಿ ಪಾರದರ್ಶಕ ಬಡ್ಡಿ ದರದಲ್ಲಿ ಸಾಲ ನೀಡುತ್ತವೆ.',
            hi: 'ऋण या कर्ज वह उधार लिया गया पैसा है जिसे तय समय में ब्याज के साथ लौटाना होता है। बैंक, ग्रामीण बैंक, सहकारी समितियाँ और पंजीकृत स्वयं सहायता समूह (SHG) RBI नियमों का पालन करते हैं और पारदर्शी सालाना ब्याज दर लेते हैं।',
          },
          {
            en: 'Common formal loans include: Education Loans (college fees), Crop/Kisan Credit Card Loans (seeds & farming), Mudra Business Loans (small shops & tools), Home Loans, Gold Loans (secured by gold), and Personal Loans (unsecured, usually higher interest).',
            kn: 'ಪ್ರಮುಖ ಸಾಲಗಳು: ಶಿಕ್ಷಣ ಸಾಲ (ಕಾಲೇಜು ಶುಲ್ಕಕ್ಕೆ), ಕೃಷಿ/KCC ಸಾಲ (ಬೀಜ, ಗೊಬ್ಬರಕ್ಕೆ), ಮುದ್ರಾ ವ್ಯಾಪಾರ ಸಾಲ (ಸಣ್ಣ ಅಂಗಡಿ, ಯಂತ್ರಕ್ಕೆ), ಗೃಹ ಸಾಲ, ಚಿನ್ನದ ಸಾಲ ಮತ್ತು ವೈಯಕ್ತಿಕ ಸಾಲ (Personal Loan).',
            hi: 'प्रमुख औपचारिक ऋण हैं: शिक्षा ऋण (कॉलेज फीस के लिए), फसल/किसान क्रेडिट कार्ड ऋण (बीज-खाद के लिए), मुद्रा व्यापार ऋण (छोटी दुकान व औजारों के लिए), होम लोन, गोल्ड लोन और पर्सनल लोन।',
          },
        ],
        exampleTitle: {
          en: 'Formal Bank / SHG loan vs Informal lender',
          kn: 'ಬ್ಯಾಂಕ್ / SHG ಸಾಲ ಮತ್ತು ಖಾಸಗಿ ಬಡ್ಡಿ ವ್ಯವಹಾರದ ವ್ಯತ್ಯಾಸ',
          hi: 'बैंक / SHG कर्ज बनाम साहूकार का कर्ज',
        },
        exampleBody: {
          en: 'For a ₹50,000 tailoring or dairy loan, a formal bank or SHG may charge around 9%–12% per year, while an informal local moneylender charging "3% per month" charges 36% per year—three times costlier.',
          kn: 'ಹೊಲಿಗೆ ಯಂತ್ರ ಅಥವಾ ಹಸು ಖರೀದಿಗೆ ₹50,000 ಸಾಲವನ್ನು ಬ್ಯಾಂಕ್ ಅಥವಾ SHG ಮೂಲಕ ಪಡೆದರೆ ವಾರ್ಷಿಕ 9%–12% ಬಡ್ಡಿ ಇರಬಹುದು; ಆದರೆ ಖಾಸಗಿ ಸಾಲಗಾರರು "ತಿಂಗಳಿಗೆ 3%" ಎಂದರೆ ವಾರ್ಷಿಕ 36% ಆಗಿ 3 ಪಟ್ಟು ಹೆಚ್ಚು ಹೊರೆಯಾಗುತ್ತದೆ.',
          hi: 'सिलाई या डेयरी के लिए ₹50,000 के कर्ज पर बैंक या SHG सालाना लगभग 9%–12% ब्याज लेता है, जबकि "3% प्रति माह" ब्याज लेने वाला स्थानीय साहूकार सालाना 36% वसूलता है—जो तीन गुना महँगा है।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: 'Secured Loans (Home, Gold, Vehicle) back the loan with an asset, so interest rates are usually lower than Unsecured Personal Loans.',
            kn: 'ಭದ್ರತಾ ಸಾಲಗಳಿಗೆ (ಚಿನ್ನ, ಮನೆ) ಆಸ್ತಿ ಅಡಮಾನ ಇರುವುದರಿಂದ ವೈಯಕ್ತಿಕ ಸಾಲಕ್ಕಿಂತ ಬಡ್ಡಿ ಕಡಿಮೆ ಇರುತ್ತದೆ.',
            hi: 'सुरक्षित कर्ज (होम, गोल्ड, वाहन) में संपत्ति गिरवी होने के कारण ब्याज दर बिना गारंटी वाले पर्सनल लोन से कम होती है।',
          },
          {
            en: 'Never borrow from unregistered mobile loan apps that demand phone contact-list or photo access.',
            kn: 'ಫೋನ್ ಕಾಂಟ್ಯಾಕ್ಟ್ ಅಥವಾ ಗ್ಯಾಲರಿ ಅನುಮತಿ ಕೇಳುವ ಅನಧಿಕೃತ ಮೊಬೈಲ್ ಲೋನ್ ಆ್ಯಪ್‌ಗಳಿಂದ ಸಾಲ ಪಡೆಯಬೇಡಿ.',
            hi: 'फोन की संपर्क सूची या फोटो देखने की अनुमति माँगने वाले अनधिकृत मोबाइल लोन ऐप से कभी उधार न लें।',
          },
        ],
        practicalTip: {
          en: 'Students and farmers should first check subsidized schemes like Kisan Credit Card (KCC) or Vidya Lakshmi education portal.',
          kn: 'ರೈತರು ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ (KCC) ಮತ್ತು ವಿದ್ಯಾರ್ಥಿಗಳು ವಿದ್ಯಾ ಲಕ್ಷ್ಮಿ (Vidya Lakshmi) ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸಾಲದ ಮಾಹಿತಿ ಪರಿಶೀಲಿಸಿ.',
          hi: 'किसानों को पहले किसान क्रेडिट कार्ड (KCC) और छात्रों को विद्या लक्ष्मी पोर्टल जैसी सरकारी योजनाओं की जाँच करनी चाहिए।',
        },
      },
      {
        id: 'li-simple-compound',
        categoryId: 'loans-insurance',
        readTimeMinutes: 4,
        title: {
          en: 'Simple interest and compound interest',
          kn: 'ಸರಳ ಬಡ್ಡಿ ಮತ್ತು ಚಕ್ರಬಡ್ಡಿ',
          hi: 'साधारण ब्याज और चक्रवृद्धि ब्याज',
        },
        shortSummary: {
          en: 'How interest is calculated on loans and deposits, and why compounding helps savers but makes unpaid debt grow fast.',
          kn: 'ಸಾಲ ಮತ್ತು ಉಳಿತಾಯದಲ್ಲಿ ಬಡ್ಡಿ ಹೇಗೆ ಲೆಕ್ಕವಾಗುತ್ತದೆ ಹಾಗೂ ಚಕ್ರಬಡ್ಡಿಯ ಪರಿಣಾಮವೇನು.',
          hi: 'कर्ज और जमा पर ब्याज कैसे जुड़ता है, और चक्रवृद्धि ब्याज बचतकर्ताओं की मदद व बकाया कर्ज को तेजी से बड़ा कैसे करता है।',
        },
        explanation: [
          {
            en: 'Simple Interest is calculated only on the original Principal (P) using the formula: SI = (P × R × T) ÷ 100, where R is annual rate (%) and T is time in years.',
            kn: 'ಸರಳ ಬಡ್ಡಿಯನ್ನು ಕೇವಲ ಮೂಲ ಅಸಲಿನ (P) ಮೇಲೆ ಲೆಕ್ಕ ಹಾಕಲಾಗುತ್ತದೆ. ಸೂತ್ರ: ಸರಳ ಬಡ್ಡಿ = (ಅಸಲು × ದರ × ಕಾಲ) ÷ 100.',
            hi: 'साधारण ब्याज केवल मूलधन (P) पर जोड़ा जाता है, इसका सूत्र है: SI = (P × R × T) ÷ 100, जहाँ R सालाना ब्याज दर (%) और T वर्षों में समय है।',
          },
          {
            en: 'Compound Interest calculates interest on the principal PLUS the interest already earned or owed in previous periods ("interest on interest"). Over many years, compounding boosts long-term savings—but on overdue credit cards or unpaid loans, compounding makes debt snowball rapidly.',
            kn: 'ಚಕ್ರಬಡ್ಡಿಯಲ್ಲಿ (Compound Interest) ಅಸಲಿನ ಜೊತೆಗೆ ಹಿಂದಿನ ಅವಧಿಯಲ್ಲಿ ಸೇರಿದ ಬಡ್ಡಿಯ ಮೇಲೂ ಬಡ್ಡಿ ಲೆಕ್ಕವಾಗುತ್ತದೆ ("ಬಡ್ಡಿಯ ಮೇಲೆ ಬಡ್ಡಿ"). ಇದು ದೀರ್ಘಾವಧಿಯ ಉಳಿತಾಯಕ್ಕೆ ವರದಾನವಾದರೆ, ತೀರಿಸದ ಸಾಲದಲ್ಲಿ ಭಾರೀ ಹೊರೆಯಾಗುತ್ತದೆ.',
            hi: 'चक्रवृद्धि ब्याज (Compound Interest) में मूलधन के साथ-साथ पिछले समय के बकाया या अर्जित ब्याज पर भी ब्याज लगता है ("ब्याज पर ब्याज")। यह लंबी बचत को खूब बढ़ाता है, लेकिन न चुकाए गए कर्ज पर बोझ को तेजी से बढ़ा देता है।',
          },
        ],
        exampleTitle: {
          en: 'Illustrative comparison on ₹10,000 over 5 years at 8% p.a.',
          kn: '5 ವರ್ಷಕ್ಕೆ 8% ದರದಲ್ಲಿ ₹10,000 ಮೇಲಿನ ಮಾದರಿ ಹೋಲಿಕೆ',
          hi: '5 साल के लिए 8% सालाना पर ₹10,000 की तुलना',
        },
        exampleBody: {
          en: 'At an illustrative 8% annual rate on ₹10,000 for 5 years: Simple Interest gives ₹4,000 interest (total ₹14,000). Compound Interest compounded annually grows to about ₹14,693 (₹4,693 interest)—₹693 more purely from interest on interest.',
          kn: '₹10,000 ಕ್ಕೆ 5 ವರ್ಷಗಳವರೆಗೆ ಮಾದರಿ 8% ದರದಲ್ಲಿ: ಸರಳ ಬಡ್ಡಿಯಲ್ಲಿ ₹4,000 ಬಡ್ಡಿ (ಒಟ್ಟು ₹14,000) ಆಗುತ್ತದೆ. ವಾರ್ಷಿಕ ಚಕ್ರಬಡ್ಡಿಯಲ್ಲಿ ಸುಮಾರು ₹14,693 (₹4,693 ಬಡ್ಡಿ) ಆಗುತ್ತದೆ.',
          hi: '₹10,000 पर 5 साल के लिए 8% सालाना की उदाहरण दर पर: साधारण ब्याज से ₹4,000 ब्याज (कुल ₹14,000) मिलता है। वहीं वार्षिक चक्रवृद्धि ब्याज से यह बढ़कर लगभग ₹14,693 (₹4,693 ब्याज) हो जाता है—यानी ₹693 केवल ब्याज पर ब्याज से।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: 'Simple Interest Formula: (P × R × T) / 100.',
            kn: 'ಸರಳ ಬಡ್ಡಿ ಸೂತ್ರ: (P × R × T) / 100.',
            hi: 'साधारण ब्याज का सूत्र: (P × R × T) / 100।',
          },
          {
            en: 'Always ask whether a quoted loan rate is "per month" or "per annum (yearly)" and whether interest is reducing-balance or flat.',
            kn: 'ಸಾಲ ಪಡೆಯುವಾಗ ಬಡ್ಡಿ ದರ "ತಿಂಗಳಿಗೆ" ಹೇಳಿದ್ದಾರೆಯೇ ಅಥವಾ "ವರ್ಷಕ್ಕೆ" ಹೇಳಿದ್ದಾರೆಯೇ ಎಂದು ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿ.',
            hi: 'कर्ज लेते समय हमेशा पूछें कि बताई गई ब्याज दर "प्रति माह" है या "प्रति वर्ष", और घटते शेष (Reducing) पर है या फ्लैट।',
          },
        ],
        practicalTip: {
          en: 'Use ArthaMitra’s Simple Interest & Monthly Savings Calculators to test real ₹ scenarios before signing any deposit or loan.',
          kn: 'ಸಾಲ ಅಥವಾ ಠೇವಣಿ ಮಾಡುವ ಮೊದಲು ಅರ್ಥಮಿತ್ರದ ಬಡ್ಡಿ ಕ್ಯಾಲ್ಕುಲೇಟರ್‌ನಲ್ಲಿ ಲೆಕ್ಕ ಹಾಕಿ ನೋಡಿ.',
          hi: 'किसी भी जमा या कर्ज पर हस्ताक्षर करने से पहले अर्थमित्र के साधारण ब्याज और बचत कैलकुलेटर से खुद हिसाब लगाकर देखें।',
        },
      },
      {
        id: 'li-meaning-emi',
        categoryId: 'loans-insurance',
        readTimeMinutes: 3,
        title: {
          en: 'Meaning of EMI',
          kn: 'EMI (ಸಮಾನ ಮಾಸಿಕ ಕಂತು) ಅರ್ಥ',
          hi: 'EMI का अर्थ',
        },
        shortSummary: {
          en: 'Understanding Equated Monthly Installments—how each monthly payment repays both principal and interest.',
          kn: 'ಪ್ರತಿ ತಿಂಗಳು ಕಟ್ಟುವ ಸಮಾನ ಕಂತಿನಲ್ಲಿ ಅಸಲು ಮತ್ತು ಬಡ್ಡಿ ಹೇಗೆ ಸೇರಿರುತ್ತವೆ ಎಂಬುದರ ವಿವರಣೆ.',
          hi: 'समान मासिक किस्त (EMI) को समझें—हर महीने की किस्त मूलधन और ब्याज दोनों को कैसे चुकाती है।',
        },
        explanation: [
          {
            en: 'EMI stands for Equated Monthly Installment. When you take a bank loan—say for a scooter, tractor, or home—you repay it through a fixed monthly amount over an agreed number of months (tenure).',
            kn: 'EMI ಎಂದರೆ Equated Monthly Installment (ಸಮಾನ ಮಾಸಿಕ ಕಂತು). ನೀವು ಬೈಕ್, ಟ್ರ್ಯಾಕ್ಟರ್ ಅಥವಾ ಮನೆಗೆ ಬ್ಯಾಂಕ್ ಸಾಲ ಪಡೆದಾಗ, ನಿಗದಿತ ತಿಂಗಳುಗಳವರೆಗೆ ಪ್ರತಿ ತಿಂಗಳು ಪಾವತಿಸುವ ಒಂದೇ ಮೊತ್ತವೇ EMI.',
            hi: 'EMI का अर्थ है Equated Monthly Installment (समान मासिक किस्त)। जब आप स्कूटर, ट्रैक्टर या घर के लिए बैंक से कर्ज लेते हैं, तो तय महीनों तक हर महीने एक निश्चित राशि चुकाते हैं, जिसे EMI कहते हैं।',
          },
          {
            en: 'Every EMI contains two parts: part Principal repayment and part Interest. In the early months of a long loan, interest forms a larger share of the EMI; in later months, principal repayment becomes larger. A longer tenure lowers monthly EMI, but increases total interest paid overall.',
            kn: 'ಪ್ರತಿ EMI ಯಲ್ಲಿ ಅಸಲು ಮತ್ತು ಬಡ್ಡಿ ಎರಡೂ ಇರುತ್ತವೆ. ಸಾಲದ ಆರಂಭದ ತಿಂಗಳುಗಳಲ್ಲಿ ಬಡ್ಡಿಯ ಪಾಲು ಹೆಚ್ಚಿರುತ್ತದೆ, ಕೊನೆಯ ತಿಂಗಳುಗಳಲ್ಲಿ ಅಸಲಿನ ಪಾಲು ಹೆಚ್ಚುತ್ತದೆ. ಸಾಲದ ಅವಧಿ ಹೆಚ್ಚಿಸಿದರೆ ಮಾಸಿಕ EMI ಕಡಿಮೆಯಾದರೂ ಒಟ್ಟು ಬಡ್ಡಿ ಹೆಚ್ಚಾಗುತ್ತದೆ.',
            hi: 'हर EMI में दो हिस्से होते हैं: थोड़ा मूलधन और थोड़ा ब्याज। शुरुआत के महीनों में ब्याज का हिस्सा ज्यादा होता है और बाद में मूलधन का हिस्सा बढ़ता है। लंबी अवधि चुनने से मासिक EMI कम हो जाती है, पर कुल ब्याज ज्यादा देना पड़ता है।',
          },
        ],
        exampleTitle: {
          en: 'Illustrative EMI on a ₹60,000 two-wheeler loan',
          kn: '₹60,000 ದ್ವಿಚಕ್ರ ವಾಹನ ಸಾಲದ EMI ಉದಾಹರಣೆ',
          hi: '₹60,000 के दोपहिया वाहन ऋण पर EMI का उदाहरण',
        },
        exampleBody: {
          en: 'For a ₹60,000 loan at an illustrative 10% annual reducing rate: over 12 months the EMI is around ₹5,275 (total paid ~₹63,300, interest ~₹3,300). Stretching it to 24 months lowers the EMI to around ₹2,769, but total interest rises to around ₹6,450.',
          kn: '₹60,000 ಸಾಲಕ್ಕೆ ಮಾದರಿ 10% ವಾರ್ಷಿಕ ದರದಲ್ಲಿ: 12 ತಿಂಗಳಿಗೆ ಮಾಸಿಕ EMI ಸುಮಾರು ₹5,275 (ಒಟ್ಟು ಬಡ್ಡಿ ~₹3,300). ಅದೇ ಸಾಲವನ್ನು 24 ತಿಂಗಳಿಗೆ ವಿಸ್ತರಿಸಿದರೆ EMI ~₹2,769 ಆಗುತ್ತದೆ, ಆದರೆ ಒಟ್ಟು ಬಡ್ಡಿ ~₹6,450 ಕ್ಕೆ ಏರುತ್ತದೆ.',
          hi: '10% सालाना की उदाहरण दर पर ₹60,000 के ऋण के लिए: 12 महीनों में EMI लगभग ₹5,275 होगी (कुल ब्याज ~₹3,300)। इसे 24 महीनों तक बढ़ाने पर EMI ~₹2,769 हो जाएगी, लेकिन कुल ब्याज बढ़कर ~₹6,450 हो जाएगा।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: 'Keep total monthly EMIs under 30%–35% of monthly income so groceries and savings are not squeezed.',
            kn: 'ತಿಂಗಳ ಎಲ್ಲಾ EMI ಗಳ ಒಟ್ಟು ಮೊತ್ತವು ನಿಮ್ಮ ಮಾಸಿಕ ಆದಾಯದ 30%–35% ಮೀರದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.',
            hi: 'अपनी कुल मासिक EMI को मासिक आय के 30%–35% के अंदर रखें ताकि राशन और बचत पर असर न पड़े।',
          },
          {
            en: 'Missing an EMI triggers late fees and hurts your CIBIL / credit score.',
            kn: 'EMI ಕಟ್ಟುವುದು ತಪ್ಪಿದರೆ ದಂಡ ಬೀಳುತ್ತದೆ ಮತ್ತು ನಿಮ್ಮ ಸಿಬಿಲ್ (CIBIL) ಸ್ಕೋರ್ ಕಡಿಮೆಯಾಗುತ್ತದೆ.',
            hi: 'EMI चूकने पर लेट फीस लगती है और आपका CIBIL / क्रेडिट स्कोर खराब होता है।',
          },
        ],
        practicalTip: {
          en: 'Watch out for "Zero Cost EMI" offers—check for hidden processing fees or lost cash discounts before choosing them.',
          kn: '"Zero Cost EMI" ಆಫರ್‌ಗಳಲ್ಲಿ ಪ್ರೊಸೆಸಿಂಗ್ ಶುಲ್ಕ ಅಥವಾ ನಗದು ರಿಯಾಯಿತಿ ಕಡಿತ ಇದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.',
          hi: '"Zero Cost EMI" वाले ऑफर लेते समय छिपी हुई प्रोसेसिंग फीस या छूट में कटौती की जाँच जरूर करें।',
        },
      },
      {
        id: 'li-insurance',
        categoryId: 'loans-insurance',
        readTimeMinutes: 4,
        title: {
          en: 'Importance of insurance',
          kn: 'ವಿಮೆಯ (Insurance) ಮಹತ್ವ',
          hi: 'बीमा (Insurance) का महत्व',
        },
        shortSummary: {
          en: 'Why health, life, accident, and crop insurance act as a shield protecting family savings from major shocks.',
          kn: 'ಆರೋಗ್ಯ, ಜೀವ, ಅಪಘಾತ ಮತ್ತು ಬೆಳೆ ವಿಮೆಗಳು ಕುಟುಂಬದ ಉಳಿತಾಯವನ್ನು ದೊಡ್ಡ ಆರ್ಥಿಕ ಆಘಾತಗಳಿಂದ ಹೇಗೆ ರಕ್ಷಿಸುತ್ತವೆ.',
          hi: 'स्वास्थ्य, जीवन, दुर्घटना और फसल बीमा बड़े आर्थिक झटकों से परिवार की बचत की रक्षा कैसे करते हैं।',
        },
        explanation: [
          {
            en: 'Insurance is a risk-sharing protection plan—not a profit-making investment. You pay a small yearly amount called a Premium so that if a major event occurs (hospitalization, accident, untimely death of an earner, or crop failure), the insurer pays a much larger financial support amount.',
            kn: 'ವಿಮೆ ಎಂದರೆ ಹಣ ದುಪ್ಪಟ್ಟು ಮಾಡುವ ಯೋಜನೆಯಲ್ಲ—ಅದು ಕುಟುಂಬಕ್ಕೆ ಆರ್ಥಿಕ ರಕ್ಷಣಾ ಕವಚ. ನೀವು ವರ್ಷಕ್ಕೆ ಸಣ್ಣ ಪ್ರೀಮಿಯಂ ಪಾವತಿಸಿದರೆ, ದೊಡ್ಡ ಆಸ್ಪತ್ರೆ ಬಿಲ್, ಅಪಘಾತ, ಅಕಾಲಿಕ ಮರಣ ಅಥವಾ ಬೆಳೆ ಹಾನಿಯಾದಾಗ ವಿಮಾ ಸಂಸ್ಥೆಯು ದೊಡ್ಡ ಆರ್ಥಿಕ ನೆರವು ನೀಡುತ್ತದೆ.',
            hi: 'बीमा मुनाफा कमाने का साधन नहीं बल्कि सुरक्षा कवच है। आप सालाना एक छोटी राशि (प्रीमियम) भरते हैं, ताकि अस्पताल में भर्ती होने, दुर्घटना, कमाने वाले के निधन या फसल खराब होने जैसी बड़ी मुसीबत आने पर बीमा कंपनी बड़ी आर्थिक मदद दे सके।',
          },
          {
            en: 'Key insurance types for Indian households: (1) Health Insurance (such as Ayushman Bharat / medical policies), (2) Term Life Insurance & PMJJBY, (3) Accidental Cover (PMSBY at ₹20/year), and (4) Crop Insurance (PMFBY) for farmers.',
            kn: 'ಪ್ರಮುಖ ವಿಮೆಗಳು: (1) ಆರೋಗ್ಯ ವಿಮೆ (ಆಯುಷ್ಮಾನ್ ಭಾರತ್ ಇತ್ಯಾದಿ), (2) ಟರ್ಮ್ ಜೀವ ವಿಮೆ / PMJJBY, (3) ಅಪಘಾತ ವಿಮೆ (PMSBY ವರ್ಷಕ್ಕೆ ₹20), ಮತ್ತು (4) ರೈತರಿಗೆ ಬೆಳೆ ವಿಮೆ (PMFBY).',
            hi: 'भारतीय परिवारों के लिए मुख्य बीमा: (1) स्वास्थ्य बीमा (जैसे आयुष्मान भारत), (2) टर्म जीवन बीमा और PMJJBY, (3) दुर्घटना बीमा (PMSBY ₹20/वर्ष पर), और (4) किसानों के लिए फसल बीमा (PMFBY)।',
          },
        ],
        exampleTitle: {
          en: 'How ₹20 + ₹436/year builds ₹2 lakh protection',
          kn: '₹20 ಮತ್ತು ₹436 ವಾರ್ಷಿಕ ಪ್ರೀಮಿಯಂನ ರಕ್ಷಣಾ ಉದಾಹರಣೆ',
          hi: 'सालाना ₹20 और ₹436 के प्रीमियम से ₹2 लाख की सुरक्षा',
        },
        exampleBody: {
          en: 'Under Government social security schemes (subject to official eligibility and enrollment rules), ₹20/year for PMSBY provides ₹2,00,000 accidental death/total disability cover, and ₹436/year for PMJJBY provides ₹2,00,000 life cover—helping prevent a family from selling land or taking desperate loans after a tragedy.',
          kn: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ನಿಯಮಗಳ ಪ್ರಕಾರ, ವರ್ಷಕ್ಕೆ ₹20 ರ PMSBY ಯಿಂದ ₹2,00,000 ಅಪಘಾತ ವಿಮೆ ಹಾಗೂ ವರ್ಷಕ್ಕೆ ₹436 ರ PMJJBY ಯಿಂದ ₹2,00,000 ಜೀವ ವಿಮೆ ಲಭ್ಯವಿದ್ದು, ಕಷ್ಟದ ಸಮಯದಲ್ಲಿ ಕುಟುಂಬ ಭೂಮಿ ಮಾರುವ ಅಥವಾ ಸಾಲ ಮಾಡುವ ಪರಿಸ್ಥಿತಿಯನ್ನು ತಪ್ಪಿಸುತ್ತದೆ.',
          hi: 'सरकारी सामाजिक सुरक्षा योजनाओं के नियमों के तहत, PMSBY में ₹20/वर्ष से ₹2,00,000 का दुर्घटना बीमा और PMJJBY में ₹436/वर्ष से ₹2,00,000 का जीवन बीमा मिलता है—जो मुसीबत में परिवार को जमीन बेचने या मजबूरी में कर्ज लेने से बचा सकता है।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: 'Health insurance protects your savings from wiping out during sudden surgery or hospitalization.',
            kn: 'ಅನಿರೀಕ್ಷಿತ ಆಸ್ಪತ್ರೆ ಮತ್ತು ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ ವೆಚ್ಚಗಳಿಂದ ನಿಮ್ಮ ಉಳಿತಾಯ ಕರಗದಂತೆ ಆರೋಗ್ಯ ವಿಮೆ ಕಾಪಾಡುತ್ತದೆ.',
            hi: 'अचानक ऑपरेशन या अस्पताल में भर्ती होने पर आपकी जीवनभर की बचत को खत्म होने से स्वास्थ्य बीमा बचाता है।',
          },
          {
            en: 'Always declare honest health details and update your nominee name in every insurance policy.',
            kn: 'ವಿಮೆ ಪಡೆಯುವಾಗ ಸರಿಯಾದ ಆರೋಗ್ಯ ಮಾಹಿತಿ ನೀಡಿ ಮತ್ತು ನಾಮಿನಿ ಹೆಸರನ್ನು ತಪ್ಪದೆ ದಾಖಲಿಸಿ.',
            hi: 'हर बीमा पॉलिसी लेते समय अपनी सेहत की सही जानकारी दें और नॉमिनी का नाम जरूर दर्ज कराएँ।',
          },
        ],
        practicalTip: {
          en: 'Check the Government Schemes module in ArthaMitra for full enrollment details on PMSBY, PMJJBY, and PMFBY.',
          kn: 'PMSBY, PMJJBY ಮತ್ತು ಬೆಳೆ ವಿಮೆ (PMFBY) ಅರ್ಜಿ ವಿವರಗಳಿಗಾಗಿ ಅರ್ಥಮಿತ್ರದ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ವಿಭಾಗವನ್ನು ನೋಡಿ.',
          hi: 'PMSBY, PMJJBY और फसल बीमा (PMFBY) में आवेदन की पूरी जानकारी के लिए अर्थमित्र का सरकारी योजनाएँ अनुभाग देखें।',
        },
      },
      {
        id: 'li-responsible-borrowing',
        categoryId: 'loans-insurance',
        readTimeMinutes: 4,
        title: {
          en: 'Responsible borrowing',
          kn: 'ಜವಾಬ್ದಾರಿಯುತ ಸಾಲ ಪಡೆಯುವಿಕೆ',
          hi: 'ज़िम्मेदारी से कर्ज लेना',
        },
        shortSummary: {
          en: 'Borrowing only what you can comfortably repay, prioritizing productive purposes, and protecting your credit history.',
          kn: 'ಮರುಪಾವತಿಸಲು ಸಾಧ್ಯವಿರುವಷ್ಟೇ ಸಾಲ ಪಡೆಯುವುದು, ಉತ್ಪಾದಕ ಕೆಲಸಕ್ಕೆ ಬಳಸುವುದು ಮತ್ತು ಸಿಬಿಲ್ ಸ್ಕೋರ್ ಕಾಪಾಡುವುದು.',
          hi: 'सिर्फ उतना ही उधार लेना जितना आप आराम से लौटा सकें, उपयोगी काम में लगाना और क्रेडिट स्कोर बचाना।',
        },
        explanation: [
          {
            en: 'Borrowing money can build your future when used for productive purposes—like college education, farm equipment, or expanding a small shop. Borrowing for luxury items, parties, or repaying another loan creates a dangerous debt cycle.',
            kn: 'ಶಿಕ್ಷಣ, ಕೃಷಿ ಸಲಕರಣೆ ಅಥವಾ ಸಣ್ಣ ವ್ಯಾಪಾರ ವಿಸ್ತರಣೆಯಂತಹ ಆದಾಯ ತರುವ ಕೆಲಸಗಳಿಗೆ ಸಾಲ ಬಳಸಿದರೆ ಭವಿಷ್ಯ ನಿರ್ಮಾಣವಾಗುತ್ತದೆ. ಆದರೆ ಆಡಂಬರ, ಮೋಜು ಅಥವಾ ಹಳೆಯ ಸಾಲ ತೀರಿಸಲು ಮತ್ತೊಂದು ಸಾಲ ಮಾಡಿದರೆ ಸಾಲದ ಸುಳಿಗೆ ಸಿಲುಕುತ್ತೀರಿ.',
            hi: 'जब उधार का पैसा पढ़ाई, खेती के औजार या छोटे व्यवसाय को बढ़ाने जैसे उपयोगी काम में लगे, तो भविष्य बनता है। लेकिन दिखावे, दावत या पुराने कर्ज को चुकाने के लिए नया कर्ज लेने से खतरनाक कर्ज का जाल बन जाता है।',
          },
          {
            en: 'Responsible borrowing follows the 3Cs check: (1) Capacity—can your monthly income comfortably pay the EMI? (2) Cost—have you compared interest rates across banks? (3) Contract—did you read all fees and penalties before signing?',
            kn: 'ಜವಾಬ್ದಾರಿಯುತ ಸಾಲಕ್ಕೆ 3 ಅಂಶಗಳನ್ನು ಗಮನಿಸಿ: (1) ಸಾಮರ್ಥ್ಯ—ನಿಮ್ಮ ಆದಾಯದಿಂದ EMI ಕಟ್ಟಲು ಸಾಧ್ಯವೇ? (2) ವೆಚ್ಚ—ಬೇರೆ ಬ್ಯಾಂಕ್‌ಗಳ ಬಡ್ಡಿ ದರ ಹೋಲಿಸಿದ್ದೀರಾ? (3) ಒಪ್ಪಂದ—ಸಹಿ ಹಾಕುವ ಮೊದಲು ಎಲ್ಲಾ ಶುಲ್ಕ ಮತ್ತು ನಿಯಮಗಳನ್ನು ಓದಿದ್ದೀರಾ?',
            hi: 'ज़िम्मेदार कर्ज के 3 नियम जाँचें: (1) क्षमता—क्या आपकी आय आसानी से EMI चुका सकती है? (2) लागत—क्या आपने अलग-अलग बैंकों की ब्याज दरों की तुलना की है? (3) अनुबंध—क्या आपने हस्ताक्षर से पहले सभी शुल्क और शर्तें पढ़ी हैं?',
          },
        ],
        exampleTitle: {
          en: 'Comparing borrowing ₹40,000 for a dairy unit vs festival spending',
          kn: 'ಹೈನುಗಾರಿಕೆ ಸಾಲ ಮತ್ತು ಆಡಂಬರದ ಖರ್ಚಿನ ಸಾಲದ ಹೋಲಿಕೆ',
          hi: 'डेयरी इकाई के लिए ₹40,000 कर्ज बनाम त्योहार खर्च के लिए कर्ज',
        },
        exampleBody: {
          en: 'Borrowing ₹40,000 through a bank/Mudra loan to buy a dairy cow or grain mill can generate steady monthly income that pays off its own ~₹3,500 EMI and leaves profit. Borrowing ₹40,000 for a lavish celebration creates 12–24 months of monthly EMI stress with zero income return.',
          kn: 'ಬ್ಯಾಂಕ್/ಮುದ್ರಾ ಮೂಲಕ ₹40,000 ಸಾಲ ಪಡೆದು ಹಸು ಅಥವಾ ಹಿಟ್ಟಿನ ಗಿರಣಿ ಖರೀದಿಸಿದರೆ ಅದರಿಂದಲೇ ತಿಂಗಳ ಆದಾಯ ಬಂದು ಸಾಲ ತೀರುತ್ತದೆ. ಆದರೆ ಆಡಂಬರದ ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ₹40,000 ಸಾಲ ಮಾಡಿದರೆ ಯಾವುದೇ ಆದಾಯವಿಲ್ಲದೆ 1–2 ವರ್ಷ EMI ಹೊರೆ ಅನುಭವಿಸಬೇಕಾಗುತ್ತದೆ.',
          hi: 'बैंक या मुद्रा ऋण से ₹40,000 लेकर दुधारू गाय या आटा चक्की खरीदने पर हर महीने आमदनी होती है, जिससे ~₹3,500 की EMI आसानी से भर जाती है और मुनाफा भी बचता है। लेकिन दिखावे के समारोह के लिए ₹40,000 उधार लेने पर बिना किसी आमदनी के 1–2 साल तक EMI का बोझ उठाना पड़ता है।',
        },
        exampleDisclaimer: EXAMPLE_DISCLAIMER,
        keyPoints: [
          {
            en: 'Never sign blank loan papers or hand over signed blank cheques to any lender.',
            kn: 'ಖಾಲಿ ಸಾಲದ ಪತ್ರಗಳಿಗೆ ಅಥವಾ ಸಹಿ ಮಾಡಿದ ಖಾಲಿ ಚೆಕ್‌ಗಳಿಗೆ ಎಂದಿಗೂ ಸಹಿ ಹಾಕಿ ಕೊಡಬೇಡಿ.',
            hi: 'किसी भी कर्जदाता को कभी भी खाली ऋण कागज़ या हस्ताक्षर किए हुए खाली चेक न दें।',
          },
          {
            en: 'If you face temporary difficulty paying an EMI, inform your bank branch early to discuss restructuring instead of hiding.',
            kn: 'ಯಾವುದೇ ತಿಂಗಳು EMI ಕಟ್ಟಲು ತೊಂದರೆಯಾದರೆ ತಪ್ಪಿಸಿಕೊಳ್ಳುವ ಬದಲು ಮುಂಚಿತವಾಗಿ ಬ್ಯಾಂಕ್ ವ್ಯವಸ್ಥಾಪಕರೊಂದಿಗೆ ಮಾತನಾಡಿ.',
            hi: 'यदि किसी महीने EMI चुकाने में कठिनाई हो, तो छिपने के बजाय समय से पहले अपनी बैंक शाखा में बात करें।',
          },
        ],
        practicalTip: {
          en: 'Paying every EMI on or before its due date keeps your CIBIL credit score strong (750+), unlocking lower rates in future.',
          kn: 'ಪ್ರತಿ EMI ಅನ್ನು ನಿಗದಿತ ದಿನಾಂಕದೊಳಗೆ ಪಾವತಿಸಿದರೆ ನಿಮ್ಮ ಸಿಬಿಲ್ ಸ್ಕೋರ್ (750+) ಉತ್ತಮವಾಗಿರುತ್ತದೆ.',
          hi: 'हर EMI तय तारीख पर या उससे पहले भरने से आपका CIBIL स्कोर (750+) मज़बूत रहता है, जिससे भविष्य में सस्ते कर्ज मिल सकते हैं।',
        },
      },
    ],
  },
];

export const ALL_LEARNING_TOPICS: LearningTopic[] = LEARNING_CATEGORIES.flatMap(
  (category) => category.topics
);
