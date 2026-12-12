import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { DESIGNER_PROFILE, FOUNDRY_COLLECTION_URL } from '../data/typefacesData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#04030a] text-slate-300 pt-12 pb-8 sm:pt-16 sm:pb-10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-[#3b82f6]/55 to-transparent" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 md:gap-10 pb-8 sm:pb-12 border-b border-white/10">
          {/* Identity Lockup */}
          <div className="sm:col-span-2 md:col-span-6 space-y-4">
            <div>
              <p className="font-display font-extrabold text-xl sm:text-2xl tracking-[-0.02em] text-white">
                {DESIGNER_PROFILE.displayHeadline}
              </p>
              <p className="mt-1 text-sm text-slate-400">
                {DESIGNER_PROFILE.title}
              </p>
            </div>

            <div className="pt-2">
              <p className="font-display font-bold text-sm tracking-[0.06em] uppercase text-[#93c5fd]">
                ALPHAXEN FONT LAB
              </p>
              <p className="mt-2 text-sm sm:text-base text-slate-300 italic max-w-md leading-relaxed">
                &ldquo;{DESIGNER_PROFILE.footerTagline}&rdquo;
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <span className="block text-xs font-mono uppercase tracking-[0.08em] text-[#a099d8]">
              Index
            </span>
            <ul className="space-y-2 text-sm text-slate-300">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'typefaces', label: 'Typefaces' },
                { id: 'philosophy', label: 'Philosophy' },
                { id: 'foundry', label: 'Foundry' },
                { id: 'contact', label: 'Contact' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-[#93c5fd] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Foundry & Verified Direct Channels */}
          <div className="md:col-span-3 space-y-3">
            <span className="block text-xs font-mono uppercase tracking-[0.08em] text-[#a5b4fc]">
              Official Links
            </span>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a
                  href={FOUNDRY_COLLECTION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#93c5fd] transition-colors"
                >
                  <span>MyFonts Foundry</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#93c5fd]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${DESIGNER_PROFILE.email}`}
                  className="hover:text-[#93c5fd] transition-colors break-all"
                >
                  {DESIGNER_PROFILE.email}
                </a>
              </li>
              <li>
                <a
                  href={DESIGNER_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#93c5fd] transition-colors tabular-nums"
                >
                  WhatsApp: {DESIGNER_PROFILE.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {DESIGNER_PROFILE.fullName} · {DESIGNER_PROFILE.foundryName}.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[44px] rounded-xl border border-white/12 bg-[#07060f] hover:border-[#3b82f6]/55 text-slate-200 hover:text-white transition-colors cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#93c5fd]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
