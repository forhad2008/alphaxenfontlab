import React, { useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { TypefaceEntry } from '../types';

interface TypefaceCardProps {
  font: TypefaceEntry;
  specimenTheme: 'dark' | 'light';
  onInspect: (font: TypefaceEntry) => void;
}

export const TypefaceCard: React.FC<TypefaceCardProps> = ({
  font,
  specimenTheme,
  onInspect,
}) => {
  const [imageError, setImageError] = useState(false);
  const rankFormatted = String(font.rank).padStart(2, '0');

  return (
    <article className="group h-full flex flex-col bg-[#07060f] border border-white/10 hover:border-[#3b82f6]/55 rounded-2xl overflow-hidden transition-colors duration-200">
      {/* Uncropped 2:1 Specimen Image Frame */}
      <a
        href={font.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${font.name} on MyFonts`}
        className={`relative flex items-center justify-center w-full aspect-[2/1] overflow-hidden border-b border-white/10 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd] ${
          specimenTheme === 'light' ? 'bg-[#f4f6fa]' : 'bg-[#040309]'
        }`}
      >
        {!imageError ? (
          <img
            src={font.previewImage}
            alt={`${font.name} official typeface preview from Alphaxen Font Lab`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-contain object-center transition-transform duration-300 ease-out group-hover:scale-[1.018]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-[#07060f] text-center">
            <span className="font-display font-bold text-xl text-white tracking-tight">
              {font.name}
            </span>
            <span className="mt-1 text-xs font-mono text-slate-400">
              {font.classification}
            </span>
          </div>
        )}

        <span
          aria-hidden="true"
          className="absolute top-2.5 sm:top-3 right-2.5 sm:right-3 inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-md bg-[#04030a]/85 border border-white/15 text-[10px] sm:text-[11px] font-mono text-slate-200 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-150"
        >
          <ArrowUpRight className="w-3 h-3 text-[#93c5fd]" />
          <span>MyFonts</span>
        </span>
      </a>

      {/* Architectural Metadata Row */}
      <div className="p-4 sm:p-7 flex-1 flex flex-col justify-between gap-4 sm:gap-5">
        <div>
          <div className="flex items-center justify-between gap-3 text-xs font-mono text-slate-400 mb-1.5 sm:mb-2">
            <span className="truncate">
              {font.classification} · {font.styleLabel}
            </span>
            <span className="tabular-nums shrink-0 text-[#93c5fd]">
              {rankFormatted}
            </span>
          </div>

          <h3 className="font-display font-bold text-lg sm:text-2xl leading-snug text-white group-hover:text-[#dbeafe] transition-colors duration-150">
            <button
              type="button"
              onClick={() => onInspect(font)}
              className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
            >
              {font.name}
            </button>
          </h3>
        </div>

        <div className="pt-3 sm:pt-4 border-t border-white/10 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onInspect(font)}
            className="text-xs font-mono uppercase tracking-[0.06em] text-slate-300 hover:text-white transition-colors cursor-pointer py-1 min-h-[44px] sm:min-h-[40px] inline-flex items-center"
          >
            Quick Specimen
          </button>

          <a
            href={font.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#93c5fd] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 py-1 min-h-[44px] sm:min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
          >
            <span>MyFonts</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </article>
  );
};
