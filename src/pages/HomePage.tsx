import {
  ArrowRight,
  BookOpen,
  Calculator,
  HelpCircle,
  Landmark,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { ActivePage, Language, UserProgress } from '../types';
import { ALL_LEARNING_TOPICS } from '../data/educationTopics';
import { UI_TEXT, t } from '../data/translations';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  language: Language;
  progress: UserProgress;
  onNavigate: (page: ActivePage) => void;
}

export function HomePage({ language, progress, onNavigate }: HomePageProps) {
  const moduleCards: {
    id: ActivePage;
    icon: typeof BookOpen;
    meta: string;
    title: string;
    desc: string;
    action: string;
    image?: string;
    imageAlt?: string;
  }[] = [
    {
      id: 'education',
      icon: BookOpen,
      meta: t(UI_TEXT.home.cards.education.meta, language),
      title: t(UI_TEXT.home.cards.education.title, language),
      desc: t(UI_TEXT.home.cards.education.desc, language),
      action: t(UI_TEXT.home.cards.education.action, language),
      image: '/src/assets/images/edu_rural_banking_1795530997959.jpg',
      imageAlt:
        'Rural banking correspondent explaining passbook and debit card to a village resident',
    },
    {
      id: 'quiz',
      icon: HelpCircle,
      meta: t(UI_TEXT.home.cards.quiz.meta, language),
      title: t(UI_TEXT.home.cards.quiz.title, language),
      desc: t(UI_TEXT.home.cards.quiz.desc, language),
      action: t(UI_TEXT.home.cards.quiz.action, language),
    },
    {
      id: 'calculators',
      icon: Calculator,
      meta: t(UI_TEXT.home.cards.calculators.meta, language),
      title: t(UI_TEXT.home.cards.calculators.title, language),
      desc: t(UI_TEXT.home.cards.calculators.desc, language),
      action: t(UI_TEXT.home.cards.calculators.action, language),
    },
    {
      id: 'budget',
      icon: Wallet,
      meta: t(UI_TEXT.home.cards.budget.meta, language),
      title: t(UI_TEXT.home.cards.budget.title, language),
      desc: t(UI_TEXT.home.cards.budget.desc, language),
      action: t(UI_TEXT.home.cards.budget.action, language),
    },
    {
      id: 'schemes',
      icon: Landmark,
      meta: t(UI_TEXT.home.cards.schemes.meta, language),
      title: t(UI_TEXT.home.cards.schemes.title, language),
      desc: t(UI_TEXT.home.cards.schemes.desc, language),
      action: t(UI_TEXT.home.cards.schemes.action, language),
      image: '/src/assets/images/schemes_community_growth_1795530998739.jpg',
      imageAlt:
        'Green farmlands and local rural cooperative service center in Karnataka',
    },
    {
      id: 'safety',
      icon: ShieldCheck,
      meta: t(UI_TEXT.home.cards.safety.meta, language),
      title: t(UI_TEXT.home.cards.safety.title, language),
      desc: t(UI_TEXT.home.cards.safety.desc, language),
      action: t(UI_TEXT.home.cards.safety.action, language),
      image: '/src/assets/images/safety_upi_awareness_1795530998186.jpg',
      imageAlt:
        'Student and local vendor completing a safe digital UPI QR payment',
    },
  ];

  const completedSet = new Set(progress.completedTopicIds);
  const totalLessons = ALL_LEARNING_TOPICS.length;
  const completedCount = ALL_LEARNING_TOPICS.filter((topic) =>
    completedSet.has(topic.id)
  ).length;
  const completedPct =
    totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white border-b border-emerald-900/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs sm:text-sm font-medium text-emerald-800">
                {t(UI_TEXT.home.kicker, language)}
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-slate-950 leading-[1.16] text-balance">
                {t(UI_TEXT.home.heroTitle, language)}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {t(UI_TEXT.home.heroSubtitle, language)}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('education')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-900 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  <span>{t(UI_TEXT.home.primaryCta, language)}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('budget')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-emerald-950 bg-emerald-50 hover:bg-emerald-100 border border-emerald-900/15 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                >
                  <span>{t(UI_TEXT.home.secondaryCta, language)}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-xl overflow-hidden border border-emerald-900/10 bg-emerald-50 min-h-[260px] lg:min-h-[360px]">
                <SafeImage
                  src="/src/assets/images/hero_arthamitra_learning_1795530996630.jpg"
                  alt="Indian student and rural farmer reviewing household savings notebook and chart"
                  className="w-full h-full object-cover"
                  fallbackLabel={t(UI_TEXT.brandName, language)}
                />
              </div>
            </div>
          </div>

          {/* 4-column full-width strip below hero split */}
          <div className="mt-10 pt-8 border-t border-emerald-900/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {UI_TEXT.home.stats.map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-2xl sm:text-3xl font-bold text-emerald-900 font-mono-num">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-600">
                  {t(stat.label, language)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Modules Directory */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-2xl space-y-2 mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
            {t(UI_TEXT.home.modulesHeading, language)}
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            {t(UI_TEXT.home.modulesSubheading, language)}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {moduleCards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.id}
                className="bg-white border border-emerald-900/12 rounded-xl overflow-hidden flex flex-col justify-between hover:border-emerald-800/30 transition-colors"
              >
                <div>
                  {card.image && (
                    <div className="aspect-[4/3] w-full bg-emerald-50 overflow-hidden border-b border-emerald-900/10">
                      <SafeImage
                        src={card.image}
                        alt={card.imageAlt || card.title}
                        className="w-full h-full object-cover"
                        fallbackLabel={card.title}
                      />
                    </div>
                  )}

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-medium text-emerald-800">
                        {card.meta}
                      </p>
                      <Icon
                        className="w-5 h-5 text-emerald-800 shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="text-lg font-bold text-slate-950 leading-snug">
                      {card.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(card.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900 hover:text-emerald-700 transition-colors min-h-[40px] focus-visible:outline-2 focus-visible:outline-emerald-700 rounded"
                  >
                    <span>{card.action}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Progress & Community Spotlight Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-6">
        <div className="bg-emerald-900 text-white rounded-xl p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-medium text-emerald-200 font-mono-num">
              {completedCount} / {totalLessons} ({completedPct}%) ·{' '}
              {t(UI_TEXT.dashboard.lessonsCompleted, language)}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              {t(UI_TEXT.home.spotlightSchemes.heading, language)}
            </h2>
            <p className="text-sm sm:text-base text-emerald-100 leading-relaxed">
              {t(UI_TEXT.home.spotlightSchemes.body, language)}
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-emerald-950 bg-white hover:bg-emerald-50 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>{t(UI_TEXT.home.spotlightSchemes.cta, language)}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
