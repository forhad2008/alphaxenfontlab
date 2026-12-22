import React from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Heart,
  MessageCircle,
  Mountain,
  Sun,
} from 'lucide-react';
import {buildWhatsAppUrl} from '../../data/foundryData';
import {NICHE_VESSELS, type NicheVessel} from '../../data/niches';
import {AccordIcon, AtomizerIcon, VesselSilhouetteIcon} from './CustomIcons';

interface DetailSheetProps {
  vessel: NicheVessel | null;
  visible: boolean;
  isFavorite: boolean;
  onBack: () => void;
  onStep: (delta: number) => void;
  onMistBurst: (clientX: number, clientY: number, color: string) => void;
  onToggleFavorite: (vesselId: number) => void;
}

export function DetailSheet({
  vessel,
  visible,
  isFavorite,
  onBack,
  onStep,
  onMistBurst,
  onToggleFavorite,
}: DetailSheetProps) {
  if (!vessel) return null;

  const handleSpray = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onMistBurst(rect.left + rect.width / 2, rect.top, vessel.accentHex);
  };

  return (
    <article
      aria-live="polite"
      aria-hidden={!visible}
      className={`basalte-sheet absolute z-25 left-3 right-3 bottom-3 md:left-[var(--edge)] md:right-auto md:bottom-auto md:top-1/2 md:w-[min(24rem,36vw)] md:-translate-y-1/2 rounded-2xl md:rounded-none bg-[#0d0c0f]/86 md:bg-transparent backdrop-blur-xl md:backdrop-blur-none border border-[#efe9e1]/15 md:border-0 p-4 sm:p-5 md:p-0 shadow-2xl md:shadow-none pointer-events-auto ${
        visible ? 'show visible' : 'invisible pointer-events-none'
      }`}
    >
      {/* Vessel Title & Crest */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-2">
            {NICHE_VESSELS.map((item) => {
              const active = item.id === vessel.id;
              return (
                <span
                  key={item.id}
                  className="h-1 rounded-full transition-all duration-500"
                  style={{
                    width: active ? '24px' : '8px',
                    backgroundColor: active
                      ? vessel.accentHex
                      : 'rgba(239,233,225,0.2)',
                  }}
                />
              );
            })}
          </div>
          <h3 className="text-lg sm:text-xl font-medium text-[#efe9e1] tracking-tight">
            {vessel.name}
          </h3>
          <p className="text-xs text-[#efe9e1]/65">{vessel.subtitle}</p>
        </div>

        <div
          className="relative flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border border-[#efe9e1]/15 bg-[#161316]/60 backdrop-blur-md shrink-0"
          style={{
            color: vessel.accentHex,
            boxShadow: `0 0 28px ${vessel.accentHex}33`,
          }}
        >
          <div className="absolute inset-1 rounded-full border border-dashed border-current opacity-30 animate-orbit-slow" />
          <VesselSilhouetteIcon
            shape={vessel.shape}
            active
            className="w-4 h-5 md:w-5 md:h-6"
          />
        </div>
      </div>

      {/* Animated Sillage Waveform Bars (Desktop) */}
      <div className="hidden md:flex mt-4 items-end gap-2 h-8" aria-hidden="true">
        {vessel.intensityBars.map((val, idx) => (
          <span
            key={idx}
            className="w-1.5 rounded-full animate-bar-pulse"
            style={{
              height: `${Math.round(val * 32)}px`,
              backgroundColor: vessel.accentHex,
              animationDelay: `${idx * 140}ms`,
            }}
          />
        ))}
      </div>

      {/* Olfactory Notes Grid */}
      <dl className="mt-3.5 md:mt-5 grid grid-cols-3 gap-2 md:grid-cols-1 md:gap-0 border-t border-[#efe9e1]/12 md:border-[#efe9e1]/15 pt-3 md:pt-0">
        <div className="flex flex-col items-center gap-1.5 md:grid md:grid-cols-[4rem_1fr] md:items-center md:gap-3 md:py-2.5 md:border-b md:border-[#efe9e1]/15">
          <dt className="text-[#efe9e1]/50 flex items-center gap-1.5 text-[11px]">
            <Sun className="w-3.5 h-3.5" />
            <span>Top</span>
          </dt>
          <dd className="flex items-center gap-1.5 md:gap-2.5">
            {vessel.accords.top.map((iconKey, idx) => (
              <span
                key={idx}
                className="flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#efe9e1]/5 border border-[#efe9e1]/12 text-[#efe9e1]/90"
              >
                <AccordIcon name={iconKey} className="w-3.5 h-3.5" />
              </span>
            ))}
          </dd>
        </div>

        <div className="flex flex-col items-center gap-1.5 md:grid md:grid-cols-[4rem_1fr] md:items-center md:gap-3 md:py-2.5 md:border-b md:border-[#efe9e1]/15">
          <dt className="text-[#efe9e1]/50 flex items-center gap-1.5 text-[11px]">
            <Heart className="w-3.5 h-3.5" />
            <span>Heart</span>
          </dt>
          <dd className="flex items-center gap-1.5 md:gap-2.5">
            {vessel.accords.heart.map((iconKey, idx) => (
              <span
                key={idx}
                className="flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#efe9e1]/5 border border-[#efe9e1]/12 text-[#efe9e1]/90"
              >
                <AccordIcon name={iconKey} className="w-3.5 h-3.5" />
              </span>
            ))}
          </dd>
        </div>

        <div className="flex flex-col items-center gap-1.5 md:grid md:grid-cols-[4rem_1fr] md:items-center md:gap-3 md:py-2.5 md:border-b md:border-[#efe9e1]/15">
          <dt className="text-[#efe9e1]/50 flex items-center gap-1.5 text-[11px]">
            <Mountain className="w-3.5 h-3.5" />
            <span>Base</span>
          </dt>
          <dd className="flex items-center gap-1.5 md:gap-2.5">
            {vessel.accords.base.map((iconKey, idx) => (
              <span
                key={idx}
                className="flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#efe9e1]/5 border border-[#efe9e1]/12 text-[#efe9e1]/90"
              >
                <AccordIcon name={iconKey} className="w-3.5 h-3.5" />
              </span>
            ))}
          </dd>
        </div>
      </dl>

      {/* Controls */}
      <div className="mt-4 md:mt-5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSpray}
            aria-label="Release mist"
            title="Release mist"
            className="flex items-center justify-center w-10 h-10 rounded-full border border-[#efe9e1]/15 bg-[#161316]/70 text-[#efe9e1]/85 hover:text-[var(--accent)] hover:border-[var(--accent)] active:scale-95 transition-all cursor-pointer"
          >
            <AtomizerIcon className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(vessel.id)}
            aria-label="Favorite vessel"
            title="Favorite vessel"
            className={`flex items-center justify-center w-10 h-10 rounded-full border active:scale-95 transition-all cursor-pointer ${
              isFavorite
                ? 'border-rose-400/50 bg-rose-500/15 text-rose-400'
                : 'border-[#efe9e1]/15 bg-[#161316]/70 text-[#efe9e1]/80 hover:text-rose-300'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>

          <a
            href={buildWhatsAppUrl(
              `Hi, I would like to inquire about "${vessel.name}" from the sponsored Basalte collection.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full border border-[#efe9e1]/20 bg-[#161316]/75 hover:border-[var(--accent)] text-[#efe9e1] text-xs font-medium transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" style={{color: vessel.accentHex}} aria-hidden="true" />
            <span>Order / Info</span>
          </a>

          <span
            className="hidden lg:flex items-center gap-1.5 text-[#efe9e1]/45 pl-1"
            aria-hidden="true"
          >
            <Droplets className="w-3.5 h-3.5" style={{color: vessel.accentHex}} />
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to the wall"
            title="Back to wall"
            className="flex items-center justify-center w-10 h-10 rounded-full border border-[#efe9e1]/15 bg-[#161316]/70 text-[#efe9e1]/80 hover:text-[#efe9e1] hover:border-[var(--accent)] active:scale-95 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label="Previous perfume"
            className="flex items-center justify-center w-10 h-10 rounded-full border border-[#efe9e1]/15 bg-[#161316]/70 text-[#efe9e1] hover:border-[var(--accent)] active:scale-95 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label="Next perfume"
            className="flex items-center justify-center w-10 h-10 rounded-full border border-[#efe9e1]/15 bg-[#161316]/70 text-[#efe9e1] hover:border-[var(--accent)] active:scale-95 transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
