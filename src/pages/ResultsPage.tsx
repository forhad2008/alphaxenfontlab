import {useState} from 'react';
import {ArrowRight, Play} from 'lucide-react';
import {PageHeader, type PageId} from '../components/PageHeader';
import {SHOWCASE_REVIEWS} from '../data/foundryData';

interface ResultsPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
  onSelectFontForInquiry: (fontTitle: string) => void;
}

type ReviewFilter = 'all' | 'sans' | 'display' | 'gothic';

export function ResultsPage({
  isDark,
  onToggleTheme,
  onNavigate,
  onSelectFontForInquiry,
}: ResultsPageProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const filteredReviews =
    filter === 'all'
      ? SHOWCASE_REVIEWS
      : SHOWCASE_REVIEWS.filter((item) => item.category === filter);

  return (
    <main className="bg-[#fafaf9] text-[#0a0a0a] dark:bg-[#0c0c0e] dark:text-[#f5f5f4] transition-colors duration-300 px-5 sm:px-10 md:px-14 pb-20 sm:pb-28">
      <PageHeader
        kicker="02. Foundry Showcase &amp; Reviews"
        titlePrefix="Trusted by creative"
        titleAccent="directors"
        titleSuffix="worldwide"
        description="See how agencies, packaging studios, and product teams put Alphaxen Font Lab releases to work across digital ecosystems and print shelves."
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        onBackHome={() => onNavigate('home')}
      >
        <div
          className="inline-flex flex-wrap gap-1 p-1 bg-black/[0.05] border border-black/10 dark:bg-white/[0.05] dark:border-white/10 rounded-xl"
          role="tablist"
          aria-label="Filter showcase reviews"
        >
          {(
            [
              ['all', 'All'],
              ['sans', 'Sans & Variable'],
              ['display', 'Display & Serif'],
              ['gothic', 'Gothic & Blackletter'],
            ] as const
          ).map(([filterKey, label]) => {
            const active = filter === filterKey;
            return (
              <button
                key={filterKey}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(filterKey)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-black text-white dark:bg-white dark:text-gray-900'
                    : 'text-black/70 hover:text-black dark:text-white/70 dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </PageHeader>

      <section className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-black/10 dark:divide-white/10 border-b border-black/10 dark:border-white/10">
          <div className="py-7 sm:pr-6">
            <p className="text-2xl sm:text-3xl font-medium text-black dark:text-white tabular-nums">
              85+ Typefaces
            </p>
            <p className="mt-1.5 text-xs sm:text-sm text-black/65 dark:text-white/65">
              Official releases distributed globally through MyFonts
            </p>
          </div>
          <div className="py-7 sm:px-6">
            <p className="text-2xl sm:text-3xl font-medium text-black dark:text-white tabular-nums">
              144 Styles Max
            </p>
            <p className="mt-1.5 text-xs sm:text-sm text-black/65 dark:text-white/65">
              Superfamilies engineered for seamless cross-platform brand hierarchy
            </p>
          </div>
          <div className="py-7 sm:pl-6">
            <p className="text-2xl sm:text-3xl font-medium text-black dark:text-white tabular-nums">
              $10 – $2,899
            </p>
            <p className="mt-1.5 text-xs sm:text-sm text-black/65 dark:text-white/65">
              Transparent licensing from single display cuts to enterprise suites
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredReviews.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-black/15 bg-neutral-50 dark:border-white/15 dark:bg-white/[0.03] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors"
            >
              <div>
                <p className="text-xs text-[#1d4ed8] dark:text-[#60a5fa] font-medium">
                  {item.outcome}
                </p>
                <p className="mt-4 text-sm text-black/80 dark:text-white/80 leading-relaxed">
                  “{item.quote}”
                </p>
              </div>
              <div className="pt-4 border-t border-black/10 dark:border-white/10 flex items-end justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-black dark:text-white">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs text-black/60 dark:text-white/60">
                    {item.role}
                  </p>
                  <p className="mt-1 text-xs text-black/50 dark:text-white/50">
                    Font: {item.fontUsed}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectFontForInquiry(item.fontUsed)}
                  className="text-xs font-medium text-[#1d4ed8] dark:text-[#60a5fa] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Inquire →
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-black/15 bg-neutral-50 dark:border-white/15 dark:bg-white/[0.03] p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#1d4ed8] dark:text-[#60a5fa]">
              Next Step
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-normal text-black dark:text-white">
              Unsure which typeface matches your next brief?
            </h2>
            <p className="mt-2 text-sm text-black/70 dark:text-white/70 leading-relaxed">
              Take our 5-minute Typography &amp; Licensing Quiz for a tailored font pairing, or reach out directly for custom commission pricing.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center gap-2 bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors whitespace-nowrap cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>Take Typography Quiz</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-sm font-medium px-5 py-3 rounded-full transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Contact Foundry</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
