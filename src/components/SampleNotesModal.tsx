import {useEffect, useRef, useState} from 'react';
import {ArrowRight, Check, Copy, ExternalLink, Type, X} from 'lucide-react';
import type {FontProduct} from '../data/foundryData';
import {FOUNDRY_NAME} from '../data/foundryData';

interface SampleNotesModalProps {
  font: FontProduct | null;
  onClose: () => void;
  onInquire: (fontTitle: string) => void;
}

export function SampleNotesModal({
  font,
  onClose,
  onInquire,
}: SampleNotesModalProps) {
  const [copiedDetails, setCopiedDetails] = useState(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const fontId = font?.id ?? null;

  useEffect(() => {
    setCopiedDetails(false);
  }, [fontId]);

  useEffect(() => {
    if (!fontId) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [fontId]);

  if (!font) return null;

  const handleCopyDetails = async () => {
    const lines = [
      `${font.title} — ${FOUNDRY_NAME}`,
      `Category: ${font.categoryLabel}`,
      `Price: ${font.priceLabel} USD on MyFonts`,
      `Styles: ${font.fontCount} ${font.fontCount === 1 ? 'Style' : 'Styles'}`,
      `Buy on MyFonts: ${font.buyUrl}`,
      '',
      font.sampleInfo.topic,
      font.sampleInfo.explanation,
      '',
      ...font.sampleInfo.highlights.map((h) => `• ${h.label}: ${h.detail}`),
      '',
      'Specifications:',
      ...font.sampleInfo.specs.map((spec) => `- ${spec}`),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopiedDetails(true);
      window.setTimeout(() => setCopiedDetails(false), 2200);
    } catch {
      setCopiedDetails(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="font-specimen-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-black/15 bg-white text-black dark:border-white/15 dark:bg-[#0f1014] dark:text-white p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-black/10 dark:border-white/10">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#1d4ed8] dark:text-[#60a5fa] font-medium">
              <Type className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Type Specimen &amp; Licensing Details</span>
              {font.hotNew && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Hot New</span>
                </>
              )}
            </div>
            <h3
              id="font-specimen-title"
              className="mt-2 text-2xl sm:text-3xl font-medium tracking-tight"
            >
              {font.title}
            </h3>
            <p className="mt-1.5 text-xs text-black/60 dark:text-white/60 tabular-nums">
              {font.priceLabel} USD · {font.fontCount}{' '}
              {font.fontCount === 1 ? 'style' : 'styles'} · {font.categoryLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specimen modal"
            className="w-10 h-10 rounded-full border border-black/15 hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <a
          href={font.buyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group block mt-6 rounded-xl overflow-hidden border border-black/10 dark:border-white/10 bg-neutral-100 dark:bg-neutral-900"
          aria-label={`Buy ${font.title} on MyFonts`}
        >
          <div className="aspect-[2/1] w-full overflow-hidden">
            <img
              src={font.image}
              alt={`${font.title} font specimen by ${FOUNDRY_NAME}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </a>

        <div className="mt-6 space-y-6">
          <div>
            <p className="text-xs font-medium text-black/55 dark:text-white/55">
              Design Direction
            </p>
            <h4 className="mt-1 text-lg font-medium">{font.sampleInfo.topic}</h4>
            <p className="mt-2 text-sm text-black/75 dark:text-white/75 leading-relaxed">
              {font.sampleInfo.explanation}
            </p>
          </div>

          <div className="divide-y divide-black/10 border border-black/10 rounded-xl bg-neutral-50 dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.03]">
            {font.sampleInfo.highlights.map((item, idx) => (
              <div key={item.label} className="p-4 sm:p-5">
                <p className="text-sm font-medium text-black dark:text-white leading-relaxed">
                  <span className="text-[#1d4ed8] dark:text-[#60a5fa] tabular-nums mr-2">
                    0{idx + 1}.
                  </span>
                  {item.label}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-black/65 dark:text-white/65 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div>
            <p className="text-xs font-medium text-black/55 dark:text-white/55 mb-3">
              Technical Specifications
            </p>
            <ul className="space-y-2 border-t border-black/10 dark:border-white/10 pt-4">
              {font.sampleInfo.specs.map((spec) => (
                <li
                  key={spec}
                  className="text-sm text-black/80 dark:text-white/80 flex items-start gap-2.5"
                >
                  <span
                    className="text-[#1d4ed8] dark:text-[#60a5fa] mt-0.5"
                    aria-hidden="true"
                  >
                    —
                  </span>
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-black/55 dark:text-white/55">
              Tags: {font.tags.join(' · ')}
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyDetails}
              className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedDetails ? (
                <>
                  <Check className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
                  <span>Details Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Info</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire(font.title);
              }}
              className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Custom License</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <a
            href={font.buyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-sm font-medium px-6 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0"
          >
            <span>Buy on MyFonts ({font.priceLabel})</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
