import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Circle,
  Lock,
  PiggyBank,
  RotateCcw,
  ShieldCheck,
  Trophy,
  Wallet,
} from 'lucide-react';
import { ActivePage, ExpenseItem, Language, UserProgress } from '../types';
import {
  ALL_LEARNING_TOPICS,
  LEARNING_CATEGORIES,
} from '../data/educationTopics';
import {
  ACHIEVEMENT_BADGES,
  AchievementBadge,
  buildAchievementContext,
} from '../data/achievements';
import { SAFETY_SCENARIOS } from '../data/safetyScenarios';
import { GOVERNMENT_SCHEMES } from '../data/schemesData';
import { UI_TEXT, t } from '../data/translations';
import { formatINR, formatShortDate } from '../utils/formatters';

interface DashboardPageProps {
  language: Language;
  progress: UserProgress;
  monthlyIncome: number;
  expenses: ExpenseItem[];
  onNavigate: (page: ActivePage) => void;
  onResetProgress: () => void;
}

function renderBadgeIcon(iconName: AchievementBadge['iconName'], unlocked: boolean) {
  const colorClass = unlocked ? 'text-emerald-900' : 'text-slate-400';
  switch (iconName) {
    case 'book':
      return <BookOpen className={`w-5 h-5 ${colorClass}`} aria-hidden="true" />;
    case 'award':
      return <Award className={`w-5 h-5 ${colorClass}`} aria-hidden="true" />;
    case 'piggy':
      return <PiggyBank className={`w-5 h-5 ${colorClass}`} aria-hidden="true" />;
    case 'wallet':
      return <Wallet className={`w-5 h-5 ${colorClass}`} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={`w-5 h-5 ${colorClass}`} aria-hidden="true" />;
    case 'trophy':
      return <Trophy className={`w-5 h-5 ${colorClass}`} aria-hidden="true" />;
  }
}

