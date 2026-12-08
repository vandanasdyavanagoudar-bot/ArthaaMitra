import { useState } from 'react';
import {
  AlertOctagon,
  CheckCircle2,
  PhoneCall,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { Language } from '../types';
import { SAFETY_RULES, SAFETY_SCENARIOS } from '../data/safetyScenarios';
import { UI_TEXT, t } from '../data/translations';
import { SafeImage } from '../components/SafeImage';

interface SafetyPageProps {
  language: Language;
  completedScenarioIds: string[];
  onCompleteScenario: (scenarioId: string) => void;
  onResetScenarios: () => void;
}

export function SafetyPage({
  language,
  completedScenarioIds,
  onCompleteScenario,
  onResetScenarios,
}: SafetyPageProps) {
  // Track user's answers in current session: scenarioId -> user's choice ('safe' | 'scam')
  const [answers, setAnswers] = useState<Record<string, 'safe' | 'scam'>>({});

  const handleChoice = (scenarioId: string, choice: 'safe' | 'scam') => {
    setAnswers((prev) => ({ ...prev, [scenarioId]: choice }));
    onCompleteScenario(scenarioId);
  };

  const handleReset = () => {
    setAnswers({});
    onResetScenarios();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      {/* Header + Emergency 1930 Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch border-b border-emerald-900/10 pb-8">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-3">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
            {t(UI_TEXT.safety.heading, language)}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t(UI_TEXT.safety.subheading, language)}
          </p>

          <div className="mt-2 p-5 rounded-xl bg-amber-50 border border-amber-700/25 space-y-2">
            <div className="flex items-center gap-2 text-amber-950 font-bold text-sm sm:text-base">
              <PhoneCall className="w-4 h-4 text-amber-800 shrink-0" aria-hidden="true" />
              <span>{t(UI_TEXT.safety.emergencyTitle, language)}</span>
            </div>
            <p className="text-sm text-amber-900 leading-relaxed">
              {t(UI_TEXT.safety.emergencyBody, language)}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 flex">
          <div className="w-full rounded-xl overflow-hidden border border-emerald-900/12 bg-emerald-50 min-h-[220px]">
            <SafeImage
              src="/src/assets/images/safety_upi_awareness_1795530998186.jpg"
              alt="Shopkeeper and student completing a verified safe UPI QR code transaction"
              className="w-full h-full object-cover"
              fallbackLabel={t(UI_TEXT.safety.heading, language)}
            />
          </div>
        </div>
      </div>

      {/* Essential Safety Rules */}
      <section className="space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
          {t(UI_TEXT.safety.goldenRulesTitle, language)}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SAFETY_RULES.map((rule) => (
            <article
              key={rule.id}
              className="bg-white border border-emerald-900/12 rounded-xl p-6 space-y-4"
            >
              <h3 className="text-base font-bold text-slate-950">
                {t(rule.title, language)}
              </h3>

              <div className="p-3.5 rounded-lg bg-emerald-50/80 border border-emerald-800/15 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-800" aria-hidden="true" />
                  <span>{t(UI_TEXT.safety.doLabel, language)}</span>
                </div>
                <p className="text-sm text-slate-800 leading-relaxed">
                  {t(rule.doItem, language)}
                </p>
              </div>

              <div className="p-3.5 rounded-lg bg-red-50/70 border border-red-800/15 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-red-900">
                  <AlertOctagon className="w-4 h-4 text-red-700" aria-hidden="true" />
                  <span>{t(UI_TEXT.safety.dontLabel, language)}</span>
                </div>
                <p className="text-sm text-slate-800 leading-relaxed">
                  {t(rule.dontItem, language)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Scam Spotter Simulator */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-950">
              {t(UI_TEXT.safety.simulatorTitle, language)}
            </h2>
            <p className="text-sm text-slate-600">
              {t(UI_TEXT.safety.simulatorSubtitle, language)}{' '}
              <span className="font-mono-num font-semibold text-emerald-900">
                ({completedScenarioIds.length}/{SAFETY_SCENARIOS.length})
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-emerald-950 bg-white hover:bg-emerald-50 border border-emerald-900/15 rounded-lg transition-colors self-start whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{t(UI_TEXT.safety.resetScenarios, language)}</span>
          </button>
        </div>

        <div className="space-y-4">
          {SAFETY_SCENARIOS.map((scenario, idx) => {
            const userChoice = answers[scenario.id];
            const hasAnswered = userChoice !== undefined;
            const isCorrect =
              hasAnswered &&
              ((scenario.isScam && userChoice === 'scam') ||
                (!scenario.isScam && userChoice === 'safe'));

            return (
              <article
                key={scenario.id}
                className="bg-white border border-emerald-900/12 rounded-xl p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium text-emerald-800">
                    0{idx + 1}. {t(scenario.channel, language)} ·{' '}
                    {t(scenario.sender, language)}
                  </p>
                  {completedScenarioIds.includes(scenario.id) && !hasAnswered && (
                    <span className="text-xs font-medium text-emerald-800">
                      {t(UI_TEXT.education.completedLabel, language)}
                    </span>
                  )}
                </div>

                <p className="text-sm sm:text-base text-slate-900 bg-slate-50 border border-slate-200/80 rounded-lg p-4 leading-relaxed">
                  {t(scenario.message, language)}
                </p>

                {!hasAnswered ? (
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => handleChoice(scenario.id, 'safe')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-emerald-950 bg-emerald-50 hover:bg-emerald-100 border border-emerald-800/20 rounded-lg transition-colors min-h-[42px]"
                    >
                      <ShieldCheck className="w-4 h-4 text-emerald-800" aria-hidden="true" />
                      <span>{t(UI_TEXT.safety.btnSafe, language)}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleChoice(scenario.id, 'scam')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-red-950 bg-red-50 hover:bg-red-100 border border-red-800/20 rounded-lg transition-colors min-h-[42px]"
                    >
                      <ShieldAlert className="w-4 h-4 text-red-700" aria-hidden="true" />
                      <span>{t(UI_TEXT.safety.btnScam, language)}</span>
                    </button>
                  </div>
                ) : (
                  <div
                    className={`p-4 rounded-xl border space-y-1.5 ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-700/25'
                        : 'bg-amber-50 border-amber-700/25'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-bold">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-800" aria-hidden="true" />
                          <span className="text-emerald-950">
                            {t(UI_TEXT.safety.correctChoice, language)}
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-amber-800" aria-hidden="true" />
                          <span className="text-amber-950">
                            {t(UI_TEXT.safety.wrongChoice, language)}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      {t(scenario.explanation, language)}
                    </p>
                    <p className="text-xs font-semibold text-emerald-950 pt-1">
                      {t(scenario.actionTip, language)}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
