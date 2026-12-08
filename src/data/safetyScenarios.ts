import {
  SafetyChecklistItem,
  SafetyRule,
  SafetyScenario,
  SafetyTopic,
} from '../types';

export const SAFETY_TOPICS: SafetyTopic[] = [
  {
    id: 'upi-safety',
    orderLabel: '01',
    title: {
      en: 'UPI Payment Safety',
      kn: 'ಯುಪಿಐ (UPI) ಪಾವತಿ ಸುರಕ್ಷತೆ',
      hi: 'UPI भुगतान सुरक्षा',
    },
    summary: {
      en: 'UPI transfers money straight between bank accounts in seconds. Always remember: you enter your UPI PIN ONLY to send money, never to receive money.',
      kn: 'ಯುಪಿಐ ಕ್ಷಣಾರ್ಧದಲ್ಲಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗಳ ನಡುವೆ ಹಣ ವರ್ಗಾಯಿಸುತ್ತದೆ. ಒಂದೇ ನಿಯಮ ನೆನಪಿಡಿ: ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ ಯುಪಿಐ ಪಿನ್ ಹಾಕಬೇಕು, ಹಣ ಪಡೆಯಲು ಪಿನ್ ಅಗತ್ಯವಿಲ್ಲ.',
      hi: 'UPI कुछ ही सेकंड में बैंक खातों के बीच सीधे पैसे भेजता है। हमेशा याद रखें: UPI PIN सिर्फ पैसे भेजने के लिए डाला जाता है, पैसे पाने के लिए कभी नहीं।',
    },
    everydayExample: {
      en: 'Ravi sells his old study table online for ₹2,500. A buyer sends a QR code saying "Scan and enter PIN to receive ₹2,500." Ravi remembers that scanning and entering a PIN always DEDUCTS money—he refuses and shares only his UPI ID to receive safely.',
      kn: 'ರವಿ ತನ್ನ ಹಳೆಯ ಟೇಬಲ್ ಅನ್ನು ₹2,500 ಕ್ಕೆ ಮಾರಲು ಹೋದಾಗ ಖರೀದಿದಾರ ಕ್ಯೂಆರ್ ಕೋಡ್ ಕಳುಹಿಸಿ "ಹಣ ಪಡೆಯಲು ಪಿನ್ ಹಾಕಿ" ಎನ್ನುತ್ತಾನೆ. ಪಿನ್ ಹಾಕಿದರೆ ತನ್ನ ಖಾತೆಯಿಂದಲೇ ಹಣ ಹೋಗುತ್ತದೆ ಎಂದು ಅರಿತ ರವಿ ತಕ್ಷಣ ನಿರಾಕರಿಸುತ್ತಾನೆ.',
      hi: 'रवि अपनी पुरानी स्टडी टेबल ऑनलाइन ₹2,500 में बेचता है। खरीदार एक QR कोड भेजकर कहता है, "₹2,500 पाने के लिए इसे स्कैन करके PIN डालें।" रवि को याद आता है कि QR स्कैन करके PIN डालने से पैसे हमेशा कटते हैं—वह मना कर देता है और पैसे पाने के लिए सिर्फ अपनी UPI ID देता है।',
    },
    warningSigns: [
      {
        en: 'Someone asks you to scan a QR code or approve a "Pay / Collect" pop-up to receive a refund, prize, or sale payment.',
        kn: 'ರೀಫಂಡ್, ಬಹುಮಾನ ಅಥವಾ ಮಾರಾಟದ ಹಣ ಪಡೆಯಲು ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಅಥವಾ "Pay" ಬಟನ್ ಒತ್ತಿ ಎಂದು ಹೇಳುವುದು.',
        hi: 'कोई व्यक्ति रिफंड, इनाम या सामान बेचने के पैसे पाने के लिए QR कोड स्कैन करने या "Pay / Collect" अनुरोध स्वीकार करने को कहे।',
      },
      {
        en: 'The receiver name shown on your UPI screen does not match the shop or person you are paying.',
        kn: 'ಪರದೆಯ ಮೇಲೆ ಕಾಣುವ ಹಣ ಪಡೆಯುವವರ ಹೆಸರು ನೀವು ಹಣ ನೀಡುತ್ತಿರುವ ಅಂಗಡಿ ಅಥವಾ ವ್ಯಕ್ತಿಯ ಹೆಸರಿಗೆ ಹೊಂದಿಕೆಯಾಗದಿರುವುದು.',
        hi: 'आपके UPI स्क्रीन पर दिखने वाला प्राप्तकर्ता का नाम उस दुकान या व्यक्ति से मेल न खाए जिसे आप पैसे दे रहे हैं।',
      },
    ],
    dos: [
      {
        en: 'Verify the recipient’s registered name and exact ₹ amount before typing your UPI PIN.',
        kn: 'ಪಿನ್ ನಮೂದಿಸುವ ಮುನ್ನ ಹಣ ಪಡೆಯುವವರ ಹೆಸರು ಮತ್ತು ಸರಿಯಾದ ₹ ಮೊತ್ತವನ್ನು ಪರಿಶೀಲಿಸಿ.',
        hi: 'UPI PIN डालने से पहले प्राप्तकर्ता का पंजीकृत नाम और सही ₹ राशि जरूर जाँचें।',
      },
      {
        en: 'Set a daily UPI spending cap inside your bank or BHIM app and keep your app updated.',
        kn: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಅಥವಾ ಭೀಮ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ದೈನಂದಿನ ಯುಪಿಐ ವಹಿವಾಟು ಮಿತಿಯನ್ನು ನಿಗದಿಪಡಿಸಿ.',
        hi: 'अपने बैंक या BHIM ऐप में रोज़ाना की UPI खर्च सीमा तय करें और ऐप को अपडेट रखें।',
      },
    ],
    donts: [
      {
        en: 'Never enter your UPI PIN to receive money or check a "cashback reward".',
        kn: 'ಹಣ ಪಡೆಯಲು ಅಥವಾ "ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್" ಪಡೆಯಲು ಎಂದಿಗೂ ಯುಪಿಐ ಪಿನ್ ನಮೂದಿಸಬೇಡಿ.',
        hi: 'पैसे प्राप्त करने या किसी "कैशबैक इनाम" को जाँचने के लिए कभी भी UPI PIN न डालें।',
      },
      {
        en: 'Never approve unexpected Collect Money requests from unknown UPI IDs.',
        kn: 'ಅಪರಿಚಿತರಿಂದ ಬರುವ "Collect Money" ವಿನಂತಿಗಳನ್ನು ಎಂದಿಗೂ ಒಪ್ಪಿಕೊಳ್ಳಬೇಡಿ.',
        hi: 'अनजान UPI ID से आने वाले अनचाहे "Collect Money" अनुरोधों को कभी स्वीकार न करें।',
      },
    ],
  },
  {
    id: 'atm-card-safety',
    orderLabel: '02',
    title: {
      en: 'ATM & Debit Card Safety',
      kn: 'ಎಟಿಎಂ (ATM) ಮತ್ತು ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಸುರಕ್ಷತೆ',
      hi: 'ATM और डेबिट कार्ड सुरक्षा',
    },
    summary: {
      en: 'Protect your physical RuPay/Debit card, card number, expiry date, 3-digit CVV, and 4-digit ATM PIN against shoulder-surfing and card skimming.',
      kn: 'ನಿಮ್ಮ ರೂಪೇ/ಡೆಬಿಟ್ ಕಾರ್ಡ್, ಕಾರ್ಡ್ ಸಂಖ್ಯೆ, CVV ಮತ್ತು 4 ಅಂಕಿಯ ATM ಪಿನ್ ಅನ್ನು ಅಪರಿಚಿತರು ನೋಡದಂತೆ ಹಾಗೂ ಕಾರ್ಡ್ ಕ್ಲೋನಿಂಗ್ ಆಗದಂತೆ ಕಾಪಾಡಿಕೊಳ್ಳಿ.',
      hi: 'अपने RuPay/डेबिट कार्ड, कार्ड नंबर, एक्सपायरी तारीख, 3-अंकों के CVV और 4-अंकों के ATM PIN को दूसरों की नज़र और कार्ड क्लोनिंग से बचाएँ।',
    },
    everydayExample: {
      en: 'At a busy bus-stand ATM, an elder asks a stranger standing behind him for help withdrawing ₹2,000. Instead, never hand over your card or PIN to strangers—ask only a uniformed security guard or visit your bank branch desk.',
      kn: 'ಬಸ್ ನಿಲ್ದಾಣದ ಜನನಿಬಿಡ ಎಟಿಎಂನಲ್ಲಿ ಹಿರಿಯರೊಬ್ಬರು ₹2,000 ತೆಗೆಯಲು ಹಿಂದೆ ನಿಂತಿದ್ದ ಅಪರಿಚಿತರಿಗೆ ಕಾರ್ಡ್ ಮತ್ತು ಪಿನ್ ಕೊಡುತ್ತಾರೆ—ಹೀಗೆ ಮಾಡದೆ ಬ್ಯಾಂಕ್ ಶಾಖೆಯ ಸಿಬ್ಬಂದಿಯ ಸಹಾಯ ಪಡೆಯುವುದು ಸುರಕ್ಷಿತ.',
      hi: 'भीड़भाड़ वाले बस-स्टैंड ATM पर एक बुज़ुर्ग ₹2,000 निकालने के लिए पीछे खड़े अनजान व्यक्ति से मदद माँगते हैं। ऐसा न करें—अपना कार्ड या PIN कभी किसी अजनबी को न दें, बल्कि बैंक शाखा के काउंटर पर मदद लें।',
    },
    warningSigns: [
      {
        en: 'Loose plastic attachments over the ATM card slot or hidden pinhole cameras near the keypad.',
        kn: 'ಎಟಿಎಂ ಕಾರ್ಡ್ ಹಾಕುವ ಜಾಗದಲ್ಲಿ ಸಡಿಲವಾದ ಪ್ಲಾಸ್ಟಿಕ್ ಭಾಗ ಅಥವಾ ಕೀಪ್ಯಾಡ್ ಮೇಲೆ ಅನುಮಾನಾಸ್ಪದ ಕ್ಯಾಮೆರಾ ಕಂಡುಬರುವುದು.',
        hi: 'ATM कार्ड डालने की जगह पर ढीला प्लास्टिक का हिस्सा या कीपैड के पास छिपा हुआ छोटा कैमरा दिखना।',
      },
      {
        en: 'Strangers standing too close inside the ATM booth offering unsolicited help.',
        kn: 'ಎಟಿಎಂ ಕೊಠಡಿಯೊಳಗೆ ಅಪರಿಚಿತರು ಹತ್ತಿರ ನಿಂತು ಕೇಳದೆಯೇ ಸಹಾಯ ಮಾಡಲು ಮುಂದಾಗುವುದು.',
        hi: 'ATM केबिन के अंदर अजनबियों का बहुत पास खड़ा होना या बिना माँगे मदद करने की ज़िद करना।',
      },
    ],
    dos: [
      {
        en: 'Cover the ATM keypad with your other hand while entering your PIN and collect your card + cash promptly.',
        kn: 'ಎಟಿಎಂ ಪಿನ್ ಒತ್ತುವಾಗ ಇನ್ನೊಂದು ಕೈಯಿಂದ ಕೀಪ್ಯಾಡ್ ಮರೆಮಾಡಿ ಮತ್ತು ಕಾರ್ಡ್ ಹಾಗೂ ನಗದನ್ನು ಮರೆಯದೆ ತೆಗೆದುಕೊಳ್ಳಿ.',
        hi: 'PIN दबाते समय दूसरे हाथ से कीपैड को ढकें और लेनदेन के बाद अपना कार्ड व नकद तुरंत वापस लें।',
      },
      {
        en: 'Disable unused international or contactless tap-and-pay limits via your bank mobile app.',
        kn: 'ಅಗತ್ಯವಿಲ್ಲದ ಅಂತಾರಾಷ್ಟ್ರೀಯ ಅಥವಾ ಕಾಂಟ್ಯಾಕ್ಟ್‌ಲೆಸ್ ಕಾರ್ಡ್ ಬಳಕೆಯನ್ನು ಬ್ಯಾಂಕ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ಆಫ್ ಮಾಡಿಡಿ.',
        hi: 'अपने बैंक मोबाइल ऐप में अनचाहे अंतरराष्ट्रीय या कॉन्टैक्टलेस (Tap & Pay) विकल्प बंद रखें।',
      },
    ],
    donts: [
      {
        en: 'Never write your ATM PIN on the card, slip, or phone cover, and never share CVV over phone calls.',
        kn: 'ಕಾರ್ಡ್ ಅಥವಾ ಕವರ್ ಮೇಲೆ ಪಿನ್ ಬರೆಯಬೇಡಿ; ಫೋನ್‌ನಲ್ಲಿ ಯಾರಿಗೂ ಕಾರ್ಡ್ ಸಂಖ್ಯೆ ಅಥವಾ CVV ಹೇಳಬೇಡಿ.',
        hi: 'कभी भी कार्ड, पर्ची या फोन कवर पर ATM PIN न लिखें और न ही फोन पर किसी को CVV बताएँ।',
      },
      {
        en: 'Never leave an ATM machine without pressing the Cancel/Clear button after your transaction.',
        kn: 'ವಹಿವಾಟು ಮುಗಿದ ನಂತರ Cancel ಬಟನ್ ಒತ್ತದೆ ಎಟಿಎಂನಿಂದ ಹೊರಬರಬೇಡಿ.',
        hi: 'लेनदेन पूरा होने के बाद Cancel/Clear बटन दबाए बिना ATM मशीन से बाहर न निकलें।',
      },
    ],
  },
  {
    id: 'otp-pin-fraud',
    orderLabel: '03',
    title: {
      en: 'OTP and PIN Fraud',
      kn: 'ಓಟಿಪಿ (OTP) ಮತ್ತು ಪಿನ್ ವಂಚನೆ',
      hi: 'OTP और PIN धोखाधड़ी',
    },
    summary: {
      en: 'An OTP (One-Time Password) is your final digital lock. Banks, RBI, and police NEVER ask for your OTP, ATM PIN, or password over phone, SMS, or WhatsApp.',
      kn: 'OTP ಎನ್ನುವುದು ನಿಮ್ಮ ಹಣದ ಕೊನೆಯ ಬೀಗ. ಯಾವುದೇ ಬ್ಯಾಂಕ್, ಆರ್‌ಬಿಐ ಅಥವಾ ಪೊಲೀಸರು ಫೋನ್, SMS ಅಥವಾ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ನಿಮ್ಮ OTP ಅಥವಾ PIN ಕೇಳುವುದಿಲ್ಲ.',
      hi: 'OTP आपके पैसों का आखिरी डिजिटल ताला है। बैंक, RBI या पुलिस कभी भी फोन, SMS या WhatsApp पर आपका OTP, ATM PIN या पासवर्ड नहीं माँगते।',
    },
    everydayExample: {
      en: 'A caller posing as a bank manager says: "Your ₹18,000 Jan Dhan account will be suspended tonight unless you tell me the 6-digit OTP sent to your phone." Reading the SMS carefully shows "OTP for debiting ₹18,000"—hanging up saves the entire savings.',
      kn: 'ಬ್ಯಾಂಕ್ ಮ್ಯಾನೇಜರ್ ಎಂದು ಕರೆ ಮಾಡಿದವರು "ಖಾತೆ ಬ್ಲಾಕ್ ಆಗದಂತೆ ತಡೆಯಲು ಈಗ ಬಂದ 6 ಅಂಕಿಯ OTP ಹೇಳಿ" ಎನ್ನುತ್ತಾರೆ. SMS ಪೂರ್ತಿಯಾಗಿ ಓದಿದಾಗ ಅದು "₹18,000 ಕಡಿತಗೊಳಿಸುವ OTP" ಎಂದು ಬರೆದಿರುತ್ತದೆ—ತಕ್ಷಣ ಕರೆ ಕಡಿತಗೊಳಿಸಿ.',
      hi: 'एक व्यक्ति खुद को बैंक मैनेजर बताकर कहता है, "आज रात आपका ₹18,000 वाला जन धन खाता बंद हो जाएगा, अभी आया 6 अंकों का OTP बताएँ।" SMS ध्यान से पढ़ने पर दिखता है "₹18,000 निकालने के लिए OTP"—फोन काट देने से पूरी बचत सुरक्षित बच जाती है।',
    },
    warningSigns: [
      {
        en: 'Urgent threats like "account frozen in 2 hours" or "SIM blocked today" demanding an OTP right now.',
        kn: '"2 ಗಂಟೆಯಲ್ಲಿ ಖಾತೆ ಬಂದ್ ಆಗುತ್ತದೆ" ಅಥವಾ "ಇಂದೇ ಸಿಮ್ ಬ್ಲಾಕ್ ಆಗುತ್ತದೆ" ಎಂದು ಭಯ ಹುಟ್ಟಿಸಿ ತಕ್ಷಣ OTP ಕೇಳುವುದು.',
        hi: '"2 घंटे में खाता बंद हो जाएगा" या "आज सिम बंद हो जाएगी" जैसा डर दिखाकर तुरंत OTP माँगना।',
      },
      {
        en: 'Callers asking you to forward an SMS or read out a verification code sent for "KYC update".',
        kn: '"ಕೆವೈಸಿ ಅಪ್‌ಡೇಟ್" ನೆಪದಲ್ಲಿ SMS ಫಾರ್ವರ್ಡ್ ಮಾಡಲು ಅಥವಾ ಕೋಡ್ ಹೇಳಲು ಒತ್ತಾಯಿಸುವುದು.',
        hi: '"KYC अपडेट" के नाम पर SMS फॉरवर्ड करने या कोई सत्यापन कोड पढ़कर सुनाने को कहना।',
      },
    ],
    dos: [
      {
        en: 'Read the full SMS text around an OTP to see whether it is for a login or a money deduction.',
        kn: 'OTP ಬಂದ SMS ಅನ್ನು ಪೂರ್ತಿಯಾಗಿ ಓದಿ—ಅದು ಹಣ ಕಡಿತಗೊಳಿಸಲು ಬಂದಿದೆಯೇ ಎಂದು ಗಮನಿಸಿ.',
        hi: 'OTP के साथ आए पूरे SMS को ध्यान से पढ़ें—देखें कि वह लॉगिन के लिए है या पैसे कटने (Debit) के लिए।',
      },
      {
        en: 'Visit your local bank branch directly if you genuinely need to update Aadhaar or KYC.',
        kn: 'ನಿಜವಾಗಿಯೂ ಕೆವೈಸಿ ಅಪ್‌ಡೇಟ್ ಮಾಡಬೇಕಿದ್ದರೆ ನೇರವಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ.',
        hi: 'अगर सच में आधार या KYC अपडेट कराना हो, तो सीधे अपनी नज़दीकी बैंक शाखा में जाएँ।',
      },
    ],
    donts: [
      {
        en: 'Never share any OTP, PIN, CVV, or net-banking password with anyone—even family acquaintances on phone.',
        kn: 'ಫೋನ್ ಕರೆಯಲ್ಲಿ ಯಾರಿಗೂ OTP, PIN, CVV ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಹೇಳಬೇಡಿ.',
        hi: 'फोन कॉल पर किसी के साथ भी OTP, PIN, CVV या नेट-बैंकिंग पासवर्ड साझा न करें।',
      },
      {
        en: 'Never use easy-to-guess PINs like 1234, 1111, or your birth year.',
        kn: '1234, 1111 ಅಥವಾ ಹುಟ್ಟಿದ ವರ್ಷದಂತಹ ಸುಲಭ ಪಿನ್ ಸಂಖ್ಯೆಗಳನ್ನು ಇಡಬೇಡಿ.',
        hi: '1234, 1111 या अपने जन्म वर्ष जैसा आसान PIN कभी न रखें।',
      },
    ],
  },
  {
    id: 'fake-screenshots',
    orderLabel: '04',
    title: {
      en: 'Fake Payment Screenshots',
      kn: 'ನಕಲಿ ಪಾವತಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು',
      hi: 'नकली भुगतान स्क्रीनशॉट',
    },
    summary: {
      en: 'Fraudsters use fake UPI generator apps that mimic green "Payment Successful" screens. Merchants and sellers must verify credit inside their own bank SMS, soundbox, or UPI app.',
      kn: 'ವಂಚಕರು ನಕಲಿ ಆ್ಯಪ್ ಬಳಸಿ ಹಸಿರು ಬಣ್ಣದ "Payment Successful" ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೋರಿಸಿ ವಸ್ತುಗಳನ್ನು ಕೊಂಡೊಯ್ಯುತ್ತಾರೆ. ನಿಮ್ಮ ಫೋನ್‌ಗೆ ಬ್ಯಾಂಕ್ SMS ಅಥವಾ ಸೌಂಡ್‌ಬಾಕ್ಸ್ ಸಂದೇಶ ಬರುವವರೆಗೆ ನಂಬಬೇಡಿ.',
      hi: 'ठग नकली ऐप से हरा "Payment Successful" स्क्रीनशॉट दिखाकर सामान ले जाते हैं। दुकानदारों को हमेशा अपने खुद के बैंक SMS, साउंडबॉक्स या UPI ऐप में पैसे आने की पुष्टि करनी चाहिए।',
    },
    everydayExample: {
      en: 'At a village Kirana store, a buyer buys ₹1,200 worth of groceries during rush hour, shows a green "Paid ₹1,200" screenshot on his phone, and rushes out. Checking her own bank SMS or UPI History reveals ₹0 received.',
      kn: 'ಹಳ್ಳಿಯ ದಿನಸಿ ಅಂಗಡಿಯಲ್ಲಿ ಜನಜಂಗುಳಿಯ ಸಮಯದಲ್ಲಿ ಗ್ರಾಹಕನೊಬ್ಬ ₹1,200 ದಿನಸಿ ಪಡೆದು ತನ್ನ ಫೋನ್‌ನಲ್ಲಿ "Paid ₹1,200" ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೋರಿಸಿ ಹೊರಡುತ್ತಾನೆ. ಅಂಗಡಿಯವರು ತಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಬ್ಯಾಂಕ್ SMS ನೋಡಿದಾಗ ಹಣ ಬಂದೇ ಇರುವುದಿಲ್ಲ!',
      hi: 'गाँव की एक किराना दुकान पर भीड़ के समय एक ग्राहक ₹1,200 का सामान लेकर अपने फोन पर "Paid ₹1,200" का हरा स्क्रीनशॉट दिखाता है और जल्दी में निकलता है। दुकानदार अपने खुद के बैंक SMS और UPI इतिहास में देखती हैं तो ₹0 आया होता है!',
    },
    warningSigns: [
      {
        en: 'Customer is in a hurry and insists "network is slow, SMS will come later" after showing a screenshot.',
        kn: 'ಗ್ರಾಹಕನು ಅವಸರ ಮಾಡಿ "ನೆಟ್‌ವರ್ಕ್ ಸ್ಲೋ ಇದೆ, ಮೆಸೇಜ್ ಆಮೇಲೆ ಬರುತ್ತದೆ" ಎಂದು ಹೇಳಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಮಾತ್ರ ತೋರಿಸುವುದು.',
        hi: 'ग्राहक बहुत जल्दी दिखाए और कहे कि "नेटवर्क धीमा है, मैसेज बाद में आएगा" और सिर्फ स्क्रीनशॉट दिखाए।',
      },
      {
        en: 'Fonts, rupee symbol spacing, or timestamp inside the screenshot look slightly mismatched.',
        kn: 'ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ನಲ್ಲಿರುವ ಅಕ್ಷರಗಳು, ₹ ಚಿಹ್ನೆ ಅಥವಾ ಸಮಯದಲ್ಲಿ ಸಣ್ಣ ವ್ಯತ್ಯಾಸ ಕಾಣಿಸುವುದು.',
        hi: 'स्क्रीनशॉट में अक्षर, ₹ का चिह्न या समय थोड़ा अलग या गड़बड़ दिखाई दे।',
      },
    ],
    dos: [
      {
        en: 'Confirm the incoming credit inside YOUR OWN UPI app Transaction History, official bank SMS, or shop Soundbox before handing over items.',
        kn: 'ವಸ್ತುಗಳನ್ನು ಕೊಡುವ ಮುನ್ನ ನಿಮ್ಮದೇ ಯುಪಿಐ ಆ್ಯಪ್ ಹಿಸ್ಟರಿ, ಬ್ಯಾಂಕ್ SMS ಅಥವಾ ಸೌಂಡ್‌ಬಾಕ್ಸ್ ಧ್ವನಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
        hi: 'सामान देने से पहले अपने खुद के UPI ऐप के लेनदेन इतिहास, आधिकारिक बैंक SMS या दुकान के साउंडबॉक्स में पैसा आने की पुष्टि करें।',
      },
      {
        en: 'Check the UTR / Transaction Reference ID if an amount is large.',
        kn: 'ದೊಡ್ಡ ಮೊತ್ತವಾಗಿದ್ದರೆ ನಿಮ್ಮ ಆ್ಯಪ್‌ನಲ್ಲಿ UTR ಸಂಖ್ಯೆ ಮತ್ತು ಕ್ರೆಡಿಟ್ ಬ್ಯಾಲೆನ್ಸ್ ಪರಿಶೀಲಿಸಿ.',
        hi: 'बड़ी रकम होने पर अपने ऐप में UTR / लेनदेन संदर्भ संख्या और बढ़ा हुआ बैलेंस जरूर जाँचें।',
      },
    ],
    donts: [
      {
        en: 'Never rely solely on a screenshot or forwarded image on the buyer’s phone screen.',
        kn: 'ಕೇವಲ ಖರೀದಿದಾರರ ಫೋನ್‌ನಲ್ಲಿ ತೋರಿಸುವ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ನಂಬಿ ವಸ್ತು ಅಥವಾ ಚಿಲ್ಲರೆ ಹಣ ಕೊಡಬೇಡಿ.',
        hi: 'केवल खरीदार के फोन की स्क्रीन पर दिखाए गए स्क्रीनशॉट या फोटो पर भरोसा करके सामान न दें।',
      },
    ],
  },
  {
    id: 'phishing-links',
    orderLabel: '05',
    title: {
      en: 'Phishing & Suspicious Links',
      kn: 'ಫಿಶಿಂಗ್ ಮತ್ತು ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳು',
      hi: 'फ़िशिंग और संदिग्ध लिंक',
    },
    summary: {
      en: 'Phishing uses fake SMS, WhatsApp links, and lookalike websites (e.g. fake electricity bill, PM-KISAN APK, or bank reward pages) to steal login details or install malware.',
      kn: 'ನಕಲಿ ವಿದ್ಯುತ್ ಬಿಲ್, ಪಿಎಂ-ಕಿಸಾನ್ APK ಫೈಲ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಬಹುಮಾನದ ಹೆಸರಿನಲ್ಲಿ ಬರುವ ನಕಲಿ ಲಿಂಕ್‌ಗಳ ಮೂಲಕ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಮಾಹಿತಿ ಕದಿಯುವುದೇ ಫಿಶಿಂಗ್.',
      hi: 'फ़िशिंग में नकली SMS, WhatsApp लिंक और मिलती-जुलती वेबसाइटों (जैसे नकली बिजली बिल, PM-KISAN APK या बैंक इनाम पेज) के ज़रिए लॉगिन जानकारी या पैसा चुराया जाता है।',
    },
    everydayExample: {
      en: 'You get an SMS: "BESCOM power will be cut at 9:30 PM tonight. Click bit.ly/bill-update99 to pay ₹10 verification." Clicking opens a fake page that steals your card details or installs a malicious .apk file.',
      kn: '"ಇಂದು ರಾತ್ರಿ 9:30 ಕ್ಕೆ ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ಕಡಿತಗೊಳ್ಳಲಿದೆ, ತಕ್ಷಣ bit.ly ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ ₹10 ಪಾವತಿಸಿ" ಎಂಬ ಮೆಸೇಜ್ ಬಂದರೆ ಅದು ನಕಲಿ. ಅಧಿಕೃತ ವಿದ್ಯುತ್ ಇಲಾಖೆ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಯುಪಿಐ ಬಿಲ್-ಪೇ ನಲ್ಲಿ ಮಾತ್ರ ಬಿಲ್ ನೋಡಿ.',
      hi: 'आपको SMS आता है: "आज रात 9:30 बजे बिजली कट जाएगी। ₹10 सत्यापन के लिए bit.ly/bill-update99 पर क्लिक करें।" ऐसे लिंक पर क्लिक करने से नकली पेज खुलता है जो कार्ड की जानकारी चुराता है या खतरनाक .apk फाइल डाल देता है।',
    },
    warningSigns: [
      {
        en: 'Messages from personal 10-digit mobile numbers claiming to be electricity boards, banks, or government schemes.',
        kn: 'ವೈಯಕ್ತಿಕ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಿಂದ ಬ್ಯಾಂಕ್, ವಿದ್ಯುತ್ ಮಂಡಳಿ ಅಥವಾ ಸರ್ಕಾರಿ ಯೋಜನೆ ಹೆಸರಿನಲ್ಲಿ ಬರುವ ಸಂದೇಶಗಳು.',
        hi: 'किसी निजी 10-अंकों के मोबाइल नंबर से बिजली विभाग, बैंक या सरकारी योजना के नाम पर आने वाले संदेश।',
      },
      {
        en: 'Shortened links (bit.ly, tinyurl) or WhatsApp files ending in `.apk` (such as "PMKisan_List.apk" or "RTO_Challan.apk").',
        kn: 'ಚಿಕ್ಕ ಲಿಂಕ್‌ಗಳು ಅಥವಾ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಬರುವ `.apk` ಆ್ಯಪ್ ಫೈಲ್‌ಗಳು (ಉದಾ: `PMKisan.apk`, `Challan.apk`).',
        hi: 'छोटे किए गए लिंक (bit.ly, tinyurl) या WhatsApp पर आने वाली `.apk` फाइलें (जैसे "PMKisan_List.apk" या "RTO_Challan.apk")।',
      },
    ],
    dos: [
      {
        en: 'Verify government schemes only on official `.gov.in` or `.nic.in` portals and pay utility bills inside official UPI/board apps.',
        kn: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಕೇವಲ `.gov.in` ಅಥವಾ `.nic.in` ವೆಬ್‌ಸೈಟ್‌ಗಳಲ್ಲಿ ಹಾಗೂ ಬಿಲ್‌ಗಳನ್ನು ಅಧಿಕೃತ ಆ್ಯಪ್‌ನಲ್ಲಿ ಮಾತ್ರ ಪರಿಶೀಲಿಸಿ.',
        hi: 'सरकारी योजनाओं को केवल आधिकारिक `.gov.in` या `.nic.in` पोर्टल पर जाँचें और बिजली-पानी के बिल आधिकारिक UPI या विभाग के ऐप से ही भरें।',
      },
      {
        en: 'Report suspected scam calls and SMS on the Sanchar Saathi "Chakshu" portal (sancharsaathi.gov.in).',
        kn: 'ಅನುಮಾನಾಸ್ಪದ ಕರೆ ಮತ್ತು SMS ಗಳನ್ನು ಸಂಚಾರ್ ಸಾಥಿ "ಚಕ್ಷು" ಪೋರ್ಟಲ್‌ನಲ್ಲಿ (sancharsaathi.gov.in) ವರದಿ ಮಾಡಿ.',
        hi: 'संदिग्ध धोखाधड़ी वाली कॉल और SMS की रिपोर्ट संचार साथी के "चक्षु" पोर्टल (sancharsaathi.gov.in) पर करें।',
      },
    ],
    donts: [
      {
        en: 'Never click unknown SMS/WhatsApp links or download `.apk` files outside Google Play Store / Apple App Store.',
        kn: 'ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳನ್ನು ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ ಮತ್ತು ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಬರುವ `.apk` ಫೈಲ್‌ಗಳನ್ನು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
        hi: 'अनजान SMS/WhatsApp लिंक पर कभी क्लिक न करें और Google Play Store / Apple App Store के बाहर से `.apk` फाइल डाउनलोड न करें।',
      },
    ],
  },
  {
    id: 'loan-app-fraud',
    orderLabel: '06',
    title: {
      en: 'Online Loan App Fraud',
      kn: 'ಆನ್‌ಲೈನ್ ಲೋನ್ ಆ್ಯಪ್ ವಂಚನೆ',
      hi: 'ऑनलाइन लोन ऐप धोखाधड़ी',
    },
    summary: {
      en: 'Unregistered instant loan apps promise "5-minute cash with zero documents", steal your phone contacts and photo gallery, charge crippling weekly fees, and threaten borrowers.',
      kn: 'ಯಾವುದೇ ದಾಖಲೆ ಇಲ್ಲದೆ 5 ನಿಮಿಷದಲ್ಲಿ ಸಾಲ ನೀಡುವುದಾಗಿ ನಂಬಿಸುವ ಅನಧಿಕೃತ ಆ್ಯಪ್‌ಗಳು ನಿಮ್ಮ ಫೋನ್ ಕಾಂಟ್ಯಾಕ್ಟ್ ಮತ್ತು ಫೋಟೋಗಳನ್ನು ಕದ್ದು ದುಬಾರಿ ಬಡ್ಡಿ ಹಾಗೂ ಬ್ಲ್ಯಾಕ್‌ಮೇಲ್ ಮಾಡುತ್ತವೆ.',
      hi: 'अनधिकृत इंस्टेंट लोन ऐप "बिना दस्तावेज़ 5 मिनट में नकद" का लालच देकर आपके फोन के संपर्क व फोटो चुरा लेते हैं, भारी साप्ताहिक शुल्क वसूलते हैं और धमकाते हैं।',
    },
    everydayExample: {
      en: 'A student needing ₹3,000 downloads an unverified loan app. Only ₹1,900 is credited, yet the app demands ₹3,500 within 7 days and threatens to message everyone in the student’s phonebook. Always check whether a lender is RBI-regulated before applying.',
      kn: 'ವಿದ್ಯಾರ್ಥಿಯೊಬ್ಬ ₹3,000 ತುರ್ತು ಹಣಕ್ಕಾಗಿ ಅನಧಿಕೃತ ಲೋನ್ ಆ್ಯಪ್ ಹಾಕಿಕೊಳ್ಳುತ್ತಾನೆ; ಖಾತೆಗೆ ₹1,900 ಮಾತ್ರ ಬಂದು, 7 ದಿನದಲ್ಲಿ ₹3,500 ಕಟ್ಟುವಂತೆ ಫೋನ್ ಕಾಂಟ್ಯಾಕ್ಟ್‌ಗಳಿಗೆ ಮೆಸೇಜ್ ಮಾಡುವುದಾಗಿ ಬೆದರಿಕೆ ಹಾಕುತ್ತಾರೆ.',
      hi: 'एक छात्र ₹3,000 की जरूरत में एक अनजान लोन ऐप डाउनलोड कर लेता है। खाते में सिर्फ ₹1,900 आते हैं, लेकिन ऐप 7 दिन में ₹3,500 माँगता है और फोन के सभी संपर्कों को संदेश भेजने की धमकी देता है। आवेदन से पहले हमेशा जाँचें कि संस्था RBI से पंजीकृत है या नहीं।',
    },
    warningSigns: [
      {
        en: 'Loan app asks for permission to access your Contacts, Photo Gallery, Call Logs, or Storage.',
        kn: 'ಲೋನ್ ಆ್ಯಪ್ ನಿಮ್ಮ ಫೋನ್ ಕಾಂಟ್ಯಾಕ್ಟ್ಸ್, ಫೋಟೋ ಗ್ಯಾಲರಿ ಮತ್ತು ಕಾಲ್ ಲಾಗ್ ಅನುಮತಿ ಕೇಳುವುದು.',
        hi: 'लोन ऐप आपके फोन के Contacts, Photo Gallery, Call Logs या Storage की अनुमति माँगे।',
      },
      {
        en: 'No mention of an RBI-registered Bank or NBFC partner, and repayment tenure is only 7 to 14 days.',
        kn: 'ಆರ್‌ಬಿಐ ನೋಂದಾಯಿತ ಬ್ಯಾಂಕ್ ಅಥವಾ NBFC ಹೆಸರಿಲ್ಲದಿರುವುದು ಮತ್ತು ಕೇವಲ 7–14 ದಿನಗಳಲ್ಲಿ ಮರುಪಾವತಿ ಕೇಳುವುದು.',
        hi: 'RBI से पंजीकृत बैंक या NBFC का कोई नाम न हो और कर्ज लौटाने का समय सिर्फ 7 से 14 दिन हो।',
      },
    ],
    dos: [
      {
        en: 'Borrow from scheduled banks, Grameena banks, cooperative societies, SHGs, or verified RBI-registered NBFCs.',
        kn: 'ಬ್ಯಾಂಕ್‌ಗಳು, ಗ್ರಾಮೀಣ ಬ್ಯಾಂಕ್, ಸಹಕಾರಿ ಸಂಘ, SHG ಅಥವಾ ಆರ್‌ಬಿಐ ನೋಂದಾಯಿತ ಸಂಸ್ಥೆಗಳಿಂದ ಮಾತ್ರ ಸಾಲ ಪಡೆಯಿರಿ.',
        hi: 'केवल अनुसूचित बैंकों, ग्रामीण बैंकों, सहकारी समितियों, स्वयं सहायता समूहों (SHG) या सत्यापित RBI-पंजीकृत NBFC से ही कर्ज लें।',
      },
      {
        en: 'Verify unregistered deposit/lending entities and file complaints on the RBI Sachet portal (sachet.rbi.org.in).',
        kn: 'ಅನಧಿಕೃತ ಹಣಕಾಸು ಸಂಸ್ಥೆಗಳ ವಿರುದ್ಧ RBI ಸಚೇತ್ (sachet.rbi.org.in) ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೂರು ನೀಡಿ.',
        hi: 'अनधिकृत कर्ज/जमा ऐप्स की जाँच और शिकायत RBI सचेत पोर्टल (sachet.rbi.org.in) पर करें।',
      },
    ],
    donts: [
      {
        en: 'Never install loan apps sent through WhatsApp links, Telegram, or random social media ads.',
        kn: 'ವಾಟ್ಸಾಪ್, ಟೆಲಿಗ್ರಾಮ್ ಅಥವಾ ಸಾಮಾಜಿಕ ಜಾಲತಾಣಗಳ ಜಾಹೀರಾತಿನ ಮೂಲಕ ಬರುವ ಲೋನ್ ಆ್ಯಪ್ ಹಾಕಿಕೊಳ್ಳಬೇಡಿ.',
        hi: 'WhatsApp लिंक, Telegram या सोशल मीडिया विज्ञापनों से मिलने वाले लोन ऐप कभी इंस्टॉल न करें।',
      },
      {
        en: 'Never pay upfront "processing or security deposits" to receive a loan.',
        kn: 'ಸಾಲ ಮಂಜೂರು ಮಾಡಲು ಮುಂಚಿತವಾಗಿ "ಪ್ರೊಸೆಸಿಂಗ್ ಶುಲ್ಕ" ಪಾವತಿಸಬೇಡಿ.',
        hi: 'लोन पाने के नाम पर पहले से कोई "प्रोसेसिंग फीस या सुरक्षा जमा" कभी न भरें।',
      },
    ],
  },
  {
    id: 'social-engineering',
    orderLabel: '07',
    title: {
      en: 'Social Engineering & "Digital Arrest" Scams',
      kn: 'ಸೋಷಿಯಲ್ ಎಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ವಂಚನೆ',
      hi: 'सोशल इंजीनियरिंग और "डिजिटल अरेस्ट" ठगी',
    },
    summary: {
      en: 'Scammers manipulate fear, greed, or family emotion—using fake police/customs "digital arrest" video calls, fake relative emergencies, or remote screen-sharing apps.',
      kn: 'ಭಯ, ಆಸೆ ಅಥವಾ ಕುಟುಂಬದ ಪ್ರೀತಿಯನ್ನು ಬಳಸಿಕೊಂಡು ನಕಲಿ ಪೊಲೀಸ್ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ವಿಡಿಯೋ ಕರೆ, ನಕಲಿ ಸಂಬಂಧಿಕರ ತುರ್ತು ಕರೆ ಮತ್ತು ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಮೂಲಕ ಮೋಸ ಮಾಡಲಾಗುತ್ತದೆ.',
      hi: 'ठग डर, लालच या परिवार की भावनाओं का फायदा उठाते हैं—जैसे नकली पुलिस/कस्टम्स "डिजिटल अरेस्ट" वीडियो कॉल, रिश्तेदार की झूठी मुसीबत या स्क्रीन-शेयरिंग ऐप।',
    },
    everydayExample: {
      en: 'A video caller wearing a fake police uniform claims "an illegal parcel was sent in your Aadhaar name—you are under Digital Arrest, transfer ₹50,000 to verify your account." Indian law has NO such thing as "Digital Arrest" on video call—disconnect and verify at your local police station.',
      kn: 'ನಕಲಿ ಪೊಲೀಸ್ ಸಮವಸ್ತ್ರದಲ್ಲಿ ವಿಡಿಯೋ ಕರೆ ಮಾಡಿ "ನಿಮ್ಮ ಆಧಾರ್ ಹೆಸರಿನಲ್ಲಿ ಪಾರ್ಸೆಲ್ ಸಿಕ್ಕಿದೆ, ನೀವು ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಆಗಿದ್ದೀರಿ, ₹50,000 ಕಳುಹಿಸಿ" ಎಂದು ಹೆದರಿಸುತ್ತಾರೆ. ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ ವಿಡಿಯೋ ಕರೆ ಮೂಲಕ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಎಂಬುದಿಲ್ಲ—ತಕ್ಷಣ ಕರೆ ಕಡಿತಗೊಳಿಸಿ.',
      hi: 'नकली पुलिस वर्दी में एक वीडियो कॉलर कहता है, "आपके आधार पर गैरकानूनी पार्सल पकड़ा गया है—आप डिजिटल अरेस्ट में हैं, जाँच के लिए ₹50,000 भेजें।" भारतीय कानून में वीडियो कॉल पर "डिजिटल अरेस्ट" जैसी कोई चीज़ नहीं होती—तुरंत कॉल काटें और स्थानीय थाने में पता करें।',
    },
    warningSigns: [
      {
        en: 'Callers claiming to be CBI, Police, Customs, or TRAI threatening "digital arrest" unless you stay on video call and pay money.',
        kn: 'CBI, ಪೊಲೀಸ್ ಅಥವಾ ಕಸ್ಟಮ್ಸ್ ಹೆಸರಿನಲ್ಲಿ ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಬೆದರಿಸಿ ಹಣ ವರ್ಗಾಯಿಸಲು ಒತ್ತಾಯಿಸುವುದು.',
        hi: 'CBI, पुलिस, कस्टम्स या TRAI के नाम पर वीडियो कॉल पर डराकर "डिजिटल अरेस्ट" की धमकी देना और पैसे माँगना।',
      },
      {
        en: 'Strangers asking you to install remote-control apps like AnyDesk, TeamViewer, or RustDesk, or offering easy "like/subscribe task jobs" after depositing ₹1,000+.',
        kn: 'AnyDesk/TeamViewer ಆ್ಯಪ್ ಹಾಕಲು ಹೇಳುವುದು ಅಥವಾ ಮನೆಯಿಂದಲೇ ಕೆಲಸಕ್ಕೆ ಮುಂಗಡ ₹1,000 ಕಟ್ಟಲು ಕೇಳುವುದು.',
        hi: 'अजनबियों का AnyDesk/TeamViewer जैसे ऐप डाउनलोड करने को कहना, या ₹1,000+ जमा करके आसान "लाइक/सब्सक्राइब टास्क जॉब" का लालच देना।',
      },
    ],
    dos: [
      {
        en: 'Pause, breathe, and verify independently—call your family member’s actual saved number or visit your local police station.',
        kn: 'ಭಯಪಡದೆ ಶಾಂತವಾಗಿ ಯೋಚಿಸಿ; ಕುಟುಂಬದವರ ಹಳೆಯ ನಂಬರ್‌ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ಹತ್ತಿರದ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
        hi: 'रुकें, घबराएँ नहीं और खुद से पुष्टि करें—परिवार के पहले से सहेजे नंबर पर कॉल करें या नज़दीकी पुलिस थाने जाएँ।',
      },
      {
        en: 'Keep calm and block callers demanding secrecy ("do not tell your family").',
        kn: '"ಮನೆಯವರಿಗೆ ಯಾರಿಗೂ ಹೇಳಬೇಡಿ" ಎಂದು ಒತ್ತಾಯಿಸುವ ಕರೆಗಳನ್ನು ತಕ್ಷಣ ಬ್ಲಾಕ್ ಮಾಡಿ.',
        hi: '"घर में किसी को मत बताना" कहकर दबाव डालने वाले कॉलर को तुरंत ब्लॉक करें।',
      },
    ],
    donts: [
      {
        en: 'Never transfer money to any "government verification account" or "RBI safe custody account"—no such accounts exist.',
        kn: 'ಯಾವುದೇ "ಸರ್ಕಾರಿ ಪರಿಶೀಲನಾ ಖಾತೆ"ಗೆ ಹಣ ವರ್ಗಾಯಿಸಬೇಡಿ—ಅಂತಹ ಯಾವುದೇ ಖಾತೆ ಇರುವುದಿಲ್ಲ.',
        hi: 'किसी भी "सरकारी सत्यापन खाते" या "RBI सेफ कस्टडी खाते" में कभी पैसे न भेजें—ऐसा कोई खाता नहीं होता।',
      },
      {
        en: 'Never install screen-sharing apps for customer care agents or unknown callers.',
        kn: 'ಕಸ್ಟಮರ್ ಕೇರ್ ಅಥವಾ ಅಪರಿಚಿತರಿಗಾಗಿ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್‌ಗಳನ್ನು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
        hi: 'कस्टमर केयर एजेंट या अनजान कॉल करने वालों के लिए कभी भी स्क्रीन-शेयरिंग ऐप इंस्टॉल न करें।',
      },
    ],
  },
];

