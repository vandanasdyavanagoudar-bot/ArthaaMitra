import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  Award,
} from 'lucide-react';
import { BilingualText, Language, QuizAttempt } from '../types';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import { UI_TEXT, t } from '../data/translations';
import { formatShortDate } from '../utils/formatters';

interface QuizPageProps {
  language: Language;
  initialCategory?: string;
  quizAttempts: QuizAttempt[];
  onRecordAttempt: (attempt: QuizAttempt) => void;
}

const QUIZ_CATEGORIES: { id: string; label: BilingualText }[] = [
  { id: 'all', label: UI_TEXT.quiz.allCategories },
  {
    id: 'savings-banking',
    label: {
      en: 'Savings and Banking',
      kn: 'ಉಳಿತಾಯ ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್',
      hi: 'बचत और बैंकिंग',
    },
  },
  {
    id: 'budget-management',
    label: {
      en: 'Budget Management',
      kn: 'ಬಜೆಟ್ ನಿರ್ವಹಣೆ',
      hi: 'बजट प्रबंधन',
    },
  },
  {
    id: 'digital-payment-safety',
    label: {
      en: 'Digital Payment Safety',
      kn: 'ಡಿಜಿಟಲ್ ಪಾವತಿ ಸುರಕ್ಷತೆ',
      hi: 'डिजिटल भुगतान सुरक्षा',
    },
  },
  {
    id: 'loans-insurance',
    label: {
      en: 'Loans and Insurance',
      kn: 'ಸಾಲ ಮತ್ತು ವಿಮೆ',
      hi: 'कर्ज और बीमा',
    },
  },
  {
    id: 'schemes',
    label: {
      en: 'Govt Schemes',
      kn: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು',
      hi: 'सरकारी योजनाएँ',
    },
  },
];

