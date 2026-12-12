import React, { useState } from 'react';
import {
  ArrowRight,
  Play,
  Dribbble,
  Youtube,
} from 'lucide-react';
import { Hero3DScene } from './Hero3DScene';

interface HeroProps {
  onExploreTypefaces: () => void;
  onAboutFoundry: () => void;
}

const BASE_URL = import.meta.env.BASE_URL || './';
const PRIMARY_NAME_SRC = `${BASE_URL}assets/images/name.webp`;
const SECONDARY_NAME_SRC = `${BASE_URL}name.webp`;
const GALAXY_BG_SRC = `${BASE_URL}assets/backgrounds/alphaxen-galaxy.webp`;

export const Hero: React.FC<HeroProps> = ({
  onExploreTypefaces,
  onAboutFoundry,
}) => {
  const [sceneReady, setSceneReady] = useState(false);
  const [nameSrc, setNameSrc] = useState(PRIMARY_NAME_SRC);
  const [nameFailed, setNameFailed] = useState(false);
  const [galaxyFailed, setGalaxyFailed] = useState(false);

  const handleNameError = () => {
    if (nameSrc === PRIMARY_NAME_SRC) {
      setNameSrc(SECONDARY_NAME_SRC);
    } else {
      setNameFailed(true);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] sm:min-h-screen supports-[height:100dvh]:min-h-[100dvh] flex flex-col justify-between overflow-hidden bg-[#04030a] pt-20 sm:pt-24 lg:pt-28 pb-5 sm:pb-8 border-b border-white/10"
    >
      {/* Layer 0: Cinematic Galaxy Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {!galaxyFailed && (
          <img
            src={GALAXY_BG_SRC}
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setGalaxyFailed(true)}
            className="hero-galaxy-image absolute inset-0 h-full w-full object-cover object-center"
          />
        )}

        {/* Atmospheric Radial Shading */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(4,3,10,0.08)_0%,rgba(4,3,10,0.42)_65%,rgba(4,3,10,0.78)_100%)]" />

        {/* Cinematic Top and Bottom Shading */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#04030a]/35 via-transparent to-[#04030a]/75" />
      </div>

      {/* Layer 1: Real-Time 3D Floating Typography Scene with Central A */}
      <div
        className={`absolute inset-0 z-[1] transition-opacity duration-700 ease-out ${
          sceneReady ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <Hero3DScene onSceneReady={() => setSceneReady(true)} />
      </div>

      {/* Right Edge: Section 01 / 02 / 03 Indicator Track */}
      <aside
        aria-hidden="true"
        className="absolute right-6 sm:right-8 lg:right-12 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-3 text-xs font-mono z-20 select-none pointer-events-none"
      >
        <span className="text-white font-bold drop-shadow-[0_0_8px_#3b82f6]">
          01
        </span>
        <span className="w-px h-7 bg-white/25" />
        <span className="text-slate-500">02</span>
        <span className="w-px h-7 bg-white/10" />
        <span className="text-slate-500">03</span>
      </aside>

      {/* Layer 4: Centered Cinematic Monolithic Typography */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-3 sm:py-6 lg:py-8">
        <div className="max-w-4xl mx-auto flex flex-col items-center w-full">
          {/* Top Eyebrow */}
          <p className="hero-stage-eyebrow inline-flex items-center justify-center gap-2 px-3 sm:px-5 py-1.5 rounded-full border border-white/15 bg-black/55 backdrop-blur-md text-[10px] sm:text-[11px] font-mono tracking-[0.12em] sm:tracking-[0.22em] uppercase text-slate-300 mb-3 sm:mb-6 shadow-[0_4px_24px_rgba(0,0,0,0.6)] max-w-full">
            <span>Alphaxen Font Lab</span>
            <span aria-hidden="true" className="text-white/35">·</span>
            <span>Independent Type Foundry</span>
          </p>

          {/* 3D Metallic Name Image (relative path for GitHub Pages + graceful fallback) */}
          <h1 className="hero-stage-heading w-full max-w-[min(92vw,840px)] sm:max-w-[min(84vw,840px)] lg:max-w-[min(76vw,840px)] mx-auto flex items-center justify-center">
            {!nameFailed ? (
              <img
                src={nameSrc}
                alt="Abdullaha Forhad"
                onError={handleNameError}
                referrerPolicy="no-referrer"
                className="block w-full h-auto max-h-[26dvh] sm:max-h-[30dvh] lg:max-h-none object-contain mix-blend-lighten select-none"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            ) : (
              <span className="font-display font-extrabold text-[clamp(2.25rem,8vw,5.25rem)] leading-[0.95] tracking-[-0.03em] text-white uppercase text-balance">
                Abdullaha Forhad
              </span>
            )}
          </h1>

          {/* Subtitle with Highlighted Brand */}
          <p className="hero-stage-title mt-3 sm:mt-6 text-sm sm:text-xl lg:text-2xl font-semibold tracking-[-0.015em] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)] max-w-xl px-2 text-balance">
            Independent Type Designer &amp; Founder of{' '}
            <span className="text-[#818cf8] font-bold drop-shadow-[0_0_12px_rgba(129,140,248,0.5)]">
              Alphaxen Font Lab
            </span>
          </p>

          {/* Supporting Description with Hairline Rules */}
          <div className="hero-stage-desc mt-2.5 sm:mt-4 flex items-center justify-center gap-3 sm:gap-6 max-w-3xl mx-auto px-2 sm:px-4">
            <div className="hidden sm:block h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-white/25" />

            <p className="text-xs sm:text-sm md:text-[15px] text-slate-300 leading-relaxed text-center max-w-2xl drop-shadow-[0_4px_14px_rgba(0,0,0,0.9)]">
              Exploring the future of typography through original typefaces, experimental letterforms,
              geometric structures, and distinctive visual identities.
            </p>

            <div className="hidden sm:block h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-white/25" />
          </div>

          {/* Action Buttons */}
          <div className="hero-stage-ctas mt-5 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto max-w-sm sm:max-w-none">
            {/* Primary CTA */}
            <button
              type="button"
              onClick={onExploreTypefaces}
              className="group inline-flex items-center justify-center gap-3 px-6 sm:pl-7 sm:pr-3.5 py-3 min-h-[46px] rounded-full bg-gradient-to-r from-[#2563eb] via-[#3b82f6] to-[#6366f1] text-white text-sm font-semibold shadow-[0_0_35px_rgba(59,130,246,0.65)] hover:shadow-[0_0_55px_rgba(59,130,246,0.85)] hover:scale-[1.02] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
            >
              <span>Explore Typefaces</span>
              <span className="w-7 h-7 rounded-full bg-black/35 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-3.5 h-3.5 text-white" aria-hidden="true" />
              </span>
            </button>

            {/* Secondary CTA */}
            <button
              type="button"
              onClick={onAboutFoundry}
              className="group inline-flex items-center justify-center gap-3 px-6 py-3 min-h-[46px] rounded-full border border-white/25 bg-black/55 backdrop-blur-sm hover:border-white/45 text-white text-sm font-semibold hover:bg-black/70 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
            >
              <span>Discover Alphaxen Font Lab</span>
              <span className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center shrink-0">
                <Play className="w-2.5 h-2.5 fill-white text-white ml-0.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Layer 5: Bottom HUD Strip */}
      <div className="relative z-10 max-w-[1536px] w-full mx-auto px-4 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-6 mt-3 sm:mt-0">
        {/* Bottom Left: Typefaces Link */}
        <div className="inline-flex items-center gap-3 px-4 py-2 min-h-[40px] rounded-full border border-white/15 bg-black/60 backdrop-blur-md text-xs shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
          <span className="font-semibold text-white tabular-nums">20 Typefaces</span>
          <span className="h-3 w-px bg-white/20" />

          <button
            type="button"
            onClick={onExploreTypefaces}
            className="text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer py-0.5"
          >
            <span>View All</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </button>
        </div>

        {/* Bottom Center: Scroll Indicator */}
        <div className="hidden md:flex flex-col items-center text-center">
          <button
            type="button"
            onClick={onExploreTypefaces}
            aria-label="Scroll to explore"
            className="group flex flex-col items-center cursor-pointer"
          >
            <div className="w-5 h-8 rounded-full border border-white/35 flex justify-center pt-1.5 group-hover:border-white/60 transition-colors">
              <div className="w-1 h-2 rounded-full bg-white/80 animate-bounce" />
            </div>

            <span className="mt-2 text-[10px] sm:text-[11px] font-mono tracking-widest text-slate-400 uppercase group-hover:text-white transition-colors">
              Scroll to explore
            </span>

            <div className="w-px h-5 bg-gradient-to-b from-white/30 to-transparent mt-1.5" />
          </button>
        </div>

        {/* Bottom Right: Social Media Links */}
        <div className="flex items-center gap-2.5">
          <a
            href="https://www.behance.net/alphaxen"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Behance"
            className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-white/20 bg-black/60 hover:border-white/40 hover:bg-white/10 flex items-center justify-center text-xs font-bold text-slate-300 hover:text-white transition-all shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
          >
            Bē
          </a>

          <a
            href="https://dribbble.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dribbble"
            className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-white/20 bg-black/60 hover:border-white/40 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
          >
            <Dribbble className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
          </a>

          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-white/20 bg-black/60 hover:border-white/40 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
          >
            <Youtube className="w-4 h-4 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
          </a>

          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X / Twitter"
            className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-white/20 bg-black/60 hover:border-white/40 hover:bg-white/10 flex items-center justify-center text-xs font-bold text-slate-300 hover:text-white transition-all shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
          >
            𝕏
          </a>
        </div>
      </div>
    </section>
  );
};
