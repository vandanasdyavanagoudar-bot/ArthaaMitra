import { ActivePage, Language } from '../types';
import { UI_TEXT, t } from '../data/translations';

interface SectionSubnavProps {
  activePage: ActivePage;
  language: Language;
  onNavigate: (page: ActivePage) => void;
}

export function SectionSubnav({
  activePage,
  language,
  onNavigate,
}: SectionSubnavProps) {
  let tabs: { id: ActivePage; label: string }[] = [];

  if (activePage === 'education' || activePage === 'quiz') {
    tabs = [
      { id: 'education', label: t(UI_TEXT.subnav.education, language) },
      { id: 'quiz', label: t(UI_TEXT.subnav.quiz, language) },
    ];
  } else if (activePage === 'calculators' || activePage === 'budget') {
    tabs = [
      { id: 'calculators', label: t(UI_TEXT.subnav.calculators, language) },
      { id: 'budget', label: t(UI_TEXT.subnav.budget, language) },
    ];
  } else if (activePage === 'schemes' || activePage === 'safety') {
    tabs = [
      { id: 'schemes', label: t(UI_TEXT.subnav.schemes, language) },
      { id: 'safety', label: t(UI_TEXT.subnav.safety, language) },
    ];
  }

  if (tabs.length === 0) return null;

  return (
    <div className="bg-emerald-50/70 border-b border-emerald-900/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto">
        <div className="inline-flex items-center gap-1 p-1 bg-white border border-emerald-900/10 rounded-lg">
          {tabs.map((tab) => {
            const isActive = activePage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-2 focus-visible:outline-emerald-700 ${
                  isActive
                    ? 'bg-emerald-900 text-white'
                    : 'text-slate-700 hover:text-emerald-950 hover:bg-emerald-50'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
