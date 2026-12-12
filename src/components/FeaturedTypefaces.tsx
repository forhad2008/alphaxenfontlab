import React, { useState } from 'react';
import { ArrowUpRight, Sun, Moon, Maximize2, ChevronDown, ChevronUp } from 'lucide-react';
import { SELECTED_TYPEFACES, FOUNDRY_COLLECTION_URL } from '../data/typefacesData';
import { TypefaceEntry, TypefaceFilterGroup } from '../types';
import { TypefaceCard } from './TypefaceCard';
import { TypefaceSpecimenModal } from './TypefaceSpecimenModal';

const FILTER_OPTIONS: TypefaceFilterGroup[] = [
  'All',
  'Sans & Variable',
  'Display & Experimental',
  'Blackletter & Gothic',
  'Editorial Serif',
];

const INITIAL_GRID_COUNT = 8;

export const FeaturedTypefaces: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<TypefaceFilterGroup>('All');
  const [specimenTheme, setSpecimenTheme] = useState<'dark' | 'light'>('dark');
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [showAllInAllView, setShowAllInAllView] = useState(false);
  const [inspectedFont, setInspectedFont] = useState<TypefaceEntry | null>(null);

  const flagshipReleases = SELECTED_TYPEFACES.slice(0, 3);
  const activeFlagship = flagshipReleases[spotlightIndex] ?? flagshipReleases[0];

  const filteredList =
    activeFilter === 'All'
      ? SELECTED_TYPEFACES
      : SELECTED_TYPEFACES.filter((font) => font.filterGroup === activeFilter);

  // When viewing 'All', spotlight handles top 3 or grid displays curated subset cleanly with full toggle
  const visibleTypefaces =
    activeFilter === 'All' && !showAllInAllView
      ? filteredList.slice(0, INITIAL_GRID_COUNT)
      : filteredList;

  const handleToggleTheme = () => {
    setSpecimenTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handlePrevModal = () => {
    if (!inspectedFont) return;
    const idx = SELECTED_TYPEFACES.findIndex((f) => f.handle === inspectedFont.handle);
    const prevIdx = (idx - 1 + SELECTED_TYPEFACES.length) % SELECTED_TYPEFACES.length;
    setInspectedFont(SELECTED_TYPEFACES[prevIdx]);
  };

  const handleNextModal = () => {
    if (!inspectedFont) return;
    const idx = SELECTED_TYPEFACES.findIndex((f) => f.handle === inspectedFont.handle);
    const nextIdx = (idx + 1) % SELECTED_TYPEFACES.length;
    setInspectedFont(SELECTED_TYPEFACES[nextIdx]);
  };

  return (
    <section
      id="typefaces"
      className="py-14 sm:py-24 border-b border-white/10 bg-[#04030a] relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-8 sm:pb-10 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.1em] text-[#a5b4fc] mb-2 sm:mb-3">
              Alphaxen Font Lab Catalog
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] sm:leading-[1.06] tracking-[-0.025em] text-white text-balance">
              Selected Typefaces
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              An evolving collection of original typefaces exploring geometric precision,
              futuristic display systems, and unconventional letterforms.
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
            <span className="text-xs font-mono text-slate-400 tabular-nums">
              Showing {visibleTypefaces.length} of {filteredList.length} Releases
            </span>

            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={`Switch specimen previews to ${
                specimenTheme === 'dark' ? 'light' : 'dark'
              } canvas`}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border border-white/12 bg-[#07060f] hover:border-[#3b82f6]/55 text-xs font-mono text-slate-200 transition-colors cursor-pointer"
            >
              {specimenTheme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#93c5fd]" aria-hidden="true" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#a5b4fc]" aria-hidden="true" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Flagship Release Spotlight (shown in All view) */}
        {activeFilter === 'All' && activeFlagship && (
          <div className="mt-8 sm:mt-10 border border-white/10 rounded-2xl bg-[#07060f] overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.6)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left 7 cols: Full Uncropped 2:1 Flagship Preview */}
              <a
                href={activeFlagship.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${activeFlagship.name} on MyFonts`}
                className={`lg:col-span-7 relative w-full aspect-[2/1] flex items-center justify-center border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden cursor-pointer group transition-colors duration-200 ${
                  specimenTheme === 'light' ? 'bg-[#f4f6fa]' : 'bg-[#040309]'
                }`}
              >
                <img
                  src={activeFlagship.previewImage}
                  alt={`${activeFlagship.name} flagship typeface specimen`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.015]"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3 sm:top-4 right-3 sm:right-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#04030a]/85 border border-white/15 text-[11px] font-mono text-slate-200 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ArrowUpRight className="w-3 h-3 text-[#93c5fd]" />
                  <span>MyFonts</span>
                </span>
              </a>

              {/* Right 5 cols: Editorial Spotlight Switcher */}
              <div className="lg:col-span-5 p-5 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#93c5fd] mb-2 sm:mb-3">
                    <span>FLAGSHIP RELEASE · 0{activeFlagship.rank}</span>
                    <span className="text-slate-400">{activeFlagship.styleLabel}</span>
                  </div>
                  <h3 className="font-display font-extrabold text-xl sm:text-3xl text-white tracking-[-0.02em]">
                    {activeFlagship.name}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {activeFlagship.classification} — engineered for high-impact visual identities,
                    editorial titles, and contemporary display environments.
                  </p>
                </div>

                {/* Switch between Flagship 01-03 */}
                <div className="space-y-2">
                  <span className="block text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.08em] text-slate-400">
                    Featured Flagships
                  </span>
                  <div className="grid grid-cols-1 min-[440px]:grid-cols-3 gap-2">
                    {flagshipReleases.map((item, idx) => (
                      <button
                        key={item.handle}
                        type="button"
                        onClick={() => setSpotlightIndex(idx)}
                        className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer min-h-[48px] ${
                          spotlightIndex === idx
                            ? 'border-[#3b82f6] bg-[#3b82f6]/15 text-white shadow-[0_0_15px_rgba(59,130,246,0.25)]'
                            : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white hover:border-white/25'
                        }`}
                      >
                        <span className="block font-mono text-[10px] text-[#93c5fd]">
                          0{item.rank}
                        </span>
                        <span className="block text-xs font-semibold truncate mt-0.5">
                          {item.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-3.5 sm:pt-4 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setInspectedFont(activeFlagship)}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-white/15 bg-white/[0.03] hover:border-[#3b82f6]/60 text-xs font-semibold text-white transition-colors cursor-pointer text-center justify-center min-h-[42px] inline-flex items-center"
                  >
                    Inspect Full Specimen
                  </button>

                  <a
                    href={activeFlagship.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-[#93c5fd] hover:text-white transition-colors py-2"
                  >
                    <span>View on MyFonts</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Architectural Classification Filter Bar - Swipeable on mobile */}
        <div
          className="mt-8 sm:mt-10 mb-6 sm:mb-8 flex overflow-x-auto no-scrollbar snap-x snap-mandatory sm:flex-wrap items-center gap-2 border-b border-white/10 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0"
          role="group"
          aria-label="Filter typefaces by classification"
        >
          {FILTER_OPTIONS.map((group) => {
            const count =
              group === 'All'
                ? SELECTED_TYPEFACES.length
                : SELECTED_TYPEFACES.filter((f) => f.filterGroup === group).length;
            const isActive = activeFilter === group;

            return (
              <button
                key={group}
                type="button"
                onClick={() => {
                  setActiveFilter(group);
                  setShowAllInAllView(false);
                }}
                className={`snap-start px-3.5 sm:px-4 py-2 rounded-xl text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 tabular-nums min-h-[44px] sm:min-h-[38px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd] ${
                  isActive
                    ? 'bg-[#2563eb] text-white border border-[#60a5fa]/60 shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                    : 'bg-[#07060f] border border-white/10 text-slate-300 hover:text-white hover:border-white/25'
                }`}
              >
                {group} ({count})
              </button>
            );
          })}
        </div>

        {/* 2-Column Uncropped Hairline Specimen Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
          {visibleTypefaces.map((font) => (
            <TypefaceCard
              key={font.handle}
              font={font}
              specimenTheme={specimenTheme}
              onInspect={setInspectedFont}
            />
          ))}
        </div>

        {/* Curated Expand / Collapse Bar in All View */}
        {activeFilter === 'All' && filteredList.length > INITIAL_GRID_COUNT && (
          <div className="mt-8 sm:mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllInAllView((prev) => !prev)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/15 bg-[#07060f] hover:border-[#3b82f6]/60 text-sm font-semibold text-white transition-colors cursor-pointer min-h-[46px]"
            >
              {showAllInAllView ? (
                <>
                  <span>Show Curated 8 Releases</span>
                  <ChevronUp className="w-4 h-4 text-[#93c5fd]" aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>View All {filteredList.length} Featured Releases</span>
                  <ChevronDown className="w-4 h-4 text-[#93c5fd]" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}

        {/* Bottom Foundry Catalog CTA */}
        <div className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-5 sm:gap-6">
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Every typeface card links directly to its official licensing and specimen page inside
            the Alphaxen Font Lab collection on MyFonts.
          </p>

          <a
            href={FOUNDRY_COLLECTION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm neu-3d-btn-primary whitespace-nowrap shrink-0 min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
          >
            <span>Explore All Typefaces on MyFonts</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Interactive Specimen Lightbox */}
      <TypefaceSpecimenModal
        font={inspectedFont}
        specimenTheme={specimenTheme}
        onToggleTheme={handleToggleTheme}
        onClose={() => setInspectedFont(null)}
        onPrev={handlePrevModal}
        onNext={handleNextModal}
      />
    </section>
  );
};
