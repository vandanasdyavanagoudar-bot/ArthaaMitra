import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { Language, LearningCategory, QuizAttempt } from '../types';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import { UI_TEXT, t } from '../data/translations';

interface CategoryQuizPanelProps {
  language: Language;
  category: LearningCategory;
  onBack: () => void;
  onRecordAttempt: (attempt: QuizAttempt) => void;
  onOpenFullQuiz: (categoryId: string) => void;
}

export function CategoryQuizPanel({
  language,
  category,
  onBack,
  onRecordAttempt,
  onOpenFullQuiz,
}: CategoryQuizPanelProps) {
  const questions = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => q.categoryId === category.id),
    [category.id]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQuestion = questions[currentIndex];
  const selectedOption = currentQuestion
    ? selectedAnswers[currentQuestion.id] ?? null
    : null;

  const score = useMemo(() => {
    return questions.reduce((acc, q) => {
      return selectedAnswers[q.id] === q.correctIndex ? acc + 1 : acc;
    }, 0);
  }, [questions, selectedAnswers]);

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion || selectedOption !== null) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      onRecordAttempt({
        id: `cat-quiz-${Date.now()}`,
        categoryId: category.id,
        categoryLabel: category.title,
        score,
        total: questions.length,
        dateIso: new Date().toISOString(),
      });
      setIsCompleted(true);
    }
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setIsCompleted(false);
  };

  const percentage =
    questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-emerald-950 bg-white hover:bg-emerald-50 border border-emerald-900/15 rounded-lg transition-colors min-h-[40px]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t(UI_TEXT.education.backToCategories, language)}</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenFullQuiz(category.id)}
          className="text-xs sm:text-sm font-semibold text-emerald-900 hover:underline underline-offset-4"
        >
          {t(UI_TEXT.education.fullQuizLink, language)} →
        </button>
      </div>

      {/* Category Quiz Card */}
      <div className="bg-white border border-emerald-900/12 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="border-b border-emerald-900/10 pb-5 space-y-1.5">
          <p className="text-xs font-medium text-emerald-800">
            {category.orderLabel}. {t(category.title, language)} ·{' '}
            {t(UI_TEXT.education.quizSectionTitle, language)}
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
            {t(category.title, language)}
          </h2>
          <p className="text-sm text-slate-600">
            {t(UI_TEXT.education.quizSectionDesc, language)}
          </p>
        </div>

        {!isCompleted && currentQuestion ? (
          <div className="space-y-6">
            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs sm:text-sm text-slate-600">
                <span>
                  {t(UI_TEXT.quiz.questionOf, language)}{' '}
                  <strong className="font-mono-num text-slate-950">
                    {currentIndex + 1}
                  </strong>{' '}
                  {t(UI_TEXT.quiz.ofLabel, language)}{' '}
                  <strong className="font-mono-num text-slate-950">
                    {questions.length}
                  </strong>
                </span>
                <span className="font-mono-num font-semibold text-emerald-900">
                  {t(UI_TEXT.quiz.currentScore, language)}: {score}/{questions.length}
                </span>
              </div>

              <div className="w-full h-2 bg-emerald-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-800 transition-all duration-200"
                  style={{
                    width: `${
                      ((currentIndex + (selectedOption !== null ? 1 : 0)) /
                        questions.length) *
                      100
                    }%`,
                  }}
                />
              </div>
            </div>

            {/* Question */}
            <h3 className="text-lg font-bold text-slate-950 leading-snug">
              {t(currentQuestion.question, language)}
            </h3>

            {/* Options */}
            <div className="space-y-3">
              {currentQuestion.options.map((opt, idx) => {
                const hasAnswered = selectedOption !== null;
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctIndex;

                let optionClass =
                  'bg-white border-emerald-900/15 text-slate-800 hover:bg-emerald-50/70 hover:border-emerald-800/30';

                if (hasAnswered) {
                  if (isCorrect) {
                    optionClass =
                      'bg-emerald-50 border-emerald-700 text-emerald-950 font-semibold';
                  } else if (isSelected && !isCorrect) {
                    optionClass = 'bg-red-50 border-red-400 text-red-950';
                  } else {
                    optionClass = 'bg-slate-50 border-slate-200 text-slate-500';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={hasAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-3 min-h-[50px] ${optionClass}`}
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

            {/* Explanation */}
            {selectedOption !== null && (
              <div
                className={`p-4 sm:p-5 rounded-xl border space-y-3 ${
                  selectedOption === currentQuestion.correctIndex
                    ? 'bg-emerald-50 border-emerald-700/25'
                    : 'bg-amber-50 border-amber-700/25'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-bold">
                  {selectedOption === currentQuestion.correctIndex ? (
                    <>
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-800"
                        aria-hidden="true"
                      />
                      <span className="text-emerald-950">
                        {t(UI_TEXT.quiz.correctBadge, language)}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle
                        className="w-4 h-4 text-amber-800"
                        aria-hidden="true"
                      />
                      <span className="text-amber-950">
                        {t(UI_TEXT.quiz.wrongBadge, language)}
                      </span>
                    </>
                  )}
                </div>

                <p className="text-sm text-slate-800 leading-relaxed">
                  {t(currentQuestion.explanation, language)}
                </p>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors min-h-[42px]"
                >
                  <span>
                    {currentIndex + 1 < questions.length
                      ? t(UI_TEXT.quiz.nextQuestion, language)
                      : t(UI_TEXT.quiz.finishQuiz, language)}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Summary + Answer Review */
          <div className="space-y-6">
            <div className="p-6 rounded-xl bg-emerald-50/80 border border-emerald-900/15 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-900 text-white flex items-center justify-center mx-auto">
                <Award className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-slate-950">
                {t(UI_TEXT.quiz.summaryTitle, language)}
              </h3>
              <p className="text-3xl font-bold text-emerald-900 font-mono-num">
                {score} / {questions.length}{' '}
                <span className="text-lg text-slate-600">({percentage}%)</span>
              </p>
              <p className="text-sm text-slate-700 max-w-lg mx-auto">
                {percentage >= 70
                  ? t(UI_TEXT.quiz.summaryGood, language)
                  : t(UI_TEXT.quiz.summaryPractice, language)}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors min-h-[42px]"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>{t(UI_TEXT.education.retakeCategoryQuiz, language)}</span>
                </button>
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-emerald-950 bg-white hover:bg-emerald-50 border border-emerald-900/15 rounded-lg transition-colors min-h-[42px]"
                >
                  <span>{t(UI_TEXT.education.backToCategories, language)}</span>
                </button>
              </div>
            </div>

            {/* Complete Answer & Explanation Review */}
            <div className="space-y-3">
              {questions.map((q, idx) => {
                const chosen = selectedAnswers[q.id];
                const isRight = chosen === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="p-4 rounded-xl border border-emerald-900/12 bg-white space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-bold text-slate-950">
                        {idx + 1}. {t(q.question, language)}
                      </p>
                      <span
                        className={`text-xs font-semibold shrink-0 ${
                          isRight ? 'text-emerald-800' : 'text-amber-800'
                        }`}
                      >
                        {isRight
                          ? t(UI_TEXT.quiz.correctBadge, language)
                          : t(UI_TEXT.quiz.wrongBadge, language)}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-emerald-900">
                      {t(q.options[q.correctIndex], language)}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {t(q.explanation, language)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