export function QuizPage({
  language,
  initialCategory = 'all',
  quizAttempts,
  onRecordAttempt,
}: QuizPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const activeQuestions = useMemo(() => {
    if (selectedCategory === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.categoryId === selectedCategory);
  }, [selectedCategory]);

  const currentQuestion = activeQuestions[currentIndex] || activeQuestions[0];

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  };

  const handleSelectOption = (optionIndex: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      const catMeta =
        QUIZ_CATEGORIES.find((c) => c.id === selectedCategory)?.label ||
        UI_TEXT.quiz.allCategories;

      onRecordAttempt({
        id: `attempt-${Date.now()}`,
        categoryId: selectedCategory,
        categoryLabel: catMeta,
        score,
        total: activeQuestions.length,
        dateIso: new Date().toISOString(),
      });
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  };

  const percentage =
    activeQuestions.length > 0
      ? Math.round((score / activeQuestions.length) * 100)
      : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header */}
      <div className="space-y-2 border-b border-emerald-900/10 pb-6">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
          {t(UI_TEXT.quiz.heading, language)}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
          {t(UI_TEXT.quiz.subheading, language)}
        </p>

        {/* Category Filter Tabs */}
        <div className="pt-3 flex flex-wrap gap-2">
          {QUIZ_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-emerald-900 text-white border-emerald-900'
                  : 'bg-white text-slate-700 border-emerald-900/15 hover:bg-emerald-50'
              }`}
            >
              {t(cat.label, language)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Interactive Quiz Card */}
        <div className="lg:col-span-8 bg-white border border-emerald-900/12 rounded-xl p-6 sm:p-8">
          {!isFinished && currentQuestion ? (
            <div className="space-y-6">
              {/* Progress Bar & Tally */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm text-slate-600">
                  <span>
                    {t(UI_TEXT.quiz.questionOf, language)}{' '}
                    <span className="font-mono-num font-semibold text-slate-950">
                      {currentIndex + 1}
                    </span>{' '}
                    {t(UI_TEXT.quiz.ofLabel, language)}{' '}
                    <span className="font-mono-num font-semibold text-slate-950">
                      {activeQuestions.length}
                    </span>{' '}
                    · {t(currentQuestion.categoryLabel, language)}
                  </span>
                  <span className="font-mono-num font-semibold text-emerald-900">
                    {t(UI_TEXT.quiz.currentScore, language)}: {score}/
                    {activeQuestions.length}
                  </span>
                </div>

                <div className="w-full h-2 bg-emerald-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-800 transition-transform duration-200 origin-left"
                    style={{
                      width: `${
                        ((currentIndex + (selectedOption !== null ? 1 : 0)) /
                          activeQuestions.length) *
                        100
                      }%`,
                    }}
                  />
                </div>
              </div>

              {/* Question Prompt */}
              <h2 className="text-lg sm:text-xl font-bold text-slate-950 leading-snug">
                {t(currentQuestion.question, language)}
              </h2>

              {/* Answer Options */}
              <div className="space-y-3">
                {currentQuestion.options.map((opt, idx) => {
                  const hasAnswered = selectedOption !== null;
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQuestion.correctIndex;

                  let buttonStyle =
                    'bg-white border-emerald-900/15 text-slate-800 hover:bg-emerald-50/70 hover:border-emerald-800/30';

                  if (hasAnswered) {
                    if (isCorrect) {
                      buttonStyle =
                        'bg-emerald-50 border-emerald-700 text-emerald-950 font-semibold';
                    } else if (isSelected && !isCorrect) {
                      buttonStyle =
                        'bg-red-50 border-red-400 text-red-950';
                    } else {
                      buttonStyle =
                        'bg-slate-50 border-slate-200 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-3 min-h-[52px] ${buttonStyle}`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="font-mono-num text-xs font-bold px-2 py-0.5 rounded bg-emerald-900/10 text-emerald-900 mt-0.5 shrink-0">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="text-sm sm:text-base leading-snug">
                          {t(opt, language)}
                        </span>
                      </div>

                      {hasAnswered && isCorrect && (
                        <CheckCircle2
                          className="w-5 h-5 text-emerald-700 shrink-0"
                          aria-label={t(UI_TEXT.quiz.correctBadge, language)}
                        />
                      )}
                      {hasAnswered && isSelected && !isCorrect && (
                        <XCircle
                          className="w-5 h-5 text-red-600 shrink-0"
                          aria-label={t(UI_TEXT.quiz.wrongBadge, language)}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Instant Explanation Box */}
              {selectedOption !== null && (
                <div
                  className={`p-4 sm:p-5 rounded-xl border space-y-2 ${
                    selectedOption === currentQuestion.correctIndex
                      ? 'bg-emerald-50 border-emerald-700/25'
                      : 'bg-amber-50 border-amber-700/25'
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-bold">
                    {selectedOption === currentQuestion.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-800" aria-hidden="true" />
                        <span className="text-emerald-950">
                          {t(UI_TEXT.quiz.correctBadge, language)}
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-amber-800" aria-hidden="true" />
                        <span className="text-amber-950">
                          {t(UI_TEXT.quiz.wrongBadge, language)}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    {t(currentQuestion.explanation, language)}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors min-h-[42px]"
                    >
                      <span>
                        {currentIndex + 1 < activeQuestions.length
                          ? t(UI_TEXT.quiz.nextQuestion, language)
                          : t(UI_TEXT.quiz.finishQuiz, language)}
                      </span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Final Result View */
            <div className="py-6 text-center space-y-5 max-w-md mx-auto">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-900 flex items-center justify-center mx-auto">
                <Award className="w-7 h-7" aria-hidden="true" />
              </div>

              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-slate-950">
                  {t(UI_TEXT.quiz.summaryTitle, language)}
                </h2>
                <p className="text-4xl font-bold text-emerald-900 font-mono-num pt-2">
                  {score} / {activeQuestions.length}{' '}
                  <span className="text-xl text-slate-600">({percentage}%)</span>
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {percentage >= 70
                  ? t(UI_TEXT.quiz.summaryGood, language)
                  : t(UI_TEXT.quiz.summaryPractice, language)}
              </p>

              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors min-h-[44px]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{t(UI_TEXT.quiz.restartQuiz, language)}</span>
              </button>
            </div>
          )}
        </div>

        {/* Recent Attempts History Sidebar */}
        <aside className="lg:col-span-4 bg-white border border-emerald-900/12 rounded-xl p-6 space-y-4">
          <h3 className="text-base font-bold text-slate-950">
            {t(UI_TEXT.quiz.pastAttempts, language)}
          </h3>

          {quizAttempts.length === 0 ? (
            <p className="text-sm text-slate-600 leading-relaxed">
              {t(UI_TEXT.quiz.noAttempts, language)}
            </p>
          ) : (
            <div className="divide-y divide-emerald-900/10">
              {quizAttempts.slice(0, 6).map((attempt) => {
                const pct = Math.round((attempt.score / attempt.total) * 100);
                return (
                  <div
                    key={attempt.id}
                    className="py-3 flex items-center justify-between gap-3"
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
        </aside>
      </div>
    </div>
  );
}