export function DashboardPage({
  language,
  progress,
  monthlyIncome,
  expenses,
  onNavigate,
  onResetProgress,
}: DashboardPageProps) {
  const completedSet = new Set(progress.completedTopicIds);
  const totalLessons = ALL_LEARNING_TOPICS.length;
  const completedLessons = ALL_LEARNING_TOPICS.filter((topic) =>
    completedSet.has(topic.id)
  ).length;
  const lessonsPct =
    totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const quizAttemptsCount = progress.quizAttempts.length;

  const highestAttempt = progress.quizAttempts.reduce<{
    pct: number;
    score: number;
    total: number;
  } | null>((best, item) => {
    if (item.total <= 0) return best;
    const pct = Math.round((item.score / item.total) * 100);
    if (!best || pct > best.pct) {
      return { pct, score: item.score, total: item.total };
    }
    return best;
  }, null);

  const avgQuizPct = (() => {
    if (quizAttemptsCount === 0) return null;
    const sum = progress.quizAttempts.reduce(
      (acc, item) => acc + (item.score / item.total) * 100,
      0
    );
    return Math.round(sum / quizAttemptsCount);
  })();

  const achievementCtx = buildAchievementContext(
    progress,
    LEARNING_CATEGORIES,
    totalLessons
  );
  const unlockedBadgesCount = ACHIEVEMENT_BADGES.filter((b) =>
    b.isUnlocked(achievementCtx)
  ).length;

  const totalSpent = expenses
    .filter((e) => e.type !== 'saving')
    .reduce((acc, e) => acc + e.amount, 0);
  const totalSaved = expenses
    .filter((e) => e.type === 'saving')
    .reduce((acc, e) => acc + e.amount, 0);
  const remaining = monthlyIncome - (totalSpent + totalSaved);

  const savedSchemes = GOVERNMENT_SCHEMES.filter((s) =>
    progress.savedSchemeIds.includes(s.id)
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-emerald-900/10 pb-6">
        <div className="space-y-2 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
            {t(UI_TEXT.dashboard.heading, language)}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t(UI_TEXT.dashboard.subheading, language)}
          </p>
        </div>

        <button
          type="button"
          onClick={onResetProgress}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-emerald-950 bg-white hover:bg-emerald-50 border border-emerald-900/15 rounded-lg transition-colors self-start whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>{t(UI_TEXT.dashboard.resetProgressBtn, language)}</span>
        </button>
      </div>

      {/* Prominent Overall Learning Progress Card */}
      <section className="bg-emerald-900 text-white rounded-xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-emerald-200">
              {t(UI_TEXT.dashboard.overallProgressTitle, language)}
            </p>
            <div className="flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-bold text-white font-mono-num">
                {lessonsPct}%
              </span>
              <span className="text-sm sm:text-base text-emerald-100 font-mono-num">
                {completedLessons} / {totalLessons}{' '}
                {t(UI_TEXT.education.lessonsCompletedSuffix, language)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('education')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-emerald-950 bg-white hover:bg-emerald-50 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
            >
              <span>{t(UI_TEXT.dashboard.continueBtn, language)}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-700 border border-emerald-600/50 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
            >
              <span>{t(UI_TEXT.home.cards.quiz.action, language)}</span>
            </button>
          </div>
        </div>

        <div className="w-full h-3 bg-emerald-950/60 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-300 rounded-full transition-all duration-300"
            style={{ width: `${lessonsPct}%` }}
          />
        </div>

        <p className="text-xs text-emerald-200/90">
          {t(UI_TEXT.dashboard.autoSaveNote, language)}
        </p>
      </section>

      {/* 4 Key KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-emerald-900/12 rounded-xl p-5 space-y-2">
          <p className="text-xs font-medium text-slate-600">
            {t(UI_TEXT.dashboard.lessonsCompleted, language)}
          </p>
          <p className="text-2xl font-bold text-emerald-900 font-mono-num">
            {completedLessons} / {totalLessons}
          </p>
          <p className="text-xs text-slate-500 font-mono-num">
            {lessonsPct}% {t(UI_TEXT.education.completedLabel, language)}
          </p>
        </div>

        <div className="bg-white border border-emerald-900/12 rounded-xl p-5 space-y-2">
          <p className="text-xs font-medium text-slate-600">
            {t(UI_TEXT.dashboard.quizAttemptsLabel, language)}
          </p>
          <p className="text-2xl font-bold text-slate-950 font-mono-num">
            {quizAttemptsCount}
          </p>
          {avgQuizPct !== null ? (
            <p className="text-xs text-slate-500 font-mono-num">
              {t(UI_TEXT.dashboard.avgQuizScore, language)}: {avgQuizPct}%
            </p>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="text-xs font-semibold text-emerald-900 hover:underline"
            >
              {t(UI_TEXT.dashboard.takeQuizBtn, language)} →
            </button>
          )}
        </div>

        <div className="bg-white border border-emerald-900/12 rounded-xl p-5 space-y-2">
          <p className="text-xs font-medium text-slate-600">
            {t(UI_TEXT.dashboard.highestQuizScore, language)}
          </p>
          {highestAttempt ? (
            <>
              <p className="text-2xl font-bold text-emerald-900 font-mono-num">
                {highestAttempt.pct}%
              </p>
              <p className="text-xs text-slate-500 font-mono-num">
                {highestAttempt.score} / {highestAttempt.total}{' '}
                {t(UI_TEXT.quiz.currentScore, language)}
              </p>
            </>
          ) : (
            <p className="text-sm font-medium text-slate-500 pt-1">
              {t(UI_TEXT.dashboard.noQuizYet, language)}
            </p>
          )}
        </div>

        <div className="bg-white border border-emerald-900/12 rounded-xl p-5 space-y-2">
          <p className="text-xs font-medium text-slate-600">
            {t(UI_TEXT.dashboard.badgesEarnedCount, language)}
          </p>
          <p className="text-2xl font-bold text-slate-950 font-mono-num">
            {unlockedBadgesCount} / {ACHIEVEMENT_BADGES.length}
          </p>
          <p className="text-xs text-slate-500 font-mono-num">
            {t(UI_TEXT.dashboard.safetyChecks, language)}:{' '}
            {progress.completedScenarioIds.length}/{SAFETY_SCENARIOS.length}
          </p>
        </div>
      </div>

      {/* Category-Wise Progress Section (4 Cards) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-slate-950">
            {t(UI_TEXT.dashboard.categoryProgressTitle, language)}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('education')}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-emerald-900 hover:underline"
          >
            <span>{t(UI_TEXT.dashboard.continueBtn, language)}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LEARNING_CATEGORIES.map((category) => {
            const catDone = category.topics.filter((topic) =>
              completedSet.has(topic.id)
            ).length;
            const catTotal = category.topics.length;
            const catPct = Math.round((catDone / catTotal) * 100);

            return (
              <div
                key={category.id}
                className="bg-white border border-emerald-900/12 rounded-xl p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-emerald-800 font-mono-num">
                      {category.orderLabel} · {catDone} / {catTotal}{' '}
                      {t(UI_TEXT.education.topicsCountLabel, language)}
                    </p>
                    <h3 className="text-base font-bold text-slate-950 mt-0.5">
                      {t(category.title, language)}
                    </h3>
                  </div>
                  <span className="text-lg font-bold text-emerald-900 font-mono-num">
                    {catPct}%
                  </span>
                </div>

                <div className="w-full h-2.5 bg-emerald-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-800 rounded-full transition-all duration-300"
                    style={{ width: `${catPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Achievement Badges Section */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-slate-950">
            {t(UI_TEXT.dashboard.badgesTitle, language)}
          </h2>
          <p className="text-sm text-slate-600">
            {t(UI_TEXT.dashboard.badgesSubtitle, language)}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENT_BADGES.map((badge) => {
            const unlocked = badge.isUnlocked(achievementCtx);
            const progText = t(badge.progressLabel(achievementCtx), language);

            return (
              <article
                key={badge.id}
                className={`rounded-xl border p-5 space-y-3 transition-colors ${
                  unlocked
                    ? 'bg-emerald-50/80 border-emerald-800/30'
                    : 'bg-white border-emerald-900/12'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                      unlocked
                        ? 'bg-emerald-100 border border-emerald-800/20'
                        : 'bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {renderBadgeIcon(badge.iconName, unlocked)}
                  </div>

                  <div className="inline-flex items-center gap-1 text-xs font-semibold">
                    {unlocked ? (
                      <>
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-800"
                          aria-hidden="true"
                        />
                        <span className="text-emerald-900">
                          {t(UI_TEXT.dashboard.badgeEarned, language)}
                        </span>
                      </>
                    ) : (
                      <>
                        <Lock
                          className="w-3.5 h-3.5 text-slate-400"
                          aria-hidden="true"
                        />
                        <span className="text-slate-500">
                          {t(UI_TEXT.dashboard.badgeLocked, language)}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-bold text-slate-950">
                    {t(badge.title, language)}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {t(badge.description, language)}
                  </p>
                </div>

                <p className="text-xs font-mono-num font-medium text-emerald-900 pt-1 border-t border-emerald-900/10">
                  {progText}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Main Two-Column Bottom Breakdown: Lesson Checklist + Quiz History & Budget */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Curriculum Checklist */}
        <section className="lg:col-span-7 bg-white border border-emerald-900/12 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-950">
              {t(UI_TEXT.dashboard.curriculumTitle, language)}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('education')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-900 hover:underline"
            >
              <span>{t(UI_TEXT.dashboard.continueBtn, language)}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-4">
            {LEARNING_CATEGORIES.map((category) => {
              const catDone = category.topics.filter((topic) =>
                completedSet.has(topic.id)
              ).length;
              const catPct = Math.round((catDone / category.topics.length) * 100);
              return (
                <div
                  key={category.id}
                  className="border border-emerald-900/10 rounded-xl p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-950">
                      {category.orderLabel}. {t(category.title, language)}
                    </h3>
                    <span className="text-xs font-mono-num font-semibold text-emerald-900">
                      {catDone}/{category.topics.length} ({catPct}%)
                    </span>
                  </div>

                  <div className="w-full h-1.5 bg-emerald-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-800 rounded-full"
                      style={{ width: `${catPct}%` }}
                    />
                  </div>

                  <div className="divide-y divide-emerald-900/8 pt-1">
                    {category.topics.map((topic) => {
                      const done = completedSet.has(topic.id);
                      return (
                        <div
                          key={topic.id}
                          className="py-2 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {done ? (
                              <CheckCircle2
                                className="w-4 h-4 text-emerald-700 shrink-0"
                                aria-hidden="true"
                              />
                            ) : (
                              <Circle
                                className="w-4 h-4 text-slate-300 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                            <span className="text-xs sm:text-sm text-slate-800 truncate">
                              {t(topic.title, language)}
                            </span>
                          </div>
                          <span
                            className={`text-xs font-medium shrink-0 ${
                              done ? 'text-emerald-800' : 'text-slate-400'
                            }`}
                          >
                            {done
                              ? t(UI_TEXT.education.completedLabel, language)
                              : t(UI_TEXT.education.filterPending, language)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right Column: Recent Quiz Attempts + Budget Snapshot + Saved Schemes */}
        <div className="lg:col-span-5 space-y-6">
          {/* Recent Quiz Attempts */}
          <section className="bg-white border border-emerald-900/12 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-950">
                {t(UI_TEXT.dashboard.recentQuizzesTitle, language)}
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-900 hover:underline"
              >
                <span>{t(UI_TEXT.home.cards.quiz.action, language)}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {progress.quizAttempts.length === 0 ? (
              <div className="space-y-2">
                <p className="text-sm text-slate-600">
                  {t(UI_TEXT.dashboard.noQuizYet, language)}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('quiz')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors"
                >
                  <span>{t(UI_TEXT.dashboard.takeQuizBtn, language)}</span>
                </button>
              </div>
            ) : (
              <div className="divide-y divide-emerald-900/10">
                {progress.quizAttempts.slice(0, 5).map((attempt) => {
                  const pct =
                    attempt.total > 0
                      ? Math.round((attempt.score / attempt.total) * 100)
                      : 0;
                  return (
                    <div
                      key={attempt.id}
                      className="py-2.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-900 truncate">
                          {t(attempt.categoryLabel, language)}
                        </p>
                        <p className="text-xs text-slate-500 font-mono-num">
                          {formatShortDate(attempt.dateIso, language)}
                        </p>
                      </div>
                      <div className="text-right font-mono-num shrink-0">
                        <span className="text-sm font-bold text-emerald-900">
                          {attempt.score}/{attempt.total}
                        </span>
                        <span className="block text-xs text-slate-500">
                          {pct}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Budget Snapshot */}
          <section className="bg-white border border-emerald-900/12 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-slate-950">
                {t(UI_TEXT.dashboard.budgetSnapshotTitle, language)}
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('budget')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-900 hover:underline"
              >
                <span>{t(UI_TEXT.dashboard.openBudgetBtn, language)}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">
                  {t(UI_TEXT.budget.monthlyIncomeLabel, language)}
                </span>
                <span className="font-mono-num font-semibold text-slate-950">
                  {formatINR(monthlyIncome)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">
                  {t(UI_TEXT.budget.totalSpentLabel, language)}
                </span>
                <span className="font-mono-num font-semibold text-slate-950">
                  {formatINR(totalSpent)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">
                  {t(UI_TEXT.budget.totalSavedLabel, language)}
                </span>
                <span className="font-mono-num font-semibold text-emerald-800">
                  {formatINR(totalSaved)}
                </span>
              </div>
              <div className="pt-2 border-t border-emerald-900/10 flex justify-between">
                <span className="font-semibold text-slate-900">
                  {t(UI_TEXT.budget.remainingLabel, language)}
                </span>
                <span
                  className={`font-mono-num font-bold ${
                    remaining >= 0 ? 'text-emerald-900' : 'text-red-700'
                  }`}
                >
                  {formatINR(remaining)}
                </span>
              </div>
            </div>
          </section>

          {/* Saved Schemes */}
          <section className="bg-white border border-emerald-900/12 rounded-xl p-6 space-y-3">
            <h2 className="text-base font-bold text-slate-950">
              {t(UI_TEXT.dashboard.savedSchemes, language)}
            </h2>
            {savedSchemes.length === 0 ? (
              <p className="text-sm text-slate-600">
                {t(UI_TEXT.dashboard.noSavedSchemesHint, language)}
              </p>
            ) : (
              <ul className="space-y-2 text-sm">
                {savedSchemes.map((s) => (
                  <li
                    key={s.id}
                    className="p-3 rounded-lg bg-emerald-50/70 border border-emerald-900/10"
                  >
                    <p className="font-semibold text-slate-900">
                      {t(s.name, language)}
                    </p>
                    <p className="text-xs text-emerald-800 font-mono-num mt-0.5">
                      {t(s.benefitHighlight, language)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
