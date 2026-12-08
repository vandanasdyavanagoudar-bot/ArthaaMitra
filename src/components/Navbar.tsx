import { useState } from 'react';
import { Menu, X, Languages } from 'lucide-react';
import { ActivePage, Language } from '../types';
import { UI_TEXT, t } from '../data/translations';

interface NavbarProps {
  activePage: ActivePage;
  language: Language;
  onNavigate: (page: ActivePage) => void;
  onSelectLanguage: (lang: Language) => void;
}

const LANGUAGE_OPTIONS: { id: Language; label: string; shortLabel: string; nativeTitle: string }[] = [
  { id: 'en', label: 'English', shortLabel: 'EN', nativeTitle: 'English' },
  { id: 'kn', label: 'ಕನ್ನಡ', shortLabel: 'ಕನ್ನಡ', nativeTitle: 'Kannada' },
  { id: 'hi', label: 'हिन्दी', shortLabel: 'हिन्दी', nativeTitle: 'Hindi' },
];

export function Navbar({
  activePage,
  language,
  onNavigate,
  onSelectLanguage,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isLearnGroup =
    activePage === 'education' || activePage === 'quiz';
  const isToolsGroup = activePage === 'calculators' || activePage === 'budget';
  const isSchemesSafetyGroup = activePage === 'schemes' || activePage === 'safety';

  const navItems: {
    id: ActivePage;
    label: string;
    isActive: boolean;
  }[] = [
    {
      id: 'home',
      label: t(UI_TEXT.nav.home, language),
      isActive: activePage === 'home',
    },
    {
      id: 'education',
      label: t(UI_TEXT.nav.learn, language),
      isActive: isLearnGroup,
    },
    {
      id: 'calculators',
      label: t(UI_TEXT.nav.tools, language),
      isActive: isToolsGroup,
    },
    {
      id: 'schemes',
      label: t(UI_TEXT.nav.schemesSafety, language),
      isActive: isSchemesSafetyGroup,
    },
    {
      id: 'dashboard',
      label: t(UI_TEXT.nav.progress, language),
      isActive: activePage === 'dashboard',
    },
  ];

  const handleNavClick = (page: ActivePage) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-emerald-900/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="text-lg sm:text-xl font-bold tracking-tight text-emerald-950 hover:text-emerald-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 rounded"
        >
          {t(UI_TEXT.brandName, language)}
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-4 lg:gap-6"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 rounded ${
                item.isActive
                  ? 'text-emerald-900 font-semibold'
                  : 'text-slate-600 hover:text-emerald-900'
              }`}
            >
              {item.label}
              {item.isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-emerald-800 rounded-full"
                />
              )}
            </button>
          ))}
        </nav>

        {/* Zone 3: Language Selector (English / Kannada / Hindi) + Mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label={t(UI_TEXT.languageToggle.ariaLabel, language)}
            className="inline-flex items-center gap-0.5 p-1 bg-emerald-50 border border-emerald-900/15 rounded-lg shrink-0"
          >
            <Languages
              className="w-4 h-4 text-emerald-900 ml-1.5 mr-1 hidden sm:block shrink-0"
              aria-hidden="true"
            />
            {LANGUAGE_OPTIONS.map((opt) => {
              const isSelected = language === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectLanguage(opt.id)}
                  aria-pressed={isSelected}
                  lang={opt.id}
                  title={opt.nativeTitle}
                  className={`px-2 sm:px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[32px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-700 ${
                    isSelected
                      ? 'bg-emerald-900 text-white shadow-xs'
                      : 'text-emerald-950 hover:bg-emerald-100/80'
                  }`}
                >
                  <span className="hidden sm:inline">{opt.label}</span>
                  <span className="sm:hidden">{opt.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-emerald-950 hover:bg-emerald-50 border border-emerald-900/15 focus-visible:outline-2 focus-visible:outline-emerald-700"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-emerald-900/10 bg-white px-4 py-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                item.isActive
                  ? 'bg-emerald-50 text-emerald-950 font-semibold'
                  : 'text-slate-700 hover:bg-emerald-50/60'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 mt-2 border-t border-emerald-900/10 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleNavClick('quiz')}
              className="px-3 py-2.5 text-xs font-medium text-emerald-900 bg-emerald-50 rounded-lg text-left"
            >
              {t(UI_TEXT.subnav.quiz, language)}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('budget')}
              className="px-3 py-2.5 text-xs font-medium text-emerald-900 bg-emerald-50 rounded-lg text-left"
            >
              {t(UI_TEXT.subnav.budget, language)}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('safety')}
              className="px-3 py-2.5 text-xs font-medium text-emerald-900 bg-emerald-50 rounded-lg text-left"
            >
              {t(UI_TEXT.subnav.safety, language)}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('schemes')}
              className="px-3 py-2.5 text-xs font-medium text-emerald-900 bg-emerald-50 rounded-lg text-left"
            >
              {t(UI_TEXT.subnav.schemes, language)}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
