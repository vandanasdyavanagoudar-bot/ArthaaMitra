import { FormEvent, useMemo, useState } from 'react';
import { Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  ExpenseCategoryId,
  ExpenseItem,
  ExpenseType,
  Language,
} from '../types';
import { EXPENSE_CATEGORIES } from '../data/sampleBudget';
import { UI_TEXT, t } from '../data/translations';
import { formatINR } from '../utils/formatters';

interface BudgetPageProps {
  language: Language;
  monthlyIncome: number;
  expenses: ExpenseItem[];
  onUpdateIncome: (income: number) => void;
  onAddExpense: (item: Omit<ExpenseItem, 'id'>) => void;
  onDeleteExpense: (id: string) => void;
  onResetSample: () => void;
}

export function BudgetPage({
  language,
  monthlyIncome,
  expenses,
  onUpdateIncome,
  onAddExpense,
  onDeleteExpense,
  onResetSample,
}: BudgetPageProps) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<ExpenseCategoryId>('groceries');
  const [type, setType] = useState<ExpenseType>('need');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [filterType, setFilterType] = useState<'all' | ExpenseType>('all');
  const [formError, setFormError] = useState('');

  const totals = useMemo(() => {
    let needs = 0;
    let wants = 0;
    let savings = 0;

    for (const item of expenses) {
      if (item.type === 'need') needs += item.amount;
      else if (item.type === 'want') wants += item.amount;
      else savings += item.amount;
    }

    const totalSpent = needs + wants;
    const totalAllocated = needs + wants + savings;
    const remaining = monthlyIncome - totalAllocated;

    return {
      needs,
      wants,
      savings,
      totalSpent,
      totalAllocated,
      remaining,
    };
  }, [expenses, monthlyIncome]);

  const filteredExpenses = useMemo(() => {
    if (filterType === 'all') return expenses;
    return expenses.filter((item) => item.type === filterType);
  }, [expenses, filterType]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!description.trim() || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      setFormError(t(UI_TEXT.budget.formError, language));
      return;
    }

    setFormError('');
    onAddExpense({
      description: description.trim(),
      amount: Math.round(numericAmount),
      category,
      type,
      date,
    });
    setDescription('');
    setAmount('');
  };

  const typeLabel = (itemType: ExpenseType): string => {
    if (itemType === 'need') return t(UI_TEXT.budget.typeNeed, language);
    if (itemType === 'want') return t(UI_TEXT.budget.typeWant, language);
    return t(UI_TEXT.budget.typeSaving, language);
  };

  const renderProgressRow = (
    label: string,
    actual: number,
    targetRatio: number,
    barColor: string
  ) => {
    const targetAmount = Math.round(monthlyIncome * targetRatio);
    const pct = targetAmount > 0 ? Math.min(100, Math.round((actual / targetAmount) * 100)) : 0;
    const actualShare = monthlyIncome > 0 ? Math.round((actual / monthlyIncome) * 100) : 0;

    return (
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="font-semibold text-slate-800">{label}</span>
          <span className="font-mono-num text-slate-700">
            <strong>{formatINR(actual)}</strong> / {formatINR(targetAmount)} ({actualShare}%)
          </span>
        </div>
        <div className="w-full h-2.5 bg-emerald-100 rounded-full overflow-hidden">
          <div
            className={`h-full ${barColor} rounded-full transition-all duration-200`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-emerald-900/10 pb-6">
        <div className="space-y-2 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
            {t(UI_TEXT.budget.heading, language)}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t(UI_TEXT.budget.subheading, language)}
          </p>
        </div>

        <button
          type="button"
          onClick={onResetSample}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-emerald-950 bg-white hover:bg-emerald-50 border border-emerald-900/15 rounded-lg transition-colors self-start whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{t(UI_TEXT.budget.resetBtn, language)}</span>
        </button>
      </div>

      {/* Top 4 KPI Summary Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-emerald-900/12 rounded-xl p-5 space-y-2">
          <label
            htmlFor="monthly-income-input"
            className="block text-xs font-medium text-slate-600"
          >
            {t(UI_TEXT.budget.monthlyIncomeLabel, language)}
          </label>
          <input
            id="monthly-income-input"
            type="number"
            min={0}
            step={500}
            value={monthlyIncome}
            onChange={(e) => onUpdateIncome(Math.max(0, Number(e.target.value)))}
            className="w-full px-3 py-2 text-lg font-bold text-slate-950 font-mono-num bg-emerald-50/50 border border-emerald-900/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-700"
          />
        </div>

        <div className="bg-white border border-emerald-900/12 rounded-xl p-5 space-y-1">
          <p className="text-xs font-medium text-slate-600">
            {t(UI_TEXT.budget.totalSpentLabel, language)}
          </p>
          <p className="text-2xl font-bold text-slate-950 font-mono-num pt-1">
            {formatINR(totals.totalSpent)}
          </p>
        </div>

        <div className="bg-white border border-emerald-900/12 rounded-xl p-5 space-y-1">
          <p className="text-xs font-medium text-slate-600">
            {t(UI_TEXT.budget.totalSavedLabel, language)}
          </p>
          <p className="text-2xl font-bold text-emerald-800 font-mono-num pt-1">
            {formatINR(totals.savings)}
          </p>
        </div>

        <div
          className={`rounded-xl p-5 space-y-1 border ${
            totals.remaining >= 0
              ? 'bg-emerald-900 text-white border-emerald-900'
              : 'bg-red-50 text-red-950 border-red-300'
          }`}
        >
          <p
            className={`text-xs font-medium ${
              totals.remaining >= 0 ? 'text-emerald-200' : 'text-red-800'
            }`}
          >
            {t(UI_TEXT.budget.remainingLabel, language)}
          </p>
          <p className="text-2xl font-bold font-mono-num pt-1">
            {formatINR(totals.remaining)}
          </p>
        </div>
      </div>

      {/* 50-30-20 Progress + Add Expense Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* 50-30-20 Guide Card */}
        <div className="lg:col-span-5 bg-white border border-emerald-900/12 rounded-xl p-6 space-y-5">
          <h2 className="text-base font-bold text-slate-950">
            {t(UI_TEXT.budget.ruleTitle, language)}
          </h2>
          {renderProgressRow(
            t(UI_TEXT.budget.needsLabel, language),
            totals.needs,
            0.5,
            'bg-emerald-800'
          )}
          {renderProgressRow(
            t(UI_TEXT.budget.wantsLabel, language),
            totals.wants,
            0.3,
            'bg-emerald-600'
          )}
          {renderProgressRow(
            t(UI_TEXT.budget.savingsLabel, language),
            totals.savings,
            0.2,
            'bg-emerald-950'
          )}
        </div>

        {/* Add Entry Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white border border-emerald-900/12 rounded-xl p-6 space-y-4"
        >
          <h2 className="text-base font-bold text-slate-950">
            {t(UI_TEXT.budget.addExpenseTitle, language)}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2 space-y-1.5">
              <label
                htmlFor="exp-desc"
                className="block text-xs font-semibold text-slate-700"
              >
                {t(UI_TEXT.budget.descLabel, language)}
              </label>
              <input
                id="exp-desc"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t(UI_TEXT.budget.descPlaceholder, language)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-emerald-900/20 text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="exp-amount"
                className="block text-xs font-semibold text-slate-700"
              >
                {t(UI_TEXT.budget.amountLabel, language)}
              </label>
              <input
                id="exp-amount"
                type="number"
                min={1}
                step={1}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="500"
                className="w-full px-3.5 py-2.5 text-sm font-mono-num rounded-lg border border-emerald-900/20 text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="exp-date"
                className="block text-xs font-semibold text-slate-700"
              >
                {t(UI_TEXT.budget.dateLabel, language)}
              </label>
              <input
                id="exp-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm font-mono-num rounded-lg border border-emerald-900/20 text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="exp-cat"
                className="block text-xs font-semibold text-slate-700"
              >
                {t(UI_TEXT.budget.categoryLabel, language)}
              </label>
              <select
                id="exp-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as ExpenseCategoryId)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-emerald-900/20 bg-white text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-700"
              >
                {(
                  Object.keys(EXPENSE_CATEGORIES) as ExpenseCategoryId[]
                ).map((catKey) => (
                  <option key={catKey} value={catKey}>
                    {t(EXPENSE_CATEGORIES[catKey], language)}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="exp-type"
                className="block text-xs font-semibold text-slate-700"
              >
                {t(UI_TEXT.budget.typeLabel, language)}
              </label>
              <select
                id="exp-type"
                value={type}
                onChange={(e) => setType(e.target.value as ExpenseType)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-emerald-900/20 bg-white text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-700"
              >
                <option value="need">{t(UI_TEXT.budget.typeNeed, language)}</option>
                <option value="want">{t(UI_TEXT.budget.typeWant, language)}</option>
                <option value="saving">
                  {t(UI_TEXT.budget.typeSaving, language)}
                </option>
              </select>
            </div>
          </div>

          {formError && (
            <p className="text-xs font-medium text-red-700">{formError}</p>
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors min-h-[42px]"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{t(UI_TEXT.budget.addBtn, language)}</span>
          </button>
        </form>
      </div>

      {/* Expense Ledger Table */}
      <div className="bg-white border border-emerald-900/12 rounded-xl overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-emerald-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-base font-bold text-slate-950">
            {t(UI_TEXT.budget.ledgerTitle, language)}
          </h2>

          <div className="inline-flex items-center gap-1 p-1 bg-emerald-50/70 border border-emerald-900/10 rounded-lg self-start">
            {(
              [
                { id: 'all', label: t(UI_TEXT.budget.filterAll, language) },
                { id: 'need', label: t(UI_TEXT.budget.typeNeed, language) },
                { id: 'want', label: t(UI_TEXT.budget.typeWant, language) },
                { id: 'saving', label: t(UI_TEXT.budget.typeSaving, language) },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterType(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  filterType === tab.id
                    ? 'bg-emerald-900 text-white'
                    : 'text-slate-700 hover:text-emerald-950'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredExpenses.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-600">
            {t(UI_TEXT.budget.emptyLedger, language)}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-emerald-50/80 text-slate-700 text-xs border-b border-emerald-900/10">
                <tr>
                  <th className="py-3 px-4 font-semibold">
                    {t(UI_TEXT.budget.dateLabel, language)}
                  </th>
                  <th className="py-3 px-4 font-semibold">
                    {t(UI_TEXT.budget.descLabel, language)}
                  </th>
                  <th className="py-3 px-4 font-semibold">
                    {t(UI_TEXT.budget.categoryLabel, language)}
                  </th>
                  <th className="py-3 px-4 font-semibold">
                    {t(UI_TEXT.budget.typeLabel, language)}
                  </th>
                  <th className="py-3 px-4 font-semibold text-right">
                    {t(UI_TEXT.budget.amountLabel, language)}
                  </th>
                  <th className="py-3 px-4 font-semibold text-right">
                    {t(UI_TEXT.budget.deleteLabel, language)}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-900/10">
                {filteredExpenses.map((item) => (
                  <tr key={item.id} className="hover:bg-emerald-50/40">
                    <td className="py-3 px-4 font-mono-num text-xs text-slate-600 whitespace-nowrap">
                      {item.date}
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-900">
                      {item.description}
                    </td>
                    <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                      {t(EXPENSE_CATEGORIES[item.category], language)}
                    </td>
                    <td className="py-3 px-4 text-xs font-semibold whitespace-nowrap">
                      <span
                        className={
                          item.type === 'saving'
                            ? 'text-emerald-800'
                            : item.type === 'want'
                              ? 'text-amber-800'
                              : 'text-slate-700'
                        }
                      >
                        {typeLabel(item.type)}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono-num font-semibold text-slate-950 whitespace-nowrap">
                      {formatINR(item.amount)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteExpense(item.id)}
                        aria-label={`${t(UI_TEXT.budget.deleteLabel, language)} ${item.description}`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 hover:text-red-700 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
