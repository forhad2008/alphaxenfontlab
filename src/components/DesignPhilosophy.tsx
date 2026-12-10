import React from 'react';
import { PHILOSOPHY_PILLARS } from '../data/typefacesData';

export const DesignPhilosophy: React.FC = () => {
  return (
    <section
      id="philosophy"
      className="py-14 sm:py-24 border-b border-white/10 bg-[#05040c] relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
          {/* Left Column: Heading */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="text-xs font-mono uppercase tracking-[0.1em] text-[#a5b4fc] mb-2 sm:mb-3">
              04 · Design Philosophy
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-4xl lg:text-[2.65rem] leading-[1.1] sm:leading-[1.06] tracking-[-0.025em] text-white text-balance">
              Beyond Conventional Typography
            </h2>
            <p className="mt-3 sm:mt-4 text-xs sm:text-base text-slate-300 leading-relaxed max-w-sm">
              Five core creative principles guiding every typeface developed under Abdullaha Forhad
              and Alphaxen Font Lab.
            </p>
          </div>

          {/* Right Column: Editorial Numbered Index */}
          <div className="lg:col-span-8 border-t border-white/12">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="group py-5 sm:py-8 px-2 sm:px-3 -mx-2 sm:-mx-3 rounded-xl border-b border-white/10 hover:bg-white/[0.02] transition-colors grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-8 items-baseline"
              >
                <div className="sm:col-span-5 flex items-baseline gap-3 sm:gap-4">
                  <span className="font-mono text-xs sm:text-sm text-[#93c5fd] tabular-nums shrink-0">
                    {pillar.number}
                  </span>
                  <h3 className="font-display font-bold text-lg sm:text-2xl text-white group-hover:text-[#dbeafe] tracking-[-0.015em] transition-colors">
                    {pillar.title}
                  </h3>
                </div>
                <p className="sm:col-span-7 text-xs sm:text-base text-slate-300 leading-relaxed pl-6 sm:pl-0">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
