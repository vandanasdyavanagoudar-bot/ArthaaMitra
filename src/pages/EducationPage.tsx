import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  FileText,
  HelpCircle,
  Landmark,
  Lightbulb,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { Language, LearningCategoryId, QuizAttempt } from '../types';
import {
  ALL_LEARNING_TOPICS,
  LEARNING_CATEGORIES,
} from '../data/educationTopics';
import { UI_TEXT, t } from '../data/translations';
import { SafeImage } from '../components/SafeImage';
import { CategoryQuizPanel } from '../components/CategoryQuizPanel';

interface EducationPageProps {
  language: Language;
  completedTopicIds: string[];
  onCompleteTopic: (topicId: string) => void;
  onToggleComplete: (topicId: string) => void;
  onRecordQuizAttempt: (attempt: QuizAttempt) => void;
  onStartFullQuiz: (categoryId: string) => void;
}

const CATEGORY_ICONS: Record<LearningCategoryId, typeof Landmark> = {
  'savings-banking': Landmark,
  'budget-management': Wallet,
  'digital-payment-safety': ShieldCheck,
  'loans-insurance': FileText,
};

export function EducationPage({
  language,
  completedTopicIds,
  onCompleteTopic,
  onToggleComplete,
  onRecordQuizAttempt,
  onStartFullQuiz,
}: EducationPageProps) {
  const [filter, setFilter] = useState<'all' | 'completed' | 'pending'>('all');
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [activeQuizCategoryId, setActiveQuizCategoryId] =
    useState<LearningCategoryId | null>(null);

  const completedSet = new Set(completedTopicIds);
  const completedTopics = ALL_LEARNING_TOPICS.filter((topic) =>
    completedSet.has(topic.id)
  );
  const remainingTopics = ALL_LEARNING_TOPICS.filter(
    (topic) => !completedSet.has(topic.id)
  );

  const totalLessons = ALL_LEARNING_TOPICS.length;
  const completedTotal = completedTopics.length;
  const remainingTotal = remainingTopics.length;
  const overallPercentage =
    totalLessons > 0 ? Math.round((completedTotal / totalLessons) * 100) : 0;

  const categoryTitleMap = new Map(
    LEARNING_CATEGORIES.map((cat) => [cat.id, cat.title])
  );

  // Keep reference to onToggleComplete if passed for future/compatibility
  void onToggleComplete;

  const activeTopic = activeTopicId
    ? ALL_LEARNING_TOPICS.find((item) => item.id === activeTopicId) || null
    : null;

  const activeCategoryForTopic = activeTopic
    ? LEARNING_CATEGORIES.find((c) => c.id === activeTopic.categoryId) || null
    : null;

  const activeQuizCategory = activeQuizCategoryId
    ? LEARNING_CATEGORIES.find((c) => c.id === activeQuizCategoryId) || null
    : null;

  const handleOpenLesson = (topicId: string) => {
    setActiveQuizCategoryId(null);
    setActiveTopicId(topicId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCategoryQuiz = (categoryId: LearningCategoryId) => {
    setActiveTopicId(null);
    setActiveQuizCategoryId(categoryId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCategories = () => {
    setActiveTopicId(null);
    setActiveQuizCategoryId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Page Header + Overall Progress Percentage Card */}
      <div className="bg-white border border-emerald-900/12 rounded-xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
              {t(UI_TEXT.education.heading, language)}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t(UI_TEXT.education.subheading, language)}
            </p>
          </div>

          <div className="bg-emerald-50/90 border border-emerald-900/12 rounded-xl p-4 sm:p-5 min-w-[260px] space-y-2">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold text-emerald-950">
                {t(UI_TEXT.education.overallProgress, language)}
              </span>
              <span className="text-xl font-bold text-emerald-900 font-mono-num">
                {overallPercentage}%
              </span>
            </div>
            <div className="w-full h-2.5 bg-emerald-200/80 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-900 rounded-full transition-all duration-200"
                style={{ width: `${overallPercentage}%` }}
              />
            </div>
            <div className="flex items-center justify-between gap-3 text-xs text-slate-700 font-mono-num">
              <span>
                {completedTotal} / {totalLessons}{' '}
                {t(UI_TEXT.education.lessonsCompletedSuffix, language)}
              </span>
              <span className="font-semibold text-emerald-950">
                {t(UI_TEXT.education.remainingCountLabel, language)}: {remainingTotal}
              </span>
            </div>
          </div>
        </div>

        {/* Filter bar (shown on main Categories Overview) */}
        {!activeTopic && !activeQuizCategory && (
          <div className="pt-2 border-t border-emerald-900/10 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-emerald-50/70 border border-emerald-900/10 rounded-lg">
              {(
                [
                  {
                    id: 'all',
                    label: `${t(UI_TEXT.education.filterAll, language)} (${totalLessons})`,
                  },
                  {
                    id: 'pending',
                    label: `${t(UI_TEXT.education.filterPending, language)} (${remainingTotal})`,
                  },
                  {
                    id: 'completed',
                    label: `${t(UI_TEXT.education.filterCompleted, language)} (${completedTotal})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    filter === tab.id
                      ? 'bg-emerald-900 text-white'
                      : 'text-slate-700 hover:text-emerald-950 hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <p className="text-xs text-slate-500 font-mono-num">
              4 {t(UI_TEXT.education.categoriesLabel, language)} · {completedTotal}{' '}
              {t(UI_TEXT.education.completedCountLabel, language)} · {remainingTotal}{' '}
              {t(UI_TEXT.education.remainingCountLabel, language)}
            </p>
          </div>
        )}
      </div>

      {/* VIEW 1: Inline Short Category Quiz */}
      {activeQuizCategory && (
        <CategoryQuizPanel
          key={activeQuizCategory.id}
          language={language}
          category={activeQuizCategory}
          onBack={handleBackToCategories}
          onRecordAttempt={onRecordQuizAttempt}
          onOpenFullQuiz={onStartFullQuiz}
        />
      )}

      {/* VIEW 2: Detailed Lesson Reader */}
      {activeTopic && activeCategoryForTopic && !activeQuizCategory && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleBackToCategories}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-emerald-950 bg-white hover:bg-emerald-50 border border-emerald-900/15 rounded-lg transition-colors min-h-[40px]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t(UI_TEXT.education.backToCategories, language)}</span>
            </button>

            <button
              type="button"
              onClick={() => handleOpenCategoryQuiz(activeCategoryForTopic.id)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-emerald-950 bg-emerald-50 hover:bg-emerald-100 border border-emerald-900/15 rounded-lg transition-colors min-h-[40px]"
            >
              <HelpCircle className="w-4 h-4 text-emerald-800" aria-hidden="true" />
              <span>{t(UI_TEXT.education.takeCategoryQuiz, language)}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Sidebar Topic Switcher within the same Category */}
            <aside className="lg:col-span-4 bg-white border border-emerald-900/12 rounded-xl p-4 space-y-2">
              <p className="px-2 pt-1 pb-2 text-xs font-bold text-emerald-900 border-b border-emerald-900/10">
                {activeCategoryForTopic.orderLabel}.{' '}
                {t(activeCategoryForTopic.title, language)}
              </p>

              {activeCategoryForTopic.topics.map((item, idx) => {
                const done = completedSet.has(item.id);
                const isSelected = item.id === activeTopic.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleOpenLesson(item.id)}
                    className={`w-full text-left p-3 rounded-lg transition-colors flex items-center justify-between gap-2.5 ${
                      isSelected
                        ? 'bg-emerald-900 text-white'
                        : 'text-slate-800 hover:bg-emerald-50'
                    }`}
                  >
                    <span className="text-sm font-medium leading-snug">
                      {idx + 1}. {t(item.title, language)}
                    </span>
                    {done ? (
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${
                          isSelected ? 'text-emerald-300' : 'text-emerald-700'
                        }`}
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle
                        className={`w-4 h-4 shrink-0 ${
                          isSelected ? 'text-emerald-400/60' : 'text-slate-300'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}

              <div className="pt-2 border-t border-emerald-900/10">
                <button
                  type="button"
                  onClick={() => handleOpenCategoryQuiz(activeCategoryForTopic.id)}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs sm:text-sm font-semibold text-emerald-950 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors"
                >
                  <HelpCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{t(UI_TEXT.education.takeCategoryQuiz, language)}</span>
                </button>
              </div>
            </aside>

            {/* Detailed Lesson Content */}
            <article className="lg:col-span-8 bg-white border border-emerald-900/12 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-emerald-900/10">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-emerald-800">
                    {activeCategoryForTopic.orderLabel}.{' '}
                    {t(activeCategoryForTopic.title, language)} ·{' '}
                    <span className="font-mono-num">
                      {activeTopic.readTimeMinutes}{' '}
                      {t(UI_TEXT.education.minutesRead, language)}
                    </span>
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight text-balance">
                    {t(activeTopic.title, language)}
                  </h2>
                </div>

                {(() => {
                  const isCompleted = completedSet.has(activeTopic.id);
                  return (
                    <button
                      type="button"
                      disabled={isCompleted}
                      onClick={() => onCompleteTopic(activeTopic.id)}
                      aria-pressed={isCompleted}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px] ${
                        isCompleted
                          ? 'bg-emerald-100 text-emerald-950 border border-emerald-700/20 cursor-default'
                          : 'bg-emerald-900 text-white hover:bg-emerald-800'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-800"
                          aria-hidden="true"
                        />
                      ) : (
                        <BookOpen className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>
                        {isCompleted
                          ? t(UI_TEXT.education.completedLabel, language)
                          : t(UI_TEXT.education.markComplete, language)}
                      </span>
                    </button>
                  );
                })()}
              </div>

              {/* Simple Explanation Paragraphs */}
              <div className="space-y-4">
                {activeTopic.explanation.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-base text-slate-700 leading-relaxed"
                  >
                    {t(para, language)}
                  </p>
                ))}
              </div>

              {/* Illustrative ₹ Example with Disclaimer */}
              <div className="bg-emerald-50/80 border border-emerald-900/12 rounded-xl p-5 space-y-2">
                <p className="text-xs font-bold text-emerald-950">
                  {t(UI_TEXT.education.realExample, language)} ·{' '}
                  {t(activeTopic.exampleTitle, language)}
                </p>
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                  {t(activeTopic.exampleBody, language)}
                </p>
                <p className="text-xs text-slate-600 pt-1 leading-relaxed">
                  {t(activeTopic.exampleDisclaimer, language)}
                </p>
              </div>

              {/* Key Takeaways */}
              <div className="space-y-3">
                <h3 className="text-base font-bold text-slate-950">
                  {t(UI_TEXT.education.keyTakeaways, language)}
                </h3>
                <ul className="space-y-2.5">
                  {activeTopic.keyPoints.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed"
                    >
                      <span className="font-mono-num text-xs font-bold text-emerald-900 bg-emerald-100 rounded-md px-2 py-0.5 mt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{t(point, language)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Practical Tip */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3 text-sm text-slate-700">
                <Lightbulb
                  className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold text-emerald-950">
                    {t(UI_TEXT.education.practicalRule, language)}:{' '}
                  </span>
                  <span>{t(activeTopic.practicalTip, language)}</span>
                </div>
              </div>

              {/* Previous / Next / Quiz Navigation */}
              {(() => {
                const currentIdx = ALL_LEARNING_TOPICS.findIndex(
                  (item) => item.id === activeTopic.id
                );
                const prevTopic =
                  currentIdx > 0 ? ALL_LEARNING_TOPICS[currentIdx - 1] : null;
                const nextTopic =
                  currentIdx < ALL_LEARNING_TOPICS.length - 1
                    ? ALL_LEARNING_TOPICS[currentIdx + 1]
                    : null;

                return (
                  <div className="pt-4 border-t border-emerald-900/10 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      {prevTopic && (
                        <button
                          type="button"
                          onClick={() => handleOpenLesson(prevTopic.id)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-950 bg-white hover:bg-emerald-50 border border-emerald-900/15 rounded-lg transition-colors"
                        >
                          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                          <span>{t(UI_TEXT.education.previousLesson, language)}</span>
                        </button>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {!completedSet.has(activeTopic.id) && (
                        <button
                          type="button"
                          onClick={() => onCompleteTopic(activeTopic.id)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors"
                        >
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>{t(UI_TEXT.education.markComplete, language)}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          handleOpenCategoryQuiz(activeCategoryForTopic.id)
                        }
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-950 bg-emerald-50 hover:bg-emerald-100 border border-emerald-900/15 rounded-lg transition-colors"
                      >
                        <HelpCircle className="w-4 h-4" aria-hidden="true" />
                        <span>{t(UI_TEXT.education.testTopicBtn, language)}</span>
                      </button>

                      {nextTopic && (
                        <button
                          type="button"
                          onClick={() => handleOpenLesson(nextTopic.id)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors"
                        >
                          <span>{t(UI_TEXT.education.nextLesson, language)}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()}
            </article>
          </div>
        </div>
      )}

      {/* VIEW 3: Topic Tracker (Remaining Topics & Completed Topics) + 4 Category Cards */}
      {!activeTopic && !activeQuizCategory && (
        <div className="space-y-8">
          {/* Dedicated Remaining Topics & Completed Topics Sections */}
          <div
            className={`grid gap-6 items-start ${
              filter === 'all' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {filter !== 'completed' && (
              <section
                aria-labelledby="remaining-topics-heading"
                className="bg-white border border-emerald-900/12 rounded-xl overflow-hidden"
              >
                <div className="px-6 py-4 bg-emerald-50/70 border-b border-emerald-900/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Circle className="w-4 h-4 text-emerald-800 shrink-0" aria-hidden="true" />
                    <h2
                      id="remaining-topics-heading"
                      className="text-base sm:text-lg font-bold text-slate-950"
                    >
                      {t(UI_TEXT.education.remainingTopicsHeading, language)}
                    </h2>
                  </div>
                  <span className="px-2.5 py-1 text-xs font-bold font-mono-num text-emerald-950 bg-white border border-emerald-900/15 rounded-full">
                    {remainingTotal}
                  </span>
                </div>

                <div className="divide-y divide-emerald-900/10 max-h-[420px] overflow-y-auto px-6">
                  {remainingTopics.length === 0 ? (
                    <p className="py-6 text-sm text-emerald-900 font-medium">
                      {t(UI_TEXT.education.emptyRemainingTopics, language)}
                    </p>
                  ) : (
                    remainingTopics.map((topic) => {
                      const catTitle = categoryTitleMap.get(topic.categoryId);
                      return (
                        <div
                          key={topic.id}
                          className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="min-w-0 space-y-0.5">
                            {catTitle && (
                              <p className="text-[11px] font-medium text-emerald-800">
                                {t(catTitle, language)}
                              </p>
                            )}
                            <h3 className="text-sm font-semibold text-slate-900 leading-snug">
                              {t(topic.title, language)}
                            </h3>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => onCompleteTopic(topic.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap min-h-[34px]"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t(UI_TEXT.education.markComplete, language)}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenLesson(topic.id)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-emerald-950 bg-emerald-50 hover:bg-emerald-100 border border-emerald-900/15 rounded-lg transition-colors whitespace-nowrap min-h-[34px]"
                            >
                              <span>{t(UI_TEXT.education.readMore, language)}</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </section>
            )}

            {filter !== 'pending' && (
              <section
                aria-labelledby="completed-topics-heading"
                className="bg-white border border-emerald-900/12 rounded-xl overflow-hidden"
              >
                <div className="px-6 py-4 bg-emerald-900 text-white border-b border-emerald-900/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
                    <h2
                      id="completed-topics-heading"
                      className="text-base sm:text-lg font-bold text-white"
                    >
                      {t(UI_TEXT.education.completedTopicsHeading, language)}
                    </h2>
                  </div>
                  <span className="px-2.5 py-1 text-xs font-bold font-mono-num text-emerald-950 bg-emerald-200 rounded-full">
                    {completedTotal}
                  </span>
                </div>

                <div className="divide-y divide-emerald-900/10 max-h-[420px] overflow-y-auto px-6">
                  {completedTopics.length === 0 ? (
                    <p className="py-6 text-sm text-slate-600 leading-relaxed">
                      {t(UI_TEXT.education.emptyCompletedTopics, language)}
                    </p>
                  ) : (
                    completedTopics.map((topic) => {
                      const catTitle = categoryTitleMap.get(topic.categoryId);
                      return (
                        <div
                          key={topic.id}
                          className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            <CheckCircle2
                              className="w-4 h-4 text-emerald-700 shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <div className="min-w-0 space-y-0.5">
                              {catTitle && (
                                <p className="text-[11px] font-medium text-emerald-800">
                                  {t(catTitle, language)}
                                </p>
                              )}
                              <h3 className="text-sm font-semibold text-slate-900 leading-snug">
                                {t(topic.title, language)}
                              </h3>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-emerald-900 bg-emerald-100 rounded-md whitespace-nowrap">
                              {t(UI_TEXT.education.completedLabel, language)}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleOpenLesson(topic.id)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-emerald-950 bg-emerald-50 hover:bg-emerald-100 border border-emerald-900/15 rounded-lg transition-colors whitespace-nowrap min-h-[34px]"
                            >
                              <span>{t(UI_TEXT.education.readMore, language)}</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </section>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {LEARNING_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.id];
              const totalInCategory = category.topics.length;
              const completedInCategory = category.topics.filter((topic) =>
                completedSet.has(topic.id)
              ).length;
              const categoryPct = Math.round(
                (completedInCategory / totalInCategory) * 100
              );

              const visibleTopics = category.topics.filter((topic) => {
                const done = completedSet.has(topic.id);
                if (filter === 'completed') return done;
                if (filter === 'pending') return !done;
                return true;
              });

              return (
                <section
                  key={category.id}
                  className="bg-white border border-emerald-900/12 rounded-xl overflow-hidden flex flex-col justify-between"
                >
                <div>
                  {/* Visual Category Banner */}
                  <div className="h-44 w-full bg-emerald-50 overflow-hidden border-b border-emerald-900/10 relative">
                    <SafeImage
                      src={category.image}
                      alt={category.imageAlt}
                      className="w-full h-full object-cover"
                      fallbackLabel={t(category.title, language)}
                    />
                  </div>

                  {/* Category Summary & Progress */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-emerald-800 font-mono-num">
                          {category.orderLabel} · {totalInCategory}{' '}
                          {t(UI_TEXT.education.topicsCountLabel, language)} ·{' '}
                          {categoryPct}%
                        </p>
                        <h2 className="text-xl font-bold text-slate-950">
                          {t(category.title, language)}
                        </h2>
                      </div>
                      <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-900/10 flex items-center justify-center shrink-0">
                        <Icon
                          className="w-5 h-5 text-emerald-900"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {t(category.description, language)}
                    </p>

                    {/* Category Progress Bar */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs text-slate-600 font-mono-num">
                        <span>
                          {completedInCategory} / {totalInCategory}{' '}
                          {t(UI_TEXT.education.completedLabel, language)}
                        </span>
                        <span className="font-semibold text-emerald-900">
                          {categoryPct}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-emerald-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-800 rounded-full transition-all duration-200"
                          style={{ width: `${categoryPct}%` }}
                        />
                      </div>
                    </div>

                    {/* Topic List with Read More Buttons */}
                    <div className="pt-2 divide-y divide-emerald-900/10 border-t border-emerald-900/10">
                      {visibleTopics.length === 0 ? (
                        <p className="py-4 text-xs text-slate-500">
                          {t(UI_TEXT.education.noTopicsInFilter, language)}
                        </p>
                      ) : (
                        visibleTopics.map((topic) => {
                          const isDone = completedSet.has(topic.id);
                          return (
                            <div
                              key={topic.id}
                              className="py-3 flex items-center justify-between gap-3"
                            >
                              <div className="flex items-start gap-2.5 min-w-0">
                                <button
                                  type="button"
                                  disabled={isDone}
                                  onClick={() => onCompleteTopic(topic.id)}
                                  aria-label={
                                    isDone
                                      ? `${t(topic.title, language)} - ${t(UI_TEXT.education.completedLabel, language)}`
                                      : `${t(topic.title, language)} - ${t(UI_TEXT.education.markComplete, language)}`
                                  }
                                  className={`mt-0.5 shrink-0 transition-transform ${
                                    isDone
                                      ? 'text-emerald-700 cursor-default'
                                      : 'text-emerald-800 hover:scale-105'
                                  }`}
                                >
                                  {isDone ? (
                                    <CheckCircle2
                                      className="w-5 h-5 text-emerald-700"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <Circle
                                      className="w-5 h-5 text-slate-300 hover:text-emerald-700"
                                      aria-hidden="true"
                                    />
                                  )}
                                </button>

                                <div className="min-w-0">
                                  <h3 className="text-sm font-semibold text-slate-900 leading-snug">
                                    {t(topic.title, language)}
                                  </h3>
                                  <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                                    {t(topic.shortSummary, language)}
                                  </p>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => handleOpenLesson(topic.id)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-emerald-950 bg-emerald-50 hover:bg-emerald-100 border border-emerald-900/15 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[34px]"
                              >
                                <span>{t(UI_TEXT.education.readMore, language)}</span>
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>

                {/* Short Category Quiz Footer */}
                <div className="px-6 py-4 bg-emerald-50/70 border-t border-emerald-900/10 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-emerald-950">
                    {t(UI_TEXT.education.quizSectionTitle, language)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleOpenCategoryQuiz(category.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
                  >
                    <HelpCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{t(UI_TEXT.education.takeCategoryQuiz, language)}</span>
                  </button>
                </div>
              </section>
            );
          })}
          </div>
        </div>
      )}
    </div>
  );
}
