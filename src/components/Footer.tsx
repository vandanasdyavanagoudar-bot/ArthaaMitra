import { ActivePage, Language } from '../types';
import { UI_TEXT, t } from '../data/translations';

interface FooterProps {
  language: Language;
  onNavigate: (page: ActivePage) => void;
}

export function Footer({ language, onNavigate }: FooterProps) {
  const links: { id: ActivePage; label: string }[] = [
    { id: 'education', label: t(UI_TEXT.subnav.education, language) },
    { id: 'quiz', label: t(UI_TEXT.subnav.quiz, language) },
    { id: 'calculators', label: t(UI_TEXT.subnav.calculators, language) },
    { id: 'budget', label: t(UI_TEXT.subnav.budget, language) },
    { id: 'schemes', label: t(UI_TEXT.subnav.schemes, language) },
    { id: 'safety', label: t(UI_TEXT.subnav.safety, language) },
    { id: 'dashboard', label: t(UI_TEXT.nav.progress, language) },
  ];

  return (
    <footer className="bg-emerald-950 text-emerald-50 mt-16 border-t border-emerald-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 space-y-3">
          <div className="text-xl font-bold tracking-tight text-white">
            {t(UI_TEXT.brandName, language)}
          </div>
          <p className="text-sm text-emerald-200/90 leading-relaxed max-w-md">
            {t(UI_TEXT.footer.tagline, language)}
          </p>
        </div>

        <div className="md:col-span-4 space-y-3">
          <h3 className="text-sm font-semibold text-white">
            {t(UI_TEXT.footer.quickLinks, language)}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
            {links.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => {
                  onNavigate(link.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-left text-sm text-emerald-200 hover:text-white hover:underline underline-offset-4 transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h3 className="text-sm font-semibold text-white">
            {t(UI_TEXT.footer.helplineTitle, language)}
          </h3>
          <div className="space-y-2 text-sm text-emerald-100">
            <p className="font-mono-num font-medium">
              {t(UI_TEXT.footer.helplineCyber, language)}
            </p>
            <p className="font-mono-num font-medium">
              {t(UI_TEXT.footer.helplineRbi, language)}
            </p>
          </div>
          <p className="text-xs text-emerald-300/80 leading-relaxed pt-1">
            {t(UI_TEXT.footer.helplineNote, language)}
          </p>
        </div>
      </div>

      <div className="border-t border-emerald-900/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-emerald-300/80">
          <span>
            {t(UI_TEXT.brandName, language)} · {t(UI_TEXT.brandSubtitle, language)}
          </span>
          <span>INR (₹) · English, ಕನ್ನಡ &amp; हिन्दी</span>
        </div>
      </div>
    </footer>
  );
}
