import React, { useState } from 'react';

const PORTRAIT_SRC = `${import.meta.env.BASE_URL || './'}photo.png`;

export const AboutDesigner: React.FC = () => {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section
      id="about"
      className="py-14 sm:py-20 lg:py-24 border-b border-white/10 bg-[#04030a] relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
          {/* Left Column: Authentic Designer Portrait Card & Hairline Specs */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            {/* Portrait Frame */}
            <div className="relative mx-auto max-w-[340px] sm:max-w-[400px] lg:max-w-none rounded-2xl overflow-hidden border border-white/12 bg-[#07060f] shadow-[0_20px_50px_rgba(0,0,0,0.85)] group">
              <div className="aspect-[4/5] w-full overflow-hidden relative">
                {!portraitFailed ? (
                  <img
                    src={PORTRAIT_SRC}
                    alt="Abdullaha Forhad, founder and independent typeface designer at Alphaxen Font Lab"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[#07060f] p-8 text-center">
                    <span className="font-display font-extrabold text-6xl text-white/15 tracking-tight">
                      AF
                    </span>
                  </div>
                )}
                {/* Gradient Contrast Scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#04030a] via-[#04030a]/30 to-transparent pointer-events-none"
                />
                {/* Subtle rim highlight */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 border border-white/10 rounded-2xl pointer-events-none"
                />
              </div>

              {/* Caption Overlay */}
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                <p className="font-display font-extrabold text-lg sm:text-xl text-white tracking-tight">
                  Abdullaha Forhad
                </p>
                <p className="text-xs font-mono text-[#93c5fd] mt-0.5">
                  Founder &amp; Principal Type Designer
                </p>
              </div>
            </div>

            {/* Specifications Table */}
            <dl className="border-t border-white/10 divide-y divide-white/10 text-xs sm:text-sm">
              <div className="py-3.5 flex flex-col sm:grid sm:grid-cols-3 gap-1 sm:gap-4 items-start sm:items-baseline">
                <dt className="font-mono text-slate-400">Role</dt>
                <dd className="col-span-2 font-semibold text-white">
                  Independent Type Designer
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:grid sm:grid-cols-3 gap-1 sm:gap-4 items-start sm:items-baseline">
                <dt className="font-mono text-slate-400">Foundry</dt>
                <dd className="col-span-2 font-semibold text-white">
                  Founder, Alphaxen Font Lab
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:grid sm:grid-cols-3 gap-1 sm:gap-4 items-start sm:items-baseline">
                <dt className="font-mono text-slate-400">Current Focus</dt>
                <dd className="col-span-2 font-medium text-[#dbeafe] leading-relaxed">
                  Future Typography for Future Game Graphics · Smart Branding · Unique Presentations
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Section Header & Official Biography Prose */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.1em] text-[#a5b4fc] mb-2 sm:mb-3">
                Designer Profile
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] sm:leading-[1.06] tracking-[-0.025em] text-white text-balance">
                About Abdullaha Forhad
              </h2>
            </div>

            <div className="space-y-4 sm:space-y-6 text-sm sm:text-base md:text-[17px] leading-[1.75] text-slate-300 max-w-[65ch]">
              <p>
                Abdullaha Forhad is an independent typeface designer, creative director, and founder of
                Alphaxen Font Lab. His work explores the relationship between typography, geometry,
                technology, nature, texture, and visual experimentation.
              </p>
              <p>
                With a passion for creating distinctive letterforms and unconventional typographic
                concepts, he develops typefaces that extend beyond traditional visual boundaries. His
                creative practice spans contemporary geometric typography, futuristic display faces,
                expressive lettering, dimensional typography, and experimental type design.
              </p>
              <p>
                Through Alphaxen Font Lab, he aims to explore new possibilities in typeface development
                and create original typographic tools for designers, artists, brands, and creative
                professionals worldwide.
              </p>
              <div className="p-4 sm:p-6 rounded-xl border border-white/10 bg-[#07060f]/60 backdrop-blur-sm">
                <p className="font-medium text-white text-sm sm:text-base leading-relaxed">
                  Abdullaha Forhad is currently working on future typography for future game graphics,
                  smart branding, and unique presentations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