export const SAFETY_CHECKLIST: SafetyChecklistItem[] = [
  {
    id: 'chk-1',
    label: {
      en: 'I know that UPI PIN is entered ONLY to send money—never to receive money.',
      kn: 'ಯುಪಿಐ ಪಿನ್ ಕೇವಲ ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ—ಹಣ ಪಡೆಯಲು ಪಿನ್ ಅಗತ್ಯವಿಲ್ಲ ಎಂದು ನನಗೆ ತಿಳಿದಿದೆ.',
      hi: 'मैं जानता/जानती हूँ कि UPI PIN सिर्फ पैसे भेजने के लिए डाला जाता है—पैसे पाने के लिए कभी नहीं।',
    },
  },
  {
    id: 'chk-2',
    label: {
      en: 'I never share OTPs, ATM PINs, CVVs, or passwords over phone calls or SMS.',
      kn: 'ನಾನು ಎಂದಿಗೂ ಫೋನ್ ಅಥವಾ SMS ಮೂಲಕ OTP, ATM PIN, CVV ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಳ್ಳುವುದಿಲ್ಲ.',
      hi: 'मैं फोन कॉल या SMS पर कभी भी OTP, ATM PIN, CVV या पासवर्ड साझा नहीं करता/करती।',
    },
  },
  {
    id: 'chk-3',
    label: {
      en: 'I always check my own bank SMS / UPI history rather than trusting screenshots.',
      kn: 'ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ನಂಬದೆ ನನ್ನದೇ ಬ್ಯಾಂಕ್ SMS ಅಥವಾ ಯುಪಿಐ ಹಿಸ್ಟರಿಯಲ್ಲಿ ಹಣ ಬಂದಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳುತ್ತೇನೆ.',
      hi: 'मैं स्क्रीनशॉट पर भरोसा करने के बजाय हमेशा अपने खुद के बैंक SMS / UPI इतिहास में रकम की पुष्टि करता/करती हूँ।',
    },
  },
  {
    id: 'chk-4',
    label: {
      en: 'I avoid unknown `.apk` files, shortened links, and unregistered loan apps.',
      kn: 'ಅಪರಿಚಿತ `.apk` ಫೈಲ್, ಶಂಕಿತ ಲಿಂಕ್‌ಗಳು ಮತ್ತು ಅನಧಿಕೃತ ಲೋನ್ ಆ್ಯಪ್‌ಗಳಿಂದ ದೂರವಿರುತ್ತೇನೆ.',
      hi: 'मैं अनजान `.apk` फाइलों, संदिग्ध छोटे लिंक और अनधिकृत लोन ऐप से दूर रहता/रहती हूँ।',
    },
  },
  {
    id: 'chk-5',
    label: {
      en: 'I have saved 1930 (Cyber Helpline) and know to report at cybercrime.gov.in immediately.',
      kn: 'ನಾನು 1930 (ಸೈಬರ್ ಸಹಾಯವಾಣಿ) ಸಂಖ್ಯೆಯನ್ನು ತಿಳಿದಿದ್ದೇನೆ ಮತ್ತು ತಕ್ಷಣ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ನೀಡಲು ಸಿದ್ಧನಿದ್ದೇನೆ.',
      hi: 'मैंने 1930 (साइबर हेल्पलाइन) सहेज लिया है और मुझे तुरंत cybercrime.gov.in पर रिपोर्ट करना आता है।',
    },
  },
];

