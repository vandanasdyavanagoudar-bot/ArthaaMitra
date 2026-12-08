import { ExpenseCategoryId, ExpenseItem } from '../types';

export const DEFAULT_MONTHLY_INCOME = 25000;

export const EXPENSE_CATEGORIES: Record<
  ExpenseCategoryId,
  { en: string; kn: string; hi: string }
> = {
  groceries: { en: 'Food & Groceries', kn: 'ಆಹಾರ ಮತ್ತು ದಿನಸಿ', hi: 'भोजन और राशन' },
  housing: { en: 'Rent / Hostel', kn: 'ಮನೆ ಬಾಡಿಗೆ / ಹಾಸ್ಟೆಲ್', hi: 'किराया / हॉस्टल' },
  transport: { en: 'Bus / Travel', kn: 'ಬಸ್ / ಪ್ರಯಾಣ', hi: 'बस / यात्रा' },
  education: { en: 'Books & Tuition', kn: 'ಪುಸ್ತಕ ಮತ್ತು ಶುಲ್ಕ', hi: 'किताबें और फीस' },
  utilities: { en: 'Electricity & Mobile', kn: 'ವಿದ್ಯುತ್ ಮತ್ತು ಮೊಬೈಲ್', hi: 'बिजली और मोबाइल' },
  healthcare: { en: 'Health & Medicine', kn: 'ಆರೋಗ್ಯ ಮತ್ತು ಔಷಧ', hi: 'स्वास्थ्य और दवा' },
  savings: { en: 'RD / Emergency Saving', kn: 'ಆರ್‌ಡಿ / ತುರ್ತು ಉಳಿತಾಯ', hi: 'RD / आपातकालीन बचत' },
  other: { en: 'Other / Personal', kn: 'ಇತರೆ / ವೈಯಕ್ತಿಕ', hi: 'अन्य / व्यक्तिगत' },
};

export const SAMPLE_EXPENSES: ExpenseItem[] = [
  {
    id: 'exp-1',
    description: 'Monthly Ration & Vegetables',
    amount: 5500,
    category: 'groceries',
    type: 'need',
    date: '2026-11-02',
  },
  {
    id: 'exp-2',
    description: 'Room Rent & Water',
    amount: 4500,
    category: 'housing',
    type: 'need',
    date: '2026-11-03',
  },
  {
    id: 'exp-3',
    description: 'KSRTC Monthly Bus Pass',
    amount: 1200,
    category: 'transport',
    type: 'need',
    date: '2026-11-05',
  },
  {
    id: 'exp-4',
    description: 'Electricity Bill & Mobile Recharge',
    amount: 950,
    category: 'utilities',
    type: 'need',
    date: '2026-11-08',
  },
  {
    id: 'exp-5',
    description: 'College Study Material & Printouts',
    amount: 850,
    category: 'education',
    type: 'need',
    date: '2026-11-10',
  },
  {
    id: 'exp-6',
    description: 'Weekend Cinema & Snacks',
    amount: 1400,
    category: 'other',
    type: 'want',
    date: '2026-11-14',
  },
  {
    id: 'exp-7',
    description: 'Festival Clothes Purchase',
    amount: 2200,
    category: 'other',
    type: 'want',
    date: '2026-11-17',
  },
  {
    id: 'exp-8',
    description: 'Post Office Recurring Deposit (RD)',
    amount: 4000,
    category: 'savings',
    type: 'saving',
    date: '2026-11-18',
  },
  {
    id: 'exp-9',
    description: 'Emergency Fund Transfer',
    amount: 1500,
    category: 'savings',
    type: 'saving',
    date: '2026-11-20',
  },
];
