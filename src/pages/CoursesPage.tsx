import {useMemo, useState} from 'react';
import {ExternalLink, MessageCircle, Search, Type} from 'lucide-react';
import {PageHeader, type PageId} from '../components/PageHeader';
import {
  buildWhatsAppUrl,
  type FontCategory,
  type FontProduct,
  FOUNDRY_NAME,
  FOUNDRY_URL,
} from '../data/foundryData';

interface CoursesPageProps {
  fonts: FontProduct[];
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
  onSelectFontForInquiry: (fontTitle: string) => void;
  onOpenSpecimen: (font: FontProduct) => void;
}

type SortKey = 'bestseller' | 'price-asc' | 'price-desc' | 'styles-desc';

const CATEGORY_TABS: [FontCategory, string][] = [
  ['all', 'All 16'],
  ['sans', 'Sans & Variable'],
  ['display', 'Display & 3D'],
  ['gothic', 'Blackletter & Gothic'],
  ['serif', 'Serif'],
];

export function CoursesPage({
  fonts,
  isDark,
  onToggleTheme,
  onNavigate,
  onSelectFontForInquiry,
  onOpenSpecimen,
}: CoursesPageProps) {
  const [category, setCategory] = useState<FontCategory>('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('bestseller');

  const visibleFonts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = fonts.filter((font) => {
      if (category !== 'all' && font.category !== category) return false;
      if (!q) return true;
      return (
        font.title.toLowerCase().includes(q) ||
        font.categoryLabel.toLowerCase().includes(q) ||
        font.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });

    list = [...list];
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.minPrice - b.minPrice);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.maxPrice - a.maxPrice);
    } else if (sortBy === 'styles-desc') {
      list.sort((a, b) => b.fontCount - a.fontCount);
    }
    return list;
  }, [fonts, category, query, sortBy]);

  return (
    <main className="bg-[#fafaf9] text-[#0a0a0a] dark:bg-[#0c0c0e] dark:text-[#f5f5f4] transition-colors duration-300 px-5 sm:px-10 md:px-14 pb-20 sm:pb-28">
      <PageHeader
        kicker="01. Complete Top 16 Catalog"
        titlePrefix="Explore bestselling"
        titleAccent="Alphaxen"
        titleSuffix="fonts"
        description="Filter, search, and compare our top 16 releases on MyFonts. Every poster image links directly to its official buying and download page."
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        onBackHome={() => onNavigate('home')}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            className="inline-flex flex-wrap gap-1 p-1 bg-black/[0.05] border border-black/10 dark:bg-white/[0.05] dark:border-white/10 rounded-xl"
            role="tablist"
            aria-label="Filter fonts by category"
          >
            {CATEGORY_TABS.map(([key, label]) => {
              const active = category === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(key)}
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

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative">
              <Search
                className="w-4 h-4 text-black/45 dark:text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search font name or style..."
                aria-label="Search fonts"
                className="w-full sm:w-56 pl-9 pr-3.5 py-2 rounded-xl bg-white border border-black/15 text-xs sm:text-sm text-black placeholder:text-black/40 focus:outline-none focus:border-black/45 dark:bg-white/[0.06] dark:border-white/15 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/45"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              aria-label="Sort fonts"
              className="px-3.5 py-2 rounded-xl bg-white border border-black/15 text-xs sm:text-sm text-black focus:outline-none focus:border-black/45 dark:bg-[#141414] dark:border-white/15 dark:text-white dark:focus:border-white/45"
            >
              <option value="bestseller">Sort: Bestselling</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="styles-desc">Most Styles</option>
            </select>
          </div>
        </div>
      </PageHeader>

      <section className="max-w-6xl mx-auto pt-10">
        {visibleFonts.length === 0 ? (
          <div className="py-16 text-center border border-black/10 dark:border-white/10 rounded-2xl">
            <p className="text-base text-black/70 dark:text-white/70">
              No fonts match “{query}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
              className="mt-4 inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10 text-xs font-medium px-5 py-2 rounded-full cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-black/10 border border-black/10 dark:bg-white/10 dark:border-white/10">
            {visibleFonts.map((font) => (
              <article
                key={font.id}
                className="bg-white dark:bg-[#121215] flex flex-col justify-between transition-colors group"
              >
                <div>
                  <a
                    href={font.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Buy ${font.title} (${font.priceLabel}) on MyFonts`}
                    className="block relative aspect-[2/1] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900 border-b border-black/10 dark:border-white/10"
                  >
                    <img
                      src={font.image}
                      alt={`${font.title} typeface specimen by ${FOUNDRY_NAME}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </a>

                  <div className="p-7 sm:p-8">
                    <div className="flex items-center justify-between gap-4 text-xs text-black/60 dark:text-white/60">
                      <span className="tabular-nums">
                        {font.index} · {font.categoryLabel}
                      </span>
                      {font.hotNew ? (
                        <span className="font-medium text-[#1d4ed8] dark:text-[#60a5fa]">
                          Hot New
                        </span>
                      ) : (
                        <span className="tabular-nums">
                          {font.fontCount} {font.fontCount === 1 ? 'style' : 'styles'}
                        </span>
                      )}
                    </div>

                    <div className="mt-3 flex items-baseline justify-between gap-3">
                      <h2 className="text-2xl font-medium text-black dark:text-white tracking-tight">
                        <a
                          href={font.buyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#1d4ed8] dark:hover:text-[#60a5fa] transition-colors"
                        >
                          {font.title}
                        </a>
                      </h2>
                      <p className="text-xl font-semibold text-black dark:text-white tabular-nums shrink-0">
                        {font.priceLabel}
                      </p>
                    </div>

                    <p className="mt-3 text-sm text-black/75 dark:text-white/75 leading-relaxed">
                      {font.description}
                    </p>

                    <div className="mt-5 grid grid-cols-3 gap-3 border-y border-black/10 dark:border-white/10 py-3.5 text-xs">
                      <div>
                        <p className="text-black/50 dark:text-white/50">Price (USD)</p>
                        <p className="mt-1 font-medium text-black dark:text-white tabular-nums">
                          {font.priceLabel}
                        </p>
                      </div>
                      <div>
                        <p className="text-black/50 dark:text-white/50">Styles</p>
                        <p className="mt-1 font-medium text-[#1d4ed8] dark:text-[#60a5fa] tabular-nums">
                          {font.fontCount}
                        </p>
                      </div>
                      <div>
                        <p className="text-black/50 dark:text-white/50">Store</p>
                        <p className="mt-1 font-medium text-black dark:text-white">
                          MyFonts
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-xs text-black/60 dark:text-white/60 leading-relaxed">
                      {font.tags.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="px-7 pb-7 sm:px-8 sm:pb-8 pt-2 space-y-2.5">
                  <a
                    href={font.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors whitespace-nowrap"
                  >
                    <span>Buy {font.title} on MyFonts</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenSpecimen(font)}
                      className="flex-1 min-w-fit inline-flex items-center justify-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Type className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa] shrink-0" aria-hidden="true" />
                      <span>Details &amp; Specimen</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectFontForInquiry(font.title)}
                      className="flex-1 min-w-fit inline-flex items-center justify-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa] shrink-0" aria-hidden="true" />
                      <span>Custom License</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Comparison Table of All 16 Fonts */}
        <div className="mt-16 rounded-2xl border border-black/15 bg-neutral-50 dark:border-white/15 dark:bg-white/[0.03] p-6 sm:p-9">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-black/10 dark:border-white/10">
            <div>
              <p className="text-xs font-medium text-[#1d4ed8] dark:text-[#60a5fa]">
                At a Glance
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-medium text-black dark:text-white">
                Top 16 Font Comparison &amp; Buying Links
              </h2>
            </div>
            <a
              href={FOUNDRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm font-medium text-black/75 hover:text-[#1d4ed8] dark:text-white/75 dark:hover:text-[#60a5fa] underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              View All 85+ on MyFonts
            </a>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10 text-black/55 dark:text-white/55">
                  <th className="py-3 pr-4 font-medium">#</th>
                  <th className="py-3 px-4 font-medium">Typeface</th>
                  <th className="py-3 px-4 font-medium">Category</th>
                  <th className="py-3 px-4 font-medium">Styles</th>
                  <th className="py-3 px-4 font-medium">Price (USD)</th>
                  <th className="py-3 pl-4 font-medium text-right">Purchase</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 dark:divide-white/10">
                {fonts.map((font) => (
                  <tr key={font.id}>
                    <td className="py-3.5 pr-4 text-black/55 dark:text-white/55 tabular-nums whitespace-nowrap">
                      {font.index}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-black dark:text-white whitespace-nowrap">
                      <a
                        href={font.buyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#1d4ed8] dark:hover:text-[#60a5fa] transition-colors"
                      >
                        {font.title}
                      </a>
                    </td>
                    <td className="py-3.5 px-4 text-black/75 dark:text-white/75 whitespace-nowrap">
                      {font.categoryLabel}
                    </td>
                    <td className="py-3.5 px-4 text-black/75 dark:text-white/75 tabular-nums whitespace-nowrap">
                      {font.fontCount}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-black dark:text-white tabular-nums whitespace-nowrap">
                      {font.priceLabel}
                    </td>
                    <td className="py-3.5 pl-4 text-right whitespace-nowrap">
                      <a
                        href={font.buyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1d4ed8] dark:text-[#60a5fa] hover:underline underline-offset-4"
                      >
                        <span>Buy</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 pt-5 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-black/60 dark:text-white/60">
            <p>All prices are verified MyFonts retail USD listings.</p>
            <a
              href={buildWhatsAppUrl(
                `Hi ${FOUNDRY_NAME}, I need help selecting a font bundle or custom license.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-black hover:text-[#1d4ed8] dark:text-white dark:hover:text-[#60a5fa] underline underline-offset-4 whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ask about custom bundles</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
