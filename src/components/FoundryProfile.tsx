import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DESIGNER_PROFILE, FOUNDRY_COLLECTION_URL } from '../data/typefacesData';

export const FoundryProfile: React.FC = () => {
  return (
    <section
      id="foundry"
      className="py-14 sm:py-24 bg-[#05040c] border-b border-white/10 relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <div className="border border-white/10 rounded-2xl bg-[#07060f] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
          {/* Subtle top architectural accent hairline */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#3b82f6]/60 to-[#7c3aed]/60" />

          <div className="p-5 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
            {/* Left Column: Foundry Identity */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-6">
              <p className="text-xs font-mono uppercase tracking-[0.1em] text-[#a5b4fc]">
                05 · Independent Type Foundry
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-5xl leading-[1.05] tracking-[-0.03em] text-white text-balance">
                <span className="text-gradient-accent">{DESIGNER_PROFILE.foundryName}</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Founded &amp; Creatively Directed by {DESIGNER_PROFILE.fullName}
              </p>

              {/* Typographic Foundry Specs */}
              <div className="pt-6 sm:pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 text-xs">
                <div>
                  <span className="block font-mono text-slate-400">Direction</span>
                  <span className="mt-0.5 sm:mt-1 block font-semibold text-white">
                    Experimental &amp; Contemporary
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-slate-400">Catalog Host</span>
                  <span className="mt-0.5 sm:mt-1 block font-semibold text-white">
                    MyFonts Foundry Collection
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Official Foundry Description + CTA */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-sm sm:text-[17px] leading-[1.75] text-slate-300 max-w-[65ch]">
              <p>
                Alphaxen Font Lab is an independent type foundry dedicated to exploring the future of
                typography. Through original typeface development, experimental letterforms,
                contemporary design principles, and unconventional visual concepts, the foundry
                creates distinctive typographic experiences for the global creative community.
              </p>
              <p>
                Its growing collection explores multiple design directions, from modern geometric and
                futuristic typefaces to expressive, decorative, dimensional, and experimental
                typography.
              </p>
              <p>
                Alphaxen Font Lab believes typography is more than communication. It is a powerful
                visual language capable of creating identity, emotion, atmosphere, and creative
                expression.
              </p>

              <div className="pt-2 sm:pt-4">
                <a
                  href={FOUNDRY_COLLECTION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm neu-3d-btn-primary whitespace-nowrap shrink-0 min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
                >
                  <span>Visit Alphaxen Font Lab</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
