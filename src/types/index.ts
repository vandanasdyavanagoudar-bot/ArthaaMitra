export type Language = 'en' | 'kn' | 'hi';

export type ActivePage =
  | 'home'
  | 'education'
  | 'quiz'
  | 'calculators'
  | 'budget'
  | 'schemes'
  | 'safety'
  | 'dashboard';

export interface BilingualText {
  en: string;
  kn: string;
  hi: string;
}

export type LocalizedText = BilingualText;

export type LearningCategoryId =
  | 'savings-banking'
  | 'budget-management'
  | 'digital-payment-safety'
  | 'loans-insurance';

export interface LearningTopic {
  id: string;
  categoryId: LearningCategoryId;
  readTimeMinutes: number;
  title: BilingualText;
  shortSummary: BilingualText;
  explanation: BilingualText[];
  exampleTitle: BilingualText;
  exampleBody: BilingualText;
  exampleDisclaimer: BilingualText;
  keyPoints: BilingualText[];
  practicalTip: BilingualText;
}

export interface LearningCategory {
  id: LearningCategoryId;
  orderLabel: string;
  title: BilingualText;
  description: BilingualText;
  image: string;
  imageAlt: string;
  topics: LearningTopic[];
}

export interface QuizQuestion {
  id: string;
  categoryId: string;
  categoryLabel: BilingualText;
  question: BilingualText;
  options: BilingualText[];
  correctIndex: number;
  explanation: BilingualText;
}

export interface QuizAttempt {
  id: string;
  categoryId: string;
  categoryLabel: { en: string; kn: string; hi?: string };
  score: number;
  total: number;
  dateIso: string;
}

export type ExpenseType = 'need' | 'want' | 'saving';

export type ExpenseCategoryId =
  | 'groceries'
  | 'transport'
  | 'education'
  | 'utilities'
  | 'healthcare'
  | 'housing'
  | 'savings'
  | 'other';

export interface ExpenseItem {
  id: string;
  description: string;
  amount: number;
  category: ExpenseCategoryId;
  type: ExpenseType;
  date: string;
}

export type SchemeCategory = 'banking' | 'insurance' | 'savings' | 'rural';

export interface GovernmentScheme {
  id: string;
  category: SchemeCategory;
  categoryLabel: BilingualText;
  name: BilingualText;
  shortTagline: BilingualText;
  benefitHighlight: BilingualText;
  introduction: BilingualText;
  eligibility: BilingualText;
  ageLimit: BilingualText;
  benefits: BilingualText[];
  depositOrPremium: BilingualText;
  documents: BilingualText[];
  applicationSteps: BilingualText[];
  whereToApply: BilingualText;
  conditionsAndLimitations: BilingualText[];
  officialWebsiteUrl: string;
  officialWebsiteLabel: string;
  sourceAttribution: BilingualText;
  lastVerified: BilingualText;
}

export interface SafetyTopic {
  id: string;
  orderLabel: string;
  title: BilingualText;
  summary: BilingualText;
  everydayExample: BilingualText;
  warningSigns: BilingualText[];
  dos: BilingualText[];
  donts: BilingualText[];
}

export interface SafetyChecklistItem {
  id: string;
  label: BilingualText;
}

export interface SafetyRule {
  id: string;
  category: 'upi' | 'otp' | 'banking';
  title: BilingualText;
  doItem: BilingualText;
  dontItem: BilingualText;
}

export interface SafetyScenario {
  id: string;
  channel: BilingualText;
  sender: BilingualText;
  message: BilingualText;
  isScam: boolean;
  explanation: BilingualText;
  actionTip: BilingualText;
}

export interface UserProgress {
  completedTopicIds: string[];
  quizAttempts: QuizAttempt[];
  completedScenarioIds: string[];
  savedSchemeIds: string[];
}
