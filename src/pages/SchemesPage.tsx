import { useMemo, useState } from 'react';
import {
  Bookmark,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Search,
} from 'lucide-react';
import { Language, SchemeCategory } from '../types';
import { GOVERNMENT_SCHEMES } from '../data/schemesData';
import { UI_TEXT, t } from '../data/translations';

interface SchemesPageProps {
  language: Language;
  savedSchemeIds: string[];
  onToggleSaveScheme: (schemeId: string) => void;
}

function getSafeExternalUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function SchemesPage({
  language,
  savedSchemeIds,
  onToggleSaveScheme,
}: SchemesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | SchemeCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('pmjdy');

  const filteredSchemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GOVERNMENT_SCHEMES.filter((scheme) => {
      const catMatch =
        selectedCategory === 'all' || scheme.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        scheme.name.en.toLowerCase().includes(q) ||
        scheme.name.kn.toLowerCase().includes(q) ||
        scheme.name.hi.toLowerCase().includes(q) ||
        scheme.shortTagline.en.toLowerCase().includes(q) ||
        scheme.shortTagline.kn.toLowerCase().includes(q) ||
        scheme.shortTagline.hi.toLowerCase().includes(q) ||
        scheme.benefitHighlight.en.toLowerCase().includes(q) ||
        scheme.benefitHighlight.hi.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const categoryButtons: { id: 'all' | SchemeCategory; label: string }[] = [
    { id: 'all', label: t(UI_TEXT.schemes.categories.all, language) },
    { id: 'banking', label: t(UI_TEXT.schemes.categories.banking, language) },
    { id: 'insurance', label: t(UI_TEXT.schemes.categories.insurance, language) },
    { id: 'savings', label: t(UI_TEXT.schemes.categories.savings, language) },
    { id: 'rural', label: t(UI_TEXT.schemes.categories.rural, language) },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header + Search + Category Tabs */}
      <div className="space-y-5 border-b border-emerald-900/10 pb-6">
        <div className="space-y-2 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
            {t(UI_TEXT.schemes.heading, language)}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {t(UI_TEXT.schemes.subheading, language)}
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categoryButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setSelectedCategory(btn.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === btn.id
                    ? 'bg-emerald-900 text-white border-emerald-900'
                    : 'bg-white text-slate-700 border-emerald-900/15 hover:bg-emerald-50'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t(UI_TEXT.schemes.searchPlaceholder, language)}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-emerald-900/15 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
            />
          </div>
        </div>
      </div>

      {/* Schemes Grid */}
      {filteredSchemes.length === 0 ? (
        <div className="bg-white border border-emerald-900/12 rounded-xl p-8 text-center text-sm text-slate-600">
          {t(UI_TEXT.schemes.noResults, language)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {filteredSchemes.map((scheme) => {
            const isExpanded = expandedId === scheme.id;
            const isSaved = savedSchemeIds.includes(scheme.id);

            return (
              <article
                key={scheme.id}
                className="bg-white border border-emerald-900/12 rounded-xl p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-emerald-800">
                      {t(scheme.categoryLabel, language)} ·{' '}
                      <span className="font-mono-num">
                        {t(scheme.benefitHighlight, language)}
                      </span>
                    </p>
                    <h2 className="text-lg font-bold text-slate-950 leading-snug">
                      {t(scheme.name, language)}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleSaveScheme(scheme.id)}
                    aria-pressed={isSaved}
                    title={
                      isSaved
                        ? t(UI_TEXT.schemes.savedScheme, language)
                        : t(UI_TEXT.schemes.saveScheme, language)
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors shrink-0 ${
                      isSaved
                        ? 'bg-emerald-900 text-white border-emerald-900'
                        : 'bg-emerald-50/80 text-emerald-900 border-emerald-900/15 hover:bg-emerald-100'
                    }`}
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                    <span>
                      {isSaved
                        ? t(UI_TEXT.schemes.savedScheme, language)
                        : t(UI_TEXT.schemes.saveScheme, language)}
                    </span>
                  </button>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {t(scheme.shortTagline, language)}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setExpandedId(isExpanded ? null : scheme.id)
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900 hover:text-emerald-700 transition-colors min-h-[36px]"
                >
                  <span>
                    {isExpanded
                      ? t(UI_TEXT.schemes.hideDetails, language)
                      : t(UI_TEXT.schemes.showDetails, language)}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>

                {isExpanded && (
                  <div className="pt-4 border-t border-emerald-900/10 space-y-4 text-sm">
                    <div className="space-y-1">
                      <h3 className="font-bold text-slate-950">
                        {t(UI_TEXT.schemes.introduction, language)}
                      </h3>
                      <p className="text-slate-700 leading-relaxed">
                        {t(scheme.introduction, language)}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-lg bg-[#F7FAF8] border border-emerald-900/10">
                      <div className="space-y-1">
                        <h3 className="text-xs font-bold text-emerald-950">
                          {t(UI_TEXT.schemes.ageLimit, language)}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {t(scheme.ageLimit, language)}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-xs font-bold text-emerald-950">
                          {t(UI_TEXT.schemes.depositOrPremium, language)}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-mono-num">
                          {t(scheme.depositOrPremium, language)}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-bold text-slate-950">
                        {t(UI_TEXT.schemes.eligibility, language)}
                      </h3>
                      <p className="text-slate-700 leading-relaxed">
                        {t(scheme.eligibility, language)}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-bold text-slate-950">
                        {t(UI_TEXT.schemes.keyBenefits, language)}
                      </h3>
                      <ul className="space-y-1.5 list-disc pl-5 text-slate-700 leading-relaxed">
                        {scheme.benefits.map((b, i) => (
                          <li key={i}>{t(b, language)}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-bold text-slate-950">
                        {t(UI_TEXT.schemes.documents, language)}
                      </h3>
                      <ul className="space-y-1 list-disc pl-5 text-slate-700">
                        {scheme.documents.map((doc, i) => (
                          <li key={i}>{t(doc, language)}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-bold text-slate-950">
                        {t(UI_TEXT.schemes.applicationSteps, language)}
                      </h3>
                      <ol className="space-y-1.5 list-decimal pl-5 text-slate-700 leading-relaxed">
                        {scheme.applicationSteps.map((step, i) => (
                          <li key={i}>{t(step, language)}</li>
                        ))}
                      </ol>
                    </div>

                    <div className="p-3.5 rounded-lg bg-emerald-50/80 border border-emerald-900/10 space-y-1">
                      <h3 className="text-xs font-bold text-emerald-950">
                        {t(UI_TEXT.schemes.howToApply, language)}
                      </h3>
                      <p className="text-sm text-slate-800 leading-relaxed">
                        {t(scheme.whereToApply, language)}
                      </p>
                    </div>

                    {scheme.conditionsAndLimitations.length > 0 && (
                      <div className="space-y-1.5">
                        <h3 className="font-bold text-slate-950">
                          {t(UI_TEXT.schemes.conditionsAndLimitations, language)}
                        </h3>
                        <ul className="space-y-1 list-disc pl-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {scheme.conditionsAndLimitations.map((cond, i) => (
                            <li key={i}>{t(cond, language)}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="pt-3 border-t border-emerald-900/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                      <div>
                        <span>{t(scheme.sourceAttribution, language)}</span>
                        <span className="mx-1.5">·</span>
                        <span>{t(scheme.lastVerified, language)}</span>
                      </div>
                      {(() => {
                        const safeUrl = getSafeExternalUrl(scheme.officialWebsiteUrl);
                        if (!safeUrl) return null;
                        return (
                          <a
                            href={safeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-emerald-900 hover:text-emerald-700 underline underline-offset-2"
                          >
                            <span>
                              {t(UI_TEXT.schemes.officialSource, language)}: {scheme.officialWebsiteLabel}
                            </span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        );
                      })()}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
