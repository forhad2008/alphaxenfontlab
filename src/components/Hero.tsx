
import React, { useState } from 'react';
import {
  ArrowRight,
  Play,
  Dribbble,
  Youtube,
} from 'lucide-react';
import { DESIGNER_PROFILE } from '../data/typefacesData';
import { Hero3DScene } from './Hero3DScene';

interface HeroProps {
  onExploreTypefaces: () => void;
  onAboutFoundry: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreTypefaces,
  onAboutFoundry,
}) => {
  const [sceneReady, setSceneReady] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] sm:min-h-screen supports-[height:100dvh]:min-h-[100dvh] sm:supports-[height:100dvh]:min-h-[100dvh] flex flex-col justify-between overflow-hidden bg-[#04030a] pt-24 sm:pt-28 pb-6 sm:pb-8 border-b border-white/10"
    >
      {/* Layer 0: Cinematic Galaxy Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <img
          src="/assets/backgrounds/alphaxen-galaxy.webp"
          alt=""
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="hero-galaxy-image absolute inset-0 h-full w-full object-cover object-center"
        />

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
        className="absolute right-6 sm:right-8 lg:right-12 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-3 text-xs font-mono z-20 select-none pointer-events-none"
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
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 py-4 sm:py-8">
        <div className="max-w-4xl mx-auto flex flex-col items-center w-full">

          {/* Top Pill Eyebrow */}
          <div className="hero-stage-eyebrow inline-flex items-center px-3.5 sm:px-6 py-1.5 sm:py-2 rounded-full border border-white/20 bg-black/55 backdrop-blur-md text-[9px] sm:text-[11px] font-mono tracking-[0.14em] sm:tracking-[0.24em] uppercase text-slate-300 mb-4 sm:mb-8 shadow-[0_4px_24px_rgba(0,0,0,0.6)] text-center max-w-[94vw] truncate">
            ALPHAXEN FONT LAB &nbsp;·&nbsp; INDEPENDENT TYPE FOUNDRY
          </div>

          {/* Monolithic 2-Line Heading: ABDULLAHA FORHAD */}
          <h1 className="hero-stage-heading font-display font-extrabold text-[clamp(2.15rem,6.8vw,5.5rem)] leading-[0.96] sm:leading-[0.92] tracking-[-0.03em] sm:tracking-[-0.035em] text-white uppercase drop-shadow-[0_16px_45px_rgba(0,0,0,0.95)]">
            <span className="block">ABDULLAHA</span>
            <span className="block mt-1 sm:mt-2">FORHAD</span>
          </h1>

          {/* Subtitle with Highlighted Brand */}
          <p className="hero-stage-title mt-4 sm:mt-7 text-sm sm:text-xl lg:text-2xl font-semibold tracking-[-0.015em] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)] max-w-xl">
            Independent Type Designer &amp; Founder of{' '}
            <span className="text-[#818cf8] font-bold drop-shadow-[0_0_12px_rgba(129,140,248,0.5)]">
              Alphaxen Font Lab
            </span>
          </p>

          {/* Supporting Description with Hairline Rules */}
          <div className="hero-stage-desc mt-3.5 sm:mt-5 flex items-center justify-center gap-3 sm:gap-6 max-w-3xl mx-auto px-2 sm:px-4">
            <div className="hidden sm:block h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-white/25" />

            <p className="text-xs sm:text-sm md:text-[15px] text-slate-300 leading-relaxed text-center max-w-2xl drop-shadow-[0_4px_14px_rgba(0,0,0,0.9)]">
              Exploring the future of typography through original typefaces, experimental letterforms,
              geometric structures, and distinctive visual identities.
            </p>

            <div className="hidden sm:block h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-white/25" />
          </div>

          {/* Action Button Pills */}
          <div className="hero-stage-ctas mt-6 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto max-w-xs sm:max-w-none">

            {/* Primary CTA */}
            <button
              type="button"
              onClick={onExploreTypefaces}
              className="group inline-flex items-center justify-center gap-3 px-6 sm:pl-7 sm:pr-3.5 py-3.5 rounded-full bg-gradient-to-r from-[#2563eb] via-[#3b82f6] to-[#6366f1] text-white text-sm font-semibold shadow-[0_0_35px_rgba(59,130,246,0.65)] hover:shadow-[0_0_55px_rgba(59,130,246,0.85)] hover:scale-[1.02] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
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
              className="group inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full border border-white/25 bg-black/55 backdrop-blur-sm hover:border-white/45 text-white text-sm font-semibold hover:bg-black/70 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
            >
              <span>Discover Alphaxen Font Lab</span>
              <span className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center">
                <Play className="w-2.5 h-2.5 fill-white text-white ml-0.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Layer 5: Bottom HUD Strip */}
      <div className="relative z-10 max-w-[1536px] w-full mx-auto px-4 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-6 mt-4 sm:mt-0">

        {/* Bottom Left: Typefaces Badge */}
        <div className="inline-flex items-center gap-3 px-3.5 sm:px-4 py-2 rounded-full border border-white/15 bg-black/60 backdrop-blur-md text-xs shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
          <span className="w-2 h-2 rounded-full bg-[#60a5fa] shadow-[0_0_10px_#3b82f6] animate-pulse" />
          <span className="font-semibold text-white tabular-nums">20 Typefaces</span>
          <span className="h-3 w-px bg-white/20" />

          <button
            type="button"
            onClick={onExploreTypefaces}
            className="text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </button>
        </div>

        {/* Bottom Center: Scroll Indicator */}
        <div className="hidden sm:flex flex-col items-center text-center">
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

            <div className="w-px h-6 bg-gradient-to-b from-white/30 to-transparent mt-2" />
          </button>
        </div>

        {/* Bottom Right: Social Media Links */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <a
            href="https://www.behance.net/alphaxen"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Behance"
            className="w-8 h-8 rounded-full border border-white/20 bg-black/60 hover:border-white/40 hover:bg-white/10 flex items-center justify-center text-xs font-bold text-slate-300 hover:text-white transition-all shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
          >
            Bē
          </a>

          <a
            href="https://dribbble.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dribbble"
            className="w-8 h-8 rounded-full border border-white/20 bg-black/60 hover:border-white/40 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
          >
            <Dribbble className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="w-8 h-8 rounded-full border border-white/20 bg-black/60 hover:border-white/40 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
          >
            <Youtube className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X / Twitter"
            className="w-8 h-8 rounded-full border border-white/20 bg-black/60 hover:border-white/40 hover:bg-white/10 flex items-center justify-center text-xs font-bold text-slate-300 hover:text-white transition-all shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
          >
            𝕏
          </a>
        </div>
      </div>
    </section>
  );
};