export const SAFETY_RULES: SafetyRule[] = [
  {
    id: 'rule-upi',
    category: 'upi',
    title: {
      en: 'UPI PIN & QR Code Safety',
      kn: 'ಯುಪಿಐ ಪಿನ್ ಮತ್ತು ಕ್ಯೂಆರ್ ಕೋಡ್ ಸುರಕ್ಷತೆ',
      hi: 'UPI PIN और QR कोड सुरक्षा',
    },
    doItem: {
      en: 'Enter your UPI PIN ONLY when you are paying someone, after checking the receiver’s verified name and exact ₹ amount.',
      kn: 'ನೀವು ಯಾರಿಗಾದರೂ ಹಣ ಪಾವತಿಸುವಾಗ ಮಾತ್ರ ಹೆಸರು ಮತ್ತು ₹ ಮೊತ್ತವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಂಡು ಯುಪಿಐ ಪಿನ್ ನಮೂದಿಸಿ.',
      hi: 'जब आप किसी को भुगतान कर रहे हों, तभी प्राप्तकर्ता का नाम और सही ₹ राशि जाँचकर UPI PIN डालें।',
    },
    dontItem: {
      en: 'NEVER scan a QR code or enter your UPI PIN to "receive" a refund, prize, or marketplace payment.',
      kn: 'ಹಣ ಪಡೆಯಲು, ರೀಫಂಡ್ ಪಡೆಯಲು ಅಥವಾ ಬಹುಮಾನ ಪಡೆಯಲು ಎಂದಿಗೂ ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಡಿ ಮತ್ತು ಪಿನ್ ಹಾಕಬೇಡಿ.',
      hi: 'रिफंड, इनाम या सामान बेचने का पैसा "पाने" के लिए कभी भी QR कोड स्कैन न करें और न ही UPI PIN डालें।',
    },
  },
  {
    id: 'rule-otp',
    category: 'otp',
    title: {
      en: 'OTP, KYC & Fake Bank Calls',
      kn: 'ಓಟಿಪಿ, ಕೆವೈಸಿ ಮತ್ತು ನಕಲಿ ಬ್ಯಾಂಕ್ ಕರೆಗಳು',
      hi: 'OTP, KYC और नकली बैंक कॉल',
    },
    doItem: {
      en: 'Visit your actual bank branch or official bank app if you receive a message saying your KYC needs updating.',
      kn: 'ಕೆವೈಸಿ ಅಪ್‌ಡೇಟ್ ಬಗ್ಗೆ ಸಂದೇಶ ಬಂದರೆ ನೇರವಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ ಅಥವಾ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ಬಳಸಿ.',
      hi: 'KYC अपडेट के बारे में संदेश मिले तो सीधे अपनी असली बैंक शाखा में जाएँ या बैंक का आधिकारिक ऐप इस्तेमाल करें।',
    },
    dontItem: {
      en: 'NEVER share an OTP, ATM PIN, CVV, or install screen-sharing apps (AnyDesk, TeamViewer) for anyone on a phone call.',
      kn: 'ಫೋನ್ ಕರೆಯಲ್ಲಿ ಯಾರಿಗೂ OTP, ಎಟಿಎಂ ಪಿನ್, CVV ಹೇಳಬೇಡಿ ಮತ್ತು ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್‌ಗಳನ್ನು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
      hi: 'फोन कॉल पर किसी को भी OTP, ATM PIN, CVV न बताएँ और न ही किसी के लिए स्क्रीन-शेयरिंग ऐप (AnyDesk, TeamViewer) इंस्टॉल करें।',
    },
  },
  {
    id: 'rule-atm',
    category: 'banking',
    title: {
      en: 'ATM, Screenshots & Links Hygiene',
      kn: 'ಎಟಿಎಂ, ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಮತ್ತು ಲಿಂಕ್ ಎಚ್ಚರಿಕೆ',
      hi: 'ATM, स्क्रीनशॉट और लिंक सावधानी',
    },
    doItem: {
      en: 'Cover the ATM keypad with your hand, verify received money in your own bank SMS/app, and enable SMS alerts.',
      kn: 'ಎಟಿಎಂನಲ್ಲಿ ಪಿನ್ ಟೈಪ್ ಮಾಡುವಾಗ ಕೈಯಿಂದ ಮುಚ್ಚಿಕೊಳ್ಳಿ ಮತ್ತು ನಿಮ್ಮದೇ ಬ್ಯಾಂಕ್ SMS ನಲ್ಲಿ ಹಣ ಜಮೆಯಾಗಿದ್ದನ್ನು ಖಚಿತಪಡಿಸಿ.',
      hi: 'ATM पर PIN दबाते समय हाथ से ढकें, मिले हुए पैसे अपने खुद के बैंक SMS/ऐप में जाँचें और SMS अलर्ट चालू रखें।',
    },
    dontItem: {
      en: 'NEVER click unknown shortened links claiming "electricity will be cut tonight" or install `.apk` files from WhatsApp.',
      kn: '"ಇಂದು ರಾತ್ರಿ ಕರೆಂಟ್ ಕಟ್ ಆಗುತ್ತದೆ" ಎನ್ನುವ ಲಿಂಕ್‌ಗಳನ್ನು ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ ಮತ್ತು ವಾಟ್ಸಾಪ್ `.apk` ಫೈಲ್ ಹಾಕಿಕೊಳ್ಳಬೇಡಿ.',
      hi: '"आज रात बिजली कट जाएगी" वाले अनजान छोटे लिंक पर कभी क्लिक न करें और WhatsApp से `.apk` फाइल इंस्टॉल न करें।',
    },
  },
];

