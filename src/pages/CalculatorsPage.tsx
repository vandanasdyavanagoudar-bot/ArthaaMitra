import { useMemo, useState } from 'react';
import { AlertTriangle, PiggyBank, Percent } from 'lucide-react';
import { Language } from '../types';
import { UI_TEXT, t } from '../data/translations';
import { formatINR } from '../utils/formatters';

interface CalculatorsPageProps {
  language: Language;
}

export function CalculatorsPage({ language }: CalculatorsPageProps) {
  const [activeTab, setActiveTab] = useState<'savings' | 'interest'>('savings');

  // Monthly Savings Calculator state
  const [monthlyDeposit, setMonthlyDeposit] = useState(2000);
  const [savingsRate, setSavingsRate] = useState(7);
  const [savingsYears, setSavingsYears] = useState(5);

  // Simple Interest Calculator state
  const [principal, setPrincipal] = useState(50000);
  const [siRate, setSiRate] = useState(9);
  const [siYears, setSiYears] = useState(3);

  // Recurring Deposit / Monthly Savings compound calculation
  const savingsResult = useMemo(() => {
    const monthlyRate = savingsRate / 100 / 12;
    const yearlyRows: {
      year: number;
      deposited: number;
      interest: number;
      balance: number;
    }[] = [];

    let balance = 0;
    for (let y = 1; y <= savingsYears; y++) {
      for (let m = 1; m <= 12; m++) {
        balance = (balance + monthlyDeposit) * (1 + monthlyRate);
      }
      const deposited = monthlyDeposit * 12 * y;
      yearlyRows.push({
        year: y,
        deposited,
        interest: Math.max(0, balance - deposited),
        balance,
      });
    }

    const totalDeposited = monthlyDeposit * 12 * savingsYears;
    const maturityValue = balance;
    const interestEarned = Math.max(0, maturityValue - totalDeposited);
    const depositedPct =
      maturityValue > 0 ? Math.round((totalDeposited / maturityValue) * 100) : 100;

    return {
      totalDeposited,
      interestEarned,
      maturityValue,
      depositedPct,
      yearlyRows,
    };
  }, [monthlyDeposit, savingsRate, savingsYears]);

  // Simple Interest Calculation: SI = (P * R * T) / 100
  const simpleInterestResult = useMemo(() => {
    const totalInterest = (principal * siRate * siYears) / 100;
    const totalPayable = principal + totalInterest;
    const monthlyAvgInterest = siYears > 0 ? totalInterest / (siYears * 12) : 0;
    const principalPct =
      totalPayable > 0 ? Math.round((principal / totalPayable) * 100) : 100;

    return {
      totalInterest,
      totalPayable,
      monthlyAvgInterest,
      principalPct,
    };
  }, [principal, siRate, siYears]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header + Mode Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-emerald-900/10 pb-6">
        <div className="space-y-2 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
            {t(UI_TEXT.calculators.heading, language)}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t(UI_TEXT.calculators.subheading, language)}
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-white border border-emerald-900/15 rounded-lg self-start">
          <button
            type="button"
            onClick={() => setActiveTab('savings')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'savings'
                ? 'bg-emerald-900 text-white'
                : 'text-slate-600 hover:text-emerald-950 hover:bg-emerald-50'
            }`}
          >
            <PiggyBank className="w-4 h-4" aria-hidden="true" />
            <span>{t(UI_TEXT.calculators.tabSavings, language)}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('interest')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'interest'
                ? 'bg-emerald-900 text-white'
                : 'text-slate-600 hover:text-emerald-950 hover:bg-emerald-50'
            }`}
          >
            <Percent className="w-4 h-4" aria-hidden="true" />
            <span>{t(UI_TEXT.calculators.tabInterest, language)}</span>
          </button>
        </div>
      </div>

      {activeTab === 'savings' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls Panel */}
          <div className="lg:col-span-5 bg-white border border-emerald-900/12 rounded-xl p-6 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="monthly-deposit"
                  className="text-sm font-semibold text-slate-800"
                >
                  {t(UI_TEXT.calculators.monthlyDeposit, language)}
                </label>
                <span className="font-mono-num text-base font-bold text-emerald-900">
                  {formatINR(monthlyDeposit)}
                </span>
              </div>
              <input
                id="monthly-deposit"
                type="range"
                min={500}
                max={25000}
                step={500}
                value={monthlyDeposit}
                onChange={(e) => setMonthlyDeposit(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 font-mono-num">
                <span>₹500</span>
                <span>₹25,000</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="savings-rate"
                  className="text-sm font-semibold text-slate-800"
                >
                  {t(UI_TEXT.calculators.annualRate, language)}
                </label>
                <span className="font-mono-num text-base font-bold text-emerald-900">
                  {savingsRate}%
                </span>
              </div>
              <input
                id="savings-rate"
                type="range"
                min={3}
                max={12}
                step={0.5}
                value={savingsRate}
                onChange={(e) => setSavingsRate(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 font-mono-num">
                <span>{t(UI_TEXT.calculators.rateHintLow, language)}</span>
                <span>{t(UI_TEXT.calculators.rateHintMid, language)}</span>
                <span>12%</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="savings-years"
                  className="text-sm font-semibold text-slate-800"
                >
                  {t(UI_TEXT.calculators.yearsLabel, language)}
                </label>
                <span className="font-mono-num text-base font-bold text-emerald-900">
                  {savingsYears}
                </span>
              </div>
              <input
                id="savings-years"
                type="range"
                min={1}
                max={15}
                step={1}
                value={savingsYears}
                onChange={(e) => setSavingsYears(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 font-mono-num">
                <span>1</span>
                <span>15</span>
              </div>
            </div>
          </div>

          {/* Results + Yearly Table */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-emerald-900/12 rounded-xl p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-emerald-50/70 border border-emerald-900/10">
                  <p className="text-xs text-slate-600">
                    {t(UI_TEXT.calculators.totalInvested, language)}
                  </p>
                  <p className="text-xl font-bold text-slate-950 font-mono-num mt-1">
                    {formatINR(savingsResult.totalDeposited)}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-emerald-50/70 border border-emerald-900/10">
                  <p className="text-xs text-slate-600">
                    {t(UI_TEXT.calculators.interestEarned, language)}
                  </p>
                  <p className="text-xl font-bold text-emerald-800 font-mono-num mt-1">
                    +{formatINR(savingsResult.interestEarned)}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-emerald-900 text-white">
                  <p className="text-xs text-emerald-200">
                    {t(UI_TEXT.calculators.maturityValue, language)}
                  </p>
                  <p className="text-xl font-bold text-white font-mono-num mt-1">
                    {formatINR(savingsResult.maturityValue)}
                  </p>
                </div>
              </div>

              {/* Proportion Visual Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-medium text-slate-600 font-mono-num">
                  <span>
                    {t(UI_TEXT.calculators.depositedCol, language)}:{' '}
                    {savingsResult.depositedPct}%
                  </span>
                  <span>
                    {t(UI_TEXT.calculators.interestCol, language)}:{' '}
                    {100 - savingsResult.depositedPct}%
                  </span>
                </div>
                <div className="w-full h-3 bg-emerald-200 rounded-full overflow-hidden flex">
                  <div
                    className="h-full bg-emerald-900"
                    style={{ width: `${savingsResult.depositedPct}%` }}
                  />
                </div>
              </div>

              {/* Yearly Table */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-950">
                  {t(UI_TEXT.calculators.yearlyBreakdown, language)}
                </h3>
                <div className="overflow-x-auto border border-emerald-900/10 rounded-lg">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-emerald-50 text-slate-700 text-xs">
                      <tr>
                        <th className="py-2.5 px-3 font-semibold">
                          {t(UI_TEXT.calculators.yearCol, language)}
                        </th>
                        <th className="py-2.5 px-3 font-semibold text-right">
                          {t(UI_TEXT.calculators.depositedCol, language)}
                        </th>
                        <th className="py-2.5 px-3 font-semibold text-right">
                          {t(UI_TEXT.calculators.interestCol, language)}
                        </th>
                        <th className="py-2.5 px-3 font-semibold text-right">
                          {t(UI_TEXT.calculators.balanceCol, language)}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-emerald-900/10 font-mono-num">
                      {savingsResult.yearlyRows.map((row) => (
                        <tr key={row.year} className="hover:bg-emerald-50/40">
                          <td className="py-2.5 px-3 font-medium text-slate-900">
                            {row.year}
                          </td>
                          <td className="py-2.5 px-3 text-right text-slate-700">
                            {formatINR(row.deposited)}
                          </td>
                          <td className="py-2.5 px-3 text-right text-emerald-800">
                            +{formatINR(row.interest)}
                          </td>
                          <td className="py-2.5 px-3 text-right font-semibold text-slate-950">
                            {formatINR(row.balance)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Simple Interest Controls */}
          <div className="lg:col-span-5 bg-white border border-emerald-900/12 rounded-xl p-6 space-y-6">
            <div className="space-y-2">
              <label
                htmlFor="si-principal"
                className="block text-sm font-semibold text-slate-800"
              >
                {t(UI_TEXT.calculators.principalLabel, language)}
              </label>
              <input
                id="si-principal"
                type="number"
                min={1000}
                max={10000000}
                step={1000}
                value={principal}
                onChange={(e) =>
                  setPrincipal(Math.max(0, Number(e.target.value)))
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-emerald-900/20 text-slate-950 font-mono-num focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
              <input
                type="range"
                aria-label={t(UI_TEXT.calculators.principalLabel, language)}
                min={5000}
                max={500000}
                step={5000}
                value={Math.min(500000, principal)}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="si-rate"
                  className="text-sm font-semibold text-slate-800"
                >
                  {t(UI_TEXT.calculators.siRateLabel, language)}
                </label>
                <span className="font-mono-num text-base font-bold text-emerald-900">
                  {siRate}%
                </span>
              </div>
              <input
                id="si-rate"
                type="range"
                min={1}
                max={40}
                step={0.5}
                value={siRate}
                onChange={(e) => setSiRate(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-500 font-mono-num">
                <span>1%</span>
                <span>{t(UI_TEXT.calculators.siHintMid, language)}</span>
                <span>{t(UI_TEXT.calculators.siHintHigh, language)}</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="si-years"
                  className="text-sm font-semibold text-slate-800"
                >
                  {t(UI_TEXT.calculators.siTimeLabel, language)}
                </label>
                <span className="font-mono-num text-base font-bold text-emerald-900">
                  {siYears}
                </span>
              </div>
              <input
                id="si-years"
                type="range"
                min={1}
                max={15}
                step={1}
                value={siYears}
                onChange={(e) => setSiYears(Number(e.target.value))}
                className="w-full cursor-pointer"
              />
            </div>
          </div>

          {/* Simple Interest Results */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-emerald-900/12 rounded-xl p-6 space-y-6">
              <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-900/10 text-xs sm:text-sm font-mono-num text-emerald-950">
                {t(UI_TEXT.calculators.formulaLabel, language)} → (
                {formatINR(principal)} × {siRate}% × {siYears}) / 100 ={' '}
                <strong>{formatINR(simpleInterestResult.totalInterest)}</strong>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-emerald-50/70 border border-emerald-900/10">
                  <p className="text-xs text-slate-600">
                    {t(UI_TEXT.calculators.totalInterest, language)}
                  </p>
                  <p className="text-xl font-bold text-emerald-900 font-mono-num mt-1">
                    {formatINR(simpleInterestResult.totalInterest)}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-emerald-50/70 border border-emerald-900/10">
                  <p className="text-xs text-slate-600">
                    {t(UI_TEXT.calculators.monthlyInterest, language)}
                  </p>
                  <p className="text-xl font-bold text-slate-950 font-mono-num mt-1">
                    {formatINR(simpleInterestResult.monthlyAvgInterest)}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-emerald-900 text-white">
                  <p className="text-xs text-emerald-200">
                    {t(UI_TEXT.calculators.totalPayable, language)}
                  </p>
                  <p className="text-xl font-bold text-white font-mono-num mt-1">
                    {formatINR(simpleInterestResult.totalPayable)}
                  </p>
                </div>
              </div>

              {/* Educational Moneylender Warning */}
              <div className="p-5 rounded-xl bg-amber-50/90 border border-amber-700/20 flex items-start gap-3">
                <AlertTriangle
                  className="w-5 h-5 text-amber-800 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-amber-950">
                    {t(UI_TEXT.calculators.bankVsInformalTitle, language)}
                  </h3>
                  <p className="text-sm text-amber-900 leading-relaxed">
                    {t(UI_TEXT.calculators.bankVsInformalDesc, language)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
