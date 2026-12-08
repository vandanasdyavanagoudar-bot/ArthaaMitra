import { useEffect, useState } from 'react';
import { ActivePage, ExpenseItem, Language, QuizAttempt, UserProgress } from './types';
import {
  DEFAULT_MONTHLY_INCOME,
  SAMPLE_EXPENSES,
} from './data/sampleBudget';
import {
  DEFAULT_PROGRESS,
  loadBudget,
  loadLanguage,
  loadProgress,
  saveBudget,
  saveLanguage,
  saveProgress,
} from './utils/formatters';
import { ALL_LEARNING_TOPICS } from './data/educationTopics';
import { Navbar } from './components/Navbar';
import { SectionSubnav } from './components/SectionSubnav';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { EducationPage } from './pages/EducationPage';
import { QuizPage } from './pages/QuizPage';
import { CalculatorsPage } from './pages/CalculatorsPage';
import { BudgetPage } from './pages/BudgetPage';
import { SchemesPage } from './pages/SchemesPage';
import { SafetyPage } from './pages/SafetyPage';
import { DashboardPage } from './pages/DashboardPage';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => loadLanguage());
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [quizInitialCategory, setQuizInitialCategory] = useState<string>('all');

  const [progress, setProgress] = useState<UserProgress>(() =>
    loadProgress(ALL_LEARNING_TOPICS.map((item) => item.id))
  );
  const [budgetState, setBudgetState] = useState(() =>
    loadBudget(DEFAULT_MONTHLY_INCOME, SAMPLE_EXPENSES)
  );

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveBudget(budgetState);
  }, [budgetState]);

  useEffect(() => {
    saveLanguage(language);
    document.documentElement.lang = language;
  }, [language]);

  const handleNavigate = (page: ActivePage) => {
    if (page === 'quiz') {
      setQuizInitialCategory('all');
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLanguage = (lang: Language) => {
    setLanguage(lang);
  };

  const handleCompleteTopic = (topicId: string) => {
    setProgress((prev) => {
      if (prev.completedTopicIds.includes(topicId)) {
        return prev;
      }
      return {
        ...prev,
        completedTopicIds: Array.from(new Set([...prev.completedTopicIds, topicId])),
      };
    });
  };

  const handleToggleTopicComplete = (topicId: string) => {
    setProgress((prev) => {
      const exists = prev.completedTopicIds.includes(topicId);
      const completedTopicIds = exists
        ? prev.completedTopicIds.filter((id) => id !== topicId)
        : Array.from(new Set([...prev.completedTopicIds, topicId]));
      return { ...prev, completedTopicIds };
    });
  };

  const handleStartTopicQuiz = (categoryId: string) => {
    setQuizInitialCategory(categoryId);
    setActivePage('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordQuizAttempt = (attempt: QuizAttempt) => {
    setProgress((prev) => ({
      ...prev,
      quizAttempts: [attempt, ...prev.quizAttempts].slice(0, 20),
    }));
  };

  const handleCompleteScenario = (scenarioId: string) => {
    setProgress((prev) => {
      if (prev.completedScenarioIds.includes(scenarioId)) return prev;
      return {
        ...prev,
        completedScenarioIds: [...prev.completedScenarioIds, scenarioId],
      };
    });
  };

  const handleResetScenarios = () => {
    setProgress((prev) => ({ ...prev, completedScenarioIds: [] }));
  };

  const handleToggleSaveScheme = (schemeId: string) => {
    setProgress((prev) => {
      const exists = prev.savedSchemeIds.includes(schemeId);
      const savedSchemeIds = exists
        ? prev.savedSchemeIds.filter((id) => id !== schemeId)
        : [...prev.savedSchemeIds, schemeId];
      return { ...prev, savedSchemeIds };
    });
  };

  const handleResetProgress = () => {
    setProgress({
      completedTopicIds: [],
      quizAttempts: [],
      completedScenarioIds: [],
      savedSchemeIds: [],
    });
  };

  const handleUpdateIncome = (monthlyIncome: number) => {
    setBudgetState((prev) => ({ ...prev, monthlyIncome }));
  };

  const handleAddExpense = (item: Omit<ExpenseItem, 'id'>) => {
    const newItem: ExpenseItem = {
      ...item,
      id: `exp-${Date.now()}`,
    };
    setBudgetState((prev) => ({
      ...prev,
      expenses: [newItem, ...prev.expenses],
    }));
  };

  const handleDeleteExpense = (id: string) => {
    setBudgetState((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((item) => item.id !== id),
    }));
  };

  const handleResetSampleBudget = () => {
    setBudgetState({
      monthlyIncome: DEFAULT_MONTHLY_INCOME,
      expenses: SAMPLE_EXPENSES,
    });
  };

  // Keep DEFAULT_PROGRESS import referenced cleanly if user hasn't started
  void DEFAULT_PROGRESS;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAF8] text-slate-900">
      <Navbar
        activePage={activePage}
        language={language}
        onNavigate={handleNavigate}
        onSelectLanguage={handleSelectLanguage}
      />

      <SectionSubnav
        activePage={activePage}
        language={language}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            language={language}
            progress={progress}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'education' && (
          <EducationPage
            language={language}
            completedTopicIds={progress.completedTopicIds}
            onCompleteTopic={handleCompleteTopic}
            onToggleComplete={handleToggleTopicComplete}
            onRecordQuizAttempt={handleRecordQuizAttempt}
            onStartFullQuiz={handleStartTopicQuiz}
          />
        )}

        {activePage === 'quiz' && (
          <QuizPage
            key={quizInitialCategory}
            language={language}
            initialCategory={quizInitialCategory}
            quizAttempts={progress.quizAttempts}
            onRecordAttempt={handleRecordQuizAttempt}
          />
        )}

        {activePage === 'calculators' && (
          <CalculatorsPage language={language} />
        )}

        {activePage === 'budget' && (
          <BudgetPage
            language={language}
            monthlyIncome={budgetState.monthlyIncome}
            expenses={budgetState.expenses}
            onUpdateIncome={handleUpdateIncome}
            onAddExpense={handleAddExpense}
            onDeleteExpense={handleDeleteExpense}
            onResetSample={handleResetSampleBudget}
          />
        )}

        {activePage === 'schemes' && (
          <SchemesPage
            language={language}
            savedSchemeIds={progress.savedSchemeIds}
            onToggleSaveScheme={handleToggleSaveScheme}
          />
        )}

        {activePage === 'safety' && (
          <SafetyPage
            language={language}
            completedScenarioIds={progress.completedScenarioIds}
            onCompleteScenario={handleCompleteScenario}
            onResetScenarios={handleResetScenarios}
          />
        )}

        {activePage === 'dashboard' && (
          <DashboardPage
            language={language}
            progress={progress}
            monthlyIncome={budgetState.monthlyIncome}
            expenses={budgetState.expenses}
            onNavigate={handleNavigate}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      <Footer language={language} onNavigate={handleNavigate} />
    </div>
  );
}
