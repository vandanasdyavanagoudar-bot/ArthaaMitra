import { ExpenseItem, Language, UserProgress } from '../types';

/**
 * Formats numbers using the Indian numbering system (Lakhs / Crores) in ₹.
 * Example: 125000 -> ₹1,25,000
 */
export function formatINR(amount: number, showDecimals = false): string {
  if (!Number.isFinite(amount)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(amount);
}

export function formatIndianNumber(value: number): string {
  if (!Number.isFinite(value)) return '0';
  return new Intl.NumberFormat('en-IN').format(Math.round(value));
}

const PROGRESS_STORAGE_KEY = 'arthamitra_user_progress_v2';
const BUDGET_STORAGE_KEY = 'arthamitra_budget_data_v1';
const LANGUAGE_STORAGE_KEY = 'arthamitra_language_v1';

export function loadLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'en' || saved === 'kn' || saved === 'hi') {
      return saved;
    }
    return 'en';
  } catch {
    return 'en';
  }
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function formatShortDate(dateIso: string, lang: Language): string {
  const locale = lang === 'hi' ? 'hi-IN' : lang === 'kn' ? 'kn-IN' : 'en-IN';
  try {
    return new Date(dateIso).toLocaleDateString(locale);
  } catch {
    return new Date(dateIso).toLocaleDateString('en-IN');
  }
}

function dedupeIds(ids: unknown[], validSet?: Set<string>): string[] {
  const result: string[] = [];
  const seen = new Set<string>();
  for (const item of ids) {
    if (typeof item !== 'string') continue;
    if (validSet && !validSet.has(item)) continue;
    if (!seen.has(item)) {
      seen.add(item);
      result.push(item);
    }
  }
  return result;
}

export const DEFAULT_PROGRESS: UserProgress = {
  completedTopicIds: [],
  quizAttempts: [],
  completedScenarioIds: [],
  savedSchemeIds: ['pmjdy'],
};

export function loadProgress(validTopicIds?: string[]): UserProgress {
  const validTopicSet = validTopicIds ? new Set(validTopicIds) : undefined;
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const rawTopics = Array.isArray(parsed.completedTopicIds)
      ? parsed.completedTopicIds
      : DEFAULT_PROGRESS.completedTopicIds;
    const completedTopicIds = dedupeIds(rawTopics, validTopicSet);

    return {
      completedTopicIds,
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
      completedScenarioIds: Array.isArray(parsed.completedScenarioIds)
        ? dedupeIds(parsed.completedScenarioIds)
        : [],
      savedSchemeIds: Array.isArray(parsed.savedSchemeIds)
        ? dedupeIds(parsed.savedSchemeIds)
        : DEFAULT_PROGRESS.savedSchemeIds,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    const normalized: UserProgress = {
      ...progress,
      completedTopicIds: dedupeIds(progress.completedTopicIds),
      completedScenarioIds: dedupeIds(progress.completedScenarioIds),
      savedSchemeIds: dedupeIds(progress.savedSchemeIds),
    };
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(normalized));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export interface StoredBudget {
  monthlyIncome: number;
  expenses: ExpenseItem[];
}

export function loadBudget(defaultIncome: number, defaultExpenses: ExpenseItem[]): StoredBudget {
  try {
    const raw = localStorage.getItem(BUDGET_STORAGE_KEY);
    if (!raw) return { monthlyIncome: defaultIncome, expenses: defaultExpenses };
    const parsed = JSON.parse(raw) as Partial<StoredBudget>;
    return {
      monthlyIncome:
        typeof parsed.monthlyIncome === 'number' && parsed.monthlyIncome >= 0
          ? parsed.monthlyIncome
          : defaultIncome,
      expenses: Array.isArray(parsed.expenses) ? parsed.expenses : defaultExpenses,
    };
  } catch {
    return { monthlyIncome: defaultIncome, expenses: defaultExpenses };
  }
}

export function saveBudget(data: StoredBudget): void {
  try {
    localStorage.setItem(BUDGET_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors cleanly
  }
}
