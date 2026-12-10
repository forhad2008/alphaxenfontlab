import React from 'react';
import { APPLICATION_CATEGORIES } from '../data/typefacesData';

export const ApplicationsSection: React.FC = () => {
  return (
    <section
      id="applications"
      className="py-14 sm:py-24 border-b border-white/10 bg-[#04030a] relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <div className="max-w-2xl mb-8 sm:mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.1em] text-[#a5b4fc] mb-2 sm:mb-3">
            06 · Creative Domains
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] sm:leading-[1.06] tracking-[-0.025em] text-white text-balance">
            Typography in Creative Practice
          </h2>
          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-slate-300 leading-relaxed">
            Built to anchor visual systems across editorial, commercial, cultural, and digital
            environments.
          </p>
        </div>

        {/* Clean Swiss 1px Hairline Glyph Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/10">
          {APPLICATION_CATEGORIES.map((item) => (
            <div
              key={item.index}
              className="group p-4 sm:p-7 bg-[#06050d] hover:bg-[#0a0918] border-r border-b border-white/10 flex flex-col justify-between min-h-[160px] sm:min-h-[220px] transition-colors duration-200"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-xs text-[#93c5fd] tabular-nums">
                  {item.index}
                </span>
                <span
                  aria-hidden="true"
                  className="font-display font-extrabold text-2xl sm:text-4xl leading-none text-slate-200 group-hover:text-[#93c5fd] tracking-tight select-none transition-colors duration-200"
                >
                  {item.specimen}
                </span>
              </div>

              <div className="mt-6 sm:mt-8">
                <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.context}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
