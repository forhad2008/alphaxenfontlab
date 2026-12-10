import React, { useState } from 'react';
import { Sliders, Sparkles, RefreshCw, Check, Copy } from 'lucide-react';
import { SELECTED_TYPEFACES } from '../data/typefacesData';

const PRESET_TEXTS = [
  'Alphaxen Font Lab',
  'Future of Typography',
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  '0123456789 !@#$%^&*()',
  'Precision & Experimental Form',
];

export const TypefacePlayground: React.FC = () => {
  const [selectedFont, setSelectedFont] = useState(SELECTED_TYPEFACES[1]); // Supremetica
  const [customText, setCustomText] = useState('Alphaxen Font Lab');
  const [fontSize, setFontSize] = useState(56);
  const [tracking, setTracking] = useState('normal');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(customText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-16 sm:py-24 bg-[#05040d] border-b border-white/10 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.15)_0%,rgba(124,58,237,0.1)_50%,transparent_70%)] blur-[90px]" />
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-mono uppercase tracking-[0.1em] text-[#a5b4fc] mb-2">
            04 · Interactive Studio Playground
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-4xl text-white tracking-[-0.025em]">
            Live Typeface Tester
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Test custom letterforms, sizes, and tracking instantly across our signature releases.
          </p>
        </div>

        {/* Playground Container */}
        <div className="border border-white/15 rounded-3xl bg-[#080712] p-6 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
          {/* Controls Bar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-8 border-b border-white/10">
            {/* Font Selector */}
            <div className="lg:col-span-4 space-y-2">
              <label htmlFor="playground-font" className="block text-xs font-mono uppercase tracking-[0.08em] text-slate-400">
                Select Typeface
              </label>
              <select
                id="playground-font"
                value={selectedFont.handle}
                onChange={(e) => {
                  const found = SELECTED_TYPEFACES.find((f) => f.handle === e.target.value);
                  if (found) setSelectedFont(found);
                }}
                className="w-full px-4 py-3 rounded-xl bg-[#04030a] border border-white/25 text-white text-sm font-medium focus:outline-none focus:border-[#3b82f6] cursor-pointer"
              >
                {SELECTED_TYPEFACES.map((f) => (
                  <option key={f.handle} value={f.handle} className="bg-[#080712] text-white">
                    {f.rank}. {f.name} ({f.classification})
                  </option>
                ))}
              </select>
            </div>

            {/* Size Slider */}
            <div className="lg:col-span-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Font Size</span>
                <span className="text-[#93c5fd] tabular-nums">{fontSize}px</span>
              </div>
              <input
                type="range"
                min="24"
                max="96"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                aria-label="Font size"
                className="w-full accent-[#3b82f6] cursor-pointer h-2 bg-white/10 rounded-lg"
              />
            </div>

            {/* Tracking / Letter Spacing */}
            <div className="lg:col-span-4 space-y-2">
              <label htmlFor="playground-tracking" className="block text-xs font-mono uppercase tracking-[0.08em] text-slate-400">
                Letter Spacing
              </label>
              <select
                id="playground-tracking"
                value={tracking}
                onChange={(e) => setTracking(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#04030a] border border-white/25 text-white text-sm font-medium focus:outline-none focus:border-[#3b82f6] cursor-pointer"
              >
                <option value="tight">Tight (tracking-tight)</option>
                <option value="normal">Normal (tracking-normal)</option>
                <option value="wide">Wide (tracking-wide)</option>
                <option value="widest">Widest (tracking-widest)</option>
              </select>
            </div>
          </div>

          {/* Preset Buttons */}
          <div className="py-6 flex flex-wrap items-center gap-2 border-b border-white/10">
            <span className="text-xs font-mono text-slate-400 mr-2">Presets:</span>
            {PRESET_TEXTS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setCustomText(preset)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition-colors cursor-pointer ${
                  customText === preset
                    ? 'border-[#3b82f6] bg-[#3b82f6]/20 text-white'
                    : 'border-white/10 bg-white/[0.02] text-slate-300 hover:text-white hover:border-white/25'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>

          {/* Custom Text Input */}
          <div className="py-6 space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="playground-custom-text" className="block text-xs font-mono uppercase tracking-[0.08em] text-slate-400">
                Custom Preview Text
              </label>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#93c5fd] hover:text-white transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Text'}</span>
              </button>
            </div>
            <input
              id="playground-custom-text"
              type="text"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              className="w-full px-5 py-3.5 rounded-xl bg-[#04030a] border border-white/20 text-white text-base font-medium focus:outline-none focus:border-[#3b82f6]"
              placeholder="Type custom text here..."
            />
          </div>

          {/* Live Preview Display Box */}
          <div className="mt-4 p-8 sm:p-14 rounded-2xl bg-[#04030a] border border-white/15 min-h-[260px] flex flex-col items-center justify-center text-center overflow-hidden relative">
            <div className="absolute top-4 left-4 inline-flex items-center gap-2 text-xs font-mono text-slate-400">
              <Sparkles className="w-3.5 h-3.5 text-[#93c5fd]" />
              <span>{selectedFont.name} · {selectedFont.classification}</span>
            </div>

            <div className="absolute top-4 right-4 text-xs font-mono text-slate-500 tabular-nums">
              {fontSize}px · {tracking}
            </div>

            {/* Specimen image or fallback live text */}
            <div className="my-6 w-full overflow-x-auto py-4">
              <img
                src={selectedFont.previewImage}
                alt={`${selectedFont.name} preview specimen`}
                referrerPolicy="no-referrer"
                className="max-h-[180px] sm:max-h-[220px] w-auto mx-auto object-contain filter drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]"
              />
            </div>

            <div
              className={`w-full text-white font-display font-extrabold break-words ${
                tracking === 'tight'
                  ? 'tracking-tight'
                  : tracking === 'wide'
                  ? 'tracking-wide'
                  : tracking === 'widest'
                  ? 'tracking-widest'
                  : 'tracking-normal'
              }`}
              style={{ fontSize: `${Math.min(fontSize, 64)}px`, lineHeight: 1.1 }}
            >
              {customText}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 w-full flex items-center justify-between text-xs font-mono text-slate-400">
              <span>{selectedFont.styleLabel}</span>
              <a
                href={selectedFont.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#93c5fd] hover:text-white transition-colors inline-flex items-center gap-1"
              >
                <span>License on MyFonts</span>
                <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