export const SAFETY_SCENARIOS: SafetyScenario[] = [
  {
    id: 'scam-1',
    channel: {
      en: 'WhatsApp Message',
      kn: 'ವಾಟ್ಸಾಪ್ ಸಂದೇಶ',
      hi: 'WhatsApp संदेश',
    },
    sender: {
      en: 'Unknown Buyer (+91 98XXX XXXXX)',
      kn: 'ಅಪರಿಚಿತ ಖರೀದಿದಾರ (+91 98XXX XXXXX)',
      hi: 'अनजान खरीदार (+91 98XXX XXXXX)',
    },
    message: {
      en: '"I want to buy your bicycle for ₹4,500. I am sending a QR code now—scan it and enter your UPI PIN so the ₹4,500 enters your account."',
      kn: '"ನಿಮ್ಮ ಸೈಕಲ್ ಅನ್ನು ₹4,500 ಕ್ಕೆ ಖರೀದಿಸುತ್ತೇನೆ. ನಾನು ಈಗ ಕ್ಯೂಆರ್ ಕೋಡ್ ಕಳುಹಿಸುತ್ತಿದ್ದೇನೆ—ಅದನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ನಿಮ್ಮ ಯುಪಿಐ ಪಿನ್ ಹಾಕಿದರೆ ಹಣ ನಿಮ್ಮ ಖಾತೆಗೆ ಬರುತ್ತದೆ."',
      hi: '"मैं आपकी साइकिल ₹4,500 में खरीदना चाहता हूँ। मैं अभी एक QR कोड भेज रहा हूँ—उसे स्कैन करके अपना UPI PIN डालें ताकि ₹4,500 आपके खाते में आ जाएँ।"',
    },
    isScam: true,
    explanation: {
      en: 'Classic QR Receive Scam! Entering your UPI PIN always sends money OUT of your bank account. To receive ₹4,500, you only share your UPI ID or phone number and wait for the SMS credit alert.',
      kn: 'ಇದು ಸಾಮಾನ್ಯ ಕ್ಯೂಆರ್ ಕೋಡ್ ವಂಚನೆ! ಯುಪಿಐ ಪಿನ್ ಹಾಕಿದರೆ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಹೊರಗೆ ಹೋಗುತ್ತದೆ. ಹಣ ಪಡೆಯಲು ಕೇವಲ ನಿಮ್ಮ ಯುಪಿಐ ಐಡಿ ಅಥವಾ ನಂಬರ್ ನೀಡಿದರೆ ಸಾಕು.',
      hi: 'यह एक आम QR कोड ठगी है! UPI PIN डालने से हमेशा आपके खाते से पैसा बाहर जाता है। ₹4,500 पाने के लिए सिर्फ अपनी UPI ID या फोन नंबर दें और बैंक के SMS का इंतज़ार करें।',
    },
    actionTip: {
      en: 'Decline the request, block the caller, and never enter a PIN to receive money.',
      kn: 'ತಕ್ಷಣ ನಿರಾಕರಿಸಿ, ಆ ಸಂಖ್ಯೆಯನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ ಮತ್ತು ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ ಪಿನ್ ಹಾಕಬೇಡಿ.',
      hi: 'अनुरोध अस्वीकार करें, नंबर ब्लॉक करें और पैसे पाने के लिए कभी PIN न डालें।',
    },
  },
  {
    id: 'scam-2',
    channel: { en: 'Phone Call', kn: 'ಫೋನ್ ಕರೆ', hi: 'फोन कॉल' },
    sender: {
      en: '"Bank KYC Officer"',
      kn: '"ಬ್ಯಾಂಕ್ ಕೆವೈಸಿ ಅಧಿಕಾರಿ"',
      hi: '"बैंक KYC अधिकारी"',
    },
    message: {
      en: '"Sir, your bank account will be frozen in 2 hours because KYC expired. Please read out the 6-digit OTP just sent to your phone to verify your account."',
      kn: '"ಸರ್, ಕೆವೈಸಿ ಅವಧಿ ಮುಗಿದಿರುವುದರಿಂದ ನಿಮ್ಮ ಖಾತೆ 2 ಗಂಟೆಯಲ್ಲಿ ಬ್ಲಾಕ್ ಆಗುತ್ತದೆ. ಖಾತೆ ಉಳಿಸಲು ಈಗ ನಿಮ್ಮ ಫೋನ್‌ಗೆ ಬಂದ 6 ಅಂಕಿಯ OTP ಸಂಖ್ಯೆಯನ್ನು ಹೇಳಿ."',
      hi: '"सर, KYC की समय-सीमा खत्म होने के कारण आपका खाता 2 घंटे में बंद हो जाएगा। खाता चालू रखने के लिए अभी फोन पर आया 6 अंकों का OTP बताएँ।"',
    },
    isScam: true,
    explanation: {
      en: '100% Fraud! Banks never call asking for your OTP to update KYC. That 6-digit OTP authorizes a real money transfer or net banking reset by the fraudster.',
      kn: '100% ವಂಚನೆ! ಬ್ಯಾಂಕ್‌ಗಳು ಕೆವೈಸಿಗಾಗಿ ಎಂದಿಗೂ ಫೋನ್ ಮಾಡಿ OTP ಕೇಳುವುದಿಲ್ಲ. ಆ OTP ಹೇಳಿದರೆ ವಂಚಕರು ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ದೋಚುತ್ತಾರೆ.',
      hi: '100% धोखाधड़ी! बैंक KYC अपडेट के लिए कभी भी फोन पर OTP नहीं माँगते। यह 6 अंकों का OTP ठग को आपके खाते से पैसे निकालने या नेट-बैंकिंग बदलने की अनुमति दे देता है।',
    },
    actionTip: {
      en: 'Hang up immediately and visit your bank branch in person if you ever want to check KYC status.',
      kn: 'ತಕ್ಷಣ ಕರೆ ಕಡಿತಗೊಳಿಸಿ; ಕೆವೈಸಿ ಪರಿಶೀಲಿಸಲು ನೇರವಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ.',
      hi: 'तुरंत फोन काटें और यदि कभी KYC जाँचनी हो तो सीधे अपनी बैंक शाखा में जाएँ।',
    },
  },
  {
    id: 'scam-3',
    channel: {
      en: 'In-Person Bank Visit',
      kn: 'ನೇರ ಬ್ಯಾಂಕ್ ಭೇಟಿ',
      hi: 'बैंक शाखा में सीधी भेंट',
    },
    sender: {
      en: 'Local Bank Branch Counter',
      kn: 'ಸ್ಥಳೀಯ ಬ್ಯಾಂಕ್ ಶಾಖೆ ಕೌಂಟರ್',
      hi: 'स्थानीय बैंक शाखा काउंटर',
    },
    message: {
      en: 'At your village bank branch, the clerk asks for your Aadhaar photocopy and passbook to link DBT subsidies and update your nominee name in the official bank register.',
      kn: 'ನಿಮ್ಮ ಊರಿನ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ಗುಮಾಸ್ತರು ಸರ್ಕಾರಿ ಸಬ್ಸಿಡಿ ಲಿಂಕ್ ಮಾಡಲು ಮತ್ತು ನಾಮಿನಿ ಹೆಸರು ಸೇರಿಸಲು ನಿಮ್ಮ ಆಧಾರ್ ಪ್ರತಿ ಮತ್ತು ಪಾಸ್‌ಬುಕ್ ಕೇಳುತ್ತಾರೆ.',
      hi: 'आपके गाँव की बैंक शाखा में काउंटर कर्मचारी सरकारी सब्सिडी (DBT) जोड़ने और बैंक रजिस्टर में नॉमिनी का नाम अपडेट करने के लिए आधार की फोटोकॉपी और पासबुक माँगते हैं।',
    },
    isScam: false,
    explanation: {
      en: 'Safe & Genuine! Visiting an official bank branch counter and submitting physical KYC or nominee forms directly to bank staff (without sharing PINs/OTPs carelessly) is standard banking.',
      kn: 'ಇದು ಸುರಕ್ಷಿತ ಮತ್ತು ಅಧಿಕೃತ! ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ನೇರವಾಗಿ ಹೋಗಿ ಪಾಸ್‌ಬುಕ್ ಮತ್ತು ಆಧಾರ್ ನೀಡಿ ನಾಮಿನಿ ಅಥವಾ ಡಿಬಿಟಿ ಲಿಂಕ್ ಮಾಡಿಸುವುದು ಸರಿಯಾದ ಕ್ರಮವಾಗಿದೆ.',
      hi: 'सुरक्षित और असली! आधिकारिक बैंक शाखा के काउंटर पर जाकर बैंक कर्मचारी को सीधे आधार व पासबुक देना (बिना किसी को PIN/OTP बताए) सामान्य और सुरक्षित बैंकिंग प्रक्रिया है।',
    },
    actionTip: {
      en: 'Always collect an acknowledgement stamp or check your updated passbook before leaving.',
      kn: 'ಕೆಲಸ ಮುಗಿದ ನಂತರ ಬ್ಯಾಂಕ್ ರಸೀದಿ ಪಡೆಯಿರಿ ಅಥವಾ ಪಾಸ್‌ಬುಕ್ ಎಂಟ್ರಿ ಪರಿಶೀಲಿಸಿ.',
      hi: 'शाखा से निकलने से पहले पावती मुहर या अपडेट की गई पासबुक जरूर जाँच लें।',
    },
  },
  {
    id: 'scam-4',
    channel: { en: 'SMS Alert', kn: 'ಎಸ್‌ಎಂಎಸ್ ಸಂದೇಶ', hi: 'SMS संदेश' },
    sender: {
      en: 'Unknown 10-digit Mobile Number',
      kn: 'ಅಪರಿಚಿತ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
      hi: 'अनजान 10-अंकों का मोबाइल नंबर',
    },
    message: {
      en: '"Dear consumer, your electricity power will be disconnected tonight at 9:30 PM because last month bill is not updated. Call 91XXXXXXXX immediately and install QuickSupport."',
      kn: '"ಆತ್ಮೀಯ ಗ್ರಾಹಕರೇ, ಹಿಂದಿನ ತಿಂಗಳ ವಿದ್ಯುತ್ ಬಿಲ್ ಅಪ್‌ಡೇಟ್ ಆಗದ ಕಾರಣ ಇಂದು ರಾತ್ರಿ 9:30 ಕ್ಕೆ ಕರೆಂಟ್ ಕಟ್ ಮಾಡಲಾಗುವುದು. ತಕ್ಷಣ 91XXXXXXXX ಗೆ ಕರೆ ಮಾಡಿ QuickSupport ಆ್ಯಪ್ ಹಾಕಿಕೊಳ್ಳಿ."',
      hi: '"प्रिय उपभोक्ता, पिछले महीने का बिजली बिल अपडेट न होने के कारण आज रात 9:30 बजे बिजली काट दी जाएगी। तुरंत 91XXXXXXXX पर कॉल करें और QuickSupport इंस्टॉल करें।"',
    },
    isScam: true,
    explanation: {
      en: 'Electricity Disconnect Scam! Utility boards (BESCOM, HESCOM, MESCOM, etc.) never send urgent disconnection threats from personal 10-digit numbers or ask you to install remote-control apps.',
      kn: 'ವಿದ್ಯುತ್ ಬಿಲ್ ವಂಚನೆ! ವಿದ್ಯುತ್ ಇಲಾಖೆಯು (BESCOM/HESCOM/MESCOM) ವೈಯಕ್ತಿಕ ನಂಬರ್‌ನಿಂದ ಕರೆಂಟ್ ಕಟ್ ಮೆಸೇಜ್ ಕಳುಹಿಸುವುದಿಲ್ಲ ಮತ್ತು ಯಾವುದೇ ಆ್ಯಪ್ ಹಾಕಲು ಹೇಳುವುದಿಲ್ಲ.',
      hi: 'बिजली कनेक्शन काटने की ठगी! बिजली विभाग कभी भी निजी 10-अंकों के नंबर से बिजली काटने की धमकी नहीं भेजता और न ही रिमोट-कंट्रोल ऐप इंस्टॉल करने को कहता है।',
    },
    actionTip: {
      en: 'Check your actual bill status only on the official electricity board website or UPI bill-pay section.',
      kn: 'ಅಧಿಕೃತ ವಿದ್ಯುತ್ ಇಲಾಖೆ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಯುಪಿಐ ಬಿಲ್ ಪಾವತಿ ವಿಭಾಗದಲ್ಲಿ ಮಾತ್ರ ನಿಮ್ಮ ಬಿಲ್ ಪರಿಶೀಲಿಸಿ.',
      hi: 'अपने बिल की असली स्थिति सिर्फ बिजली विभाग की आधिकारिक वेबसाइट या UPI बिल-पे अनुभाग में ही देखें।',
    },
  },
  {
    id: 'scam-5',
    channel: {
      en: 'Shop Counter Payment',
      kn: 'ಅಂಗಡಿ ಕೌಂಟರ್ ಪಾವತಿ',
      hi: 'दुकान काउंटर भुगतान',
    },
    sender: {
      en: 'Unknown Customer at Kirana Shop',
      kn: 'ದಿನಸಿ ಅಂಗಡಿಯಲ್ಲಿ ಅಪರಿಚಿತ ಗ್ರಾಹಕ',
      hi: 'किराना दुकान पर अनजान ग्राहक',
    },
    message: {
      en: 'A customer shows a green "Paid ₹950" screenshot on their phone and rushes out, while your shop’s phone has received NO bank credit SMS and NO entry in your UPI app history.',
      kn: 'ಗ್ರಾಹಕನೊಬ್ಬ ತನ್ನ ಫೋನ್‌ನಲ್ಲಿ ಹಸಿರು ಬಣ್ಣದ "Paid ₹950" ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೋರಿಸಿ ಅವಸರದಿಂದ ಹೊರಡುತ್ತಾನೆ, ಆದರೆ ನಿಮ್ಮ ಫೋನ್‌ಗೆ ಯಾವುದೇ ಬ್ಯಾಂಕ್ SMS ಅಥವಾ ಯುಪಿಐ ಹಿಸ್ಟರಿಯಲ್ಲಿ ಹಣ ಬಂದಿರುವುದಿಲ್ಲ.',
      hi: 'एक ग्राहक अपने फोन पर हरे रंग का "Paid ₹950" स्क्रीनशॉट दिखाकर जल्दी से बाहर निकलता है, जबकि आपकी दुकान के फोन पर न कोई बैंक SMS आया है और न ही आपके UPI इतिहास में कोई प्रविष्टि है।',
    },
    isScam: true,
    explanation: {
      en: 'Fake Payment Screenshot Scam! Fraudsters use fake screenshot apps. Always verify incoming ₹ inside your own bank SMS, Soundbox, or UPI app Transaction History before handing over goods.',
      kn: 'ನಕಲಿ ಪಾವತಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ವಂಚನೆ! ವಸ್ತುಗಳನ್ನು ನೀಡುವ ಮೊದಲು ನಿಮ್ಮದೇ ಫೋನ್‌ನ ಬ್ಯಾಂಕ್ SMS, ಸೌಂಡ್‌ಬಾಕ್ಸ್ ಅಥವಾ ಯುಪಿಐ ಹಿಸ್ಟರಿಯಲ್ಲಿ ಹಣ ಬಂದಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
      hi: 'नकली भुगतान स्क्रीनशॉट ठगी! ठग नकली स्क्रीनशॉट ऐप का इस्तेमाल करते हैं। सामान देने से पहले हमेशा अपने खुद के बैंक SMS, साउंडबॉक्स या UPI ऐप इतिहास में पैसे आने की पुष्टि करें।',
    },
    actionTip: {
      en: 'Politely ask the buyer to wait 10 seconds until your own app confirms "Received".',
      kn: 'ನಿಮ್ಮ ಆ್ಯಪ್‌ನಲ್ಲಿ ಹಣ ಬಂದಿರುವುದು ಖಚಿತವಾಗುವವರೆಗೆ 10 ಸೆಕೆಂಡ್ ಕಾಯುವಂತೆ ವಿನಯದಿಂದ ತಿಳಿಸಿ.',
      hi: 'ग्राहक से विनम्रता से कहें कि आपके खुद के ऐप में "प्राप्त हुआ" दिखने तक 10 सेकंड प्रतीक्षा करें।',
    },
  },
  {
    id: 'scam-6',
    channel: {
      en: 'Shopkeeper UPI Payment',
      kn: 'ಅಂಗಡಿಯಲ್ಲಿ ಯುಪಿಐ ಪಾವತಿ',
      hi: 'दुकानदार को UPI भुगतान',
    },
    sender: {
      en: 'Local Grocery Store Counter',
      kn: 'ಸ್ಥಳೀಯ ದಿನಸಿ ಅಂಗಡಿ ಕೌಂಟರ್',
      hi: 'स्थानीय किराना दुकान काउंटर',
    },
    message: {
      en: 'You buy groceries worth ₹320. You open BHIM/UPI, scan the shop’s printed QR stand, confirm the screen shows the shopkeeper’s name and ₹320, and then enter your UPI PIN.',
      kn: 'ನೀವು ₹320 ರ ದಿನಸಿ ಖರೀದಿಸುತ್ತೀರಿ. ಭೀಮ್/ಯುಪಿಐ ಆ್ಯಪ್ ತೆರೆದು ಅಂಗಡಿಯ ಕ್ಯೂಆರ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ, ಪರದೆಯ ಮೇಲೆ ಅಂಗಡಿಯವರ ಹೆಸರು ಮತ್ತು ₹320 ಸರಿಯಾಗಿದೆಯೇ ಎಂದು ನೋಡಿ ನಂತರ ಯುಪಿಐ ಪಿನ್ ಹಾಕುತ್ತೀರಿ.',
      hi: 'आप ₹320 का राशन खरीदते हैं। आप BHIM/UPI खोलकर दुकान का छपा हुआ QR स्टैंड स्कैन करते हैं, स्क्रीन पर दुकानदार का नाम और ₹320 की पुष्टि करते हैं, और फिर अपना UPI PIN डालते हैं।',
    },
    isScam: false,
    explanation: {
      en: 'Safe Payment Practice! Verifying the shopkeeper’s displayed name and exact ₹ amount before typing your UPI PIN—while hiding the screen from onlookers—is the right way to pay.',
      kn: 'ಸುರಕ್ಷಿತ ಪಾವತಿ ವಿಧಾನ! ಪಿನ್ ಹಾಕುವ ಮೊದಲು ಅಂಗಡಿಯವರ ಹೆಸರು ಮತ್ತು ಸರಿಯಾದ ₹ ಮೊತ್ತವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳುವುದು ಅತ್ಯುತ್ತಮ ಅಭ್ಯಾಸ.',
      hi: 'सुरक्षित भुगतान तरीका! UPI PIN डालने से पहले दुकानदार का नाम और सही ₹ राशि जाँचना—और आसपास खड़े लोगों से स्क्रीन छिपाकर PIN डालना—भुगतान का बिल्कुल सही तरीका है।',
    },
    actionTip: {
      en: 'Verify the green confirmation screen and transaction alert SMS before closing the app.',
      kn: 'ಪಾವತಿ ಪೂರ್ಣಗೊಂಡ ನಂತರ ಹಸಿರು ಟಿಕ ಮಾರ್ಕ್ ಮತ್ತು ಬ್ಯಾಂಕ್ SMS ಬಂದಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
      hi: 'ऐप बंद करने से पहले हरी पुष्टि स्क्रीन और लेनदेन का बैंक SMS जरूर देख लें।',
    },
  },
];
