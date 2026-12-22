import {useState} from 'react';
import {ArrowRight, ChevronDown, ExternalLink, Layers, MessageCircle} from 'lucide-react';
import {PageHeader, type PageId} from '../components/PageHeader';
import {
  buildWhatsAppUrl,
  CRAFT_PILLARS,
  FOUNDRY_FAQS,
  FOUNDRY_NAME,
  FOUNDRY_URL,
  LICENSE_TIERS,
  type LicenseKey,
} from '../data/foundryData';

interface MethodPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
  onSelectFontForInquiry: (fontTitle: string) => void;
}

export function MethodPage({
  isDark,
  onToggleTheme,
  onNavigate,
  onSelectFontForInquiry,
}: MethodPageProps) {
  const [activeLicense, setActiveLicense] = useState<LicenseKey>('desktop');
  const [openFaqId, setOpenFaqId] = useState<string>('f1');

  const currentLicense = LICENSE_TIERS[activeLicense];

  return (
    <main className="bg-[#fafaf9] text-[#0a0a0a] dark:bg-[#0c0c0e] dark:text-[#f5f5f4] transition-colors duration-300 px-5 sm:px-10 md:px-14 pb-20 sm:pb-28">
      <PageHeader
        kicker="04. Craft, Licensing &amp; FAQ"
        titlePrefix="How every typeface is"
        titleAccent="crafted"
        titleSuffix="&amp; licensed"
        description="Transparent commercial licensing fulfilled through MyFonts, backed by four core principles that define every Alphaxen Font Lab release."
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        onBackHome={() => onNavigate('home')}
      />

      <section className="max-w-6xl mx-auto pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-6">
          <p className="text-xs font-medium text-[#1d4ed8] dark:text-[#60a5fa] mb-4">
            4 Pillars of Alphaxen Design
          </p>
          <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
            {CRAFT_PILLARS.map((pillar) => (
              <div key={pillar.number} className="py-5">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-medium text-[#1d4ed8] dark:text-[#60a5fa] tabular-nums">
                    {pillar.number}
                  </span>
                  <h2 className="text-base sm:text-lg font-medium text-black dark:text-white">
                    {pillar.title}
                  </h2>
                </div>
                <p className="mt-2 pl-7 text-sm text-black/70 dark:text-white/70 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          id="licenses"
          className="lg:col-span-6 rounded-2xl border border-black/15 bg-neutral-50 dark:border-white/15 dark:bg-white/[0.03] p-6 sm:p-9 transition-colors"
        >
          <div className="flex items-center gap-2 text-xs text-black/60 dark:text-white/60">
            <Layers className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
            <span>Official MyFonts EULA</span>
            <span aria-hidden="true">·</span>
            <span>Instant Download</span>
          </div>
          <h2 className="mt-3 text-2xl sm:text-3xl font-normal text-black dark:text-white">
            License Tiers &amp; Usage
          </h2>

          <div
            className="mt-6 flex flex-wrap gap-1.5 p-1 bg-black/[0.05] border border-black/10 dark:bg-white/[0.05] dark:border-white/10 rounded-xl"
            role="tablist"
            aria-label="License tier options"
          >
            {(
              [
                ['desktop', 'Desktop'],
                ['webfont', 'Webfont'],
                ['extended', 'App & Custom'],
              ] as const
            ).map(([key, label]) => {
              const active = activeLicense === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveLicense(key)}
                  className={`flex-1 min-w-[100px] px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-black text-white dark:bg-white dark:text-gray-900'
                      : 'text-black/70 hover:text-black hover:bg-black/[0.05] dark:text-white/75 dark:hover:text-white dark:hover:bg-white/[0.06]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 space-y-5 border-t border-black/10 dark:border-white/10 pt-6">
            <div>
              <p className="text-xs text-black/55 dark:text-white/55">License Tier</p>
              <p className="mt-1 text-lg font-medium text-black dark:text-white">
                {currentLicense.label}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-black/10 dark:border-white/10 pt-5">
              <div>
                <p className="text-xs text-black/55 dark:text-white/55">Coverage</p>
                <p className="mt-1 text-sm text-black/90 dark:text-white/90">
                  {currentLicense.coverage}
                </p>
              </div>
              <div>
                <p className="text-xs text-black/55 dark:text-white/55">File Formats</p>
                <p className="mt-1 text-sm text-black/90 dark:text-white/90">
                  {currentLicense.format}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-black/10 dark:border-white/10 pt-5">
              <div>
                <p className="text-xs text-black/55 dark:text-white/55">Best For</p>
                <p className="mt-1 text-sm text-black/90 dark:text-white/90">
                  {currentLicense.bestFor}
                </p>
              </div>
              <div>
                <p className="text-xs text-black/55 dark:text-white/55">Pricing</p>
                <p className="mt-1 text-sm text-black/90 dark:text-white/90 tabular-nums">
                  {currentLicense.pricingNote}
                </p>
              </div>
            </div>

            <div className="border-t border-black/10 dark:border-white/10 pt-5">
              <p className="text-xs text-black/55 dark:text-white/55">Overview</p>
              <p className="mt-1 text-sm text-black/75 dark:text-white/75 leading-relaxed">
                {currentLicense.summary}
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={FOUNDRY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors whitespace-nowrap shrink-0"
              >
                <span>Shop Licenses on MyFonts</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onSelectFontForInquiry('Supremetica')}
                className="inline-flex items-center justify-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-sm font-medium px-6 py-3 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Custom Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto mt-20 pt-16 border-t border-black/10 dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-4">
          <p className="text-sm text-[#1d4ed8] dark:text-[#60a5fa] font-medium">
            Frequently Asked Questions
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-normal tracking-tight text-black dark:text-white leading-tight">
            Common licensing{' '}
            <span className="font-playfair italic font-normal text-black/85 dark:text-white/90">
              questions
            </span>
          </h2>
          <p className="mt-4 text-sm text-black/70 dark:text-white/70 leading-relaxed">
            Need help with enterprise seats, app embedding, or bespoke glyphs? Message our studio directly.
          </p>
          <a
            href={buildWhatsAppUrl(
              `Hi ${FOUNDRY_NAME}, I have a question about commercial font licensing.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-black hover:text-[#1d4ed8] dark:text-white dark:hover:text-[#60a5fa] underline underline-offset-4"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>

        <div className="lg:col-span-8 divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
          {FOUNDRY_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-base sm:text-lg font-medium text-black group-hover:text-[#1d4ed8] dark:text-white dark:group-hover:text-[#60a5fa] transition-colors">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-black/60 dark:text-white/60 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm text-black/75 dark:text-white/75 leading-relaxed pr-8">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
